import { NextResponse } from "next/server";
import dns from "dns/promises";

// Common disposable email domains to filter out low-quality/disposable submissions
const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "guerrillamail.com",
  "10minutemail.com",
  "throwawaymail.com",
  "yopmail.com",
  "trashmail.com",
]);

// Verify if an email domain exists and has active MX records
async function verifyEmailDomain(email: string): Promise<{ valid: boolean; reason?: string }> {
  const parts = email.trim().toLowerCase().split("@");
  if (parts.length !== 2) {
    return { valid: false, reason: "Invalid email format." };
  }

  const domain = parts[1];

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return { valid: false, reason: "Disposable or temporary email addresses are not accepted." };
  }

  try {
    const mxRecords = await dns.resolveMx(domain);
    if (!mxRecords || mxRecords.length === 0) {
      return { valid: false, reason: `The domain "${domain}" cannot receive emails.` };
    }
    return { valid: true };
  } catch (err: unknown) {
    const errorCode = (err as { code?: string })?.code;
    if (errorCode === "ENOTFOUND" || errorCode === "ENODATA") {
      return {
        valid: false,
        reason: `The domain "@${domain}" does not exist or has no active mail server. Please check for typos.`,
      };
    }
    // Network or DNS timeout error on server: don't block legitimate users if DNS lookup temporarily fails
    return { valid: true };
  }
}

// GET: Check cohort application status (OPEN or CLOSED)
export async function GET() {
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;

  // Fallback if environment variable is not configured yet
  if (!scriptUrl || scriptUrl.includes("MOCKED_DEPLOYMENT_ID")) {
    return NextResponse.json({
      status: "success",
      isOpen: true,
      activeCohort: "cohort 10",
      cohortTitle: "Cohort 10",
      isMock: true,
    });
  }

  try {
    const response = await fetch(scriptUrl, {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Google Apps Script responded with ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching cohort status:", error);
    // Graceful fallback to OPEN so website remains usable even if script is temporarily slow
    return NextResponse.json({
      status: "fallback",
      isOpen: true,
      activeCohort: "cohort 10",
      cohortTitle: "Cohort 10",
      error: "Unable to verify live status, falling back to open.",
    });
  }
}

// POST: Process and record new cohort application
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Anti-bot honeypot check
    if (body.botField) {
      // Silently discard bot submission
      return NextResponse.json({ success: true, message: "Application submitted successfully." });
    }

    const {
      fullName,
      email,
      countryCode,
      phoneNumber,
      skill,
      ageRange,
      commit3Months,
      hasLaptop,
      whySelected,
      heardFrom,
    } = body;

    // 2. Validate required fields
    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !phoneNumber?.trim() ||
      !skill ||
      !ageRange ||
      !commit3Months ||
      !hasLaptop ||
      !whySelected?.trim() ||
      !heardFrom
    ) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // 3. Verify email syntax and MX existence
    const emailValidation = await verifyEmailDomain(email);
    if (!emailValidation.valid) {
      return NextResponse.json(
        { success: false, message: emailValidation.reason },
        { status: 400 }
      );
    }

    // Clean phone number: remove redundant leading 0 if prefixed with international code
    const rawDigits = phoneNumber.trim().replace(/^0+/, "");
    // Prepend single quote (') so Google Sheets treats it as plain text instead of a formula starting with '+'
    const fullPhone = `'${countryCode || "+234"} ${rawDigits}`;

    const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
    const secretToken = process.env.SHEET_SECRET_TOKEN || "";

    // 4. Mock mode check if not deployed to Google yet
    if (!scriptUrl || scriptUrl.includes("MOCKED_DEPLOYMENT_ID")) {
      console.log("[Mock Mode] Application received:", {
        fullName,
        email,
        phone: fullPhone,
        skill,
        ageRange,
        commit3Months,
        hasLaptop,
        whySelected,
        heardFrom,
      });

      return NextResponse.json({
        success: true,
        message: "Application submitted successfully! (Running in mock mode. Add your Google Script URL to .env to save into Google Sheets).",
      });
    }

    // 5. Send to Google Apps Script Web App
    const payload = {
      token: secretToken,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: fullPhone,
      track: skill,
      ageRange,
      commit3Months,
      hasLaptop,
      whySelected: whySelected.trim(),
      heardFrom,
    };

    const googleResponse = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await googleResponse.json();

    if (result.status === "error") {
      return NextResponse.json(
        { success: false, message: result.message || "Failed to submit application." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: result.message || "Your application was submitted successfully!",
    });
  } catch (error) {
    console.error("Submission error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}

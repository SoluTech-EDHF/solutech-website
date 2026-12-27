import { NextResponse } from "next/server";
import { Resend } from "resend";
import { renderContactEmailHtml } from "@/components/email/ContactEmailTemplate";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, service, subject, message } = body;

    // Validate required fields
    if (!fullName?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Please provide your name, email, and message." },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey || apiKey === "re_123456789") {
      console.warn(
        "[Contact Form] RESEND_API_KEY is missing or set to placeholder in environment variables.",
      );
      return NextResponse.json(
        {
          error:
            "Email service is not yet configured. Please set RESEND_API_KEY in .env.local",
        },
        { status: 500 },
      );
    }

    const resend = new Resend(apiKey);

    const emailHtml = renderContactEmailHtml({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone?.trim() || "Not provided",
      service: service || "General Inquiry",
      subject: subject?.trim() || "Website Contact",
      message: message.trim(),
    });

    const { data, error } = await resend.emails.send({
      // onboarding@resend.dev sends to the registered Resend account email (solutech547@gmail.com)
      from: "SoluTech Inquiries <onboarding@resend.dev>",
      to: ["solutech547@gmail.com"],
      replyTo: email.trim(),
      subject: `[SoluTech Inquiry] ${subject?.trim() || service || "New Contact Message"} from ${fullName.trim()}`,
      html: emailHtml,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to send email" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err: unknown) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred while sending your message." },
      { status: 500 },
    );
  }
}

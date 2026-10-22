import { NextResponse } from "next/server";
import { Resend } from "resend";
import { renderConsultationEmailHtml } from "@/components/email/ConsultationEmailTemplate";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      service,
      date,
      time,
      info,
    } = body;

    // Validate required fields
    if (!firstName?.trim() || !email?.trim() || !service || !date || !time) {
      return NextResponse.json(
        {
          error:
            "Please fill in all required fields (First Name, Email, Service, Date, and Time).",
        },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey || apiKey === "re_123456789") {
      console.warn(
        "[Consultation] RESEND_API_KEY is not set or using placeholder.",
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
    const fullName = `${firstName.trim()} ${lastName?.trim() || ""}`.trim();

    const emailHtml = renderConsultationEmailHtml({
      firstName: firstName.trim(),
      lastName: lastName?.trim() || "",
      email: email.trim(),
      phone: phone?.trim() || "",
      company: company?.trim() || "",
      service: service.trim(),
      date: date.trim(),
      time: time.trim(),
      info: info?.trim() || "",
    });

    const { data, error } = await resend.emails.send({
      from: "SoluTech Bookings <onboarding@resend.dev>",
      to: ["solutech547@gmail.com"],
      replyTo: email.trim(),
      subject: `[Consultation Request] ${service} - ${fullName} (${date})`,
      html: emailHtml,
    });

    if (error) {
      console.error("Resend consultation error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to send consultation booking." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err: unknown) {
    console.error("Consultation API error:", err);
    return NextResponse.json(
      {
        error: "An unexpected error occurred while booking your consultation.",
      },
      { status: 500 },
    );
  }
}

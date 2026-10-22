interface ContactEmailProps {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  message: string;
}

export function renderContactEmailHtml({
  fullName,
  email,
  phone,
  service,
  subject,
  message,
}: ContactEmailProps): string {
  // Escape HTML entities to prevent injection
  const escapeHtml = (str: string) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeService = escapeHtml(service);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Website Inquiry</title>
</head>
<body style="margin: 0; padding: 30px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f9fafb; color: #1f2937;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e5e7eb; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);">
    
    <!-- Header -->
    <div style="background-color: #006D5B; padding: 24px; color: #ffffff; text-align: center;">
      <h1 style="margin: 0; font-size: 20px; font-weight: bold; color: #ffffff;">New Website Inquiry</h1>
      <p style="margin: 6px 0 0; font-size: 14px; opacity: 0.9; color: #e6f4f1;">SoluTech Contact Form</p>
    </div>

    <!-- Body -->
    <div style="padding: 28px;">
      <table style="width: 100%; border-collapse: collapse;">
        <tbody>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #6b7280; width: 140px; font-weight: 500;">Full Name:</td>
            <td style="padding: 10px 0; font-size: 15px; font-weight: 600; color: #111827;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #6b7280; font-weight: 500;">Email:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #111827;">
              <a href="mailto:${safeEmail}" style="color: #006D5B; text-decoration: none; font-weight: 500;">${safeEmail}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #6b7280; font-weight: 500;">Phone Number:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #111827;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #6b7280; font-weight: 500;">Service Requested:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #111827;">
              <span style="background-color: #f3f4f6; padding: 4px 10px; border-radius: 6px; font-size: 13px; font-weight: 600; color: #374151;">
                ${safeService}
              </span>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #6b7280; font-weight: 500;">Subject:</td>
            <td style="padding: 10px 0; font-size: 15px; font-weight: 600; color: #111827;">${safeSubject}</td>
          </tr>
        </tbody>
      </table>

      <!-- Message Content -->
      <div style="margin-top: 24px;">
        <p style="margin: 0 0 8px; font-size: 13px; font-weight: 600; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px;">
          Message
        </p>
        <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; font-size: 15px; line-height: 1.6; color: #374151;">
          ${safeMessage}
        </div>
      </div>

      <!-- Quick Reply -->
      <div style="margin-top: 28px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center;">
        <a href="mailto:${safeEmail}?subject=Re: ${encodeURIComponent(subject)}" 
           style="display: inline-block; background-color: #006D5B; color: #ffffff; padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; text-decoration: none;">
          Reply to ${safeName} &rarr;
        </a>
      </div>

    </div>
  </div>
</body>
</html>
  `.trim();
}

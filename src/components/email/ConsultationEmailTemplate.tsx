interface ConsultationEmailProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  date: string;
  time: string;
  info: string;
}

export function renderConsultationEmailHtml({
  firstName,
  lastName,
  email,
  phone,
  company,
  service,
  date,
  time,
  info,
}: ConsultationEmailProps): string {
  const escapeHtml = (str: string) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  const fullName = `${escapeHtml(firstName)} ${escapeHtml(lastName)}`.trim();
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || "Not provided");
  const safeCompany = escapeHtml(company || "Not provided");
  const safeService = escapeHtml(service);
  const safeDate = escapeHtml(date);
  const safeTime = escapeHtml(time);
  const safeInfo = escapeHtml(info || "No additional notes provided.").replace(/\n/g, "<br/>");

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Consultation Booking</title>
</head>
<body style="margin: 0; padding: 30px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f9fafb; color: #1f2937;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e5e7eb; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);">
    
    <!-- Header -->
    <div style="background-color: #006D5B; padding: 24px; color: #ffffff; text-align: center;">
      <h1 style="margin: 0; font-size: 20px; font-weight: bold; color: #ffffff;">New Consultation Request</h1>
      <p style="margin: 6px 0 0; font-size: 14px; opacity: 0.9; color: #e6f4f1;">SoluTech Consultation Booking</p>
    </div>

    <!-- Details -->
    <div style="padding: 28px;">
      <table style="width: 100%; border-collapse: collapse;">
        <tbody>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #6b7280; width: 150px; font-weight: 500;">Client Name:</td>
            <td style="padding: 10px 0; font-size: 15px; font-weight: 600; color: #111827;">${fullName}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #6b7280; font-weight: 500;">Email Address:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #111827;">
              <a href="mailto:${safeEmail}" style="color: #006D5B; text-decoration: none; font-weight: 500;">${safeEmail}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #6b7280; font-weight: 500;">Phone Number:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #111827;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #6b7280; font-weight: 500;">Company / Org:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #111827;">${safeCompany}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #6b7280; font-weight: 500;">Service Required:</td>
            <td style="padding: 10px 0; font-size: 15px; color: #111827;">
              <span style="background-color: #f3f4f6; padding: 4px 10px; border-radius: 6px; font-size: 13px; font-weight: 600; color: #374151;">
                ${safeService}
              </span>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-size: 13px; color: #6b7280; font-weight: 500;">Preferred Schedule:</td>
            <td style="padding: 10px 0; font-size: 15px; font-weight: 600; color: #006D5B;">
              📅 ${safeDate} at ⏰ ${safeTime}
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Project Notes -->
      <div style="margin-top: 24px;">
        <p style="margin: 0 0 8px; font-size: 13px; font-weight: 600; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px;">
          Project Information / Requirements
        </p>
        <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; font-size: 15px; line-height: 1.6; color: #374151;">
          ${safeInfo}
        </div>
      </div>

      <!-- Quick Action Button -->
      <div style="margin-top: 28px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center;">
        <a href="mailto:${safeEmail}?subject=SoluTech%20Consultation%20Confirmation%20-%20${encodeURIComponent(safeDate)}" 
           style="display: inline-block; background-color: #006D5B; color: #ffffff; padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; text-decoration: none;">
          Confirm Consultation with ${fullName} &rarr;
        </a>
      </div>

    </div>
  </div>
</body>
</html>
  `.trim();
}

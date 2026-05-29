import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY || "");

export const FROM_EMAIL = "CloudWaste <reports@cloudwaste.app>";

export async function sendWeeklyReport(
  email: string,
  name: string,
  totalWaste: number,
  topSavings: Array<{ resource: string; savings: number }>,
  reportUrl: string
) {
  const topSavingsHtml = topSavings
    .map(
      (s) =>
        `<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb;">${s.resource}</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:right;color:#10b981;">$${s.savings.toFixed(0)}/month</td></tr>`
    )
    .join("");

  return resend.emails.send({
    from: FROM_EMAIL,
    to: email,
    subject: "Your CloudWaste Weekly Summary",
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <div style="background:#1e3a5f;padding:24px;border-radius:8px 8px 0 0;">
          <h1 style="color:white;margin:0;font-size:24px;">CloudWaste Weekly Summary</h1>
        </div>
        <div style="padding:24px;background:white;border:1px solid #e5e7eb;">
          <p style="color:#374151;font-size:16px;">Hi ${name},</p>
          <p style="color:#374151;">Here's your cloud waste overview for this week:</p>
          <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:20px;margin:16px 0;text-align:center;">
            <p style="font-size:14px;color:#374151;margin:0;">Total Waste Detected</p>
            <p style="font-size:36px;font-weight:bold;color:#10b981;margin:8px 0;">$${totalWaste.toFixed(0)}</p>
            <p style="font-size:14px;color:#6b7280;margin:0;">per month</p>
          </div>
          <h2 style="font-size:18px;color:#111827;margin-top:24px;">Top Savings Opportunities</h2>
          <table style="width:100%;border-collapse:collapse;">
            <thead>
              <tr style="background:#f9fafb;">
                <th style="text-align:left;padding:8px;font-size:14px;color:#374151;">Resource</th>
                <th style="text-align:right;padding:8px;font-size:14px;color:#374151;">Potential Savings</th>
              </tr>
            </thead>
            <tbody>
              ${topSavingsHtml}
            </tbody>
          </table>
          <div style="margin-top:24px;text-align:center;">
            <a href="${reportUrl}" style="display:inline-block;background:#3b82f6;color:white;padding:12px 24px;text-decoration:none;border-radius:6px;font-size:16px;">View Full Report</a>
          </div>
        </div>
        <div style="padding:16px;text-align:center;font-size:12px;color:#9ca3af;">
          CloudWaste - Cloud Cost Optimization Platform
        </div>
      </div>
    `,
  });
}

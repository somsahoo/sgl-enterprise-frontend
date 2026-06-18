import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import nodemailer from "nodemailer";

const schema = z.object({
  name: z.string().trim().min(2, "Name too short").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+0-9\s-]{7,15}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Invalid email").max(120).optional().or(z.literal("")),
  address: z.string().trim().min(3, "Address required").max(200),
  requirement: z.string().trim().min(5, "Tell us briefly").max(800),
});

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator(schema)
  .handler(async ({ data }) => {
    const host = process.env.SMTP_HOST;
    const port = process.env.SMTP_PORT;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const to = process.env.CONTACT_EMAIL_TO || "info@sglsolarodisha.com";
    const from = process.env.CONTACT_EMAIL_FROM || user || "no-reply@sglsolarodisha.com";

    console.log("Submit Enquiry received on server:", data);

    if (!host || !port || !user || !pass) {
      console.warn(
        "SMTP credentials not configured. Enquiry details logged above. Email sending is skipped.",
      );
      return {
        success: true,
        demoMode: true,
        message: "Enquiry submitted successfully (Demo Mode: email logged to server console).",
      };
    }

    try {
      const transporter = nodemailer.createTransport({
        host,
        port: parseInt(port, 10),
        secure: port === "465", // true for port 465 (SSL), false for other ports (TLS/STARTTLS)
        auth: {
          user,
          pass,
        },
      });

      const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #0f172a; border-bottom: 2px solid #ffc107; padding-bottom: 10px; margin-top: 0;">New Solar Enquiry</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; width: 30%; color: #475569;">Full Name:</td>
              <td style="padding: 8px 0; color: #0f172a;">${data.name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #475569;">Phone Number:</td>
              <td style="padding: 8px 0; color: #0f172a;"><a href="tel:${data.phone}">${data.phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #475569;">Email Address:</td>
              <td style="padding: 8px 0; color: #0f172a;">${data.email ? `<a href="mailto:${data.email}">${data.email}</a>` : "Not provided"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #475569;">Installation Address:</td>
              <td style="padding: 8px 0; color: #0f172a;">${data.address}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; padding: 15px; background-color: #f8fafc; border-left: 4px solid #ffc107; border-radius: 4px;">
            <h4 style="margin: 0 0 8px 0; color: #0f172a;">Requirements:</h4>
            <p style="margin: 0; color: #334155; line-height: 1.5; white-space: pre-wrap;">${data.requirement}</p>
          </div>
          <p style="font-size: 11px; color: #94a3b8; margin-top: 30px; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 15px;">
            This enquiry was sent automatically from the SGL Enterprise contact form.
          </p>
        </div>
      `;

      const textContent = `
New Solar Enquiry
-----------------
Full Name: ${data.name}
Phone Number: ${data.phone}
Email Address: ${data.email || "Not provided"}
Installation Address: ${data.address}

Requirements:
${data.requirement}
      `;

      await transporter.sendMail({
        from: `SGL Contact Form <${from}>`,
        to,
        subject: `New Solar Enquiry from ${data.name}`,
        text: textContent,
        html: htmlContent,
        replyTo: data.email || undefined,
      });

      console.log("Email sent successfully!");
      return {
        success: true,
        demoMode: false,
        message: "Your enquiry has been submitted successfully. We will get back to you shortly.",
      };
    } catch (error) {
      console.error("Failed to send email via nodemailer:", error);
      throw new Error(error instanceof Error ? error.message : "Failed to send email");
    }
  });

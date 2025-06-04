"use server";

import nodemailer from "nodemailer";
import { z } from "zod";

const emailSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(1, "Message is required").min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

export async function sendSupportEmail(formData: FormData) {
  try {
    // Parse and validate the form data
    const rawData = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    const validatedData = emailSchema.parse(rawData);

    // Create nodemailer transporter
    // Note: You'll need to set up environment variables for email credentials
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: "help@haziq.app",
      subject: `Support Request from ${validatedData.name}`,
      html: `
        <h2>New Support Request</h2>
        <p><strong>Name:</strong> ${validatedData.name}</p>
        <p><strong>Email:</strong> ${validatedData.email}</p>
        <p><strong>Message:</strong></p>
        <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 10px 0;">
          ${validatedData.message.replace(/\n/g, "<br>")}
        </div>
        <hr>
        <p><em>This email was sent from the support form on your website.</em></p>
      `,
      text: `
New Support Request

Name: ${validatedData.name}
Email: ${validatedData.email}
Message: ${validatedData.message}

This email was sent from the support form on your website.
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return { success: true, message: "Email sent successfully!" };
  } catch (error) {
    console.error("Email sending error:", error);

    if (error instanceof z.ZodError) {
      return {
        success: false,
        message:
          "Invalid form data: " + error.errors.map(e => e.message).join(", "),
      };
    }

    return {
      success: false,
      message: "Failed to send email. Please try again later.",
    };
  }
}

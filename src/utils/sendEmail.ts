import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export const sendEmail = async ({ to, subject, html }: SendEmailOptions) => {
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM || "Nova LMS <onboarding@resend.dev>",
    to,
    subject,
    html
  });

  if (error) {
    throw error;
  }
};
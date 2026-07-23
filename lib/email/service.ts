import { resend } from "./resend";
import GenericEmail from "@/emails/GenericEmail";

interface SendEmailOptions {
  to: string;
  subject: string;
  title: string;
  message: string;
}

export async function sendEmail({
  to,
  subject,
  title,
  message,
}: SendEmailOptions) {
  const { data, error } = await resend.emails.send({
    from:
      process.env.RESEND_FROM_EMAIL ||
      "onboarding@resend.dev",

    to,

    subject,

    react: GenericEmail({
      title,
      message,
    }),
  });

  if (error) {
    throw error;
  }

  return data;
}
import { tool } from "ai";
import { z } from "zod";
import { sendEmail } from "@/lib/email/service";

export const sendEmailTool = tool({
  description: "Send an email to a recipient.",

  inputSchema: z.object({
    to: z.string().email(),
    subject: z.string(),
    title: z.string(),
    message: z.string(),
  }),

  execute: async ({ to, subject, title, message }) => {
    const result = await sendEmail({
      to,
      subject,
      title,
      message,
    });

    return {
      success: true,
      id: result?.id,
    };
  },
});
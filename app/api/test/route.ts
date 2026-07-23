import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email/service";

export async function GET() {
  try {
    const result = await sendEmail({
      to: "tundepeers@gmail.com",
      subject: "Peers AI Email Test",
      title: "Email Service Working",
      message:
        "Congratulations! Your Peers AI Executive Assistant can now send emails.",
    });

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}
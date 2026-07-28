import { oauth2Client } from "@/lib/google/client";

export async function GET() {
  const client = oauth2Client();

  return Response.json({
    success: true,
    message: "Google OAuth client created successfully.",
  });
}
import { oauth2Client } from "@/lib/google/client";

export async function GET() {
  const client = oauth2Client();

  const url = client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: [
      "openid",
      "email",
      "profile",
      "https://www.googleapis.com/auth/calendar",
    ],
  });

  return Response.redirect(url);
}
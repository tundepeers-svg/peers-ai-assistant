import { oauth2Client } from "@/lib/google/client";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const code = searchParams.get("code");

  if (!code) {
    return Response.json(
      {
        success: false,
        error: "Authorization code not found.",
      },
      { status: 400 }
    );
  }

  const client = oauth2Client();
  const { tokens } = await client.getToken(code);
const supabase = await createClient();
const {
  data: { user },
} = await supabase.auth.getUser();
if (!user) {
  return Response.json(
    {
      success: false,
      error: "User not authenticated.",
    },
    { status: 401 }
  );
}

const { error } = await supabase
  .from("google_accounts")
  .upsert(
  {
    user_id: user.id,
    access_token: tokens.access_token ?? "",
    refresh_token: tokens.refresh_token,
    expiry_date: tokens.expiry_date,
    scope: tokens.scope,
    token_type: tokens.token_type,
  },
  {
    onConflict: "user_id",
  }
);
if (error) {
  return Response.json(
    {
      success: false,
      error: error.message,
    },
    { status: 500 }
  );
}
 return Response.redirect(
  new URL("/dashboard?google=connected", request.url)
);
}
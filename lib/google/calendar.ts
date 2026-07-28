import { google } from "googleapis";
import { createClient } from "@/lib/supabase/server";
import { oauth2Client } from "@/lib/google/client";

export async function getGoogleCalendarClient() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not authenticated.");
  }

  const { data: account, error } = await supabase
    .from("google_accounts")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (error || !account) {
    throw new Error("Google account not connected.");
  }

  const client = oauth2Client();

  client.setCredentials({
    access_token: account.access_token,
    refresh_token: account.refresh_token,
    expiry_date: account.expiry_date ?? undefined,
  });

  return google.calendar({
    version: "v3",
    auth: client,
  });
}
/**
 * Conversations Count API Route
 *
 * Returns the number of conversations the user has had
 * Used by the Executive Dashboard stats
 */

import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return Response.json({
        success: false,
        count: 0,
        error: "User not authenticated",
      });
    }

    const { count, error } = await supabase
      .from("conversations")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    if (error) {
      throw error;
    }

    return Response.json({
      success: true,
      count: count || 0,
    });
  } catch (error) {
    console.error("Error fetching conversation count:", error);

    return Response.json({
      success: false,
      count: 0,
      error:
        error instanceof Error
          ? error.message
          : "Failed to fetch conversation count",
    });
  }
}

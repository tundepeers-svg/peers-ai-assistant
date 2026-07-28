/**
 * Gmail Unread Count API Route
 *
 * Returns the number of unread emails in the user's inbox
 * Used by the Executive Dashboard to display email stats
 */

import { getUnreadCount } from "@/lib/google/gmail";

export const runtime = "nodejs";

export async function GET() {
  try {
    const count = await getUnreadCount();

    return Response.json({
      success: true,
      count,
    });
  } catch (error) {
    console.error("Error fetching unread count:", error);

    // Return 0 if Google not connected or error occurs
    return Response.json({
      success: false,
      count: 0,
      error:
        error instanceof Error ? error.message : "Failed to fetch unread count",
    });
  }
}

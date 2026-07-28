/**
 * Gmail Inbox Summary API Route
 *
 * Returns a summary of the user's inbox
 * Used by the dashboard and AI assistant
 */

import { getInboxSummary } from "@/lib/google/gmail";

export const runtime = "nodejs";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const maxMessages = parseInt(searchParams.get("maxMessages") || "5");

    const summary = await getInboxSummary(maxMessages);

    return Response.json({
      success: true,
      data: {
        unreadCount: summary.unreadCount,
        recentMessages: summary.recentMessages.map((msg) => ({
          id: msg.id,
          from: msg.from,
          subject: msg.subject,
          snippet: msg.snippet,
          date: msg.date.toISOString(),
          isUnread: msg.isUnread,
        })),
        importantMessages: summary.importantMessages.map((msg) => ({
          id: msg.id,
          from: msg.from,
          subject: msg.subject,
          snippet: msg.snippet,
          date: msg.date.toISOString(),
          isUnread: msg.isUnread,
        })),
      },
    });
  } catch (error) {
    console.error("Error fetching inbox summary:", error);

    return Response.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch inbox summary",
      },
      { status: 500 }
    );
  }
}

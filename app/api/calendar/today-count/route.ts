/**
 * Calendar Today Count API Route
 *
 * Returns the number of events scheduled for today
 * Used by the Executive Dashboard stats
 */

import { getGoogleCalendarClient } from "@/lib/google/calendar";

export const runtime = "nodejs";

export async function GET() {
  try {
    const calendar = await getGoogleCalendarClient();

    // Get start and end of today
    const now = new Date();
    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    const endOfDay = new Date(now.setHours(23, 59, 59, 999));

    const response = await calendar.events.list({
      calendarId: "primary",
      timeMin: startOfDay.toISOString(),
      timeMax: endOfDay.toISOString(),
      singleEvents: true,
      orderBy: "startTime",
    });

    const count = response.data.items?.length || 0;

    return Response.json({
      success: true,
      count,
    });
  } catch (error) {
    console.error("Error fetching today's calendar count:", error);

    // Return 0 if Google not connected or error occurs
    return Response.json({
      success: false,
      count: 0,
      error:
        error instanceof Error
          ? error.message
          : "Failed to fetch calendar count",
    });
  }
}

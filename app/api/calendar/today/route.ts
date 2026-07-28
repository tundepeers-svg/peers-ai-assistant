/**
 * Calendar Today Events API Route
 *
 * Returns today's calendar events formatted for the dashboard
 * Used by the TodayAgenda component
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
      maxResults: 10,
    });

    const events =
      response.data.items?.map((event) => {
        const startTime = event.start?.dateTime || event.start?.date;
        const endTime = event.end?.dateTime || event.end?.date;

        // Format time
        const formatTime = (dateString?: string | null) => {
          if (!dateString) return "";
          const date = new Date(dateString);
          return date.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          });
        };

        // Determine color based on event properties
        const getColor = () => {
          const summary = event.summary?.toLowerCase() || "";
          if (summary.includes("team") || summary.includes("standup"))
            return "bg-blue-500";
          if (summary.includes("client") || summary.includes("presentation"))
            return "bg-purple-500";
          if (summary.includes("lunch") || summary.includes("break"))
            return "bg-green-500";
          if (
            summary.includes("review") ||
            summary.includes("important") ||
            summary.includes("urgent")
          )
            return "bg-red-500";
          return "bg-blue-500";
        };

        return {
          id: event.id || "",
          title: event.summary || "Untitled Event",
          startTime: formatTime(startTime),
          endTime: formatTime(endTime),
          location: event.location || undefined,
          attendees: event.attendees?.length || 0,
          color: getColor(),
          conferenceLink: event.hangoutLink || undefined,
        };
      }) || [];

    return Response.json({
      success: true,
      events,
    });
  } catch (error) {
    console.error("Error fetching today's events:", error);

    return Response.json({
      success: false,
      events: [],
      error:
        error instanceof Error ? error.message : "Failed to fetch events",
    });
  }
}

import { getGoogleCalendarClient } from "@/lib/google/calendar";

export async function listUpcomingEvents(maxResults: number = 10) {
  const calendar = await getGoogleCalendarClient();

  const response = await calendar.events.list({
    calendarId: "primary",
    timeMin: new Date().toISOString(),
    maxResults,
    singleEvents: true,
    orderBy: "startTime",
  });

  return response.data.items ?? [];
}
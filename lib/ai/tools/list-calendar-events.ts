import { tool } from "ai";
import { z } from "zod";
import { listUpcomingEvents } from "@/lib/google/list-events";

export const listCalendarEventsTool = tool({
  description: "Lists the user's upcoming Google Calendar events.",

  parameters: z.object({}),

  execute: async () => {
    try {
      const events = await listUpcomingEvents(10);
      return {
        success: true,
        events,
      };
    } catch (error) {
      console.error("listCalendarEvents error:", error);
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch calendar events. Google Calendar may not be connected.",
        events: [],
      };
    }
  },
});
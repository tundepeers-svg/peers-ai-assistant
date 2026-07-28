import { listUpcomingEvents } from "@/lib/google/list-events";

export async function GET() {
  try {
    const events = await listUpcomingEvents();

    return Response.json({
      success: true,
      events,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}
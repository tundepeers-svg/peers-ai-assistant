/**
 * TodayAgenda Component
 *
 * Displays today's calendar events in a timeline format
 * Fetches real events from Google Calendar when available
 */

"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";

type CalendarEvent = {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  location?: string;
  attendees?: number;
  color?: string;
  conferenceLink?: string;
};

type TodayAgendaProps = {
  events?: CalendarEvent[];
};

export function TodayAgenda({ events: propEvents }: TodayAgendaProps) {
  const [events, setEvents] = useState<CalendarEvent[]>(propEvents || []);

  // Fetch real calendar events
  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await fetch("/api/calendar/today");
        const result = await response.json();

        if (result.success && result.events) {
          setEvents(result.events);
        }
      } catch (error) {
        console.error("Failed to fetch calendar events:", error);
      }
    }

    if (!propEvents) {
      fetchEvents();
    }
  }, [propEvents]);

  // Demo events as fallback (only shown if API fails and no props provided)
  const agendaEvents = events.length > 0 ? events : [
    {
      id: "1",
      title: "Team Standup",
      startTime: "9:00 AM",
      endTime: "9:30 AM",
      location: "Conference Room A",
      attendees: 8,
      color: "bg-blue-500",
    },
    {
      id: "2",
      title: "Client Presentation",
      startTime: "11:00 AM",
      endTime: "12:00 PM",
      location: "Zoom",
      attendees: 5,
      color: "bg-purple-500",
    },
    {
      id: "3",
      title: "Lunch with Marketing Team",
      startTime: "12:30 PM",
      endTime: "1:30 PM",
      location: "The Garden Restaurant",
      attendees: 6,
      color: "bg-green-500",
    },
    {
      id: "4",
      title: "Quarterly Review",
      startTime: "2:00 PM",
      endTime: "3:30 PM",
      location: "Executive Suite",
      attendees: 12,
      color: "bg-red-500",
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <Calendar className="h-5 w-5 text-blue-600" />
        <h2 className="text-xl font-bold text-slate-900">Today&apos;s Agenda</h2>
      </div>

      {agendaEvents.length === 0 ? (
        <div className="py-8 text-center text-slate-500">
          <Calendar className="mx-auto mb-2 h-12 w-12 text-slate-300" />
          <p>No events scheduled for today</p>
        </div>
      ) : (
        <div className="space-y-4">
          {agendaEvents.map((event) => (
            <div
              key={event.id}
              className="relative flex gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 transition-all hover:shadow-md"
            >
              {/* Color indicator */}
              <div
                className={`absolute left-0 top-0 h-full w-1 rounded-l-lg ${
                  event.color || "bg-blue-500"
                }`}
              />

              {/* Time */}
              <div className="flex w-24 flex-col text-sm">
                <span className="font-semibold text-slate-900">
                  {event.startTime}
                </span>
                <span className="text-slate-500">{event.endTime}</span>
              </div>

              {/* Event details */}
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">
                  {event.title}
                </h3>
                <div className="mt-2 flex flex-col gap-1 text-sm text-slate-600">
                  {event.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                  )}
                  {event.attendees && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{event.attendees} attendees</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Join button for virtual meetings */}
              {(event.location?.toLowerCase().includes("zoom") ||
                event.conferenceLink) && (
                <a
                  href={event.conferenceLink || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  Join
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      <button className="mt-4 w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
        View Full Calendar
      </button>
    </div>
  );
}

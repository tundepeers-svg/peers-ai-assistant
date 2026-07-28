/**
 * StatsGrid Component
 *
 * Responsive grid layout for displaying multiple StatCards
 * Automatically adjusts columns based on screen size
 * Fetches real Gmail unread count when available
 */

"use client";

import { useEffect, useState } from "react";
import { Calendar, Mail, CheckCircle, Clock } from "lucide-react";
import { StatCard } from "./StatCard";

type StatsData = {
  meetings: number;
  emails: number;
  tasks: number;
  focusHours: string;
};

type StatsGridProps = {
  data?: StatsData;
};

export function StatsGrid({ data }: StatsGridProps) {
  const [stats, setStats] = useState<StatsData>({
    meetings: data?.meetings ?? 4,
    emails: data?.emails ?? 12,
    tasks: data?.tasks ?? 8,
    focusHours: data?.focusHours ?? "3.5",
  });

  // Fetch all real statistics from the dashboard API
  useEffect(() => {
    async function fetchDashboardStats() {
      try {
        const response = await fetch("/api/stats/dashboard");
        const result = await response.json();

        if (result.success && result.data) {
          setStats({
            meetings: result.data.meetings,
            emails: result.data.emails,
            tasks: result.data.conversations, // Using conversations count as "tasks"
            focusHours: result.data.focusHours,
          });
        }
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      }
    }

    fetchDashboardStats();
  }, []);

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        icon={Calendar}
        label="Meetings Today"
        value={stats.meetings}
        iconColor="text-blue-600"
        iconBgColor="bg-blue-100"
      />
      <StatCard
        icon={Mail}
        label="Unread Emails"
        value={stats.emails}
        iconColor="text-purple-600"
        iconBgColor="bg-purple-100"
      />
      <StatCard
        icon={CheckCircle}
        label="AI Conversations"
        value={stats.tasks}
        iconColor="text-green-600"
        iconBgColor="bg-green-100"
      />
      <StatCard
        icon={Clock}
        label="Focus Hours"
        value={`${stats.focusHours}h`}
        iconColor="text-orange-600"
        iconBgColor="bg-orange-100"
      />
    </div>
  );
}

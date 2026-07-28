/**
 * ExecutiveDashboard Component
 *
 * Main executive dashboard layout combining all dashboard components
 * Replaces WelcomeCard with a premium executive overview
 * Responsive grid layout that adapts to screen sizes
 */

"use client";

import {
  ExecutiveHeader,
  StatsGrid,
  ExecutiveBrief,
  QuickActions,
  TodayAgenda,
  RecentActivity,
} from "./index";

type ExecutiveDashboardProps = {
  userName?: string;
};

export function ExecutiveDashboard({ userName }: ExecutiveDashboardProps) {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <ExecutiveHeader userName={userName} />

      {/* Stats Overview */}
      <StatsGrid />

      {/* Two Column Layout - Desktop */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column */}
        <div className="space-y-6">
          <ExecutiveBrief />
          <QuickActions />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <TodayAgenda />
        </div>
      </div>

      {/* Recent Activity - Full Width */}
      <RecentActivity />
    </div>
  );
}

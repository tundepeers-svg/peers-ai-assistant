/**
 * RecentActivity Component
 *
 * Displays recent actions and updates across the executive workspace
 * Shows AI assistant interactions, document changes, and system events
 */

import {
  MessageSquare,
  FileText,
  Mail,
  Calendar,
  CheckCircle,
} from "lucide-react";

type Activity = {
  id: string;
  type: "chat" | "document" | "email" | "calendar" | "task";
  title: string;
  description: string;
  timestamp: string;
};

type RecentActivityProps = {
  activities?: Activity[];
};

export function RecentActivity({ activities }: RecentActivityProps) {
  // Default demo activities if no real data provided
  const recentActivities = activities || [
    {
      id: "1",
      type: "chat" as const,
      title: "AI Assistant Chat",
      description: "Summarized quarterly report and extracted key metrics",
      timestamp: "2 minutes ago",
    },
    {
      id: "2",
      type: "email" as const,
      title: "Email Sent",
      description: "Project proposal sent to 5 stakeholders",
      timestamp: "15 minutes ago",
    },
    {
      id: "3",
      type: "task" as const,
      title: "Task Completed",
      description: "Reviewed budget allocation for Q2",
      timestamp: "1 hour ago",
    },
    {
      id: "4",
      type: "calendar" as const,
      title: "Meeting Scheduled",
      description: "Team sync added for tomorrow at 10 AM",
      timestamp: "2 hours ago",
    },
    {
      id: "5",
      type: "document" as const,
      title: "Document Updated",
      description: "Marketing strategy deck revised",
      timestamp: "3 hours ago",
    },
  ];

  const getActivityIcon = (type: Activity["type"]) => {
    switch (type) {
      case "chat":
        return MessageSquare;
      case "document":
        return FileText;
      case "email":
        return Mail;
      case "calendar":
        return Calendar;
      case "task":
        return CheckCircle;
      default:
        return MessageSquare;
    }
  };

  const getActivityColor = (type: Activity["type"]) => {
    switch (type) {
      case "chat":
        return "bg-purple-100 text-purple-600";
      case "document":
        return "bg-blue-100 text-blue-600";
      case "email":
        return "bg-green-100 text-green-600";
      case "calendar":
        return "bg-orange-100 text-orange-600";
      case "task":
        return "bg-emerald-100 text-emerald-600";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">Recent Activity</h2>
        <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {recentActivities.map((activity) => {
          const Icon = getActivityIcon(activity.type);
          const colorClasses = getActivityColor(activity.type);

          return (
            <div
              key={activity.id}
              className="flex gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 transition-all hover:shadow-sm"
            >
              <div
                className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${colorClasses}`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">
                  {activity.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {activity.description}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {activity.timestamp}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

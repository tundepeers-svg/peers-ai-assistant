/**
 * QuickActions Component
 *
 * Provides one-click access to common executive tasks
 * Integrates with AI assistant for quick commands
 */

"use client";

import { Mail, Calendar, FileText, Sparkles, PlusCircle } from "lucide-react";
import { useDashboard } from "../DashboardContext";

type QuickAction = {
  id: string;
  label: string;
  icon: typeof Mail;
  color: string;
  bgColor: string;
  onClick: () => void;
};

export function QuickActions() {
  const { sendChatMessage } = useDashboard();

  const executiveBriefPrompt = `Generate my Executive Brief using my live data.

Include:
- Today's meetings and schedule overview
- Unread Gmail messages summary
- Recently uploaded documents
- Important priorities for today
- Recommended actions I should take
- Any risks or scheduling conflicts

Keep the response concise and executive-friendly. Use bullet points where appropriate.`;

  const actions: QuickAction[] = [
    {
      id: "brief",
      label: "Executive Brief",
      icon: Sparkles,
      color: "text-purple-600",
      bgColor: "bg-purple-50 hover:bg-purple-100",
      onClick: () => sendChatMessage(executiveBriefPrompt),
    },
    {
      id: "email",
      label: "Draft Email",
      icon: Mail,
      color: "text-blue-600",
      bgColor: "bg-blue-50 hover:bg-blue-100",
      onClick: () => console.log("Draft email action"),
    },
    {
      id: "meeting",
      label: "Schedule Meeting",
      icon: Calendar,
      color: "text-amber-600",
      bgColor: "bg-amber-50 hover:bg-amber-100",
      onClick: () => console.log("Schedule meeting action"),
    },
    {
      id: "document",
      label: "Create Document",
      icon: FileText,
      color: "text-green-600",
      bgColor: "bg-green-50 hover:bg-green-100",
      onClick: () => console.log("Create document action"),
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <PlusCircle className="h-5 w-5 text-slate-700" />
        <h2 className="text-xl font-bold text-slate-900">Quick Actions</h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={action.onClick}
              className={`flex items-center gap-3 rounded-lg border border-slate-200 p-4 transition-all ${action.bgColor}`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg bg-white`}
              >
                <Icon className={`h-5 w-5 ${action.color}`} />
              </div>
              <span className="font-medium text-slate-700">
                {action.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

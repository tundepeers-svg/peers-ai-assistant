/**
 * ExecutiveBrief Component
 *
 * Displays AI-generated daily briefing with key priorities and insights
 * Shows important context for the executive's day
 */

import { Sparkles } from "lucide-react";

type BriefItem = {
  id: string;
  text: string;
  type: "priority" | "insight" | "reminder";
};

type ExecutiveBriefProps = {
  items?: BriefItem[];
};

export function ExecutiveBrief({ items }: ExecutiveBriefProps) {
  // Default demo briefing if no real data provided
  const briefItems = items || [
    {
      id: "1",
      text: "Quarterly review meeting at 2 PM - Prepare presentation slides",
      type: "priority" as const,
    },
    {
      id: "2",
      text: "Budget proposal deadline is in 3 days",
      type: "reminder" as const,
    },
    {
      id: "3",
      text: "Team productivity up 15% this week - Great momentum!",
      type: "insight" as const,
    },
  ];

  const getItemColor = (type: BriefItem["type"]) => {
    switch (type) {
      case "priority":
        return "border-l-red-500 bg-red-50";
      case "reminder":
        return "border-l-amber-500 bg-amber-50";
      case "insight":
        return "border-l-blue-500 bg-blue-50";
      default:
        return "border-l-slate-500 bg-slate-50";
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-purple-600" />
        <h2 className="text-xl font-bold text-slate-900">
          Executive Brief
        </h2>
      </div>

      <div className="space-y-3">
        {briefItems.map((item) => (
          <div
            key={item.id}
            className={`rounded-lg border-l-4 p-4 ${getItemColor(item.type)}`}
          >
            <p className="text-sm font-medium text-slate-800">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 text-xs text-slate-500">
        AI-generated insights updated in real-time
      </div>
    </div>
  );
}

import { Bot } from "lucide-react";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { ThinkingIndicator } from "./ThinkingIndicator";

type AssistantMessageProps = {
  content: string;
};

export function AssistantMessage({ content }: AssistantMessageProps) {
  return (
    <div className="flex items-start gap-4">
      {/* Assistant Avatar */}
      <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-800 to-black text-white shadow">
        <Bot size={18} />
      </div>

      {/* Assistant Card */}
      <div className="flex-1">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5 shadow-sm">
          {content === "" ? (
            <ThinkingIndicator />
          ) : (
            <MarkdownRenderer content={content} />
          )}
        </div>
      </div>
    </div>
  );
}

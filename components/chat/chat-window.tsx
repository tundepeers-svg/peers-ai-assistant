"use client";

import { useEffect, useRef } from "react";
import { Bot } from "lucide-react";
import { AssistantMessage } from "./AssistantMessage";
import { UserMessage } from "./UserMessage";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type ChatWindowProps = {
  messages: ChatMessage[];
};

export function ChatWindow({ messages }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-white">
      {/* Header */}
      <div className="border-b bg-white px-8 py-4">
        <h2 className="text-2xl font-bold text-slate-900">
          🤖 Peers AI Executive Assistant
        </h2>

        <p className="mt-2 text-gray-500">
          Hello! How can I help you today?
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          {messages.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center py-24 text-center">
              <Bot className="mb-6 h-14 w-14 text-slate-300" />

              <h3 className="text-2xl font-semibold text-slate-800">
                Welcome to Peers AI
              </h3>

              <p className="mt-3 max-w-lg text-gray-500 leading-7">
                Ask questions, manage your calendar, retrieve information,
                draft emails, summarize documents, and let your executive AI
                assistant help you stay productive.
              </p>
            </div>
          ) : (
            messages.map((message) =>
              message.role === "assistant" ? (
                <AssistantMessage key={message.id} content={message.content} />
              ) : (
                <UserMessage key={message.id} content={message.content} />
              )
            )
          )}

          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}

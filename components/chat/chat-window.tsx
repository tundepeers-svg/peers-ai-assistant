"use client";

import type { UIMessage } from "ai";

type ChatWindowProps = {
  messages: UIMessage[];
};

export function ChatWindow({ messages }: ChatWindowProps) {
  return (
    <div className="flex flex-1 flex-col rounded-xl bg-white shadow">
      <div className="border-b p-6">
        <h2 className="text-xl font-semibold">
          🤖 Peers AI Executive Assistant
        </h2>

        <p className="mt-2 text-gray-500">
          Hello! How can I help you today?
        </p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-6">
        {messages.length === 0 ? (
          <p className="text-gray-400">
            Your conversations will appear here.
          </p>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`rounded-lg p-3 ${
                message.role === "user"
                  ? "ml-auto max-w-[80%] bg-blue-600 text-white"
                  : "mr-auto max-w-[80%] bg-gray-100 text-gray-900"
              }`}
            >
              {message.parts
                ?.filter((part) => part.type === "text")
                .map((part, index) => (
                  <p key={index}>{part.text}</p>
                ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
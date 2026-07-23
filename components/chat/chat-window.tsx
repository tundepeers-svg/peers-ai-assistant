"use client";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type ChatWindowProps = {
  messages: ChatMessage[];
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

      <div className="flex-1 space-y-4 overflow-y-auto p-6">
        {messages.length === 0 ? (
          <p className="text-gray-400">
            Your conversations will appear here.
          </p>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`max-w-[80%] rounded-lg p-3 whitespace-pre-wrap ${
                message.role === "user"
                  ? "ml-auto bg-blue-600 text-white"
                  : "mr-auto bg-gray-100 text-gray-900"
              }`}
            >
              {message.content}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
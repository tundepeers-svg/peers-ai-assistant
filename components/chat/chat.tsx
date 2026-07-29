"use client";

import { useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useChat, type UIMessage } from "@ai-sdk/react";

import { ChatWindow } from "./chat-window";
import { PromptBox } from "./prompt-box";
import { useDashboard } from "@/components/dashboard/DashboardContext";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export function Chat() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { registerChatHandler } = useDashboard();

  const conversationId = searchParams.get("conversation");

  // Use AI SDK's useChat hook for automatic streaming
  const { messages, setMessages, status, sendMessage } = useChat({
    api: "/api/chat",
    body: {
      conversationId,
    },
    onResponse: (response) => {
      // Get conversation ID from headers
      const newConversationId = response.headers.get("X-Conversation-Id");

      // Update conversation ID if this is a new conversation
      if (!conversationId && newConversationId) {
        router.replace(`/dashboard?conversation=${newConversationId}`);
      }
    },
    onError: (error) => {
      console.error("Chat error:", error);
    },
  });

  // Load existing messages when conversation changes
  useEffect(() => {
    async function loadMessages() {
      if (!conversationId) {
        setMessages([]);
        return;
      }

      try {
        const response = await fetch(`/api/conversations/${conversationId}`);

        if (!response.ok) return;

        const data = await response.json();

        if (Array.isArray(data)) {
          // Convert to AI SDK message format
          const loadedMessages: UIMessage[] = data.map(
  (message: {
    id: string;
    role: "user" | "assistant";
    content: string;
  }) => ({
    id: message.id,
    role: message.role,
    parts: [
      {
        type: "text",
        text: message.content,
      },
    ],
  })
);

          setMessages(loadedMessages);
        }
      } catch (error) {
        console.error("Failed to load messages:", error);
      }
    }

    loadMessages();
  }, [conversationId, setMessages]);

  // Handle sending messages
  const handleSend = useCallback(
    async (message: string) => {
      if (status === "submitted") return;

      // Use AI SDK's sendMessage to send the message and handle streaming automatically
      await sendMessage({
        text: message,
      });
    },
    [status, sendMessage]
  );

  // Register this chat's handleSend with the dashboard context
  useEffect(() => {
    registerChatHandler(handleSend);
  }, [registerChatHandler, handleSend]);

  // Convert AI SDK messages to ChatMessage format for display
  const displayMessages: ChatMessage[] = messages.map((msg) => ({
  id: msg.id,
  role: msg.role as "user" | "assistant",
  content:
    msg.parts
      ?.filter((part) => part.type === "text")
      .map((part) => part.text)
      .join("") ?? "",
}));

console.log("messages:", messages);
console.log("displayMessages:", displayMessages);

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
      <ChatWindow messages={displayMessages} />

      <PromptBox onSend={handleSend} />
    </div>
  );
}
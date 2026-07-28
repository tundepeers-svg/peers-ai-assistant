"use client";

import { useEffect, useState, useCallback } from "react";
import { flushSync } from "react-dom";
import { useRouter, useSearchParams } from "next/navigation";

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

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadMessages() {
      if (!conversationId) {
        setMessages([]);
        return;
      }

      try {
        const response = await fetch(
          `/api/conversations/${conversationId}`
        );

        if (!response.ok) return;

        const data = await response.json();

        console.log("Conversation data:", data);

        setMessages(
          Array.isArray(data)
            ? data.map(
                (message: {
                  id: string;
                  role: "user" | "assistant";
                  content: string;
                }) => ({
                  id: message.id,
                  role: message.role,
                  content: message.content,
                })
              )
            : []
        );
      } catch (error) {
        console.error(error);
      }
    }

    loadMessages();
  }, [conversationId]);

  const handleSend = useCallback(
    async (message: string) => {
console.log("🚀 handleSend called");
console.log("Message:", message);
      if (loading) return;

      setLoading(true);

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
    };

    const updatedMessages = [...messages, userMessage];

    // Show the user's message immediately
    setMessages(updatedMessages);

    // Create a placeholder assistant message
    const assistantPlaceholderId = crypto.randomUUID();

    setMessages((prev) => [
      ...prev,
      {
        id: assistantPlaceholderId,
        role: "assistant",
        content: "",
      },
    ]);

    try {
      console.log("📤 About to call /api/chat");
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
          conversationId,
        }),
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Chat request failed:", errorText);
        throw new Error(`Chat request failed: ${response.status}`);
      }

      // Get conversation ID from headers
      const newConversationId = response.headers.get("X-Conversation-Id");
      console.log("Conversation ID from header:", newConversationId);

      // Handle the streaming response
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error("No response body");
      }

      console.log("Starting to read stream...");

      let accumulatedText = "";
      let buffer = ""; // Rolling buffer for incomplete lines

      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          // Flush remaining buffer if any
          if (buffer.trim()) {
            processLine(buffer);
          }
          break;
        }

        // Decode chunk and add to buffer
        const chunk = decoder.decode(value, { stream: true });
        buffer += chunk;

        // Split by newlines
        const lines = buffer.split("\n");

        // Keep the last incomplete line in the buffer
        buffer = lines.pop() || "";

        // Process all complete lines
        for (const line of lines) {
          processLine(line);
        }
      }

      function processLine(line: string) {
        if (!line.trim()) return;

        console.log("STREAM:", line);

        // AI SDK 4.x data stream protocol
        // 0: text delta
        // 2: tool call
        // 8: tool result
        // 9: finish
        // e: error

        if (line.startsWith("0:")) {
          // Text chunk from AI SDK data stream protocol
          try {
            const content = JSON.parse(line.slice(2));
            accumulatedText += content;

            flushSync(() => {
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === assistantPlaceholderId
                    ? { ...msg, content: accumulatedText }
                    : msg
                )
              );
            });
          } catch (e) {
            console.error("Failed to parse text delta:", e, line);
          }
        } else if (line.startsWith("2:")) {
          // Tool call - log but don't show in UI yet
          console.log("Tool call:", line.slice(2));
        } else if (line.startsWith("8:")) {
          // Tool result - log but don't show in UI yet
          console.log("Tool result:", line.slice(2));
        } else if (line.startsWith("9:")) {
          // Finish event
          console.log("Stream finished:", line.slice(2));
        } else if (line.startsWith("e:")) {
          // Error event
          console.error("Stream error:", line.slice(2));
        } else {
          console.log("Unknown stream event:", line);
        }
      }

      // Update conversation ID if this is a new conversation
      if (!conversationId && newConversationId) {
        router.replace(`/dashboard?conversation=${newConversationId}`);
      }
    } catch (error) {
      console.error(error);

      // Remove the assistant placeholder if the request failed
      setMessages((prev) =>
        prev.filter((msg) => msg.id !== assistantPlaceholderId)
      );
    } finally {
      setLoading(false);
    }
    },
    [loading, messages, conversationId, router]
  );

  // Register this chat's handleSend with the dashboard context
  useEffect(() => {
    registerChatHandler(handleSend);
  }, [registerChatHandler, handleSend]);

  console.log("Messages:", messages);

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
      <ChatWindow messages={messages} />

      <PromptBox onSend={handleSend} />
    </div>
  );
}
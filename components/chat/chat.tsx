"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { ChatWindow } from "./chat-window";
import { PromptBox } from "./prompt-box";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export function Chat() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const conversationId = searchParams.get("conversation");

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadMessages() {
      if (!conversationId) {
        setMessages([]);
        return;
      }

      const response = await fetch(
        `/api/conversations/${conversationId}`
      );

      if (!response.ok) return;

      const data = await response.json();

      setMessages(
        data.map((message: any) => ({
          id: message.id,
          role: message.role,
          content: message.content,
        }))
      );
    }

    loadMessages();
  }, [conversationId]);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!input.trim() || loading) return;

    setLoading(true);

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: input,
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");

    try {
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

      if (!response.ok) {
        throw new Error("Chat request failed");
      }

      const assistant = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: assistant.id,
          role: "assistant",
          content: assistant.content,
        },
      ]);

      // If this was a new conversation, update the URL
      if (!conversationId && assistant.conversationId) {
        router.replace(
          `/dashboard?conversation=${assistant.conversationId}`
        );
      }
    } catch (err) {
      console.error(err);

      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col gap-6">
      <ChatWindow messages={messages} />

      <PromptBox
        input={input}
        onInputChange={(e) => setInput(e.target.value)}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}
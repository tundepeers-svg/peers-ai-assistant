"use client";

import { useChat } from "@ai-sdk/react";
import { ChatWindow } from "./chat-window";
import { PromptBox } from "./prompt-box";

export function Chat() {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
  } = useChat({
    api: "/api/chat",
  });

  return (
    <div className="flex h-full flex-col gap-6">
      <ChatWindow messages={messages} />

      <PromptBox
        input={input}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        loading={isLoading}
      />
    </div>
  );
}
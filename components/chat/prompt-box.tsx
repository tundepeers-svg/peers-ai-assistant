"use client";

import { useState } from "react";
import { Send } from "lucide-react";

type PromptBoxProps = {
  onSend: (message: string) => void;
};

export function PromptBox({ onSend }: PromptBoxProps) {
  const [prompt, setPrompt] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const message = prompt.trim();

    if (!message) return;

    onSend(message);
    setPrompt("");
  }

  return (
    <div className="border-t bg-white p-4">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex w-full max-w-5xl items-end gap-3"
      >
        <textarea
          rows={1}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask Peers AI anything..."
          className="max-h-40 min-h-[52px] flex-1 resize-none rounded-2xl border border-gray-300 px-5 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e as unknown as React.FormEvent<HTMLFormElement>);
            }
          }}
        />

        <button
          type="submit"
          disabled={!prompt.trim()}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
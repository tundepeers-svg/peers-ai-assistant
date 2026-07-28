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
    <form
      onSubmit={handleSubmit}
      className="mt-6 rounded-xl bg-white p-4 shadow"
    >
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask Peers AI anything..."
          className="flex-1 rounded-lg border p-3 outline-none focus:ring-2 focus:ring-black"
        />

        <button
          type="submit"
          className="rounded-lg bg-black p-3 text-white hover:bg-slate-800"
        >
          <Send size={18} />
        </button>
      </div>
    </form>
  );
}
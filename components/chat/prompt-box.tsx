"use client";

import { Send } from "lucide-react";

type PromptBoxProps = {
  input: string;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  loading: boolean;
};

export function PromptBox({
  input,
  onInputChange,
  onSubmit,
  loading,
}: PromptBoxProps) {
  return (
    <form
  onSubmit={(e) => {
    console.log("FORM SUBMITTED");
    onSubmit(e);
  }}
  className="mt-6 rounded-xl bg-white p-4 shadow"
>
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={input}
          onChange={onInputChange}
          placeholder="Ask Peers AI anything..."
          className="flex-1 rounded-lg border p-3 outline-none focus:ring-2 focus:ring-black"
        />

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-black p-3 text-white hover:bg-slate-800 disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </div>
    </form>
  );
}
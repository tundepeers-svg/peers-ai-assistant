"use client";

import { useEffect, useState } from "react";
import Link from "next/link";


interface Conversation {
  id: string;
  title: string;
}

export function ConversationSidebar() {
  const [conversations, setConversations] = useState<Conversation[]>([]);

  useEffect(() => {
    async function loadConversations() {
      const response = await fetch("/api/conversations");

      if (!response.ok) return;

      const data = await response.json();
      setConversations(data);
    }

    loadConversations();
  }, []);

  return (
    <aside className="w-80 shrink-0 border-r bg-background p-4 overflow-y-auto">
     <Link
  href="/dashboard"
  className="mb-4 block w-full rounded-md bg-primary px-4 py-2 text-center text-primary-foreground hover:opacity-90"
>
  + New Chat
</Link>

      <h2 className="mb-4 text-lg font-semibold">
        Conversations
      </h2>

      <div className="space-y-2">
        {conversations.map((conversation) => (
          <Link
  key={conversation.id}
  href={`/dashboard?conversation=${conversation.id}`}
  className="block w-full rounded-md border p-3 transition-colors hover:bg-muted"
>
  <p className="truncate">{conversation.title}</p>
</Link>
        ))}
      </div>
    </aside>
  );
}
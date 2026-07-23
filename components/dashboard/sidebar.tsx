import Link from "next/link";
import {
  MessageSquare,
  Plus,
  FolderOpen,
  Brain,
  Settings,
  Bot,
  User,
} from "lucide-react";

import { LogoutButton } from "./logout-button";

export function Sidebar() {
  return (
    <aside className="flex h-screen w-72 flex-col border-r bg-white">
      {/* Logo */}
      <div className="border-b p-6">
        <h2 className="text-2xl font-bold">
          🤖 Peers AI
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Executive Assistant
        </p>
      </div>

      {/* New Chat */}
      <div className="p-4">
        <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-4 py-3 text-white transition hover:bg-slate-800">
          <Plus size={18} />
          New Chat
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-4">

        <Link
          href="/dashboard"
          className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          <MessageSquare size={18} />
          Chat
        </Link>

        <Link
          href="/dashboard/files"
          className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          <FolderOpen size={18} />
          Files
        </Link>

        <Link
          href="/dashboard/models"
          className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          <Bot size={18} />
          AI Models
        </Link>

        <Link
          href="/dashboard/memory"
          className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          <Brain size={18} />
          Memory
        </Link>

        <Link
          href="/dashboard/profile"
          className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          <User size={18} />
          Profile
        </Link>

        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-100"
        >
          <Settings size={18} />
          Settings
        </Link>
      </nav>

      {/* Logout */}
      <div className="border-t p-4">
        <LogoutButton />
      </div>
    </aside>
  );
}
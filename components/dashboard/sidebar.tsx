export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-white p-6">
      <h2 className="mb-8 text-2xl font-bold">
        🤖 PAEA
      </h2>

      <nav className="space-y-3">
        <a href="#" className="block rounded-lg px-3 py-2 hover:bg-slate-100">
          💬 AI Chat
        </a>

        <a href="#" className="block rounded-lg px-3 py-2 hover:bg-slate-100">
          📧 Email
        </a>

        <a href="#" className="block rounded-lg px-3 py-2 hover:bg-slate-100">
          📅 Calendar
        </a>

        <a href="#" className="block rounded-lg px-3 py-2 hover:bg-slate-100">
          📄 Documents
        </a>

        <a href="#" className="block rounded-lg px-3 py-2 hover:bg-slate-100">
          🧠 Memory
        </a>

        <a href="#" className="block rounded-lg px-3 py-2 hover:bg-slate-100">
          ⚙️ Settings
        </a>
      </nav>
    </aside>
  );
}
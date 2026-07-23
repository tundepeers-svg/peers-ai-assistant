import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";
import { WelcomeCard } from "@/components/dashboard/welcome-card";
import { LogoutButton } from "@/components/dashboard/logout-button";

import { Chat } from "@/components/chat/chat";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <Topbar />

        <section className="flex-1 p-8">
          <WelcomeCard />

          <div className="mt-6 h-[70vh]">
            <Chat />
          </div>

          <div className="mt-6">
            <LogoutButton />
          </div>
        </section>
      </div>
    </main>
  );
}
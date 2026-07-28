import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getConnectedGoogleEmail } from "@/lib/google/gmail";
import { ConversationSidebar } from "@/components/chat/conversation-sidebar";

import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";
import { ExecutiveDashboard } from "@/components/dashboard/executive/ExecutiveDashboard";
import { DashboardProvider } from "@/components/dashboard/DashboardContext";

import { Chat } from "@/components/chat/chat";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
console.log("Supabase User");
console.log(user);

  if (!user) {
    redirect("/login");
  }

  // Extract user name from email or metadata
  const userName = user.user_metadata?.name || user.email?.split("@")[0];

  return (
    <DashboardProvider>
      <main className="flex min-h-screen bg-slate-100">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />

          <section className="flex min-h-0 flex-1 flex-col p-8">
            {/* Executive Dashboard - Replaces WelcomeCard */}
            <ExecutiveDashboard userName={userName} />

            {/* Chat Interface - Preserved existing functionality */}
            <div className="mt-8 flex min-h-0 flex-1 overflow-hidden rounded-xl border bg-white shadow-sm">
              <ConversationSidebar />

              <div className="flex min-w-0 flex-1 flex-col">
                <Chat key={user.id} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </DashboardProvider>
  );
}
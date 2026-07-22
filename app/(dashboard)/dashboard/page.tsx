import { Sidebar } from "@/components/dashboard/sidebar";
import { WelcomeCard } from "@/components/dashboard/welcome-card";

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <WelcomeCard />
      </section>
    </main>
  );
}
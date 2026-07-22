import { APP } from "@/lib/constants";
import { Navbar } from "./navbar";
import { Button } from "@/components/ui/button";
export function Hero() {
  return (
    <>
        <Navbar />

        <section className="flex min-h-[calc(100vh-64px)] items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <p className="text-sm mb-4">
          🚀 AI Executive Assistant
        </p>

        <h1 className="mb-6 text-5xl font-extrabold tracking-tight md:text-7xl">
          {APP.name}
        </h1>

        <p className="mx-auto max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
  Manage emails, schedule meetings, organize documents, remember important
  information, and automate repetitive work—all from one intelligent AI
  assistant.
</p>
<div className="mt-10 flex justify-center gap-4">
  <button className="rounded-lg bg-black px-6 py-3 text-white transition hover:opacity-90">
    Get Started
  </button>

  <button className="rounded-lg border px-6 py-3 transition hover:bg-gray-100">
    Watch Demo
  </button>
</div>
              </div>
      </section>
    </>
  );
}
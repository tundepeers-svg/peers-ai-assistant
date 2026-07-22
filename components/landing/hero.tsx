import { APP } from "@/lib/constants";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-3xl text-center">
        <p className="text-sm mb-4">
          🚀 AI Executive Assistant
        </p>

        <h1 className="text-5xl font-bold mb-6">
          {APP.name}
        </h1>

        <p className="text-lg text-gray-600">
          Your intelligent business companion powered by AI.
        </p>
      </div>
    </section>
  );
}
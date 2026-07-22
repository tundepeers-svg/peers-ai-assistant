import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    title: "Email Assistant",
    description: "Summarize, draft and organize emails effortlessly.",
    icon: "📧",
  },
  {
    title: "Smart Calendar",
    description: "Schedule meetings and manage your day intelligently.",
    icon: "📅",
  },
  {
    title: "AI Memory",
    description: "Remember conversations, notes and important details.",
    icon: "🧠",
  },
  {
    title: "Documents",
    description: "Upload, search and summarize files instantly.",
    icon: "📄",
  },
];

export function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center">
        <h2 className="text-4xl font-bold">
          Everything you need
        </h2>

        <p className="mt-4 text-gray-600">
          Powerful AI tools designed to help you work smarter every day.
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Card key={feature.title}>
            <CardContent className="p-6">
              <div className="text-4xl">{feature.icon}</div>

              <h3 className="mt-4 text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                {feature.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
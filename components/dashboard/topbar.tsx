export function Topbar() {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <header className="flex items-center justify-between border-b bg-white px-8 py-5">
      <div>
        <h1 className="text-3xl font-bold">{greeting}</h1>

        <p className="mt-1 text-gray-500">
          Welcome to Peers AI Executive Assistant
        </p>
      </div>
    </header>
  );
}
export function ThinkingIndicator() {
  return (
    <div className="flex items-center gap-3 text-slate-500">
      <div className="h-2 w-2 animate-pulse rounded-full bg-blue-500"></div>
      <span className="italic">Peers AI is thinking...</span>
    </div>
  );
}

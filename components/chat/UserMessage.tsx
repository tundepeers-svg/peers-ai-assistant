import { User } from "lucide-react";

type UserMessageProps = {
  content: string;
};

export function UserMessage({ content }: UserMessageProps) {
  return (
    <div className="flex justify-end">
      <div className="flex max-w-3xl items-end gap-3">
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 text-white shadow-lg">
          <p className="whitespace-pre-wrap leading-7">{content}</p>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow">
          <User size={18} />
        </div>
      </div>
    </div>
  );
}

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MarkdownRendererProps = {
  content: string;
};

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => (
          <p className="mb-4 text-[16px] leading-8 last:mb-0">{children}</p>
        ),

        h1: ({ children }) => (
          <h1 className="mb-5 text-3xl font-bold">{children}</h1>
        ),

        h2: ({ children }) => (
          <h2 className="mb-4 mt-6 text-2xl font-bold">{children}</h2>
        ),

        h3: ({ children }) => (
          <h3 className="mb-3 mt-5 text-xl font-semibold">{children}</h3>
        ),

        ul: ({ children }) => (
          <ul className="mb-4 list-disc space-y-2 pl-6">{children}</ul>
        ),

        ol: ({ children }) => (
          <ol className="mb-4 list-decimal space-y-2 pl-6">{children}</ol>
        ),

        li: ({ children }) => <li>{children}</li>,

        strong: ({ children }) => (
          <strong className="font-semibold text-slate-900">{children}</strong>
        ),

        em: ({ children }) => <em className="italic">{children}</em>,

        code: ({ className, children }) => {
          const isInline = !className;

          if (isInline) {
            return (
              <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-sm">
                {children}
              </code>
            );
          }

          return (
            <pre className="my-5 overflow-x-auto rounded-xl bg-slate-900 p-5 text-sm text-white">
              <code className={className}>{children}</code>
            </pre>
          );
        },

        table: ({ children }) => (
          <div className="my-5 overflow-x-auto">
            <table className="min-w-full border-collapse overflow-hidden rounded-lg border border-slate-200">
              {children}
            </table>
          </div>
        ),

        thead: ({ children }) => (
          <thead className="bg-slate-100">{children}</thead>
        ),

        tbody: ({ children }) => <tbody>{children}</tbody>,

        tr: ({ children }) => (
          <tr className="border-b border-slate-200">{children}</tr>
        ),

        th: ({ children }) => (
          <th className="px-4 py-3 text-left font-semibold">{children}</th>
        ),

        td: ({ children }) => (
          <td className="px-4 py-3 align-top">{children}</td>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

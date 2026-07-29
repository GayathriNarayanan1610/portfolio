export default function CodeBlock({
  filename,
  language,
  code,
}: {
  filename: string;
  language: string;
  code: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-bg">
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2">
        <span className="font-mono text-xs text-muted">{filename}</span>
        <span className="font-mono text-[0.65rem] uppercase tracking-wider text-faint">
          {language}
        </span>
      </div>
      <pre className="overflow-x-auto p-4">
        <code className="font-mono text-[0.8rem] leading-relaxed text-text">
          {code}
        </code>
      </pre>
    </div>
  );
}
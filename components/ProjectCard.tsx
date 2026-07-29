import Link from "next/link";
import type { Project } from "@/lib/data";

export default function ProjectCard({ p }: { p: Project }) {
  const dest = p.liveUrl ?? p.href;
  const external = dest.startsWith("http");

  const cls =
    "group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-2";

  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        {p.metric && (
          <span className="inline-block w-fit rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs text-accent">
            {p.metric}
          </span>
        )}
        {p.liveUrl ? (
          <span className="flex items-center gap-1.5 font-mono text-[0.7rem] text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Live ↗
          </span>
        ) : (
          p.status && (
            <span className="font-mono text-[0.7rem] text-faint">{p.status}</span>
          )
        )}
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-text group-hover:text-accent">
        {p.title}
      </h3>
      <p className="mt-0.5 font-mono text-xs text-muted">{p.subtitle}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.blurb}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="font-mono text-[0.7rem] text-faint">
            #{t.replace(/[^a-zA-Z0-9]/g, "")}
          </span>
        ))}
      </div>
    </>
  );

  return external ? (
    <a href={dest} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={dest} className={cls}>
      {inner}
    </Link>
  );
}

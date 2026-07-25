import { timeline } from "@/lib/data";
import Reveal from "./Reveal";

export default function Timeline() {
  return (
    <ol className="relative ml-2 border-l border-border pl-8 sm:ml-3">
      {timeline.map((entry, i) => (
        <li key={i} className="relative pb-12 last:pb-0">
          {/* node */}
          <span className="absolute -left-[calc(2rem+5px)] top-1.5 flex h-2.5 w-2.5 items-center justify-center">
            <span className="h-2.5 w-2.5 rounded-full border border-accent bg-bg" />
          </span>
          <Reveal delay={i * 60}>
            <div className="font-mono text-xs uppercase tracking-wider text-accent">
              {entry.period}
            </div>
            <h3 className="mt-2 font-display text-lg font-semibold text-text">
              {entry.title}{" "}
              <span className="font-sans font-normal text-muted">
                · {entry.org}
              </span>
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {entry.summary}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {entry.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[0.7rem] text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

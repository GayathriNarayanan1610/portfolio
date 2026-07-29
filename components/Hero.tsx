import Link from "next/link";
import { site } from "@/lib/config";
import { signals } from "@/lib/data";

export default function Hero() {
  const resumeHref = site.links.resumePdf || "/resume";
  const resumeIsPdf = Boolean(site.links.resumePdf);

  return (
    <section className="mx-auto max-w-content px-6 pt-20 pb-12 sm:pt-28">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 animate-fade-up">
        <p className="eyebrow">{site.location}</p>
        {site.availability && (
          <>
            <span className="text-faint">·</span>
            <p className="font-mono text-[0.72rem] text-muted">
              {site.availability}
            </p>
          </>
        )}
      </div>

      <h1
        className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-text animate-fade-up sm:text-6xl"
        style={{ animationDelay: "60ms" }}
      >
        {site.name}
        <span className="block text-muted">{site.role}</span>
      </h1>
      <p
        className="mt-6 max-w-2xl text-base leading-relaxed text-muted animate-fade-up sm:text-lg"
        style={{ animationDelay: "120ms" }}
      >
        {site.tagline}
      </p>

      <div
        className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up"
        style={{ animationDelay: "180ms" }}
      >
        <Link
          href="/systems"
          className="rounded-lg bg-accent px-5 py-2.5 font-mono text-sm font-medium text-[#0b0c0e] transition-opacity hover:opacity-90"
        >
          Explore the systems
        </Link>
        <Link
          href="/evals"
          className="rounded-lg border border-border px-5 py-2.5 font-mono text-sm text-muted transition-colors hover:border-accent/40 hover:text-text"
        >
          See the evals
        </Link>
        <a
          href={site.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-border px-5 py-2.5 font-mono text-sm text-muted transition-colors hover:border-accent/40 hover:text-text"
        >
          GitHub
        </a>
        <a
          href={resumeHref}
          {...(resumeIsPdf ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="rounded-lg border border-border px-5 py-2.5 font-mono text-sm text-muted transition-colors hover:border-accent/40 hover:text-text"
        >
          Resume{resumeIsPdf ? " (PDF)" : ""}
        </a>
      </div>

      {/* Credibility signals */}
      <dl
        className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border animate-fade-up sm:grid-cols-4"
        style={{ animationDelay: "240ms" }}
      >
        {signals.map((s) => (
          <div key={s.label} className="bg-bg p-5">
            <dt className="font-display text-2xl font-semibold tabular-nums text-text">
              {s.value}
            </dt>
            <dd className="mt-1 text-xs leading-snug text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
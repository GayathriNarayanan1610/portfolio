import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import GitHubProjects from "@/components/GitHubProjects";
import { projects } from "@/lib/data";
import { site } from "@/lib/config";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Selected work */}
      <section className="mx-auto max-w-content px-6 py-16">
        <Reveal>
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow">01 — Selected work</p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-text sm:text-3xl">
                Systems I&apos;ve shipped
              </h2>
            </div>
            <Link
              href="/systems"
              className="hidden font-mono text-sm text-muted transition-colors hover:text-accent sm:block"
            >
              All systems →
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <Link
                href={p.href}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-2"
              >
                <div className="flex items-start justify-between gap-3">
                  {p.metric && (
                    <span className="inline-block w-fit rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs text-accent">
                      {p.metric}
                    </span>
                  )}
                  {p.status && (
                    <span className="font-mono text-[0.7rem] text-faint">
                      {p.status}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-text group-hover:text-accent">
                  {p.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-muted">
                  {p.subtitle}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {p.blurb}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="font-mono text-[0.7rem] text-faint">
                      #{t.replace(/[^a-zA-Z0-9]/g, "")}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Evals callout */}
      <section className="mx-auto max-w-content px-6 py-16">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
            <p className="eyebrow">02 — Measured quality</p>
            <h2 className="mt-3 max-w-xl font-display text-2xl font-semibold text-text sm:text-3xl">
              I don&apos;t just build it — I prove it works.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              91.7% execution accuracy on a NL→SQL copilot, 100% refusal
              correctness, and a self-correction loop you can toggle to see the
              lift for yourself. Evaluation is the rarest thing in an AI
              portfolio — so it gets its own page.
            </p>
            <Link
              href="/evals"
              className="mt-6 inline-block rounded-lg bg-accent px-5 py-2.5 font-mono text-sm font-medium text-[#0b0c0e] transition-opacity hover:opacity-90"
            >
              Open the evals →
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Live from GitHub */}
      <section className="mx-auto max-w-content px-6 py-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">03 — Live from GitHub</p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-text sm:text-3xl">
                Latest repositories
              </h2>
              <p className="mt-2 max-w-lg text-sm text-muted">
                Pulled straight from{" "}
                <span className="font-mono text-accent">
                  @{site.githubUsername}
                </span>{" "}
                — updates whenever you push.
              </p>
            </div>
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm text-muted transition-colors hover:text-accent"
            >
              All repos →
            </a>
          </div>
        </Reveal>
        <div className="mt-8">
          <GitHubProjects count={6} />
        </div>
      </section>
    </>
  );
}

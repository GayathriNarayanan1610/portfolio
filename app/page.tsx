import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import GitHubProjects from "@/components/GitHubProjects";
import ProjectCard from "@/components/ProjectCard";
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
              <p className="eyebrow">01 - Selected work</p>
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
          {projects
            .filter((p) => !p.secondary)
            .map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 70}
                className={p.lead ? "md:col-span-2" : ""}
              >
                <ProjectCard p={p} />
              </Reveal>
            ))}
        </div>

        <p className="mt-10 font-mono text-xs uppercase tracking-wider text-faint">
          Also built
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {projects
            .filter((p) => p.secondary)
            .map((p) => (
              <Link
                key={p.title}
                href={p.href}
                className="group rounded-xl border border-border px-5 py-4 transition-colors hover:border-accent/40"
              >
                <h3 className="font-display font-semibold text-text group-hover:text-accent">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {p.blurb}
                </p>
              </Link>
            ))}
        </div>
      </section>

      {/* Evals callout */}
      <section className="mx-auto max-w-content px-6 py-16">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
            <p className="eyebrow">02 - Measured quality</p>
            <h2 className="mt-3 max-w-xl font-display text-2xl font-semibold text-text sm:text-3xl">
              I don&apos;t just build it - I prove it works.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              91.7% execution accuracy on an NL→SQL copilot. An agent killed at
              12 different moments that recovered every time. A multi-agent
              system tested against 25 prompt-injection attacks, including the
              four it missed.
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
              <p className="eyebrow">03 - Live from GitHub</p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-text sm:text-3xl">
                Selected repositories
              </h2>
              <p className="mt-2 max-w-lg text-sm text-muted">
                Pulled straight from{" "}
                <span className="font-mono text-accent">
                  @{site.githubUsername}
                </span>{" "}
                - details update whenever the code is pushed.
              </p>
            </div>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-muted transition-colors hover:text-accent"
            >
              All repos →
            </a>
          </div>
        </Reveal>
        <div className="mt-8">
          <GitHubProjects count={4} />
        </div>
      </section>
    </>
  );
}

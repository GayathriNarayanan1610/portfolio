import type { Metadata } from "next";
import AgentFlow from "@/components/AgentFlow";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/config";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: `Systems — ${site.name}`,
  description:
    "Production agentic systems: durable state, human-in-the-loop, and auditability you can step through.",
};

export default function SystemsPage() {
  return (
    <div className="mx-auto max-w-content px-6 pt-16 pb-8">
      <Reveal>
        <p className="eyebrow">Interactive</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          Systems
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Most agent demos fall over the moment something real happens. This one
          is built for real conditions — step through an actual run of my
          Agentic Integration Service and watch the audit log build, hit the
          human approval gate, and prove the state is durable by restarting
          mid-run.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-10">
          <AgentFlow />
        </div>
      </Reveal>

      {/* Project deep-dives */}
      <Reveal>
        <div className="mt-20">
          <p className="eyebrow">Deep dives</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-text sm:text-3xl">
            How the systems are built
          </h2>
        </div>
      </Reveal>

      <div className="mt-8 space-y-4">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 60}>
            <article className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-semibold text-text">
                    {p.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-accent">
                    {p.subtitle}
                  </p>
                </div>
                {p.status && (
                  <span className="rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-[0.7rem] text-muted">
                    {p.status}
                  </span>
                )}
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
                {p.blurb}
              </p>

              {p.highlights && (
                <ul className="mt-4 space-y-2">
                  {p.highlights.map((h, j) => (
                    <li
                      key={j}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-[0.7rem] text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Optional HF Space embed */}
      {site.huggingFaceSpace && (
        <Reveal>
          <div className="mt-16">
            <p className="eyebrow">Live model</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-text">
              Try it yourself
            </h2>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border">
              <iframe
                src={site.huggingFaceSpace}
                title="Hugging Face Space demo"
                className="h-[640px] w-full"
                allow="accelerometer; camera; microphone; clipboard-read; clipboard-write"
              />
            </div>
          </div>
        </Reveal>
      )}
    </div>
  );
}

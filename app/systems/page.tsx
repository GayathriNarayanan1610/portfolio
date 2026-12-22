import type { Metadata } from "next";
import AgentFlow from "@/components/AgentFlow";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import SalesAgentDiagram from "@/components/SalesAgentDiagram";
import CodeBlock from "@/components/CodeBlock";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/config";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: `Systems - ${site.name}`,
  description:
    "Production agentic systems: multi-agent orchestration, crash recovery, human approval, and auditability you can step through.",
};

// Anchor ids that project cards link to, e.g. /systems#mcp-tool-connector
const slugIds: Record<string, string> = {
  "Sales Context Intelligence Agent": "sales-context-agent",
};
function slugify(title: string) {
  return (
    slugIds[title] ??
    title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  );
}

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
          is built for real conditions - step through an actual run of my
          Agentic Integration Service and watch the audit log build, hit the
          human approval gate, then kill the process at the worst possible
          moment and see that nothing is lost or written twice.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-10">
          <AgentFlow />
        </div>
      </Reveal>
      
      {/* Architecture */}
      <Reveal>
        <div className="mt-20">
          <p className="eyebrow">Architecture</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-text sm:text-3xl">
            How it&apos;s actually put together
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            The stepper above shows behavior over time. This is the structural
            view - services, boundaries, and the state that makes durability
            possible.
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-8">
          <ArchitectureDiagram />
        </div>
      </Reveal>

      {/* Multi-agent architecture */}
      <Reveal>
        <div className="mt-20">
          <p className="eyebrow">Multi-agent on GCP</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-text sm:text-3xl">
            Many agents, one that can write
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            The Sales Context Intelligence Agent splits reading, judging, and
            writing into separate components. The agents that read untrusted
            email have no CRM access, and the only writer runs after a person
            decides.
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-8">
          <SalesAgentDiagram />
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
            <article
              id={slugify(p.title)}
              className="scroll-mt-24 rounded-2xl border border-border bg-surface p-6 sm:p-8"
            >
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

              {p.codeSnippet && (
                <div className="mt-5">
                  <CodeBlock
                    filename={p.codeSnippet.filename}
                    language={p.codeSnippet.language}
                    code={p.codeSnippet.code}
                  />
                </div>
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

              <div className="mt-5 flex flex-wrap items-center gap-4 empty:hidden">
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 font-mono text-xs font-medium text-[#0b0c0e] transition-opacity hover:opacity-90"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0b0c0e] opacity-40" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0b0c0e]" />
                  </span>
                  Open live app ↗
                </a>
              )}
              {p.repoUrl && (
                <a
                  href={p.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-accent hover:underline"
                >
                  View code ↗
                </a>
              )}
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

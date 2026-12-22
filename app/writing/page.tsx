import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: `Writing - ${site.name}`,
  description:
    "Notes on building and evaluating production LLM and agentic systems.",
};

const posts = [
  {
    slug: "prompt-injection-email-agent",
    title: "Your agent reads email. Assume some of it is hostile.",
    dek: "Four layers of prompt-injection defence in a multi-agent system that can update a CRM - and the attacks the first layer missed.",
    date: "22 December 2026",
  },
  {
    slug: "durable-state-checkpointing",
    title: "Designing durable state for a human-in-the-loop agent",
    dek: "How the Agentic Integration Service survives a container restart mid-approval - and what I'd do differently.",
    date: "26 July 2026",
  },
];

export default function WritingPage() {
  return (
    <div className="mx-auto max-w-content px-6 pt-16 pb-8">
      <Reveal>
        <p className="eyebrow">Notes</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          Writing
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Longer notes on the decisions behind the systems on this site -
          including what didn&apos;t work the first time.
        </p>
      </Reveal>

      <div className="mt-10 space-y-4">
        {posts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 60}>
            <Link
              href={`/writing/${post.slug}`}
              className="group block rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-2 sm:p-8"
            >
              <p className="font-mono text-xs text-faint">{post.date}</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-text group-hover:text-accent">
                {post.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {post.dek}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

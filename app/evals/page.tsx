import type { Metadata } from "next";
import EvalDashboard from "@/components/EvalDashboard";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: `Evals - ${site.name}`,
  description:
    "Measured quality: execution accuracy, refusal correctness, and a self-correction loop you can toggle.",
};

export default function EvalsPage() {
  return (
    <div className="mx-auto max-w-content px-6 pt-16 pb-8">
      <Reveal>
        <p className="eyebrow">Measured quality</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          Evals
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Anyone can build a demo. The harder, rarer skill is proving it works -
          and catching it when it breaks. Here are real numbers from the AI Data
          Copilot, measured against a reference-SQL golden set, plus the reusable
          harness I use to keep quality from drifting.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-10">
          <EvalDashboard />
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <p className="eyebrow">Why this matters</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Evaluation is what separates a system you can put in front of users
            from a demo you hope holds up. Deterministic runs make results
            reproducible, a golden set makes regressions visible, and refusal
            metrics make sure the system declines when it should instead of
            guessing. That&apos;s the difference between &ldquo;it worked when I
            tried it&rdquo; and &ldquo;here&apos;s how I know it works.&rdquo;
          </p>
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block font-mono text-sm text-accent hover:underline"
          >
            See the code on GitHub →
          </a>
        </div>
      </Reveal>
    </div>
  );
}

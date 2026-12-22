"use client";

import { useState } from "react";
import { evals } from "@/lib/data";

export default function EvalDashboard() {
  const [selfCorrect, setSelfCorrect] = useState(true);
  const c = evals.copilot;

  const acc = selfCorrect ? c.withSelfCorrection : c.withoutSelfCorrection;
  const passing = selfCorrect ? c.passWith : c.passWithout;
  // The single cell that self-correction repairs (index within answerable set).
  const repairedIndex = c.passWith - 1;

  return (
    <div className="space-y-8">
      {/* Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-5">
        <div>
          <p className="font-display font-semibold text-text">
            Self-correction loop
          </p>
          <p className="mt-1 text-sm text-muted">
            The loop re-runs and repairs a failed query. Toggle it to see the
            measured effect on the golden set.
          </p>
        </div>
        <button
          onClick={() => setSelfCorrect((v) => !v)}
          role="switch"
          aria-checked={selfCorrect}
          className={`relative h-8 w-14 shrink-0 rounded-full border transition-colors ${
            selfCorrect
              ? "border-accent bg-[var(--accent-soft)]"
              : "border-border bg-bg"
          }`}
        >
          <span
            className={`absolute top-1 h-5 w-5 rounded-full transition-all ${
              selfCorrect
                ? "left-[calc(100%-1.5rem)] bg-accent"
                : "left-1 bg-faint"
            }`}
          />
        </button>
      </div>

      {/* Headline stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <BigStat
          value={`${acc}%`}
          label="Execution accuracy"
          sub={`${passing}/${c.answerable} answerable queries`}
          highlight
        />
        <BigStat
          value={`${c.refusalCorrectness}%`}
          label="Refusal correctness"
          sub="every out-of-scope query declined"
        />
        <BigStat
          value={`+${(((c.passWith - c.passWithout) / c.answerable) * 100).toFixed(1)}`}
          label="Points from self-correction"
          sub={`${c.withoutSelfCorrection}% → ${c.withSelfCorrection}%`}
        />
      </div>

      {/* Golden set grid */}
      <div className="rounded-xl border border-border bg-surface p-6">
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs uppercase tracking-wider text-faint">
            Golden set · {c.answerable} answerable queries
          </p>
          <p className="font-mono text-xs text-muted">
            {passing} pass · {c.answerable - passing} fail
          </p>
        </div>
        <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-12">
          {Array.from({ length: c.answerable }).map((_, i) => {
            const pass = i < passing;
            const repaired = selfCorrect && i === repairedIndex;
            return (
              <div
                key={i}
                title={`Q${i + 1}: ${pass ? "pass" : "fail"}${
                  repaired ? " (repaired by self-correction)" : ""
                }`}
                className={`flex aspect-square items-center justify-center rounded-md border font-mono text-[0.65rem] transition-colors ${
                  repaired
                    ? "border-accent bg-accent text-[#0b0c0e]"
                    : pass
                      ? "border-accent/40 bg-[var(--accent-soft)] text-accent"
                      : "border-border bg-bg text-faint"
                }`}
              >
                {pass ? "✓" : "✕"}
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-faint">
          {selfCorrect
            ? "Highlighted cell is the query the self-correction loop repaired. Comparison is order-independent against reference SQL; runs are deterministic."
            : "Without self-correction, one additional query fails. Turning the loop on repairs it."}
        </p>
      </div>

      {/* Harness metric catalog */}
      <div>
        <p className="eyebrow">Reusable harness</p>
        <h2 className="mt-2 font-display text-xl font-semibold text-text">
          What the evaluation harness measures
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          The same suite runs as a regression check, so a model or prompt change
          can&apos;t quietly degrade quality.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <MetricGroup title="Retrieval" metrics={evals.harness.retrieval} />
          <MetricGroup title="Generation" metrics={evals.harness.generation} />
        </div>
      </div>
    </div>
  );
}

function BigStat({
  value,
  label,
  sub,
  highlight,
}: {
  value: string;
  label: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-5 ${
        highlight ? "border-accent/40 bg-[var(--accent-soft)]" : "border-border bg-surface"
      }`}
    >
      <div className="font-display text-3xl font-semibold tabular-nums text-text">
        {value}
      </div>
      <div className="mt-1 text-sm text-text">{label}</div>
      <div className="mt-1 font-mono text-xs text-faint">{sub}</div>
    </div>
  );
}

function MetricGroup({
  title,
  metrics,
}: {
  title: string;
  metrics: { name: string; note: string }[];
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <p className="font-mono text-xs uppercase tracking-wider text-accent">
        {title}
      </p>
      <ul className="mt-3 space-y-3">
        {metrics.map((m) => (
          <li key={m.name}>
            <span className="font-display text-sm font-semibold text-text">
              {m.name}
            </span>
            <p className="text-xs leading-relaxed text-muted">{m.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

"use client";

import { useState } from "react";
import { agentFlow } from "@/lib/data";

type Status = "idle" | "running" | "awaiting" | "done";

export default function AgentFlow() {
  const [step, setStep] = useState(-1); // -1 = not started
  const [status, setStatus] = useState<Status>("idle");
  const [log, setLog] = useState<string[]>([]);
  const [restartNote, setRestartNote] = useState(false);
  const [crashed, setCrashed] = useState(false);

  const canCrash = step >= 0 && Boolean(agentFlow[step]?.crashable) && !crashed;
  const atGate = step >= 0 && agentFlow[step]?.gate && status === "awaiting";

  function pushLog(entry: string) {
    setLog((l) => [...l, entry]);
  }

  function advance(from: number) {
    const next = from + 1;
    if (next >= agentFlow.length) {
      setStatus("done");
      return;
    }
    setStep(next);
    const node = agentFlow[next];
    pushLog(node.audit);
    if (node.gate) {
      setStatus("awaiting");
    } else if (next === agentFlow.length - 1) {
      setStatus("done");
    } else {
      setStatus("running");
    }
  }

  function start() {
    setStep(0);
    setLog([agentFlow[0].audit]);
    setStatus("running");
    setRestartNote(false);
  }

  function next() {
    if (status === "done" || atGate) return;
    advance(step);
  }

  function approve() {
    setRestartNote(false);
    pushLog("human approved · resuming");
    advance(step);
  }

  function simulateRestart() {
    setRestartNote(true);
    pushLog("⟳ container restarted · pending approval restored from Postgres");
  }

  function simulateCrash() {
    setCrashed(true);
    setLog((l) => [
      ...l,
      "✕ process killed · ticket written, step not checkpointed",
      "⟳ lease expired · run recovered with the recorded decision",
      "tool: ticket.create → key already used, TICKET-4471 returned",
    ]);
  }

  function reset() {
    setCrashed(false);
    setStep(-1);
    setStatus("idle");
    setLog([]);
    setRestartNote(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
      {/* Flow */}
      <div className="rounded-2xl border border-border bg-surface/50 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          {agentFlow.map((node, i) => {
            const active = i === step;
            const past = i < step || status === "done";
            return (
              <div key={node.label} className="flex items-center">
                <div
                  className={`rounded-lg border px-3 py-2 font-mono text-xs transition-colors ${
                    active
                      ? "border-accent bg-[var(--accent-soft)] text-accent"
                      : past
                        ? "border-border bg-surface text-text"
                        : "border-border text-faint"
                  } ${node.gate ? "border-dashed" : ""}`}
                >
                  {node.gate ? "⚑ " : ""}
                  {node.label}
                </div>
                {i < agentFlow.length - 1 && (
                  <span
                    className={`mx-1 h-px w-4 ${
                      past ? "bg-accent" : "bg-border"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Current step detail */}
        <div className="mt-6 min-h-[7rem] rounded-xl border border-border bg-bg p-5">
          {step === -1 ? (
            <p className="text-sm text-muted">
              A live model of the Agentic Integration Service. Step through a
              real run: Azure OpenAI-routed tool calls, a human approval gate on the
              high-value action, and durable state you can test by restarting
              or killing the run.
            </p>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <span className="font-display font-semibold text-text">
                  {agentFlow[step].label}
                </span>
                {agentFlow[step].tool && (
                  <span className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-[0.7rem] text-accent">
                    {agentFlow[step].tool}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {agentFlow[step].detail}
              </p>

              {atGate && (
                <div className="mt-4 rounded-lg border border-dashed border-accent/50 bg-[var(--accent-soft)] p-4">
                  <p className="font-mono text-xs text-accent">
                    HUMAN-IN-THE-LOOP · action paused
                  </p>
                  {restartNote && (
                    <p className="mt-2 text-xs text-text">
                      Container was restarted - the pending approval was restored
                      from Postgres. Nothing lost.
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      onClick={approve}
                      className="rounded-md bg-accent px-3 py-1.5 font-mono text-xs font-medium text-[#0b0c0e] hover:opacity-90"
                    >
                      Approve
                    </button>
                    <button
                      onClick={simulateRestart}
                      className="rounded-md border border-border px-3 py-1.5 font-mono text-xs text-muted hover:text-text"
                    >
                      Simulate restart
                    </button>
                  </div>
                </div>
              )}

              {agentFlow[step].crashable && (
                <div className="mt-4 rounded-lg border border-dashed border-border p-4">
                  <p className="font-mono text-xs text-accent">
                    CRASH RECOVERY · the hardest moment to fail
                  </p>
                  {canCrash ? (
                    <button
                      onClick={simulateCrash}
                      className="mt-3 rounded-md border border-border px-3 py-1.5 font-mono text-xs text-muted hover:text-text"
                    >
                      Kill the process here
                    </button>
                  ) : (
                    <p className="mt-2 text-xs leading-relaxed text-text">
                      Recovered. The step ran again, but the ticket already
                      existed, so there is still exactly one - and the approver
                      was not asked twice.
                    </p>
                  )}
                </div>
              )}

              {status === "done" && (
                <p className="mt-3 font-mono text-xs text-accent">
                  ✓ run complete - every step is replayable from the audit log
                </p>
              )}
            </>
          )}
        </div>

        {/* Controls */}
        <div className="mt-4 flex flex-wrap gap-2">
          {step === -1 ? (
            <button
              onClick={start}
              className="rounded-lg bg-accent px-4 py-2 font-mono text-sm font-medium text-[#0b0c0e] hover:opacity-90"
            >
              Start run
            </button>
          ) : (
            <>
              <button
                onClick={next}
                disabled={status === "done" || atGate}
                className="rounded-lg bg-accent px-4 py-2 font-mono text-sm font-medium text-[#0b0c0e] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30"
              >
                {atGate ? "Awaiting approval" : "Next step"}
              </button>
              <button
                onClick={reset}
                className="rounded-lg border border-border px-4 py-2 font-mono text-sm text-muted hover:text-text"
              >
                Reset
              </button>
            </>
          )}
        </div>
      </div>

      {/* Audit log */}
      <div className="rounded-2xl border border-border bg-surface p-5">
        <p className="font-mono text-[0.7rem] uppercase tracking-wider text-faint">
          Decision-level audit log
        </p>
        <div className="mt-3 space-y-2">
          {log.length === 0 ? (
            <p className="font-mono text-xs text-faint">- empty -</p>
          ) : (
            log.map((entry, i) => (
              <div
                key={i}
                className="flex gap-2 font-mono text-[0.72rem] leading-relaxed text-muted"
              >
                <span className="text-faint">{String(i + 1).padStart(2, "0")}</span>
                <span>{entry}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

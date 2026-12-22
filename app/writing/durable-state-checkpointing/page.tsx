import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: `Designing durable state for a human-in-the-loop agent - ${site.name}`,
  description:
    "How the Agentic Integration Service survives a container restart mid-approval.",
};

export default function PostPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 pt-16 pb-24">
      <Reveal>
        <p className="eyebrow">Notes · 26 July 2026</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          Designing durable state for a human-in-the-loop agent
        </h1>
      </Reveal>

      <Reveal delay={60}>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted sm:text-base">
          <p>
            A human-in-the-loop agent has one property that&apos;s easy to design
            for on a whiteboard and easy to get wrong in a container: the run
            doesn&apos;t finish in one shot. It does some work, then waits
            sometimes seconds, sometimes however long it takes a person to review
            an approval. In that gap, ordinary infrastructure events happen
            anyway: deploys roll out, containers get rescheduled, processes
            restart. If a run&apos;s state lives only in memory, one of those
            events landing mid-approval doesn&apos;t just slow things down it
            erases the run. The person about to approve it is left approving
            something that, as far as the system is concerned, no longer exists
          </p>

          <h2 className="font-display text-xl font-semibold text-text">
            Why in-memory state isn&apos;t enough
          </h2>
          <p>
            The simplest version of an agent loop keeps everything in a
            single process: which tools have run, what&apos;s pending, what&apos;s
            waiting on a human. It&apos;s a reasonable starting point, and it&apos;s
            exactly the design that falls over first in production, because
            production containers restart for routine reasons autoscaling,
            deploys, failed health checks not just crashes. None of those are
            exceptional events from the platform&apos;s point of view. All of them
            are catastrophic for a run whose only record of being
            &ldquo;awaiting approval&rdquo; lived in a variable that just got
            garbage collected. Worse, this failure mode is silent: nothing
            throws, nothing alerts. The run simply stops existing, and the audit
            trail, if there is one has no record of why.
          </p>

          <h2 className="font-display text-xl font-semibold text-text">
            The design: checkpoint before the gate
          </h2>
          <p>
            The Agentic Integration Service treats the approval gate as a
            durability boundary, not just a control-flow branch. Before a run
            pauses for human approval, its state which tools have already
            run, what the pending action is, and the full audit trail so far
            is checkpointed to Postgres. A restart doesn&apos;t lose the run; it
            just means the next process to pick up that run_id reads the same
            state back and resumes from exactly where it paused, instead of
            re-deriving it or, worse, silently dropping it. The ticketing write
            that follows approval is idempotent for the same reason: a resumed
            run might re-attempt a step it&apos;s not certain completed, and an
            idempotent write means that&apos;s safe rather than a duplicate
            ticket. The audit log is append-only across this whole sequence, so
            the full run including the restart is replayable after the
            fact, not just the happy path.
          </p>

          <h2 className="font-display text-xl font-semibold text-text">
            Where this design still has edges
          </h2>
          <p>
            This pattern solves the specific failure mode it was built for
            single-instance restarts losing in-flight approvals without
            claiming to solve every durability problem an agent could have. Two
            edges worth naming honestly: a single Postgres instance is the
            right amount of durability for this workload&apos;s scale, but it&apos;s
            a ceiling, not a foundation, if the system ever needed multi-region
            failover. And the current design assumes one approver acts on a
            given pending action extending it to support multiple approvers
            racing to act on the same run would need real concurrency control
            at the checkpoint layer, not just at the tool-call layer. Neither
            is a problem today; both are the honest answer to &ldquo;what would
            you change with more scale.&rdquo;
          </p>

          <p className="rounded-xl border border-border bg-surface p-5">
            <span className="font-mono text-xs text-accent">
              Update · December 2026
            </span>
            <br />
            The second edge is now closed. When five approvals arrive at once
            for the same run, one is accepted, the other four get a 409, and
            one ticket is created. Recovery also covers crashes at any of six
            points in a run, not only restarts at the gate.{" "}
            <Link href="/evals" className="text-accent hover:underline">
              See the results
            </Link>
            .
          </p>
        </div>
      </Reveal>
    </article>
  );
}

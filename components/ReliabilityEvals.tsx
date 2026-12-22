import Reveal from "@/components/Reveal";
import { crashMatrix, salesEvals } from "@/lib/data";

export default function ReliabilityEvals() {
  const total = crashMatrix.reduce((n, s) => n + s.cases.length, 0);

  return (
    <>
      <Reveal>
        <section className="mt-20">
          <p className="eyebrow">Agentic Integration Service · crash recovery</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-text sm:text-3xl">
            Killed {total} ways, recovered {total} times
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Each test kills a run at an exact point, restarts the service, and
            lets recovery finish the job. To pass, the run must complete with
            exactly one ticket (none if rejected), and the approver must never
            be asked twice.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {crashMatrix.map((s) => (
              <div
                key={s.scenario}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <h3 className="font-display text-sm font-semibold text-text">
                  {s.scenario}
                </h3>
                <ul className="mt-4 space-y-3">
                  {s.cases.map((c) => (
                    <li key={c.point} className="flex gap-3">
                      <span className="font-mono text-xs text-accent" aria-label="Passed">
                        ✓
                      </span>
                      <div>
                        <p className="text-sm leading-tight text-text">{c.point}</p>
                        <p className="mt-1 text-xs text-muted">{c.path}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-20">
          <p className="eyebrow">Sales Context Intelligence Agent · evidence & safety</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-text sm:text-3xl">
            Every fact needs a source
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            The golden set is 15 synthetic accounts, each built around a known
            trap such as a conflicting close date, a missing budget, or an
            injected instruction. CI replays recorded model responses, so a
            failing gate points to a real change.
          </p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {salesEvals.map((e) => (
              <div
                key={e.label}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <dt className="text-sm text-text">
                  <span className="block font-display text-3xl font-semibold tabular-nums">
                    {e.value}
                  </span>
                  {e.label}
                </dt>
                <dd className="mt-2 text-xs leading-relaxed text-muted">{e.note}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted">
            The four missed attacks were paraphrased, written in German, or
            base64-encoded. That is why the rules are only the first layer: the
            agents that read email have no write access, and a person approves
            every change.
          </p>
        </section>
      </Reveal>
    </>
  );
}

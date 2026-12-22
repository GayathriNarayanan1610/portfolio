import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ResumeActions from "@/components/ResumeActions";
import { site } from "@/lib/config";
import { projects, resume } from "@/lib/data";

export const metadata: Metadata = {
  title: `Resume - ${site.name}`,
  description: `${site.role} resume.`,
};

export default function ResumePage() {
  return (
    <div className="print-page mx-auto max-w-3xl px-6 pt-16 pb-8">
      {/* Header */}
      <Reveal>
        <div className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Resume</p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
              {site.name}
            </h1>
            <p className="mt-1 text-lg text-muted">{site.role}</p>
            {site.availability && (
              <p className="mt-1 font-mono text-xs text-accent">
                {site.location} · {site.availability}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-faint">
              <a href={`mailto:${site.email}`} className="hover:text-accent">
                {site.email}
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                LinkedIn
              </a>
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                github.com/{site.githubUsername}
              </a>
            </div>
          </div>
          <ResumeActions />
        </div>
      </Reveal>

      {/* Summary */}
      <Reveal>
        <Section n="01" title="Summary">
          <p className="text-sm leading-relaxed text-muted">{resume.summary}</p>
        </Section>
      </Reveal>

      {/* Experience */}
      <Reveal>
        <Section n="02" title="Experience">
          <div className="space-y-7">
            {resume.experience.map((job) => (
              <div key={job.role + job.period}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display font-semibold text-text">
                    {job.role}{" "}
                    <span className="font-sans font-normal text-muted">
                      · {job.org}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-faint">
                    {job.period}
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {job.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      </Reveal>

      {/* Projects */}
      <Reveal>
        <Section n="03" title="Selected projects">
          <div className="space-y-6">
            {projects
              .filter((p) => !p.secondary)
              .map((p) => (
                <div key={p.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display font-semibold text-text">
                      {p.title}
                    </h3>
                    <span className="font-mono text-xs text-faint">
                      {p.subtitle}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {p.highlights?.map((h) => (
                      <li
                        key={h}
                        className="flex gap-2.5 text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </Section>
      </Reveal>

      {/* Skills */}
      <Reveal>
        <Section n="04" title="Skills">
          <div className="grid gap-5 sm:grid-cols-2">
            {resume.skills.map((s) => (
              <div key={s.group}>
                <div className="font-mono text-xs uppercase tracking-wider text-accent">
                  {s.group}
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <span
                      key={it}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs text-muted"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      </Reveal>

      {/* Education */}
      <Reveal>
        <Section n="05" title="Education">
          <div className="space-y-4">
            {resume.education.map((ed) => (
              <div
                key={ed.degree}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <div>
                  <h3 className="font-display font-semibold text-text">
                    {ed.degree}
                  </h3>
                  <p className="text-sm text-muted">{ed.org}</p>
                </div>
                <span className="font-mono text-xs text-faint">{ed.period}</span>
              </div>
            ))}
          </div>
        </Section>
      </Reveal>

      {/* Additional */}
      <Reveal>
        <Section n="06" title="Additional">
          <ul className="space-y-1.5">
            {resume.additional.map((a, i) => (
              <li
                key={i}
                className="flex gap-2.5 text-sm leading-relaxed text-muted"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {a}
              </li>
            ))}
          </ul>
        </Section>
      </Reveal>
    </div>
  );
}

function Section({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-border py-8 last:border-0">
      <div className="mb-5 flex items-baseline gap-3">
        <span className="font-mono text-xs text-faint">{n}</span>
        <h2 className="font-display text-lg font-semibold text-text">{title}</h2>
      </div>
      {children}
    </section>
  );
}

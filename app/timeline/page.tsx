import type { Metadata } from "next";
import Timeline from "@/components/Timeline";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: `Timeline — ${site.name}`,
  description: "Roles, research, and milestones over time.",
};

export default function TimelinePage() {
  return (
    <div className="mx-auto max-w-content px-6 pt-16 pb-8">
      <Reveal>
        <p className="eyebrow">Path</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          Timeline
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          How I got here — the roles, the research, and the projects that
          taught me the most, most recent first.
        </p>
      </Reveal>

      <div className="mt-12">
        <Timeline />
      </div>
    </div>
  );
}

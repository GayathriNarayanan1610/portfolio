"use client";

import { site } from "@/lib/config";

export default function ResumeActions() {
  return (
    <div className="no-print flex flex-wrap gap-3">
      {site.links.resumePdf ? (
        <a
          href={site.links.resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-accent px-5 py-2.5 font-mono text-sm font-medium text-[#0b0c0e] transition-opacity hover:opacity-90"
        >
          Download PDF
        </a>
      ) : (
        <button
          onClick={() => window.print()}
          className="rounded-lg bg-accent px-5 py-2.5 font-mono text-sm font-medium text-[#0b0c0e] transition-opacity hover:opacity-90"
        >
          Save as PDF
        </button>
      )}
      <a
        href={`mailto:${site.email}`}
        className="rounded-lg border border-border px-5 py-2.5 font-mono text-sm text-muted transition-colors hover:border-accent/40 hover:text-text"
      >
        Get in touch
      </a>
    </div>
  );
}

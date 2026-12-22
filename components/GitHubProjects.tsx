"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/config";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
};

const langColor: Record<string, string> = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  "Jupyter Notebook": "#DA5B0B",
  C: "#555555",
  "C++": "#f34b7d",
  Rust: "#dea584",
  Go: "#00ADD8",
  Shell: "#89e051",
};

function StarIcon() {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden>
      <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
    </svg>
  );
}

function ForkIcon() {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden>
      <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
    </svg>
  );
}

export default function GitHubProjects({ count = 6 }: { count?: number }) {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${site.githubUsername}/repos?per_page=100&sort=updated`
        );
        if (!res.ok) {
          throw new Error(
            res.status === 403
              ? "GitHub rate limit reached - try again in a bit."
              : `GitHub returned ${res.status}.`
          );
        }
        const data: Repo[] = await res.json();
        if (cancelled) return;

        const pinned = site.pinnedRepos.map((r) => r.toLowerCase());
        const ranked = data
          .filter(
            (r) =>
              !r.fork &&
              (pinned.length === 0 || pinned.includes(r.name.toLowerCase()))
          )
          .sort((a, b) => {
            const ap = pinned.indexOf(a.name.toLowerCase());
            const bp = pinned.indexOf(b.name.toLowerCase());
            if (ap !== -1 || bp !== -1) {
              if (ap === -1) return 1;
              if (bp === -1) return -1;
              return ap - bp;
            }
            return b.stargazers_count - a.stargazers_count;
          })
          .slice(0, count);

        setRepos(ranked);
      } catch (e) {
        if (!cancelled)
          setError(e instanceof Error ? e.message : "Could not load repos.");
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [count]);

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6">
        <p className="text-sm text-muted">{error}</p>
        <a
          href={site.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block font-mono text-xs text-accent hover:underline"
        >
          View all on GitHub →
        </a>
      </div>
    );
  }

  if (!repos) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: Math.min(count, 4) }).map((_, i) => (
          <div
            key={i}
            className="h-40 animate-pulse rounded-xl border border-border bg-surface"
          />
        ))}
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6">
        <p className="text-sm text-muted">
          No public repositories to show yet. Once you push some, they appear
          here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {repos.map((repo) => (
        <a
          key={repo.id}
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-2"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display font-semibold text-text group-hover:text-accent">
              {repo.name}
            </h3>
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              className="mt-1 shrink-0 text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
            {repo.description || "No description provided."}
          </p>
          <div className="mt-4 flex items-center gap-4 font-mono text-xs text-faint">
            {repo.language && (
              <span className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    background: langColor[repo.language] || "#7c93ff",
                  }}
                />
                {repo.language}
              </span>
            )}
            {repo.stargazers_count > 0 && (
              <span className="flex items-center gap-1">
                <StarIcon /> {repo.stargazers_count}
              </span>
            )}
            {repo.forks_count > 0 && (
              <span className="flex items-center gap-1">
                <ForkIcon /> {repo.forks_count}
              </span>
            )}
          </div>
        </a>
      ))}
    </div>
  );
}

import { site } from "@/lib/config";

export default function Footer() {
  const year = new Date().getFullYear();
  const social = [
    { label: "GitHub", href: site.links.github },
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "Email", href: `mailto:${site.email}` },
    site.links.huggingface
      ? { label: "Hugging Face", href: site.links.huggingface }
      : null,
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="mt-32 border-t border-border">
      <div className="mx-auto flex max-w-content flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-faint">
          © {year} {site.name} - built with Next.js
        </p>
        <ul className="flex flex-wrap gap-5">
          {social.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-muted transition-colors hover:text-accent"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

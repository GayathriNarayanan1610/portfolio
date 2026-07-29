"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { site } from "@/lib/config";

const links = [
  { href: "/", label: "Home" },
  { href: "/systems", label: "Systems" },
  { href: "/evals", label: "Evals" },
  { href: "/writing", label: "Writing" },
  { href: "/timeline", label: "Timeline" },
  { href: "/resume", label: "Resume" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-border bg-bg/80 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-display text-sm font-semibold tracking-tight text-text"
        >
          <span className="text-accent">/</span>
          {site.name.replace(/\s+/g, "").toLowerCase()}
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`rounded-md px-3 py-1.5 font-mono text-[0.8rem] transition-colors ${
                    active ? "text-accent" : "text-muted hover:text-text"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <a
          href={`mailto:${site.email}`}
          className="ml-2 hidden items-center rounded-md border border-border px-3 py-1.5 font-mono text-[0.8rem] text-muted transition-colors hover:border-accent/40 hover:text-accent md:inline-flex"
        >
          Get in touch
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-md text-muted hover:text-text md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <div className="space-y-1.5">
            <span
              className={`block h-px w-5 bg-current transition-transform ${
                open ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-current transition-transform ${
                open ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {open && (
        <ul className="border-t border-border bg-bg px-6 py-3 md:hidden">
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`block py-2 font-mono text-sm ${
                    active ? "text-accent" : "text-muted"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
          <li className="mt-2 border-t border-border pt-3">
            <a
              href={`mailto:${site.email}`}
              className="block py-2 font-mono text-sm text-accent"
            >
              Get in touch
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}
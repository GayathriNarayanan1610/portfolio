# ML Portfolio

A clean, dark, developer-focused portfolio for AI/ML work. Built with Next.js
(App Router) + TypeScript + Tailwind CSS.

**Features**

- **Systems** — an interactive agent run with an approval gate and crash
  recovery, plus architecture diagrams.
- **Evals** — accuracy, crash-recovery, and safety results.
- **Timeline** — roles, research, and milestones.
- **Resume** — a print-clean page with one-click Save-as-PDF (or link your own PDF).
- **GitHub Integration** — live-fetches the repos listed in `pinnedRepos`
  (`lib/config.ts`) and shows stars, language, and forks.

---

## 1. Run it locally

You need [Node.js](https://nodejs.org) 18.18+ installed.

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 2. Make it yours

Almost everything lives in two files:

- **`lib/config.ts`** — your name, role, tagline, email, **GitHub username**,
  social links, optional Hugging Face Space URL, optional resume PDF path.
- **`lib/data.ts`** — timeline entries, featured projects, and resume content.

Then optionally:

- The Resume button downloads `public/Gayathri.pdf`. Replace that file to update
  the CV, and keep `lib/data.ts` in step with it. The repo is public, so leave
  out your phone number and address.
- Tweak colors in `app/globals.css` (the `:root` variables) — the accent is
  `--accent`.

## 3. Put it on GitHub

```bash
git init
git add .
git commit -m "My ML portfolio"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## 4. Deploy (auto-deploys on every push)

### Vercel (recommended for Next.js)

1. Go to https://vercel.com and sign in with GitHub.
2. **Add New → Project**, import your repo.
3. Framework preset is detected as **Next.js** — leave defaults, click **Deploy**.
4. Done. Every `git push` to `main` redeploys automatically.

### Netlify

1. Go to https://netlify.com, **Add new site → Import from GitHub**.
2. Build command `next build`, and install the official **Next.js Runtime**
   plugin when prompted (Netlify suggests it automatically).
3. Deploy. Pushes auto-deploy.

### Custom domain

In Vercel/Netlify project settings → **Domains**, add `yourname.dev` and follow
the DNS instructions from your registrar. Free on both hosts.

---

## Notes

- The GitHub API allows ~60 unauthenticated requests/hour per visitor IP. That's
  plenty for a portfolio; the code handles the rate-limit case gracefully.
- Fonts (Space Grotesk, Inter, JetBrains Mono) load from Google Fonts.
- Fully responsive, keyboard-accessible, and respects `prefers-reduced-motion`.

// ─────────────────────────────────────────────────────────────
//  Site identity. Everything here appears across the site.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Gayathri Santhanakrishnan Narayanan",
  role: "AI Engineer - LLM & Agentic Systems",

  // Your positioning, straight from the work you actually ship.
  tagline:
    "I design, build, and deploy production LLM and agentic systems that survive real operating conditions - durable state, human oversight, auditability, and measured quality.",

  // A shorter version for search engines and share previews (~150-160 chars
  // is the sweet spot before Google truncates it). The full tagline above is
  // still what's shown in the hero.
  seoDescription:
    "AI Engineer building production LLM and agentic systems - durable state, human-in-the-loop approval, and measured quality (91.7% eval accuracy).",

  location: "UK · Relocating within Europe",
  // Shown as a small line in the hero and resume. Set to "" to hide.
  availability: "Available Oct 2026 · Open to visa sponsorship",
  email: "gayathrenarayanan@gmail.com",

  // Your live URL. Set this to your Vercel URL or custom domain once deployed
  // (e.g. "https://gayathrinarayanan.dev"). It's used for the social-share
  // preview (LinkedIn/X), the sitemap, and robots.txt - so update it before
  // sharing the link, or the preview image won't resolve.
  url: "https://gayathrisnarayanan.online/",

  // Your GitHub username. The projects section fetches your public repos live.
  githubUsername: "GayathriNarayanan1610",

  // Optional: pin specific repos to the top by exact name (case-insensitive).
  pinnedRepos: [] as string[],

  // Optional: embed a live model/agent demo hosted on Hugging Face Spaces.
  // Paste the full Space URL or leave "" to hide the embed.
  huggingFaceSpace: "",

  links: {
    github: "https://github.com/GayathriNarayanan1610",
    linkedin: "https://linkedin.com/in/gayathrisnarayanan",
    // Drop a resume.pdf into /public and set this to "/resume.pdf",
    // or leave "" to use the browser Print-to-PDF button on the Resume page.
    resumePdf: "/Gayathri.pdf",
    huggingface: "",
    scholar: "",
    twitter: "",
  },
};

export type Site = typeof site;

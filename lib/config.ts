// ─────────────────────────────────────────────────────────────
//  Site identity. Everything here appears across the site.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Gayathri Santhanakrishnan Narayanan",
  role: "Applied AI Engineer - GenAI & Agentic Systems",

  // Your positioning, straight from the work you actually ship.
  tagline:
    "I design, build, and deploy production GenAI and multi-agent systems on Azure and GCP - with crash recovery, human approval, prompt-injection defences, and measured quality.",

  // A shorter version for search engines and share previews (~150-160 chars
  // is the sweet spot before Google truncates it). The full tagline above is
  // still what's shown in the hero.
  seoDescription:
    "Applied AI Engineer building production GenAI and multi-agent systems on Azure and GCP - crash recovery, human approval, and measured quality.",

  location: "Chennai, India · Open to relocation",
  // Shown as a small line in the hero and resume. Set to "" to hide.
  availability: "Open to senior GenAI, agentic & applied AI roles · 15 days' notice · Open to visa sponsorship",
  email: "gayathrenarayanan@gmail.com",

  // Your live URL. Set this to your Vercel URL or custom domain once deployed
  // (e.g. "https://gayathrinarayanan.dev"). It's used for the social-share
  // preview (LinkedIn/X), the sitemap, and robots.txt - so update it before
  // sharing the link, or the preview image won't resolve.
  // No trailing slash: page paths are appended to it in the sitemap.
  url: "https://gayathrisnarayanan.online",

  // Your GitHub username. The projects section fetches your public repos live.
  githubUsername: "GayathriNarayanan1610",

  // The repos to show on the home page, in this order (exact names,
  // case-insensitive). Only these are shown; leave [] to show all public repos.
  pinnedRepos: [
    "sales-context-agent",
    "agentic-integration-service",
    "ai-data-copilot",
    "mcp-tool-connector",
  ] as string[],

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

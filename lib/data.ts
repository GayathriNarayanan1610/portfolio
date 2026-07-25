// ─────────────────────────────────────────────────────────────
//  Your content. Edit freely — add, remove, reorder entries.
//  Numbers here come straight from your resume; keep them honest.
// ─────────────────────────────────────────────────────────────

// ─── Credibility signals (hero strip) ───────────────────────
export const signals: { value: string; label: string }[] = [
  { value: "91.7%", label: "NL→SQL execution accuracy" },
  { value: "8+ yrs", label: "production Python & backend" },
  { value: "Azure", label: "deployed, live, with CI/CD" },
  { value: "Team Lead", label: "led a team of 5 at Accenture" },
];

// ─── Projects ────────────────────────────────────────────────
export type Project = {
  title: string;
  subtitle: string;
  blurb: string;
  tags: string[];
  metric?: string;
  status?: string;
  href: string;
  // Longer detail shown on the Systems page deep-dive.
  highlights?: string[];
};

export const projects: Project[] = [
  {
    title: "Agentic Integration Service",
    subtitle: "LangGraph + Azure",
    metric: "Survives restart",
    status: "Deployed live",
    blurb:
      "A multi-step enterprise agent that gates high-value actions behind human approval, writes idempotently, and keeps durable state that outlives a container restart.",
    tags: ["LangGraph", "Azure", "Postgres", "Human-in-the-loop"],
    href: "/systems",
    highlights: [
      "Orchestrates 3 enterprise tools (CRM lookup, enrichment, ticketing) via LLM-driven routing.",
      "High-value actions gated behind human-in-the-loop approval; idempotent writes; decision-level audit log that replays every step.",
      "State persisted to Postgres so a pending approval survives a full container restart; resilient pooled DB connections.",
      "Containerised and deployed to Azure Container Apps with CI/CD and runtime-injected secrets.",
    ],
  },
  {
    title: "AI Data Copilot",
    subtitle: "NL→SQL · FastAPI",
    metric: "91.7% exec accuracy",
    status: "Deployed & evaluated",
    blurb:
      "Ask a question in plain English, get an answer from the database with read-only guardrails and a self-correction loop that repairs failed queries.",
    tags: ["FastAPI", "NL→SQL", "Guardrails", "Streamlit"],
    href: "/evals",
    highlights: [
      "Evaluated on a reference-SQL golden set with order-independent result comparison.",
      "91.7% execution accuracy (11/12 answerable) and 100% refusal correctness.",
      "Self-correction loop lifted accuracy 83.3% → 91.7%. Deterministic, reproducible runs.",
      "FastAPI + Streamlit, deployed on Azure Container Apps.",
    ],
  },
  {
    title: "RAG/Agent Evaluation Harness",
    subtitle: "Reusable quality platform",
    metric: "Quality, tracked",
    blurb:
      "Scores retrieval and generation on hit-rate, MRR, faithfulness, answer-relevance and refusal-rate inside a regression suite so quality is tracked over time, not assumed.",
    tags: ["Evaluation", "Regression", "Retrieval"],
    href: "/evals",
    highlights: [
      "Retrieval metrics: hit-rate and MRR.",
      "Generation metrics: faithfulness, answer-relevance, refusal-rate.",
      "Runs as a regression suite so model or prompt changes can't silently degrade quality.",
    ],
  },
  {
    title: "MCP Tool Connector",
    subtitle: "FastMCP",
    metric: "Typed contracts",
    blurb:
      "An MCP server exposing Pydantic-validated tool contracts typed, safe interfaces for agent tool use.",
    tags: ["MCP", "FastMCP", "Pydantic"],
    href: "/systems",
    highlights: [
      "Exposes tools over the Model Context Protocol with strict, typed input/output contracts.",
      "Pydantic validation makes agent tool calls safe and predictable.",
    ],
  },
];

// ─── Interactive Agent Flow (Systems page) ───────────────────
// A faithful, click-through model of the Agentic Integration Service.
export type FlowStep = {
  label: string;
  tool?: string;
  detail: string;
  audit: string;
  gate?: boolean;
};

export const agentFlow: FlowStep[] = [
  {
    label: "Intake",
    detail:
      "Request received. Intent parsed and routed by the LLM to the right tool sequence.",
    audit: "request received · intent parsed (LLM routing)",
  },
  {
    label: "CRM lookup",
    tool: "crm.lookup",
    detail: "Resolve the account against the CRM.",
    audit: "tool: crm.lookup → account resolved",
  },
  {
    label: "Enrichment",
    tool: "enrich.contact",
    detail: "Attach firmographic and contact enrichment.",
    audit: "tool: enrich.contact → enrichment attached",
  },
  {
    label: "Approval gate",
    gate: true,
    detail:
      "This is a high-value action, so it pauses for human approval. State is checkpointed to Postgres — a pending approval survives a full container restart.",
    audit: "paused · awaiting human approval (state persisted to Postgres)",
  },
  {
    label: "Ticketing",
    tool: "ticket.create",
    detail: "Create the ticket. The write is idempotent, so a retry is safe.",
    audit: "tool: ticket.create (idempotent) → TICKET-4471 created",
  },
  {
    label: "Complete",
    detail:
      "Run complete. The decision-level audit log records every step and can replay the whole run.",
    audit: "run complete · audit log sealed (replayable)",
  },
];

// ─── Evaluation data (Evals page) ────────────────────────────
export const evals = {
  copilot: {
    withSelfCorrection: 91.7,
    withoutSelfCorrection: 83.3,
    refusalCorrectness: 100,
    answerable: 12,
    passWith: 11, // 11/12 = 91.7%
    passWithout: 10, // 10/12 = 83.3%
  },
  // What the reusable harness measures.
  harness: {
    retrieval: [
      { name: "Hit-rate", note: "Did the right passage make it into the retrieved set?" },
      { name: "MRR", note: "How high did the right passage rank?" },
    ],
    generation: [
      { name: "Faithfulness", note: "Is the answer grounded in the retrieved context?" },
      { name: "Answer-relevance", note: "Does the answer actually address the question?" },
      { name: "Refusal-rate", note: "Does it decline when it should, instead of guessing?" },
    ],
  },
};

// ─── Timeline ────────────────────────────────────────────────
export type TimelineEntry = {
  period: string;
  title: string;
  org: string;
  summary: string;
  tags: string[];
};

export const timeline: TimelineEntry[] = [
  {
    period: "Feb — Apr 2026",
    title: "Machine Learning Intern",
    org: "Severn Trent",
    summary:
      "Applied machine learning in an industry setting alongside the MSc.",
    tags: ["Machine Learning", "Industry"],
  },
  {
    period: "2025 — 2026",
    title: "MSc Artificial Intelligence & Machine Learning",
    org: "University of Birmingham",
    summary:
      "In progress. Foundations plus applied LLM, agentic systems, and evaluation work that feeds directly into the projects on this site.",
    tags: ["LLMs", "Agents", "Evaluation"],
  },
  {
    period: "Dec 2023 — Aug 2025",
    title: "Team Lead, AI Platform Engineering",
    org: "Accenture",
    summary:
      "Led a team of 5 building the platform and services layer that enterprise AI and intelligent-automation workloads ran on — reliability, integration, and observability as the core mandate. Owned delivery end-to-end, mentored engineers, ran reviews, and enforced CI/CD standards.",
    tags: ["Leadership", "Platform", "CI/CD", "Observability"],
  },
  {
    period: "Dec 2020 — Nov 2023",
    title: "Senior Software Engineer",
    org: "Accenture",
    summary:
      "Delivered enterprise integration in Python on Azure: 100+ production integrations and migration of 40+ APIs to Azure Integration Services, handling real-world usage at scale.",
    tags: ["Python", "Azure", "Integrations", "APIs"],
  },
  {
    period: "Jun 2018 — Nov 2020",
    title: "Analyst",
    org: "Accenture",
    summary:
      "Built and supported backend integration services and APIs in enterprise environments, with a focus on reliability and testability.",
    tags: ["Backend", "Reliability", "Testing"],
  },
  {
    period: "Nov 2016 — May 2018",
    title: "Associate Software Engineer",
    org: "Accenture",
    summary: "Delivered backend software components within larger enterprise systems.",
    tags: ["Backend", "Enterprise"],
  },
  {
    period: "2012 — 2016",
    title: "BE, Electrical & Electronics Engineering",
    org: "Anna University",
    summary: "Bachelor of Engineering.",
    tags: ["Engineering"],
  },
];

// ─── Resume content ──────────────────────────────────────────
export const resume = {
  summary:
    "AI Engineer who builds production LLM and agentic systems that survive real operating conditions — durable state, human oversight, auditability, and measured quality. 8+ years of professional Python and enterprise software engineering at Accenture, rising to Team Lead. MSc Artificial Intelligence & Machine Learning, University of Birmingham.",

  experience: [
    {
      role: "Team Lead, AI Platform Engineering",
      org: "Accenture",
      period: "Dec 2023 — Aug 2025",
      points: [
        "Led a team of 5 building the platform and services layer that enterprise AI and intelligent-automation workloads ran on, with reliability, integration, and observability as the core mandate.",
        "Owned delivery end-to-end across business stakeholders and engineering; mentored engineers, ran code reviews, and enforced CI/CD standards.",
      ],
    },
    {
      role: "Senior Software Engineer",
      org: "Accenture",
      period: "Dec 2020 — Nov 2023",
      points: [
        "Delivered enterprise integration in Python on Azure: 100+ production integrations and migration of 40+ APIs to Azure Integration Services.",
        "Partnered directly with clients to translate requirements into reliable, maintainable backend services.",
      ],
    },
    {
      role: "Analyst",
      org: "Accenture",
      period: "Jun 2018 — Nov 2020",
      points: [
        "Built and supported backend integration services and APIs in enterprise environments, with a focus on reliability and testability.",
      ],
    },
    {
      role: "Associate Software Engineer",
      org: "Accenture",
      period: "Nov 2016 — May 2018",
      points: ["Delivered backend software components within larger enterprise systems."],
    },
  ],

  skills: [
    {
      group: "Agentic systems",
      items: [
        "LangGraph",
        "LangChain",
        "Tool / function calling",
        "Human-in-the-loop",
        "MCP (FastMCP)",
        "State management",
        "Idempotency",
      ],
    },
    {
      group: "Evaluation & reliability",
      items: [
        "Execution-accuracy eval",
        "Refusal eval",
        "Faithfulness / hit-rate / MRR",
        "Deterministic test suites",
        "Regression testing",
      ],
    },
    {
      group: "Python & backend",
      items: [
        "Python 3.x (asyncio, typing)",
        "FastAPI",
        "Pydantic",
        "REST APIs",
        "OO / modular design",
        "Postgres",
      ],
    },
    {
      group: "Cloud & delivery",
      items: [
        "Azure Container Apps",
        "Azure Container Registry",
        "Azure OpenAI",
        "Docker",
        "CI/CD",
        "Secret management",
      ],
    },
    {
      group: "Enterprise integration",
      items: [
        "100+ production integrations",
        "40+ API migrations",
        "Azure Integration Services",
        "Auditable workflows",
      ],
    },
  ],

  education: [
    {
      degree: "MSc Artificial Intelligence & Machine Learning",
      org: "University of Birmingham",
      period: "2025 — 2026 (in progress)",
    },
    {
      degree: "BE, Electrical & Electronics Engineering",
      org: "Anna University",
      period: "2012 — 2016",
    },
  ],

  additional: [
    "2nd place, Healthcare AI Hackathon",
    "Machine Learning internship, Severn Trent (Feb — Apr 2026)",
  ],
};

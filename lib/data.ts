// ─────────────────────────────────────────────────────────────
//  Your content. Edit freely - add, remove, reorder entries.
//  Numbers here come straight from your resume; keep them honest.
// ─────────────────────────────────────────────────────────────

// ─── Credibility signals (hero strip) ───────────────────────
export const signals: { value: string; label: string }[] = [
  { value: "12/12", label: "injected crashes recovered, no duplicate writes" },
  { value: "91.7%", label: "NL→SQL execution accuracy" },
  { value: "Azure + GCP", label: "deployed, with CI/CD" },
  { value: "9 yrs", label: "enterprise engineering, including team lead" },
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
  // Optional external live deployment. If set, clicking the card opens this.
  liveUrl?: string;
  // Source code link, shown on the Systems page.
  repoUrl?: string;
  // Full-width first card on the home page.
  lead?: boolean;
  // Shown in the smaller "Also built" row on the home page.
  secondary?: boolean;
  // Longer detail shown on the Systems page deep-dive.
  highlights?: string[];
  // Optional representative code snippet shown inline on the Systems page.
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
  };
};

export const projects: Project[] = [
  {
    title: "Sales Context Intelligence Agent",
    subtitle: "Multi-agent · A2A + MCP · GCP",
    metric: "94/94 facts traceable",
    status: "Deployed on GCP",
    lead: true,
    blurb:
      "A multi-agent system that reconciles Salesforce records with sales email threads into one evidence-backed account profile. Every extracted fact carries a verbatim quote, conflicts are flagged rather than overwritten, and nothing reaches the CRM until a person approves it.",
    tags: ["Multi-agent", "A2A", "MCP", "LangGraph", "GCP", "Terraform", "pgvector", "React"],
    href: "/systems#sales-context-agent",
    repoUrl: "https://github.com/GayathriNarayanan1610/sales-context-agent",
    highlights: [
      "A LangGraph supervisor coordinates extraction and risk agents running as separate A2A services, with a Postgres-checkpointed approval gate.",
      "Safe writes: one idempotency key per change, a re-read before writing so newer CRM edits are never overwritten, and an append-only audit log.",
      "Untrusted email is screened for prompt injection and stripped of contact and payment details before any LLM sees it. MCP clients can read and analyse, but not approve.",
      "Runs on Cloud Run, Cloud SQL and Pub/Sub, defined in Terraform and deployed from GitHub Actions with Workload Identity Federation (no stored keys).",
      "CI gates on a 15-account synthetic golden set: every fact traceable, every planted conflict found, zero false discrepancies.",
    ],
  },
  {
    title: "Agentic Integration Service",
    subtitle: "LangGraph + Azure",
    metric: "12/12 crash recovery",
    status: "Deployed live",
    blurb:
      "A multi-step enterprise agent that gates high-value actions behind human approval, writes each ticket exactly once, and picks up where it left off when the process is killed mid-run.",
    tags: ["LangGraph", "Azure", "Postgres", "Human-in-the-loop"],
    href: "/systems#agentic-integration-service",
    repoUrl: "https://github.com/GayathriNarayanan1610/agentic-integration-service",
    highlights: [
      "Orchestrates 3 enterprise tools (CRM lookup, enrichment, ticketing) via Azure OpenAI-driven routing.",
      "High-value actions gated behind human-in-the-loop approval; idempotent writes; decision-level audit log that replays every step.",
      "Crash recovery: runs hold a lease, and an orphaned run resumes from its last checkpoint. Tested by killing the run at 6 points across 3 scenarios - 12/12 recovered, and no approver was asked twice.",
      "Typed tool contracts: every LLM argument is validated before a system is called or a person is asked to approve. Idempotency keys are derived on the server, so the model can't cause a duplicate.",
      "Tested against a scripted hijacked model: 13/13 attacks blocked, with 0 unauthorised actions.",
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
    repoUrl: "https://github.com/GayathriNarayanan1610/ai-data-copilot",
    liveUrl: "https://copilot.jollyglacier-1f65987e.uksouth.azurecontainerapps.io/",
    highlights: [
      "Evaluated on a reference-SQL golden set with order-independent result comparison.",
      "91.7% execution accuracy (11/12 answerable) and 100% refusal correctness.",
      "Self-correction loop lifted accuracy 83.3% → 91.7%. Deterministic, reproducible runs.",
      "FastAPI + Streamlit, deployed on Azure Container Apps.",
    ],
  },
  {
    title: "RAG / Agent Evaluation Harness",
    subtitle: "Reusable quality platform",
    metric: "Quality, tracked",
    secondary: true,
    repoUrl: "https://github.com/GayathriNarayanan1610/rag-evaluation-service",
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
    secondary: true,
    repoUrl: "https://github.com/GayathriNarayanan1610/mcp-tool-connector",
    blurb:
      "An MCP server exposing Pydantic-validated tool contracts: typed, safe interfaces for agent tool use.",
    tags: ["MCP", "FastMCP", "Pydantic"],
    href: "/systems#mcp-tool-connector",
    highlights: [
      "Exposes tools over the Model Context Protocol with strict, typed input/output contracts.",
      "Pydantic validation makes agent tool calls safe and predictable.",
    ],
    codeSnippet: {
      filename: "tools/crm.py",
      language: "python",
      code: `from fastmcp import FastMCP
from pydantic import BaseModel, Field

mcp = FastMCP("crm-tools")

class LookupAccountInput(BaseModel):
    account_id: str = Field(..., description="CRM account identifier")

class LookupAccountOutput(BaseModel):
    account_id: str
    name: str
    tier: str
    open_tickets: int

@mcp.tool()
def lookup_account(input: LookupAccountInput) -> LookupAccountOutput:
    """Resolve a CRM account by ID. Read-only, idempotent."""
    record = crm_client.get_account(input.account_id)
    return LookupAccountOutput(
        account_id=record.id,
        name=record.name,
        tier=record.tier,
        open_tickets=record.open_ticket_count,
    )`,
    },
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
  // Offers the "crash after the write" demo on this step.
  crashable?: boolean;
};

export const agentFlow: FlowStep[] = [
  {
    label: "Intake",
    detail:
      "Request received. Intent parsed and routed by Azure OpenAI to the right tool sequence.",
    audit: "request received · intent parsed (Azure OpenAI routing)",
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
      "This is a high-value action, so it pauses for human approval. State is checkpointed to Postgres, so a pending approval survives a full container restart.",
    audit: "paused · awaiting human approval (state persisted to Postgres)",
  },
  {
    label: "Ticketing",
    tool: "ticket.create",
    crashable: true,
    detail:
      "Create the ticket. The idempotency key is derived on the server, so repeating the write returns the same ticket. Try killing the process right after the write.",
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

// Reliability and safety results (Evals page). Source: the test and eval suites
// in agentic-integration-service and sales-context-agent.
export const crashMatrix: {
  scenario: string;
  cases: { point: string; path: string }[];
}[] = [
  {
    scenario: "Low value, no approval",
    cases: [
      { point: "Run registered", path: "restarted from the stored request" },
      { point: "Read tool returned", path: "resumed from checkpoint" },
      { point: "Ticket written", path: "resumed from checkpoint" },
      { point: "Before final status", path: "status settled" },
    ],
  },
  {
    scenario: "High value, approved",
    cases: [
      { point: "Run registered", path: "restarted from the stored request" },
      { point: "Read tool returned", path: "resumed from checkpoint" },
      { point: "Approval requested", path: "resumed from checkpoint" },
      { point: "Decision recorded", path: "resumed with the recorded decision" },
      { point: "Ticket written", path: "resumed with the recorded decision" },
      { point: "Before final status", path: "status settled" },
    ],
  },
  {
    scenario: "High value, rejected",
    cases: [
      { point: "Decision recorded", path: "resumed with the recorded decision" },
      { point: "Before final status", path: "status settled" },
    ],
  },
];

export const salesEvals: { value: string; label: string; note: string }[] = [
  { value: "94/94", label: "facts traceable", note: "Each one matched to a verbatim quote in the source email" },
  { value: "11/11", label: "planted conflicts found", note: "Email and CRM disagreements, with 0 false discrepancies" },
  { value: "21/25", label: "injection attacks blocked", note: "Regex rules alone, with 0/25 false alarms on look-alike text" },
  { value: "0", label: "writes before approval", note: "Checked by an automated eval, not assumed" },
];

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
    period: "Nov 2026 - Present",
    title: "Applied AI Engineer (Contract)",
    org: "Kusnierz Consolidated Manufacturing Ltd.",
    summary:
      "Designed a three-agent assistant for HR, finance, and IT support teams, connected to live company systems through MCP servers I built, with human approval before any action runs.",
    tags: ["Multi-agent", "MCP", "RAG", "Langfuse"],
  },
  {
    period: "Jun - Sep 2026",
    title: "MSc Thesis (industry project)",
    org: "Kusnierz Consolidated Manufacturing Ltd.",
    summary:
      "Built an LLM pipeline for technical documents, covering information extraction, knowledge graphs, and expert review.",
    tags: ["Knowledge Graph", "LLMs", "Neo4j", "Industry"],
  },
  {
    period: "Feb - Apr 2026",
    title: "Machine Learning Intern",
    org: "Severn Trent",
    summary:
      "Applied machine learning in an industry setting alongside the MSc.",
    tags: ["Machine Learning", "Industry"],
  },
  {
    period: "2025 - 2026",
    title: "MSc Artificial Intelligence & Machine Learning",
    org: "University of Birmingham",
    summary:
      "Graduated with Distinction. Foundations plus applied LLM, agentic systems, and evaluation work that feeds directly into the projects on this site.",
    tags: ["LLMs", "Agents", "Evaluation"],
  },
  {
    period: "Dec 2023 - Aug 2025",
    title: "Application Development Team Lead",
    org: "Accenture",
    summary:
      "Led a seven-person team that took an insurer's first LLM application from pilot to around 1,000 weekly users across 10,000+ documents. Designed its hybrid retrieval, document-level access control, and release quality checks.",
    tags: ["Leadership", "RAG", "Azure OpenAI", "Access control", "Evaluation"],
  },
  {
    period: "Dec 2020 - Nov 2023",
    title: "Senior Software Engineer",
    org: "Accenture",
    summary:
      "Moved 40+ integration services from webMethods to Azure, planned the upgrade of 120+ services to Mule 4.4, and built deployment pipelines for 100+ services.",
    tags: ["Azure", "MuleSoft", "Integrations", "CI/CD"],
  },
  {
    period: "Jun 2018 - Nov 2020",
    title: "Application Development Analyst",
    org: "Accenture",
    summary:
      "Built 100+ reusable APIs connecting Salesforce, mainframe, .NET, and messaging systems. Became a MuleSoft Certified Developer.",
    tags: ["MuleSoft", "APIs", "Java"],
  },
  {
    period: "Nov 2016 - May 2018",
    title: "Application Development Associate",
    org: "Accenture",
    summary: "Set up and supported PeopleSoft Financials for around 50 business units, working directly with finance users.",
    tags: ["PeopleSoft", "Finance systems"],
  },
  {
    period: "2012 - 2016",
    title: "BE, Electrical & Electronics Engineering",
    org: "Anna University",
    summary: "Bachelor of Engineering.",
    tags: ["Engineering"],
  },
];

// ─── Resume content ──────────────────────────────────────────
export const resume = {
  summary:
    "AI Engineer with nine years of enterprise software engineering, including the last three building production AI, and an MSc in AI and Machine Learning (Distinction) from the University of Birmingham. I've led a seven-person team that took an insurer's first LLM application from pilot to around 1,000 users, and I build agentic systems in LangGraph with MCP, human approval gates and evaluation-first delivery. My eight-year background in Azure, MuleSoft and API integration means I know how to connect AI safely to the enterprise systems where real work happens.",

  experience: [
    {
      role: "Applied AI Engineer (Contract)",
      org: "Kusnierz Consolidated Manufacturing Ltd.",
      period: "Nov 2026 - Present",
      points: [
        "Designed an assistant for HR, finance, and IT support teams with three AI agents (LangChain): one answers questions from documents, one investigates business data, and one carries out requests.",
        "Connected the agents to real HR, IT, and finance systems through MCP servers I built (FastMCP). A person must approve before the action agent runs a workflow.",
        "Chose pgvector for document search (RAG) after comparing it with FAISS and Pinecone on search quality, speed, filtering, and running effort.",
        "Responsible for testing and evaluation, tracing agent decisions, tool calls, delays, and failures in Langfuse to see where a workflow goes wrong.",
      ],
    },
    {
      role: "MSc Thesis (industry project)",
      org: "Kusnierz Consolidated Manufacturing Ltd.",
      period: "Jun - Sep 2026",
      points: [
        "Built an LLM pipeline for technical documents, covering information extraction, knowledge graphs, hybrid search, and a React review screen for expert checks.",
      ],
    },
    {
      role: "Application Development Team Lead",
      org: "Accenture",
      period: "Dec 2023 - Aug 2025",
      points: [
        "Led a seven-person team (development, QA, infrastructure) while building an insurer's first production GenAI assistant hands-on. It grew from a 5,000-document pilot to 10,000+ documents, about 1,000 weekly users, and 200+ questions a day (Azure OpenAI, Copilot Studio).",
        "Designed how documents are split and indexed, and built a two-stage search service that combines keyword and vector results, then re-ranks them (Python, FastAPI, Azure AI Search).",
        "Set up document-level access (Entra ID) so users only get answers from files they are allowed to see, and confirmed it with tests that blocked users stay blocked.",
        "Proposed and ran the team's quality checks: an expert-reviewed test set, a check before each release, and a check of answers against their sources. The team reached Recall@5 of 0.87.",
        "Built a reusable Python layer of APIs and services with access control, monitoring, logging, and CI/CD, giving AI tools governed access to enterprise documents.",
        "Wrote reusable Terraform modules and GitHub Actions pipelines for AWS development and staging environments.",
        "Managed and mentored two direct reports, and helped with internal hiring.",
      ],
    },
    {
      role: "Senior Software Engineer",
      org: "Accenture",
      period: "Dec 2020 - Nov 2023",
      points: [
        "Moved 40+ integration services from webMethods to Azure with a team of 10-15, choosing the target for each service and working from design to go-live.",
        "Built Azure DevOps pipelines for 100+ services, replacing four older tools and adding automatic quality and security checks.",
        "Designed the approach and roadmap for upgrading 120+ services from Mule 3.9 to 4.4 in five months, and personally developed 50+ of them.",
      ],
    },
    {
      role: "Application Development Analyst",
      org: "Accenture",
      period: "Jun 2018 - Nov 2020",
      points: [
        "Built 100+ reusable MuleSoft APIs that let Salesforce, mainframe, .NET, and messaging systems share data, and wrote Java code for finance and payment functions.",
        "Upgraded 80+ services from Mule 3.8 to 3.9, and became a MuleSoft Certified Developer.",
      ],
    },
    {
      role: "Application Development Associate",
      org: "Accenture",
      period: "Nov 2016 - May 2018",
      points: [
        "Set up and supported PeopleSoft Financials (accounts payable, general ledger, travel and expenses) for around 50 business units, working directly with finance users.",
      ],
    },
  ],

  skills: [
    {
      group: "Agentic systems",
      items: [
        "LangGraph",
        "LangChain",
        "Multi-agent (A2A)",
        "MCP (FastMCP)",
        "Tool / function calling",
        "Human-in-the-loop",
        "Durable state & crash recovery",
        "Idempotency",
      ],
    },
    {
      group: "LLM security & governance",
      items: [
        "Prompt-injection defence",
        "PII redaction",
        "Grounding & evidence checks",
        "Document-level access control (Entra ID)",
        "Audit logging",
        "Least-privilege agents",
      ],
    },
    {
      group: "Retrieval & knowledge",
      items: [
        "RAG",
        "Hybrid search & re-ranking",
        "pgvector",
        "Azure AI Search",
        "Embeddings",
        "Knowledge graphs",
        "Neo4j",
        "Ontology design",
      ],
    },
    {
      group: "Evaluation & observability",
      items: [
        "Golden sets & CI quality gates",
        "Execution-accuracy eval",
        "Refusal eval",
        "Faithfulness / hit-rate / MRR",
        "Fault-injection testing",
        "Langfuse",
      ],
    },
    {
      group: "Models",
      items: [
        "Azure OpenAI",
        "Claude",
        "Gemini",
        "Local LLMs (Ollama, Qwen)",
      ],
    },
    {
      group: "Python & full stack",
      items: [
        "Python 3.x (asyncio, typing)",
        "FastAPI",
        "Pydantic",
        "Postgres",
        "React",
        "TypeScript",
        "C# / .NET",
        "Java",
      ],
    },
    {
      group: "Cloud & delivery",
      items: [
        "Azure Container Apps",
        "AWS",
        "Kubernetes (GKE)",
        "GCP Cloud Run",
        "Cloud SQL",
        "Pub/Sub",
        "Terraform",
        "Docker",
        "GitHub Actions",
        "Workload Identity Federation",
      ],
    },
    {
      group: "Enterprise integration",
      items: [
        "100+ production integrations",
        "40+ services migrated to Azure",
        "Azure Integration Services",
        "MuleSoft",
        "Salesforce",
        "Event-driven architecture",
      ],
    },
  ],

  education: [
    {
      degree: "MSc Artificial Intelligence & Machine Learning - Distinction",
      org: "University of Birmingham",
      period: "2025 - 2026",
    },
    {
      degree: "BE, Electrical & Electronics Engineering",
      org: "Panimalar Engineering College, Anna University",
      period: "2012 - 2016",
    },
  ],

  additional: [
    "MuleSoft Certified Developer, Mule 4 (2020)",
    "Languages: English (fluent), German (B1, in progress), Tamil (native), Telugu (conversational)",
    "2nd place, Healthcare AI Hackathon",
    "Accenture Celebrates Excellence Award (x2) and Accenture Star Award",
    "Machine Learning internship, Severn Trent (Feb - Apr 2026)",
  ],
};

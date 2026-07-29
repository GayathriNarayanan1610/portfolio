// ─────────────────────────────────────────────────────────────
//  Your content. Edit freely - add, remove, reorder entries.
//  Numbers here come straight from your resume; keep them honest.
// ─────────────────────────────────────────────────────────────

// ─── Credibility signals (hero strip) ───────────────────────
export const signals: { value: string; label: string }[] = [
  { value: "91.7%", label: "NL→SQL execution accuracy" },
  { value: "8+ yrs", label: "production Python & Azure Integration" },
  { value: "Azure", label: "deployed, live, with CI/CD" },
  { value: "Team Lead", label: "led a team of software engineers at Accenture" },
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
    title: "Agentic Integration Service",
    subtitle: "LangGraph + Azure",
    metric: "Survives restart",
    status: "Deployed live",
    blurb:
      "A multi-step enterprise agent that gates high-value actions behind human approval, writes idempotently, and keeps durable state that outlives a container restart.",
    tags: ["LangGraph", "Azure", "Postgres", "Human-in-the-loop"],
    href: "/systems",
    highlights: [
      "Orchestrates 3 enterprise tools (CRM lookup, enrichment, ticketing) via Azure OpenAI-driven routing.",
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
      "This is a high-value action, so it pauses for human approval. State is checkpointed to Postgres a pending approval survives a full container restart.",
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
    period: "Jun 2026 - Current",
    title: "AI Engineer Intern",
    org: "Kusnierz Consolidated Manufacturing Ltd.",
    summary:
      "Building an LLM pipeline that constructs a knowledge graph of claims, assumptions, and evidence from technical documents, with a confidentiality-aware router that keeps sensitive documents on a local LLM (Ollama/Qwen) while sending non-sensitive ones to a cloud model (Gemini).",      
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
      "In progress. Foundations plus applied LLM, agentic systems, and evaluation work that feeds directly into the projects on this site.",
    tags: ["LLMs", "Agents", "Evaluation"],
  },
  {
    period: "Dec 2023 - Aug 2025",
    title: "Application Development Team Lead",
    org: "Accenture",
    summary:
      "Led a team of software engineers, building the platform and services layer that enterprise AI and intelligent-automation workloads ran on reliability, integration, and observability as the core mandate. Owned delivery end-to-end, mentored engineers, ran reviews, and enforced CI/CD standards.",
    tags: ["Leadership", "Platform", "CI/CD", "Observability"],
  },
  {
    period: "Dec 2020 - Nov 2023",
    title: "Senior Software Engineer",
    org: "Accenture",
    summary:
      "Delivered enterprise integration in Python on Azure: 100+ production integrations and migration of 40+ APIs to Azure Integration Services, handling real-world usage at scale.",
    tags: ["Python", "Azure", "Integrations", "APIs"],
  },
  {
    period: "Jun 2018 - Nov 2020",
    title: "Analyst",
    org: "Accenture",
    summary:
      "Built and supported backend integration services and APIs in enterprise environments, with a focus on reliability and testability.",
    tags: ["Backend", "Reliability", "Testing"],
  },
  {
    period: "Nov 2016 - May 2018",
    title: "Associate Software Engineer",
    org: "Accenture",
    summary: "Delivered backend software components within larger enterprise systems.",
    tags: ["Backend", "Enterprise"],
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
    "AI Engineer and technical lead with 8+ years of enterprise software engineering, including 3+ years building the production platforms and services that AI and intelligent-automation workflows run on. Currently completing an MSc in Artificial Intelligence and Machine Learning at the University of Birmingham. Designs, builds, and deploys AI applications end-to-end, LLM agents with tool calling and orchestration (LangGraph), retrieval systems with evaluation harnesses, and guardrailed copilots shipped as secure, containerised services running live on Microsoft Azure. Strong background in enterprise integration, cloud-native architecture, and leading engineering teams, with a focus on making AI reliable, governed, and cost-aware in production.",

  experience: [
    {
      role: "AI Engineer Intern",
      org: "Kusnierz Consolidated Manufacturing Ltd.",
      period: "Dec 2023 - Aug 2025",
      points: [
        "Building an LLM pipeline that constructs a knowledge graph of claims, assumptions, and evidence from technical documents, with a confidentiality-aware router that keeps sensitive documents on a local LLM (Qwen) while sending non-sensitive ones to a cloud model (Gemini).",
        "Extracting and linking claims to supporting/contradicting evidence (retrieval + NLI) and storing them in a SQLite/graph evidence map with per-claim status (proven/assumed/contradicted/missing).",
        "Developing an evaluation harness measuring extraction precision/recall/F1 against a human-labelled gold set, plus systems-correctness checks including a verifiable routing-safety guarantee (no confidential document ever reaches the cloud).",        
      ],
    },
    {
      role: "Team Lead",
      org: "Accenture",
      period: "Dec 2023 - Aug 2025",
      points: [
        "Built the platform layer for enterprise AI reusable Python APIs and secure backend services enabling AI workflows, orchestration, and data access across multiple enterprise systems.",
        "Led the migration of 40+ APIs to Azure Integration Services, replacing ageing integration layers that were constraining scale improving performance and reliability across connected systems.",
        "Shipped production cloud services with authentication, monitoring, logging, CI/CD, and governance controls, meeting the security and audit requirements of regulated clients in finance, healthcare, and utilities.",
        "Partnered with solution architects and business stakeholders to identify AI-automation opportunities and turn ambiguous requirements into technical designs that shipped.",
        "Led and mentored a team of software engineers, setting engineering standards through code reviews and knowledge sharing.",
      ],
    },
    {
      role: "Senior Software Engineer",
      org: "Accenture",
      period: "Dec 2020 - Nov 2023",
      points: [
        "Built the secure backend services and data pipelines underpinning intelligent-automation initiatives, the platform layer those workflows ran on.",
        "Architected API-led integrations across Azure and MuleSoft (100+ over tenure), connecting enterprise systems, including Salesforce, PeopleSoft, and mainframe, that previously depended on manual data transfer.",
        "Designed event-driven architectures on Azure (Service Bus, Logic Apps, Functions), replacing batch processes with real-time, high-throughput data flows.",
        "Built CI/CD pipelines (Azure DevOps, Jenkins, Maven) with automated testing, code review, and containerised deployment; ran performance benchmarking and load testing to keep services available under peak load.",
      ],
    },
    {
      role: "Application Development Analyst",
      org: "Accenture",
      period: "Jun 2018 - Nov 2020",
      points: [
        "Developed API-led integrations (REST and SOAP) on the MuleSoft Anypoint Platform for a global insurance client (QBE), connecting enterprise systems including Salesforce, PeopleSoft, and mainframe applications via JMS/Active MQ messaging; supported and debugged production integrations affecting live business data flows.",
      ],
    },
    {
      role: "Application Development Associate",
      org: "Accenture",
      period: "Nov 2016 - May 2018",
      points: ["Built and tested enterprise integration components on MuleSoft, and carried out major version migrations (Mule 3.8 through 4.4), replacing deprecated components working to client delivery standards"],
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
      period: "2025 - 2026 (in progress)",
    },
    {
      degree: "BE, Electrical & Electronics Engineering",
      org: "Panimalar Engineering College, Anna University",
      period: "2012 - 2016",
    },
  ],

  additional: [
    "2nd place, Healthcare AI Hackathon",
    "Machine Learning internship, Severn Trent (Feb - Apr 2026)",
  ],
};

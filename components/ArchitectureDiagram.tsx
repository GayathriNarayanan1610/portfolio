export default function ArchitectureDiagram() {
  return (
    <div className="rounded-2xl border border-border bg-surface/50 p-5 sm:p-6">
      <svg
        viewBox="0 0 900 440"
        className="w-full"
        role="img"
        aria-label="Architecture diagram of the Agentic Integration Service: a client sends requests into a LangGraph orchestrator running on Azure Container Apps, which calls Azure OpenAI for routing decisions, dispatches to a tool registry, pauses at a human-in-the-loop gate, and persists state and an audit log to Postgres. A CI/CD pipeline deploys into the container boundary."
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" className="fill-faint" />
          </marker>
        </defs>

        {/* Deployment boundary */}
        <rect
          x="180"
          y="40"
          width="270"
          height="345"
          rx="14"
          className="fill-none stroke-border"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <text x="200" y="64" className="fill-accent font-mono text-[11px] uppercase tracking-wider">
          Azure Container Apps
        </text>

        {/* Client */}
        <rect x="20" y="75" width="130" height="55" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="85" y="107" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Client
        </text>

        {/* Orchestrator */}
        <rect x="205" y="75" width="220" height="55" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="315" y="98" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          LangGraph
        </text>
        <text x="315" y="116" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Orchestrator
        </text>

        {/* Tool Registry */}
        <rect x="205" y="155" width="220" height="70" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="315" y="178" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Tool Registry
        </text>
        <text x="315" y="197" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          CRM lookup · Enrichment · Ticketing
        </text>

        {/* HITL Gate */}
        <rect
          x="205"
          y="250"
          width="220"
          height="55"
          rx="10"
          className="fill-[var(--accent-soft)] stroke-accent"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <text x="315" y="273" textAnchor="middle" className="fill-accent font-display text-[13px] font-semibold">
          Human-in-the-Loop
        </text>
        <text x="315" y="291" textAnchor="middle" className="fill-accent font-display text-[13px] font-semibold">
          Approval Gate
        </text>

        {/* Azure OpenAI */}
        <rect x="530" y="75" width="160" height="55" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="610" y="98" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Azure OpenAI
        </text>
        <text x="610" y="116" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          routing decisions
        </text>

        {/* Postgres */}
        <rect x="530" y="250" width="160" height="55" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="610" y="273" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Postgres
        </text>
        <text x="610" y="291" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          state + audit log
        </text>

        {/* CI/CD lane */}
        <rect x="20" y="390" width="100" height="42" rx="8" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="70" y="415" textAnchor="middle" className="fill-muted font-mono text-[11px]">
          CI/CD
        </text>
        <rect x="150" y="390" width="150" height="42" rx="8" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="225" y="415" textAnchor="middle" className="fill-muted font-mono text-[11px]">
          Container Registry
        </text>

        {/* Arrows */}
        <line x1="150" y1="102" x2="200" y2="102" className="stroke-faint" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <line x1="425" y1="102" x2="525" y2="102" className="stroke-faint" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <line x1="315" y1="130" x2="315" y2="150" className="stroke-faint" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <line x1="315" y1="225" x2="315" y2="245" className="stroke-faint" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <line x1="425" y1="277" x2="525" y2="277" className="stroke-faint" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <line x1="225" y1="388" x2="270" y2="386" className="stroke-faint" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <line x1="120" y1="411" x2="145" y2="411" className="stroke-faint" strokeWidth="1.5" markerEnd="url(#arrow)" />

        <text x="70" y="382" textAnchor="middle" className="fill-faint font-mono text-[9px]">
          deploy
        </text>
      </svg>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-bg p-4">
          <p className="font-mono text-[0.7rem] uppercase tracking-wider text-faint">
            Persisted run state
          </p>
          <pre className="mt-2 overflow-x-auto font-mono text-[0.78rem] leading-relaxed text-muted">
{`RunState {
  run_id: string
  status: "running" |
    "awaiting_approval" |
    "completed" | "failed"
  tool_calls: ToolCall[]
  pending_action?: Action
  checkpoint_at: timestamp
  lease_expires_at: timestamp
  audit_log: AuditEntry[]
}`}
          </pre>
        </div>
        <div className="rounded-xl border border-border bg-bg p-4">
          <p className="font-mono text-[0.7rem] uppercase tracking-wider text-faint">
            Why this shape
          </p>
          <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
            <li>
              <span className="text-accent">status</span> lets a resumed run
              pick up exactly where it paused, instead of restarting from
              scratch.
            </li>
            <li>
              <span className="text-accent">checkpoint_at</span> is written
              before the gate opens, so a mid-approval restart never loses the
              pending action.
            </li>
            <li>
              <span className="text-accent">lease_expires_at</span> shows when a
              run&apos;s owner has died, so another process can recover it.
            </li>
            <li>
              <span className="text-accent">audit_log</span> is append-only -
              every step is replayable after the fact.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
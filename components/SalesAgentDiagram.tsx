export default function SalesAgentDiagram() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface/50 p-5 sm:p-6">
      <svg
        viewBox="0 0 900 455"
        className="w-full min-w-[640px]"
        role="img"
        aria-label="Architecture of the Sales Context Intelligence Agent: a reviewer, an MCP client and Pub/Sub events reach a LangGraph supervisor on Google Cloud Run. It calls email extraction and risk agents over A2A, which send screened input to an LLM. Proposed changes wait for human approval before a single CRM writer updates Salesforce. State, idempotency keys and the audit log are stored in Cloud SQL Postgres."
      >
        <defs>
          <marker
            id="sales-arrow"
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

        <rect x="205" y="30" width="480" height="335" rx="14" className="fill-none stroke-border" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="225" y="54" className="fill-accent font-mono text-[11px] uppercase tracking-wider">
          Google Cloud Run
        </text>
        <rect x="20" y="70" width="145" height="52" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="92.5" y="92" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Reviewer
        </text>
        <text x="92.5" y="110" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          React UI
        </text>
        <rect x="20" y="142" width="145" height="52" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="92.5" y="164" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          MCP client
        </text>
        <text x="92.5" y="182" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          read + analyse only
        </text>
        <rect x="20" y="214" width="145" height="52" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="92.5" y="236" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Pub/Sub
        </text>
        <text x="92.5" y="254" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          account changes
        </text>
        <rect x="230" y="135" width="175" height="66" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="317.5" y="164" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Supervisor
        </text>
        <text x="317.5" y="182" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          LangGraph
        </text>
        <rect x="480" y="75" width="180" height="55" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="570" y="98.5" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Email Extraction
        </text>
        <text x="570" y="116.5" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          A2A service
        </text>
        <rect x="480" y="185" width="180" height="55" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="570" y="208.5" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Risk &amp; Health
        </text>
        <text x="570" y="226.5" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          A2A service
        </text>
        <rect x="745" y="130" width="140" height="60" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="815" y="156" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          LLM
        </text>
        <text x="815" y="174" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          screened input only
        </text>
        <rect x="230" y="290" width="175" height="55" rx="10" className="fill-[var(--accent-soft)] stroke-accent" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="317.5" y="313.5" textAnchor="middle" className="fill-accent font-display text-[13px] font-semibold">
          Human Approval
        </text>
        <text x="317.5" y="331.5" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          every proposed change
        </text>
        <rect x="480" y="290" width="180" height="55" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="570" y="313.5" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          CRM Writer
        </text>
        <text x="570" y="331.5" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          re-reads, then writes
        </text>
        <rect x="745" y="290" width="140" height="55" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="815" y="322.5" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Salesforce
        </text>
        <rect x="230" y="395" width="430" height="46" rx="10" className="fill-surface stroke-border" strokeWidth="1.5" />
        <text x="445" y="414" textAnchor="middle" className="fill-text font-display text-[13px] font-semibold">
          Cloud SQL Postgres
        </text>
        <text x="445" y="432" textAnchor="middle" className="fill-muted font-mono text-[10px]">
          checkpoints · idempotency keys · audit log · pgvector
        </text>
        <polyline points="165,96 190,96 190,152 225,152" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
        <polyline points="165,168 225,168" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
        <polyline points="165,240 190,240 190,184 225,184" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
        <polyline points="405,155 440,155 440,102 475,102" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
        <polyline points="405,181 440,181 440,212 475,212" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
        <polyline points="660,102 715,102 715,148 740,148" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
        <polyline points="660,212 715,212 715,172 740,172" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
        <polyline points="317,201 317,285" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
        <polyline points="405,317 475,317" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
        <polyline points="660,317 740,317" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
        <polyline points="317,345 317,390" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
        <polyline points="570,345 570,390" className="fill-none stroke-faint" strokeWidth="1.5" markerEnd="url(#sales-arrow)" />
      </svg>
    </div>
  );
}

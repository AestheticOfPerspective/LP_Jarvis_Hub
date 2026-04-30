import type { ApprovalRequest } from "@/lib/agents";
import { formatLabel } from "@/lib/format";

interface ApprovalGateProps {
  approvals: ApprovalRequest[];
}

export function ApprovalGate({ approvals }: ApprovalGateProps) {
  const pendingCount = approvals.filter((approval) => approval.status === "pending").length;

  return (
    <section className="section-panel approval-panel">
      <div className="section-heading">
        <span>Approval Gate</span>
        <strong>{pendingCount === 0 ? "Clear" : `${pendingCount} Pending`}</strong>
      </div>
      <div className="approval-grid">
        {approvals.map((approval) => (
          <article className="approval-card" data-risk={approval.risk} key={approval.id}>
            <div>
              <h3>{approval.title}</h3>
              <span>{formatLabel(approval.status)}</span>
            </div>
            <p>{approval.reason}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

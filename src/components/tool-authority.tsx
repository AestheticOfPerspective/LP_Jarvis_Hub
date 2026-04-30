import type { AgentToolGrant, ToolPolicy } from "@/lib/agents";
import { formatLabel } from "@/lib/format";

interface ToolAuthorityProps {
  policy: ToolPolicy;
}

export function ToolAuthority({ policy }: ToolAuthorityProps) {
  const grantsByTool = new Map<string, AgentToolGrant[]>();
  for (const grant of policy.grants) {
    const list = grantsByTool.get(grant.toolId) ?? [];
    list.push(grant);
    grantsByTool.set(grant.toolId, list);
  }

  return (
    <section className="section-panel tool-authority">
      <div className="section-heading">
        <span>Tool Authority</span>
        <strong>
          {policy.tools.length} tools / {policy.grants.length} grants
        </strong>
      </div>
      <p className="tool-authority-lede">
        Tool risk is the worst-case impact of the category. Each grant declares the scope an agent
        may act in and whether the action passes through an approval gate.
      </p>
      <div className="tool-grid">
        {policy.tools.map((tool) => {
          const grants = grantsByTool.get(tool.id) ?? [];
          return (
            <article
              className="tool-block"
              data-risk={tool.risk}
              data-approval={tool.defaultApproval}
              key={tool.id}
            >
              <header className="tool-block-header">
                <div>
                  <h3>{tool.label}</h3>
                  <p>{tool.summary}</p>
                </div>
                <div className="tool-tags">
                  <span className="tag tag-risk" data-risk={tool.risk}>
                    Risk: {formatLabel(tool.risk)}
                  </span>
                  <span className="tag tag-approval" data-approval={tool.defaultApproval}>
                    Approval: {formatLabel(tool.defaultApproval)}
                  </span>
                </div>
              </header>
              {tool.approvalNote ? <p className="tool-note">{tool.approvalNote}</p> : null}
              {grants.length === 0 ? (
                <p className="tool-empty">No agent has been granted this tool.</p>
              ) : (
                <ul className="grant-list">
                  {grants.map((grant) => (
                    <li
                      className="grant-row"
                      data-approval={grant.approval}
                      key={`${grant.agentId}-${grant.toolId}-${grant.scope}`}
                    >
                      <div className="grant-row-header">
                        <span className="grant-agent">{formatLabel(grant.agentId)}</span>
                        <span className="tag tag-approval" data-approval={grant.approval}>
                          {formatLabel(grant.approval)}
                        </span>
                      </div>
                      <p className="grant-scope">{grant.scope}</p>
                      {grant.notes ? <p className="grant-note">{grant.notes}</p> : null}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

import type { AgentContract } from "@/lib/agents";
import { formatLabel } from "@/lib/format";

interface AgentSurfaceProps {
  agents: AgentContract[];
}

export function AgentSurface({ agents }: AgentSurfaceProps) {
  return (
    <article className="section-panel">
      <div className="section-heading">
        <span>Agent Surface</span>
        <strong>MVP Roles</strong>
      </div>
      <div className="agent-grid">
        {agents.map((agent) => (
          <article className="agent-card" data-status={agent.status} key={agent.id}>
            <div className="agent-card-header">
              <div>
                <h3>{agent.name}</h3>
                <small>{agent.role}</small>
              </div>
              <span>{formatLabel(agent.status)}</span>
            </div>
            <p>{agent.summary}</p>
            <div className="chip-row" aria-label={`${agent.name} capabilities`}>
              {agent.capabilities.map((capability) => (
                <span className="chip" key={capability}>
                  {formatLabel(capability)}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </article>
  );
}

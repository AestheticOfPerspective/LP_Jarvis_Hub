import type { SupervisorPolicy, TaskContract } from "@/lib/agents";
import { formatLabel } from "@/lib/format";

interface SupervisorControlProps {
  policy: SupervisorPolicy;
  tasks: TaskContract[];
}

export function SupervisorControl({ policy, tasks }: SupervisorControlProps) {
  const taskById = new Map(tasks.map((task) => [task.id, task]));

  return (
    <section className="section-panel supervisor-control">
      <div className="section-heading">
        <span>Supervisor Control</span>
        <strong>
          {policy.decisions.length} decisions / {policy.approvalBoundaries.length} boundaries
        </strong>
      </div>
      <p className="supervisor-lede">
        Delegation decisions explain why a task belongs to an agent. Approval boundaries explain where
        execution must pause before risk increases.
      </p>
      <div className="supervisor-grid">
        <article className="supervisor-column">
          <h2>Delegation Decisions</h2>
          <div className="decision-list">
            {policy.decisions.map((decision) => {
              const task = taskById.get(decision.taskId);
              return (
                <article className="decision-card" data-status={decision.status} key={decision.id}>
                  <header className="decision-card-header">
                    <div>
                      <h3>{task?.title ?? decision.taskId}</h3>
                      <span>Assigned to {formatLabel(decision.assignedTo)}</span>
                    </div>
                    <span className="tag tag-state" data-state={decision.status}>
                      {formatLabel(decision.status)}
                    </span>
                  </header>
                  <p>{decision.rationale}</p>
                  <dl className="decision-meta">
                    <div>
                      <dt>Expected Output</dt>
                      <dd>{decision.expectedOutput}</dd>
                    </div>
                    {decision.reviewBy ? (
                      <div>
                        <dt>Review By</dt>
                        <dd>{formatLabel(decision.reviewBy)}</dd>
                      </div>
                    ) : null}
                    {decision.fallbackAgentId ? (
                      <div>
                        <dt>Fallback</dt>
                        <dd>{formatLabel(decision.fallbackAgentId)}</dd>
                      </div>
                    ) : null}
                  </dl>
                  <div className="chip-row" aria-label={`${decision.id} decision signals`}>
                    {decision.signals.map((signal) => (
                      <span className="chip" key={signal}>
                        {formatLabel(signal)}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </article>

        <article className="supervisor-column">
          <h2>Approval Boundaries</h2>
          <div className="boundary-list">
            {policy.approvalBoundaries.map((boundary) => (
              <article
                className="boundary-card"
                data-risk={boundary.risk}
                data-state={boundary.state}
                key={boundary.id}
              >
                <header className="boundary-card-header">
                  <h3>{boundary.label}</h3>
                  <div className="tool-tags">
                    <span className="tag tag-risk" data-risk={boundary.risk}>
                      Risk: {formatLabel(boundary.risk)}
                    </span>
                    <span className="tag tag-approval" data-approval={boundary.rule}>
                      Gate: {formatLabel(boundary.rule)}
                    </span>
                    <span className="tag tag-state" data-state={boundary.state}>
                      {formatLabel(boundary.state)}
                    </span>
                  </div>
                </header>
                <p>{boundary.condition}</p>
                <p className="boundary-escalation">Escalation: {boundary.escalation}</p>
              </article>
            ))}
          </div>
        </article>
      </div>

      <div className="trace-panel">
        <div className="section-heading compact-heading">
          <span>Decision Trace</span>
          <strong>{policy.trace.length} checkpoints</strong>
        </div>
        <div className="trace-list">
          {policy.trace.map((trace) => (
            <article className="trace-card" key={trace.id}>
              <span>{trace.timestamp}</span>
              <h3>{trace.title}</h3>
              <p>{trace.decision}</p>
              <small>
                Reason: {trace.reason} Next check: {trace.nextCheck}
              </small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

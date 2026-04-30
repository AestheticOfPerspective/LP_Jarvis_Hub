import type { CommandIntakeSnapshot } from "@/lib/agents";
import { formatLabel } from "@/lib/format";

interface CommandIntakeProps {
  intake: CommandIntakeSnapshot;
}

export function CommandIntake({ intake }: CommandIntakeProps) {
  return (
    <section className="section-panel command-intake">
      <div className="section-heading">
        <span>Command Intake</span>
        <strong>{formatLabel(intake.mode)} Routing Preview</strong>
      </div>
      <div className="command-grid">
        <article className="command-input-card">
          <div className="command-input-header">
            <span>Operator Input / {intake.submittedAt}</span>
            <span className="tag tag-state" data-state={intake.route.state}>
              {formatLabel(intake.route.state)}
            </span>
          </div>
          <p className="operator-command">{intake.operatorInput}</p>
          <div className="parsed-goal">
            <span>Normalized Goal</span>
            <p>{intake.normalizedGoal}</p>
          </div>
        </article>

        <article className="route-preview-card">
          <div className="route-preview-header">
            <div>
              <span>Intent</span>
              <h3>{formatLabel(intake.intent.kind)}</h3>
            </div>
            <div className="tool-tags">
              <span className="tag">Priority: {formatLabel(intake.intent.priority)}</span>
              <span className="tag">Confidence: {Math.round(intake.intent.confidence * 100)}%</span>
            </div>
          </div>
          <p>{intake.intent.summary}</p>
          <dl className="route-meta">
            <div>
              <dt>Assigned To</dt>
              <dd>{formatLabel(intake.route.assignedTo)}</dd>
            </div>
            <div>
              <dt>Task</dt>
              <dd>{intake.route.taskId}</dd>
            </div>
            <div>
              <dt>Approval State</dt>
              <dd>{formatLabel(intake.route.approvalState)}</dd>
            </div>
          </dl>
          <p className="route-reason">{intake.route.reason}</p>
          <div className="command-route-footer">
            <div className="chip-row" aria-label="Required tools">
              {intake.route.requiredTools.map((tool) => (
                <span className="chip" key={tool}>
                  {formatLabel(tool)}
                </span>
              ))}
            </div>
            <p>{intake.route.nextAction}</p>
          </div>
        </article>
      </div>

      <div className="command-constraints-grid">
        <article>
          <h3>Constraints</h3>
          <ul>
            {intake.constraints.map((constraint) => (
              <li key={constraint}>{constraint}</li>
            ))}
          </ul>
        </article>
        <article>
          <h3>Non-Goals</h3>
          <ul>
            {intake.nonGoals.map((nonGoal) => (
              <li key={nonGoal}>{nonGoal}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

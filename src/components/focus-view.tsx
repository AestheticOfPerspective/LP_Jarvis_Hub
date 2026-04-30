import type { TaskContract } from "@/lib/agents";
import { formatLabel } from "@/lib/format";

interface FocusViewProps {
  task: TaskContract;
}

export function FocusView({ task }: FocusViewProps) {
  return (
    <article className="section-panel focus-panel">
      <div className="section-heading">
        <span>Focus View</span>
        <strong>{task.title}</strong>
      </div>
      <div className="task-meta">
        <span>{formatLabel(task.status)}</span>
        <span>Owner: {formatLabel(task.owner)}</span>
      </div>
      <p>{task.objective}</p>
      <h3>Next Action</h3>
      <p>{task.nextAction}</p>
      <h3>Success Criteria</h3>
      <ol>
        {task.successCriteria.map((criterion) => (
          <li key={criterion}>{criterion}</li>
        ))}
      </ol>
    </article>
  );
}

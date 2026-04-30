import type { ActivityEvent } from "@/lib/agents";
import { formatLabel } from "@/lib/format";

interface ActivityFeedProps {
  events: ActivityEvent[];
}

export function ActivityFeed({ events }: ActivityFeedProps) {
  return (
    <article className="status-panel">
      <div className="section-heading compact-heading">
        <span>Activity Feed</span>
        <strong>{events.length} events</strong>
      </div>
      <ul className="activity-list">
        {events.map((event) => (
          <li className="activity-item" data-status={event.status} key={event.id}>
            <div>
              <strong>{event.title}</strong>
              <span>
                {formatLabel(event.agentId)} / {event.timestamp}
              </span>
            </div>
            <p>{event.detail}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

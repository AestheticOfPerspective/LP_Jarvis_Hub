import type { ObservabilityTimeline } from "@/lib/agents";
import { formatLabel } from "@/lib/format";

interface ObservabilityTimelineProps {
  timeline: ObservabilityTimeline;
}

export function ObservabilityTimelinePanel({ timeline }: ObservabilityTimelineProps) {
  return (
    <section className="section-panel observability-timeline">
      <div className="section-heading">
        <span>Observability Timeline</span>
        <strong>
          {formatLabel(timeline.mode)} / {timeline.events.length} events
        </strong>
      </div>
      <p className="observability-lede">
        This timeline is a static provenance model. It shows what future live events should explain:
        command intake, delegation, approval, tool scope, memory state, and verification.
      </p>
      <div className="observability-rail">
        {timeline.events.map((event) => (
          <article
            className="observability-event"
            data-category={event.category}
            data-impact={event.impact}
            data-status={event.status}
            key={event.id}
          >
            <div className="event-marker" aria-hidden="true" />
            <div className="event-body">
              <header className="event-header">
                <div>
                  <span>{event.timestamp}</span>
                  <h3>{event.title}</h3>
                </div>
                <div className="tool-tags">
                  <span className="tag tag-state" data-state={event.status}>
                    {formatLabel(event.status)}
                  </span>
                  <span className="tag tag-risk" data-risk={event.impact}>
                    {formatLabel(event.impact)}
                  </span>
                </div>
              </header>
              <p>{event.summary}</p>
              <div className="event-meta">
                <span>{formatLabel(event.category)}</span>
                <span>Actor: {formatLabel(event.actor)}</span>
                {event.relatedTaskId ? <span>Task: {event.relatedTaskId}</span> : null}
                {event.approvalBoundaryId ? <span>Gate: {event.approvalBoundaryId}</span> : null}
              </div>
              {event.toolIds?.length ? (
                <div className="chip-row" aria-label={`${event.id} tools`}>
                  {event.toolIds.map((tool) => (
                    <span className="chip" key={tool}>
                      {formatLabel(tool)}
                    </span>
                  ))}
                </div>
              ) : null}
              <div className="event-evidence">
                <span>Evidence</span>
                <ul>
                  {event.evidence.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

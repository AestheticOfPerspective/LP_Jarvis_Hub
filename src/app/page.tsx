import {
  ActivityFeed,
  AgentSurface,
  ApprovalGate,
  CommandIntake,
  FocusView,
  ObservabilityTimelinePanel,
  SupervisorControl,
  ToolAuthority,
} from "@/components";
import {
  mockCommandIntake,
  mockObservabilityTimeline,
  mockRuntimeSnapshot,
  mockSupervisorPolicy,
  mockToolPolicy,
} from "@/lib/agents";
import { formatLabel } from "@/lib/format";

// Arcade Shell Components
import { Sidebar, Topbar, Brand } from "@/components/arcade/shell";

const runtime = mockRuntimeSnapshot;
const commandIntake = mockCommandIntake;
const observabilityTimeline = mockObservabilityTimeline;
const toolPolicy = mockToolPolicy;
const supervisorPolicy = mockSupervisorPolicy;
const focusTask = runtime.tasks.find((task) => task.id === runtime.focusTaskId) ?? runtime.tasks[0];

export default function Home() {
  return (
    <main className="shell">
      {/* Arcade Shell Integration */}
      <Sidebar active="home" />
      <div className="main-content">
        <Topbar>
          <Brand />
        </Topbar>

        <section className="hero-panel">
          <div className="eyebrow">Jarvis Hub / {formatLabel(runtime.mode)} Runtime</div>
          <h1>One brain. Many hands. Clear system state.</h1>
          <p className="hero-copy">
            This repo starts as a web-first command surface for a Jarvis-style AI hub: supervisor-led,
            memory-aware, tool-capable, and visually legible from macro state down to focused action.
          </p>
          <div className="hero-grid">
            <article className="core-panel">
              <div className="core-ring" data-status={runtime.supervisor.status}>
                <div className="core-ring-inner">
                  <span className="core-label">{runtime.supervisor.label}</span>
                  <strong>{formatLabel(runtime.supervisor.status)}</strong>
                </div>
              </div>
              <ul>
                <li>{runtime.supervisor.mission}</li>
                <li>Next milestone: {runtime.supervisor.nextMilestone}</li>
                <li>Snapshot generated: {runtime.generatedAt}</li>
              </ul>
            </article>

            <ActivityFeed events={runtime.activity} />
          </div>
        </section>

        <CommandIntake intake={commandIntake} />

        <ObservabilityTimelinePanel timeline={observabilityTimeline} />

        <section className="grid-section">
          <AgentSurface agents={runtime.agents} />
          <FocusView task={focusTask} />
        </section>

        <ToolAuthority policy={toolPolicy} />

        <SupervisorControl policy={supervisorPolicy} tasks={runtime.tasks} />

        <ApprovalGate approvals={runtime.approvals} />
      </div>
    </main>
  );
}

import {
  ActivityFeed,
  GamingOpsPanel,
  AgentSurface,
  FocusView,
  ObservabilityTimelinePanel,
} from "@/components";
import {
  mockObservabilityTimeline,
  mockRuntimeSnapshot,
} from "@/lib/agents";
import { formatLabel } from "@/lib/format";

// Arcade Shell Components
import { Sidebar, Topbar, Brand } from "@/components/arcade/shell";

const runtime = mockRuntimeSnapshot;
const observabilityTimeline = mockObservabilityTimeline;
const gamingTask = runtime.tasks.find((task) => task.id === "task-star-citizen-ops") ?? runtime.tasks[0];

export default function GamingPage() {
  return (
    <main className="shell">
      {/* Arcade Shell Integration */}
      <Sidebar active="gaming" />
      <div className="main-content">
        <Topbar>
          <Brand />
        </Topbar>

        <section className="hero-panel">
          <div className="eyebrow">Jarvis Hub / {formatLabel(runtime.mode)} Runtime / Gaming</div>
          <h1>Star Citizen Operations</h1>
          <p className="hero-copy">
            Optimizing the Verse. Linux kernel tweaks, Wine-GE management, and hardware coordination.
          </p>
          
          <div className="hero-grid">
            <GamingOpsPanel />
            <ActivityFeed events={runtime.activity.filter(e => e.agentId === "ops")} />
          </div>
        </section>

        <section className="grid-section">
          <AgentSurface agents={runtime.agents.filter(a => a.id === "ops" || a.id === "supervisor")} />
          <FocusView task={gamingTask} />
        </section>

        <ObservabilityTimelinePanel timeline={observabilityTimeline} />
      </div>
    </main>
  );
}

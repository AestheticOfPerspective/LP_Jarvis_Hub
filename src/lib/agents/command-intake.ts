import type { AgentId } from "./types";
import type { ToolId } from "./tool-policy";
import type { ApprovalGateState } from "./delegation-policy";

export type CommandIntentKind = "build" | "research" | "diagnose" | "approve" | "remember";

export type CommandPriority = "low" | "normal" | "high";

export type CommandRouteState = "captured" | "parsed" | "routed" | "waiting-for-approval" | "blocked";

export interface CommandIntent {
  kind: CommandIntentKind;
  priority: CommandPriority;
  confidence: number;
  summary: string;
}

export interface CommandRoutingPreview {
  state: CommandRouteState;
  assignedTo: AgentId;
  taskId: string;
  reason: string;
  requiredTools: ToolId[];
  approvalState: ApprovalGateState;
  approvalBoundaryIds: string[];
  nextAction: string;
}

export interface CommandIntakeSnapshot {
  mode: "mock" | "live";
  commandId: string;
  submittedAt: string;
  operatorInput: string;
  normalizedGoal: string;
  intent: CommandIntent;
  route: CommandRoutingPreview;
  constraints: string[];
  nonGoals: string[];
}

export const mockCommandIntake: CommandIntakeSnapshot = {
  mode: "mock",
  commandId: "cmd-observability-preview",
  submittedAt: "21:05",
  operatorInput: "Add a mock observability layer so the hub shows command lifecycle events without live streams.",
  normalizedGoal: "Render a typed mock timeline for command, delegation, approval, tool, memory, and verification events.",
  intent: {
    kind: "build",
    priority: "normal",
    confidence: 0.91,
    summary: "Make the command lifecycle legible as a timeline before live event streams exist.",
  },
  route: {
    state: "routed",
    assignedTo: "builder",
    taskId: "task-observability-timeline",
    reason: "The work is local TypeScript and UI composition; Builder has the right tool scope under the local UI boundary.",
    requiredTools: ["filesystem", "shell"],
    approvalState: "ready",
    approvalBoundaryIds: ["boundary-local-ui"],
    nextAction: "Render the observability timeline from typed mock data and verify the static app.",
  },
  constraints: [
    "No backend, API route, auth, database, or live shell execution.",
    "Label routing as mock preview, not real runtime behavior.",
    "Keep approval boundaries visible before any future execution layer exists.",
  ],
  nonGoals: [
    "Do not accept real user input yet.",
    "Do not add WebSockets, polling, or live event streams yet.",
    "Do not trigger agent execution from the browser.",
    "Do not add memory writes or autonomous background work.",
  ],
};

import type { AgentId, ActivityStatus } from "./types";
import type { ToolId } from "./tool-policy";

export type ObservabilityActor = AgentId | "operator" | "system";

export type ObservabilityCategory =
  | "command"
  | "delegation"
  | "approval"
  | "tool"
  | "memory"
  | "verification";

export type ObservabilityImpact = "low" | "medium" | "high";

export interface ObservabilityEvent {
  id: string;
  timestamp: string;
  actor: ObservabilityActor;
  category: ObservabilityCategory;
  status: ActivityStatus;
  impact: ObservabilityImpact;
  title: string;
  summary: string;
  evidence: string[];
  relatedTaskId?: string;
  commandId?: string;
  approvalBoundaryId?: string;
  toolIds?: ToolId[];
}

export interface ObservabilityTimeline {
  mode: "mock" | "live";
  generatedAt: string;
  events: ObservabilityEvent[];
}

export const mockObservabilityTimeline: ObservabilityTimeline = {
  mode: "mock",
  generatedAt: "2026-04-30T21:05:00+02:00",
  events: [
    {
      id: "obs-command-captured",
      timestamp: "20:55",
      actor: "operator",
      category: "command",
      status: "complete",
      impact: "low",
      title: "Command captured as mock input",
      summary: "The operator request is represented as typed mock data, not browser-submitted input.",
      evidence: ["command-intake.ts", "CommandIntake component"],
      commandId: "cmd-observability-preview",
      relatedTaskId: "task-observability-timeline",
    },
    {
      id: "obs-command-routed",
      timestamp: "20:56",
      actor: "supervisor",
      category: "delegation",
      status: "complete",
      impact: "medium",
      title: "Command routed to Builder",
      summary: "Supervisor policy assigns the static observability slice to Builder under local UI and type-work scope.",
      evidence: ["delegation-policy.ts", "boundary-local-ui"],
      relatedTaskId: "task-observability-timeline",
      approvalBoundaryId: "boundary-local-ui",
      toolIds: ["filesystem", "shell"],
    },
    {
      id: "obs-approval-ready",
      timestamp: "20:57",
      actor: "supervisor",
      category: "approval",
      status: "info",
      impact: "medium",
      title: "Approval boundary remains ready",
      summary: "The work stays inside the repo and does not request destructive shell actions or mission changes.",
      evidence: ["boundary-local-ui", "No live execution"],
      approvalBoundaryId: "boundary-local-ui",
    },
    {
      id: "obs-memory-blocked",
      timestamp: "20:58",
      actor: "memory",
      category: "memory",
      status: "blocked",
      impact: "medium",
      title: "Memory writes still blocked",
      summary: "The timeline can mention memory state, but durable memory writes wait for a defined protocol.",
      evidence: ["boundary-memory-write", "Memory backend absent"],
      relatedTaskId: "task-memory-backend",
      approvalBoundaryId: "boundary-memory-write",
      toolIds: ["memory"],
    },
    {
      id: "obs-tool-policy-visible",
      timestamp: "20:59",
      actor: "system",
      category: "tool",
      status: "complete",
      impact: "medium",
      title: "Tool use remains policy-bound",
      summary: "Required tools are shown as capabilities and do not execute from the browser.",
      evidence: ["tool-policy.ts", "ToolAuthority component"],
      relatedTaskId: "task-observability-timeline",
      toolIds: ["filesystem", "shell"],
    },
    {
      id: "obs-verification-pending",
      timestamp: "21:05",
      actor: "builder",
      category: "verification",
      status: "active",
      impact: "low",
      title: "Static build verification pending",
      summary: "The only execution expected for this slice is local repo verification: lint, typecheck, and production build.",
      evidence: ["npm run lint", "npm run typecheck", "npm run build"],
      relatedTaskId: "task-observability-timeline",
      toolIds: ["shell"],
    },
  ],
};

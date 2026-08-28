import type { AgentId } from "./types";
import type { ToolId } from "./tool-policy";

export type RuntimeEventCategory =
  | "command"
  | "delegation"
  | "approval"
  | "tool"
  | "memory"
  | "verification";

export type RuntimeEventStatus = "info" | "active" | "blocked" | "complete";

export type RuntimeEventActor = AgentId | "operator" | "system";

export interface RuntimeEvent {
  id: string;
  category: RuntimeEventCategory;
  status: RuntimeEventStatus;
  timestamp: string;
  actor: RuntimeEventActor;
  title: string;
  detail: string;
  commandId?: string;
  taskId?: string;
  toolId?: ToolId;
  approvalBoundaryId?: string;
}

export interface RuntimeEventTimeline {
  mode: "mock" | "live";
  generatedAt: string;
  commandId: string;
  events: RuntimeEvent[];
}

export const mockRuntimeEventTimeline: RuntimeEventTimeline = {
  mode: "mock",
  generatedAt: "2026-04-30T20:58:00+02:00",
  commandId: "cmd-command-intake-preview",
  events: [
    {
      id: "evt-command-captured",
      category: "command",
      status: "info",
      timestamp: "20:55:02",
      actor: "operator",
      title: "Command captured",
      detail:
        "Operator submitted: \"Build the next clean slice: make the hub show how an operator command becomes a routed plan.\"",
      commandId: "cmd-command-intake-preview",
    },
    {
      id: "evt-intent-parsed",
      category: "command",
      status: "complete",
      timestamp: "20:55:04",
      actor: "system",
      title: "Intent parsed",
      detail: "Classified as build / normal priority at 91% confidence. Normalized goal locked for routing.",
      commandId: "cmd-command-intake-preview",
    },
    {
      id: "evt-delegation-routed",
      category: "delegation",
      status: "complete",
      timestamp: "20:55:07",
      actor: "supervisor",
      title: "Routed to Builder",
      detail:
        "Tool fit + domain fit signals matched the local-UI boundary. Builder owns the slice; Supervisor remains review owner.",
      commandId: "cmd-command-intake-preview",
      taskId: "task-command-intake",
    },
    {
      id: "evt-approval-evaluated",
      category: "approval",
      status: "info",
      timestamp: "20:55:09",
      actor: "supervisor",
      title: "Approval gate evaluated",
      detail:
        "Local UI and type work matched the conditional boundary. Gate state is ready; no human approval is required.",
      commandId: "cmd-command-intake-preview",
      approvalBoundaryId: "boundary-local-ui",
    },
    {
      id: "evt-filesystem-write",
      category: "tool",
      status: "active",
      timestamp: "20:55:14",
      actor: "builder",
      title: "Filesystem write started",
      detail: "Builder is writing typed component files inside src/ — within the declared filesystem grant.",
      commandId: "cmd-command-intake-preview",
      taskId: "task-command-intake",
      toolId: "filesystem",
    },
    {
      id: "evt-memory-blocked",
      category: "memory",
      status: "blocked",
      timestamp: "20:55:18",
      actor: "memory",
      title: "Memory lookup blocked",
      detail:
        "Memory agent attempted to surface prior decisions for the intake slice. No retrieval backend is connected, so the call is held.",
      commandId: "cmd-command-intake-preview",
    },
    {
      id: "evt-shell-verify",
      category: "tool",
      status: "complete",
      timestamp: "20:55:42",
      actor: "builder",
      title: "Shell verification ran",
      detail: "Builder ran lint, typecheck, and build under the conditional shell grant. Non-destructive, no approval triggered.",
      commandId: "cmd-command-intake-preview",
      taskId: "task-command-intake",
      toolId: "shell",
    },
    {
      id: "evt-verification-passed",
      category: "verification",
      status: "complete",
      timestamp: "20:55:48",
      actor: "supervisor",
      title: "Success criteria met",
      detail:
        "Intake panel renders from typed mock data, lint and typecheck are clean, and the build emits a static page. Slice closed.",
      commandId: "cmd-command-intake-preview",
      taskId: "task-command-intake",
    },
  ],
};

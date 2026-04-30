import type { AgentId, ApprovalRisk } from "./types";
import type { ApprovalRule, ToolId } from "./tool-policy";

export type DelegationStatus = "assigned" | "active" | "blocked" | "complete";

export type DecisionSignal =
  | "tool-fit"
  | "domain-fit"
  | "risk-boundary"
  | "state-continuity"
  | "human-approval";

export type ApprovalGateState = "not-required" | "ready" | "pending" | "blocked";

export interface DelegationDecision {
  id: string;
  taskId: string;
  assignedBy: "supervisor";
  assignedTo: AgentId;
  status: DelegationStatus;
  rationale: string;
  signals: DecisionSignal[];
  expectedOutput: string;
  reviewBy?: AgentId;
  fallbackAgentId?: AgentId;
}

export interface ApprovalBoundary {
  id: string;
  label: string;
  appliesTo: ToolId | "mission" | "runtime";
  risk: ApprovalRisk;
  rule: ApprovalRule;
  state: ApprovalGateState;
  condition: string;
  owner: AgentId;
  escalation: string;
}

export interface SupervisorDecisionTrace {
  id: string;
  timestamp: string;
  title: string;
  input: string;
  decision: string;
  reason: string;
  nextCheck: string;
}

export interface SupervisorPolicy {
  generatedAt: string;
  decisions: DelegationDecision[];
  approvalBoundaries: ApprovalBoundary[];
  trace: SupervisorDecisionTrace[];
}

export const mockSupervisorPolicy: SupervisorPolicy = {
  generatedAt: "2026-04-30T21:05:00+02:00",
  decisions: [
    {
      id: "decision-agent-contracts",
      taskId: "task-agent-contracts",
      assignedBy: "supervisor",
      assignedTo: "builder",
      status: "complete",
      rationale: "Builder owned the first data-shape slice because the work was local TypeScript and UI wiring.",
      signals: ["tool-fit", "domain-fit"],
      expectedOutput: "Typed RuntimeSnapshot data flowing into the command surface.",
      reviewBy: "supervisor",
    },
    {
      id: "decision-tool-policy",
      taskId: "task-tool-policy",
      assignedBy: "supervisor",
      assignedTo: "supervisor",
      status: "complete",
      rationale: "Tool authority belongs to the supervisor layer because it defines delegation limits for every specialist.",
      signals: ["risk-boundary", "human-approval"],
      expectedOutput: "Visible permission matrix with risk and approval semantics.",
      reviewBy: "builder",
    },
    {
      id: "decision-supervisor-policy",
      taskId: "task-supervisor-policy",
      assignedBy: "supervisor",
      assignedTo: "supervisor",
      status: "complete",
      rationale: "Delegation rules decide why work moves to a specialist and when approval interrupts execution.",
      signals: ["state-continuity", "risk-boundary", "human-approval"],
      expectedOutput: "A decision trace and approval boundaries that explain current task ownership.",
      reviewBy: "builder",
      fallbackAgentId: "ops",
    },
    {
      id: "decision-command-intake",
      taskId: "task-command-intake",
      assignedBy: "supervisor",
      assignedTo: "builder",
      status: "complete",
      rationale: "Builder owns the command-intake slice because it is local UI composition backed by typed mock data.",
      signals: ["tool-fit", "domain-fit", "state-continuity"],
      expectedOutput: "A mock-only command surface that shows parsed intent, route, tools, and approval state.",
      reviewBy: "supervisor",
    },
    {
      id: "decision-observability-timeline",
      taskId: "task-observability-timeline",
      assignedBy: "supervisor",
      assignedTo: "builder",
      status: "active",
      rationale: "Builder owns the mock observability slice because it is typed UI composition with local verification only.",
      signals: ["tool-fit", "domain-fit", "state-continuity"],
      expectedOutput: "A compact mock timeline that shows command lifecycle events and evidence without live streams.",
      reviewBy: "supervisor",
      fallbackAgentId: "ops",
    },
    {
      id: "decision-memory-boundary",
      taskId: "task-memory-backend",
      assignedBy: "supervisor",
      assignedTo: "memory",
      status: "blocked",
      rationale: "Memory stays blocked until a retrieval backend and write boundary exist.",
      signals: ["risk-boundary", "state-continuity"],
      expectedOutput: "A future memory plan that is auditable and cannot mutate core goals.",
      reviewBy: "supervisor",
    },
  ],
  approvalBoundaries: [
    {
      id: "boundary-local-ui",
      label: "Local UI and type work",
      appliesTo: "filesystem",
      risk: "medium",
      rule: "conditional",
      state: "ready",
      condition: "Allowed inside the repo when the change is reversible and verified with lint, typecheck, and build.",
      owner: "supervisor",
      escalation: "Escalate before touching secrets, ignored paths, or files outside this repo.",
    },
    {
      id: "boundary-destructive-shell",
      label: "Destructive shell actions",
      appliesTo: "shell",
      risk: "high",
      rule: "always",
      state: "blocked",
      condition: "Restart, kill, delete, reset, or system-wide commands require explicit approval before execution.",
      owner: "supervisor",
      escalation: "Present the command, expected impact, and safer alternatives first.",
    },
    {
      id: "boundary-mission-change",
      label: "Mission or policy changes",
      appliesTo: "mission",
      risk: "high",
      rule: "always",
      state: "blocked",
      condition: "Changing product goals, autonomy level, or approval policy requires user approval.",
      owner: "supervisor",
      escalation: "Ask the user before redefining objectives or safety boundaries.",
    },
    {
      id: "boundary-memory-write",
      label: "Memory writes",
      appliesTo: "memory",
      risk: "medium",
      rule: "conditional",
      state: "blocked",
      condition: "Memory reads are allowed, but durable memory writes wait for a defined write protocol.",
      owner: "memory",
      escalation: "Ask for approval before persisting new long-term decisions or preferences.",
    },
  ],
  trace: [
    {
      id: "trace-contracts",
      timestamp: "20:30",
      title: "Runtime contracts accepted",
      input: "Static page data needed a future runtime shape.",
      decision: "Assign type and UI wiring to Builder.",
      reason: "Builder has filesystem and verification scope for local implementation.",
      nextCheck: "Ensure the page renders from RuntimeSnapshot, not local ad-hoc arrays.",
    },
    {
      id: "trace-tool-policy",
      timestamp: "20:40",
      title: "Tool authority made visible",
      input: "Agents need explicit tool limits before live execution exists.",
      decision: "Keep permission policy static and supervisor-owned for now.",
      reason: "Approval boundaries should be legible before any real tools execute.",
      nextCheck: "Verify risky grants display conditional or always approval gates.",
    },
    {
      id: "trace-supervisor-policy",
      timestamp: "20:45",
      title: "Delegation trace added",
      input: "The HUD should explain why each task belongs to an agent.",
      decision: "Model delegation decisions and approval boundaries separately from tool grants.",
      reason: "Tool permission answers what can be used; delegation explains why work is assigned.",
      nextCheck: "Keep the data mock-only until a real supervisor runtime exists.",
    },
    {
      id: "trace-command-intake",
      timestamp: "20:55",
      title: "Command intake preview routed",
      input: "The hub needs to show how operator commands become routed work before accepting real input.",
      decision: "Create a static command-intake snapshot and render it as a routing preview.",
      reason: "The command surface should make intent parsing and approval state legible before runtime execution exists.",
      nextCheck: "Do not wire browser input or live tools until approval and execution boundaries are implemented.",
    },
    {
      id: "trace-observability-timeline",
      timestamp: "21:05",
      title: "Mock observability timeline routed",
      input: "The command surface needs lifecycle visibility before real event streams exist.",
      decision: "Render typed mock observability events for command, delegation, approval, tool, memory, and verification.",
      reason: "Observability should make provenance and gate state legible without pretending runtime execution exists.",
      nextCheck: "Verify the timeline remains static and does not duplicate activity-feed responsibilities too heavily.",
    },
  ],
};

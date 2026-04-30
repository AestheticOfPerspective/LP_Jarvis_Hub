export type AgentId = "supervisor" | "builder" | "research" | "ops" | "memory";

export type AgentStatus = "planning" | "active" | "standby" | "blocked" | "failed" | "complete";

export type TaskStatus = "queued" | "active" | "blocked" | "waiting-for-approval" | "complete";

export type ActivityStatus = "info" | "active" | "blocked" | "complete";

export type ApprovalRisk = "low" | "medium" | "high";

export type ToolCapability = "filesystem" | "shell" | "git" | "web" | "memory" | "approval";

export interface AgentContract {
  id: AgentId;
  name: string;
  status: AgentStatus;
  role: string;
  summary: string;
  capabilities: ToolCapability[];
  guardrails: string[];
  currentTaskId?: string;
}

export interface TaskContract {
  id: string;
  title: string;
  owner: AgentId;
  status: TaskStatus;
  objective: string;
  nextAction: string;
  successCriteria: string[];
}

export interface ActivityEvent {
  id: string;
  agentId: AgentId;
  status: ActivityStatus;
  title: string;
  detail: string;
  timestamp: string;
}

export interface ApprovalRequest {
  id: string;
  requestedBy: AgentId;
  risk: ApprovalRisk;
  title: string;
  reason: string;
  status: "not-required" | "pending" | "approved" | "rejected";
}

export interface RuntimeSnapshot {
  mode: "mock" | "live";
  generatedAt: string;
  focusTaskId: string;
  supervisor: {
    label: string;
    status: AgentStatus;
    mission: string;
    nextMilestone: string;
  };
  agents: AgentContract[];
  tasks: TaskContract[];
  activity: ActivityEvent[];
  approvals: ApprovalRequest[];
}

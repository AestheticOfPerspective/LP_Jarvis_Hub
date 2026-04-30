import type { AgentId, ToolCapability } from "./types";

export type ToolId = ToolCapability;

export type ToolRisk = "low" | "medium" | "high";

export type ApprovalRule = "never" | "conditional" | "always";

export interface ToolDefinition {
  id: ToolId;
  label: string;
  summary: string;
  risk: ToolRisk;
  defaultApproval: ApprovalRule;
  approvalNote?: string;
}

export interface AgentToolGrant {
  agentId: AgentId;
  toolId: ToolId;
  scope: string;
  approval: ApprovalRule;
  notes?: string;
}

export interface ToolPolicy {
  generatedAt: string;
  tools: ToolDefinition[];
  grants: AgentToolGrant[];
}

export const mockToolPolicy: ToolPolicy = {
  generatedAt: "2026-04-30T20:35:00+02:00",
  tools: [
    {
      id: "filesystem",
      label: "Filesystem",
      summary: "Read and write project files inside the repo boundary.",
      risk: "medium",
      defaultApproval: "conditional",
      approvalNote: "Writes outside the repo or to ignored paths require approval.",
    },
    {
      id: "shell",
      label: "Shell",
      summary: "Execute local processes and developer commands.",
      risk: "high",
      defaultApproval: "conditional",
      approvalNote: "Destructive or system-wide commands require approval.",
    },
    {
      id: "git",
      label: "Git",
      summary: "Mutate repository state and history.",
      risk: "medium",
      defaultApproval: "conditional",
      approvalNote: "Push, force-push, reset --hard, and branch deletion require approval.",
    },
    {
      id: "web",
      label: "Web",
      summary: "Fetch public documentation and source material.",
      risk: "low",
      defaultApproval: "never",
    },
    {
      id: "memory",
      label: "Memory",
      summary: "Read project memory and prior decisions.",
      risk: "low",
      defaultApproval: "never",
      approvalNote: "Read-only until a memory write boundary is defined.",
    },
    {
      id: "approval",
      label: "Approval",
      summary: "Issue, route, and clear approval gates.",
      risk: "low",
      defaultApproval: "never",
    },
  ],
  grants: [
    {
      agentId: "supervisor",
      toolId: "approval",
      scope: "Issue, route, and clear approval gates.",
      approval: "never",
    },
    {
      agentId: "supervisor",
      toolId: "memory",
      scope: "Read project context to inform delegation.",
      approval: "never",
    },
    {
      agentId: "builder",
      toolId: "filesystem",
      scope: "Read and write files inside the repo.",
      approval: "conditional",
      notes: "Writes outside the repo require supervisor approval.",
    },
    {
      agentId: "builder",
      toolId: "shell",
      scope: "Run dev, lint, typecheck, and build commands.",
      approval: "conditional",
      notes: "Destructive or system-wide commands require approval.",
    },
    {
      agentId: "builder",
      toolId: "git",
      scope: "Stage, commit, and branch within the repo.",
      approval: "conditional",
      notes: "Push, force-push, reset --hard, and branch deletion require approval.",
    },
    {
      agentId: "research",
      toolId: "web",
      scope: "Fetch public documentation and source material.",
      approval: "never",
    },
    {
      agentId: "ops",
      toolId: "shell",
      scope: "Read-only diagnostics: logs, status, process listing.",
      approval: "never",
    },
    {
      agentId: "ops",
      toolId: "shell",
      scope: "Restart or kill local processes.",
      approval: "always",
      notes: "Destructive runtime actions always route through supervisor approval.",
    },
    {
      agentId: "memory",
      toolId: "memory",
      scope: "Retrieve project memory and prior decisions.",
      approval: "never",
      notes: "Read-only until a memory write boundary is defined.",
    },
  ],
};

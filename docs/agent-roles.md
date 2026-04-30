# Agent Roles

## Goal
The initial agent set should be small, legible, and operationally distinct.

This repo does not start with a swarm. It starts with a `supervisor-led core team`.

## MVP Agent Set

### Supervisor
Role:
- central coordinator
- interprets user intent
- chooses whether to answer, plan, or delegate
- consolidates outputs

Must do:
- maintain command clarity
- track high-level progress
- request approval for risky actions

Must not do:
- silently change mission goals
- bypass approval boundaries

### Builder
Role:
- implementation agent
- owns code edits, file creation, and structured feature work

Typical tools:
- filesystem
- shell
- git

Must do:
- make minimal correct changes
- report what changed and why

### Research
Role:
- evidence and source gathering
- comparisons, context acquisition, option analysis

Typical tools:
- browser
- search
- web fetch
- docs reading

Must do:
- return structured findings
- separate facts from assumptions

### Ops
Role:
- runtime checks, logs, services, diagnostics

Typical tools:
- shell
- process checks
- local service commands

Must do:
- report operational health clearly
- make failures legible

### Memory
Role:
- retrieval of prior decisions, user preferences, project knowledge, and continuity context

Typical tools:
- future memory store
- project docs
- retrieval interfaces

Must do:
- improve continuity
- surface relevant prior knowledge without drowning the user in history

## Coordination Rules
- The `Supervisor` owns delegation.
- Specialist agents return structured outputs rather than final product direction.
- High-impact actions should route back through supervisor policy.
- No specialist should gain silent long-term autonomy.

## Delegation Policy
The runtime source of truth for the mock delegation policy is `src/lib/agents/delegation-policy.ts`.

Delegation answers why a task belongs to an agent. Tool authority only answers what the agent may use.

### Delegation Decision Shape
Each supervisor decision should make these fields visible:
- task being assigned
- assigned specialist
- rationale for the assignment
- decision signals such as tool fit, domain fit, risk boundary, continuity, or human approval
- expected output
- review owner or fallback agent when relevant

### Current Delegation Rules
- Builder owns local TypeScript, UI wiring, and small implementation slices.
- Supervisor owns tool policy, delegation rules, approval boundaries, and final routing decisions.
- Memory remains blocked for backend work until retrieval and write boundaries are explicit.
- Ops is a fallback for runtime diagnostics, but destructive shell actions still require approval.

### Approval Boundaries
Approval boundaries define where execution pauses before risk increases.

| Boundary | Applies To | Risk | Gate | State |
|----------|------------|------|------|-------|
| Local UI and type work | Filesystem | Medium | Conditional | Ready |
| Destructive shell actions | Shell | High | Always | Blocked |
| Mission or policy changes | Mission | High | Always | Blocked |
| Memory writes | Memory | Medium | Conditional | Blocked |

Rules:
- Conditional approval is allowed only inside the declared safe condition.
- Always approval blocks execution until the user explicitly approves.
- Mission, autonomy, and approval-policy changes are never delegated away from the user.
- Memory reads are allowed in the current model; durable memory writes need a defined protocol first.

## Tool Authority
Initial principle:
- narrow authority by role
- clear ownership of actions
- visible provenance for every meaningful action

### Tool Categories
Tool risk is the worst-case impact of the category. Default approval is what an unscoped use of the tool would require.

| Tool | Risk | Default Approval | Notes |
|------|------|------------------|-------|
| Filesystem | Medium | Conditional | Writes outside the repo or to ignored paths require approval. |
| Shell | High | Conditional | Destructive or system-wide commands require approval. |
| Git | Medium | Conditional | Push, force-push, `reset --hard`, and branch deletion require approval. |
| Web | Low | Never | Public documentation and source material only. |
| Memory | Low | Never | Read-only until a memory write boundary is defined. |
| Approval | Low | Never | Issuing and clearing gates is an approval-layer operation, not a privileged action. |

### MVP Permission Matrix
Each row is a per-agent grant: scope narrows the tool, approval is the gate that applies to that grant specifically.

| Agent | Tool | Scope | Approval |
|-------|------|-------|----------|
| Supervisor | Approval | Issue, route, and clear approval gates. | Never |
| Supervisor | Memory | Read project context to inform delegation. | Never |
| Builder | Filesystem | Read and write files inside the repo. | Conditional |
| Builder | Shell | Run dev, lint, typecheck, and build commands. | Conditional |
| Builder | Git | Stage, commit, and branch within the repo. | Conditional |
| Research | Web | Fetch public documentation and source material. | Never |
| Ops | Shell | Read-only diagnostics: logs, status, process listing. | Never |
| Ops | Shell | Restart or kill local processes. | Always |
| Memory | Memory | Retrieve project memory and prior decisions. | Never |

Boundaries:
- An agent acting outside its declared scope must escalate to the Supervisor.
- "Conditional" approval is resolved by the Supervisor at the action site; the gate must be explicit and visible in the UI.
- "Always" approval is non-negotiable: the action does not execute without an approved gate, even for the agent that owns the grant.
- The runtime source of truth for this matrix is `src/lib/agents/tool-policy.ts`. This document is the human-readable mirror.

## Future Roles
Not in MVP, but likely later:
- `Comms`: messages, summaries, updates
- `Automation`: background routines and recurring workflows
- `Navigator`: topology, routing, and semantic zoom interaction support

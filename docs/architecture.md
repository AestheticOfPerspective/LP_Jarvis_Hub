# Architecture

## Intent
`Jarvis_Hub` is a web-first command surface for a Jarvis-style AI system.

The system should make agent behavior visible, controllable, and legible without collapsing everything into a single chat thread.

## Layered Model

### 1. Interaction Layer
User-facing surfaces:
- command surface
- chat
- voice later
- notifications
- focus views

Responsibilities:
- accept user intent
- present live system state
- expose approval gates
- preserve clear focus during multi-step operations

### 2. Supervisor Layer
The central coordinating intelligence.

Responsibilities:
- interpret user intent
- decide whether to answer, plan, or delegate
- choose specialist agents
- consolidate outputs
- request approval for risky actions

### 3. Planning Layer
Turns goals into actionable work.

Responsibilities:
- task decomposition
- dependency handling
- retry/fallback planning
- success criteria definition

### 4. Specialist Agent Layer
Narrowly scoped execution roles.

Initial roles:
- Supervisor
- Builder
- Research
- Ops
- Memory

### 5. Tool Execution Layer
Execution capabilities used by specialists.

Initial targets:
- shell
- git
- filesystem
- browser/web
- APIs later as needed

### 6. Memory Layer
Persistent and retrievable context.

Responsibilities:
- working context
- session continuity
- project knowledge
- user preferences
- prior decisions

### 7. Observability And Safety Layer
The trust layer.

Responsibilities:
- activity feed
- action provenance
- status transitions
- approval boundaries
- safety and policy enforcement

## Architectural Boundaries
- The UI should not pretend a runtime exists when it does not.
- Future runtime state should be derived from actual execution, not duplicated in fragile local state.
- Specialist agents must not silently escalate their own authority.
- Memory improves continuity but must not rewrite mission goals.
- Distributed execution does not imply distributed decision authority.

## Current Mock Surfaces
- `src/lib/agents/mock-runtime.ts`: mock agents, tasks, activity, and approval requests.
- `src/lib/agents/tool-policy.ts`: mock tool categories, risk, and per-agent grants.
- `src/lib/agents/delegation-policy.ts`: mock supervisor delegation decisions, approval boundaries, and decision trace.
- `src/lib/agents/command-intake.ts`: mock operator command, parsed intent, routing preview, constraints, and non-goals.
- `src/lib/agents/observability-events.ts`: mock chronological events for command, delegation, approval, tool, memory, and verification categories.

The command intake surface is not live input yet. It exists to make the intended routing contract visible before browser input, API routes, or agent execution are added.

The observability timeline is not a live stream yet. It defines the provenance shape future runtime events should satisfy.

## Web-First Rationale
The project starts as `Next.js + TypeScript` because the first product need is a strong command surface:
- panels
- focus states
- activity visibility
- semantic zoom later
- easy expansion to richer runtime views

Desktop packaging may come later, but it should follow a stable interface shell rather than define it.

## Planned Evolution
### Phase 1
- static shell
- architecture docs
- role contracts

### Phase 2
- mock runtime and activity state
- visible agent surfaces
- basic approval flows

### Phase 3
- real tool execution
- memory retrieval
- supervisor delegation

### Phase 4
- richer topology view
- semantic zoom
- voice and local-system integrations

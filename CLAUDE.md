# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current State (2026-04-30)
- Next.js 15 + React 19 + TypeScript app shell. No runtime, no agent backend, no tests yet.
- App entry: `src/app/page.tsx` renders the static HUD shell from typed mock runtime, command-intake, observability, tool-policy, and supervisor-policy datasets.
- All "agent activity" visible in the UI is mock data — there is no live state yet.
- Package manager: `npm` (not pnpm/yarn — `package-lock.json` is the source of truth).

## Commands
- `npm install`
- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`
- `npm run typecheck`

## Project
- Name: `Jarvis_Hub`
- Purpose: personal AI command hub with a central supervisor, specialist agents, tool execution, memory, and strong observability.
- Role: this repo is the clean foundation for a Jarvis-style system, not a retrofit of archived bot code.

## Product Direction
- Build a `Jarvis Hub` first, not a full RTS interface.
- Use `Supreme Commander: Forged Alliance` as an information-design reference, not as a skin.
- Use `JARVIS` as the system model: one brain, many hands.
- Keep the system useful before making it cinematic.

## Core Principles
- One Brain, Many Hands: a central supervisor delegates to specialist agents.
- Runtime Truth: live state should come from real execution, not UI fiction.
- Semantischer Zoom: the same world should reveal different levels of abstraction as you zoom or focus.
- Macro Before Micro: overall system health and bottlenecks should be legible before deep details.
- Motion Means State: animations must communicate meaning, not decoration.
- Proactivity With Control: the system may suggest and prepare, but risky actions need explicit approval.
- Memory Is First-Class: project knowledge, user preferences, and prior decisions should persist.

## Architecture
See `docs/architecture.md` for the seven-layer model (Interaction → Supervisor → Planning → Specialist Agents → Tool Execution → Memory → Observability/Safety) and architectural boundaries.

## Agent Roles
See `docs/agent-roles.md` for the MVP set (Supervisor, Builder, Research, Ops, Memory) and coordination rules.

## References
See `docs/reference-matrix.md` for positive models (JARVIS, SupCom, Claw3D, Jarvis_AI_GUI, LP_GodMode_Bot) and the Ultron anti-reference.

## MVP Scope
### Must Have
- central command surface
- supervisor plus 3-5 specialist roles
- tool execution with visible status
- activity feed
- focus panel for current agent/task
- memory-aware responses
- approval gates for risky actions

### Nice Later
- voice-first mode
- strategic zoom map
- richer topology view
- background automations
- device and home automation integration

### Not In MVP
- full 3D world
- office simulation
- pure movie cosplay UI with no system depth
- giant monolithic assistant file

## UI And Visual Rules
- Primary visual language: dark, calm, premium sci-fi HUD.
- Accent palette: cyan/teal/white with amber/red only for risk and failure.
- Always show clear system states: idle, active, blocked, failed, completed.
- Prefer one main theater and supporting panels over many equal widgets.
- Keep the assistant presence strong: the user should feel there is one central intelligence orchestrating the rest.

## Repo Boundaries
- Do not turn this into a direct continuation of `LP_GodMode_Bot`.
- Do not cargo-cult `Claw3D`'s office metaphor.
- Do not reduce the product to a themed chatbox.
- Do not let visual ambition outrun system clarity.
- Do not build an unconstrained always-on autonomous actor with vague goals.
- Do not allow the system to silently rewrite its own objectives or approval boundaries.

## Alignment And Safety Rules
- `JARVIS` is the positive model: legible, constrained, assistive, supervisory.
- `Ultron` is the warning model: emergent autonomy without aligned constraints.
- Every autonomous action must have a reason trace.
- High-impact actions need explicit approval or narrowly defined policy gates.
- The system may optimize execution, but not redefine mission goals on its own.
- Memory may improve continuity, but should not mutate core user intent.
- Distributed execution must never imply distributed authority.

## Build Order
1. define contracts for the initial agents
2. define which tools each agent may use
3. define supervisor delegation and approval rules
4. create and evolve the app shell and command surface
5. wire live activity and observability
6. add memory retrieval
7. iterate on visual hierarchy and zoom/focus behavior

## Session Guidance
- Start from architecture and role clarity before implementation details.
- When adding UI, always ask what information becomes clearer for the user.
- When adding an effect, justify what state it communicates.
- If a feature is cool but not yet useful, postpone it.

## Short Mantra
```text
Jarvis = what the system is.
SupCom = how system state becomes legible.
Claw3D = how runtime and visualization stay separate.
GodMode = attitude, not architecture.
```

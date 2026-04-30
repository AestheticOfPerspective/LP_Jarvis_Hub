# Jarvis Hub

`Jarvis_Hub` is a web-first foundation for a personal AI command hub.

The product goal is not a themed chatbox. It is a `Jarvis-style supervisory system` with:
- a central supervisor
- specialist agents
- tool execution
- memory
- observability
- a command surface that makes system state legible

## Current Scope
- early foundation-stage repo
- `Next.js + TypeScript` shell with typed mock command, observability, runtime, policy, and supervisor datasets
- architecture, role contracts, and visual direction documented first
- no live runtime, browser command submission, live event stream, or production agent backend yet

## Core References
- `JARVIS`: positive system model
- `Ultron`: anti-reference for alignment and uncontrolled autonomy
- `Supreme Commander / Forged Alliance`: semantic zoom and information design
- `Claw3D`: runtime-first visualization architecture
- `LP_GodMode_Bot`: persona and local FOSS DNA

## Repo Layout
- `CLAUDE.md`: repo charter, principles, references, and build order
- `docs/architecture.md`: layered system architecture and boundaries
- `docs/agent-roles.md`: initial agent contracts and responsibilities
- `src/app/`: current application shell
- `src/components/`: reusable HUD sections
- `src/lib/agents/`: typed mock command/runtime/policy data

## Commands
```bash
npm install
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## Near-Term Goals
1. keep mock command intake and routing preview honest
2. evolve the web shell into a real command surface
3. keep the observability timeline as mock provenance until execution exists
4. add memory-aware retrieval and approval flows
5. only then consider live browser command submission

## Design Direction
- dark premium sci-fi HUD
- one main command theater with support panels
- status and risk readable at a glance
- motion only when it communicates state
- macro system health before deep detail

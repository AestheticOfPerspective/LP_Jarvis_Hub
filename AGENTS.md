# AGENTS.md — Jarvis_Hub

## Stack
Next.js 15 + TypeScript (React 19). `npm` with `package-lock.json`.

## Commands
- `npm run lint` → `npm run typecheck` → `npm run build`
- No test runner; don't invent tests.

## Tooling
- ESLint flat config: `next/core-web-vitals` + `next/typescript`.
- `@/*` → `src/*`; never edit `.next/`, `*.tsbuildinfo`.

## App
- `src/app/layout.tsx`: root layout, metadata, global CSS.
- `src/app/page.tsx`: Arcade shell + observability timeline.
- `src/components/arcade/shell.tsx`: `export const`, not `Object.assign`.
- `src/lib/agents/`: typed mock data (no live APIs/auth/DB).

## Conventions
- `next/link` for internal nav; label UI state `static`/`mock`/`real`.
- Not LP_GodMode_Bot architecture; not movie-themed chat UI.

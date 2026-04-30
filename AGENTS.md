# AGENTS.md

## Scope
- Applies to the entire `Jarvis_Hub` repo.
- Read `CLAUDE.md` for product direction and design constraints; keep this file focused on execution facts.

## Current Reality
- This is an early-stage single-app repo, not a monorepo.
- There is no live agent runtime, backend, test suite, CI workflow, or codegen.
- The current product is a static `Next.js` App Router shell plus architecture docs.

## Source Of Truth
- Trust `package.json` scripts over prose.
- Current runnable commands are:
  - `npm install`
  - `npm run dev`
  - `npm run lint`
  - `npm run typecheck`
  - `npm run build`
  - `npm run start`
- `npm` is the package manager here because `package-lock.json` is checked in.

## Verification
- Preferred verification order after changes: `npm run lint` -> `npm run typecheck` -> `npm run build`.
- There are no tests yet, so do not claim test coverage or test fixes.

## App Entrypoints
- `src/app/layout.tsx`: root layout and page metadata.
- `src/app/page.tsx`: current home page and main command-surface shell.
- `src/app/globals.css`: global HUD styling and responsive layout rules.

## Tooling Quirks
- ESLint uses flat config in `eslint.config.mjs` with `next/core-web-vitals` and `next/typescript` via `FlatCompat`.
- `next-env.d.ts` is intentionally ignored by ESLint; do not try to “fix” its triple-slash reference.
- TypeScript path alias `@/*` maps to `src/*`.
- Generated artifacts like `.next/` and `*.tsbuildinfo` are ignored; do not edit generated files.

## Working Conventions
- Keep changes small and modular; the repo charter explicitly prefers composable modules over giant files.
- Do not invent a fake runtime in the UI. If you add state, make it clear whether it is static, mock, or real.
- Do not steer the project toward `LP_GodMode_Bot` architecture, an office-sim `Claw3D` clone, or a pure movie-themed chat UI. Those are reference inputs, not implementation templates.

## Useful Docs
- `CLAUDE.md`: project boundaries, product intent, build order, and design rules.
- `docs/architecture.md`: layered system model and runtime-vs-UI boundary.
- `docs/agent-roles.md`: current role definitions.
- `docs/reference-matrix.md`: what each inspiration source should and should not influence.

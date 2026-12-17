# AGENTS.md — Project Guidelines & Coding Standards

This document is the primary entry point for all AI coding agents and human contributors working on `portfolio-3d`. **Before writing or modifying any code, read and strictly follow the standards in `docs/rule-coding/`.**

---

## 1. Project Overview & Tech Stack

- **Goal:** Interactive 3D portfolio inspired by cozy Da Lat wooden dioramas (built as a clean open-source template for easy forking and customization).
- **Core:** React 19, TypeScript (strict), Vite 6
- **3D Graphics:** Three.js (`r174`), `@react-three/fiber` (v9), `@react-three/drei` (v10)
- **UI & Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), `clsx`, `tailwind-merge` (`cn`), `lucide-react`
- **State & i18n:** Zustand v5, `src/i18n.ts` (`vi.json` / `en.json`)
- **Quality Tooling:** ESLint 9 (Flat Config), Prettier, EditorConfig, Husky

---

## 2. Mandatory Standards Index (`docs/rule-coding/`)

| #   | Document                                                                  | Scope                                                                                                                 |
| :-- | :------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------- |
| 1   | [1-coding-rules.md](./docs/rule-coding/1-coding-rules.md)                 | Path alias `@/`, no nested ternaries, no nested `if/else`, constants over magic strings, naming & strict TypeScript   |
| 2   | [2-feature-architecture.md](./docs/rule-coding/2-feature-architecture.md) | `app/` · `features/` · `locales/` · `shared/` structure, unidirectional dependencies, feature Public API (`index.ts`) |
| 3   | [3-threejs-r3f-rules.md](./docs/rule-coding/3-threejs-r3f-rules.md)       | Zero allocation & no `setState` inside `useFrame`, mandatory GPU `.dispose()`, `InstancedMesh`, `dpr={[1, 2]}`        |
| 4   | [4-ui-tailwind-i18n.md](./docs/rule-coding/4-ui-tailwind-i18n.md)         | Tailwind v4 semantic tokens, `cn()` helper, HUD `pointer-events`, synced `vi.json`/`en.json`, accessibility           |
| 5   | [5-git-testing-workflow.md](./docs/rule-coding/5-git-testing-workflow.md) | GitHub Flow (`main` + `feat/*`), Conventional Commits, quality gates, and open-source security                        |

---

## 3. Non-Negotiable Rules

1. **Max 1 level of relative imports (`./` or `../`)**: Any import crossing 2+ directory levels must use the `@/` path alias.
2. **No nested ternaries**: Extract 3+ branch conditions into a dedicated helper function or lookup object.
3. **No nested `if / else`** (including `if` inside `if`): Use **guard clauses (early returns)**, **lookup objects (`Record`)**, or **pure external helper functions**.
4. **No magic string comparisons**: All domain states, DOM tag names, and commands must be declared as `as const` objects in `src/shared/constants/` or `src/shared/config/`.
5. **Respect feature boundaries**: `shared/` must never import from `features/`; cross-feature imports must go through the target feature's `index.ts`.
6. **Three.js / R3F performance**: Never allocate `new THREE.*` or call `setState` inside `useFrame`; always `.dispose()` manually created `Geometry`, `Material`, and `Texture` instances.
7. **Theme, Tailwind v4 canonical classes & i18n parity**: Keep all UI strings synchronized in `vi.json` and `en.json`; always use semantic Tailwind tokens (`bg-card`, `text-ink`, `text-pine`, etc.) instead of hardcoded hex colors in JSX, and prefer Tailwind v4 canonical spacing utilities (e.g., `-left-5.25` instead of `-left-[21px]`) over unnecessary arbitrary values.

---

## 4. Verification Commands

Both `.husky/pre-commit` and `.husky/pre-push` automatically enforce full-project `format:check`, strict `lint` (`--max-warnings 0`), and `build` (`tsc -b && vite build`), halting immediately at the first violation. Run manually with:

```powershell
npm run check
```

Or step-by-step:

```powershell
npm run format:check
npm run lint
npm run typecheck
npm run build
```

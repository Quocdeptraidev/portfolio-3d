# 2. Feature-Based Architecture

The project uses a **Feature-Based Architecture** to isolate domains, prevent tangled cross-imports, and make the codebase easy for open-source contributors to customize.

---

## 1. Directory Layout

```text
src/
├── app/                      # Root composition (App.tsx, top-level providers)
├── assets/                   # Imported static assets (images, svgs...)
├── features/                 # Self-contained domain features
│   ├── hud/                  # Floating UI overlay (Header, Toolbar, BottomNav, Modals)
│   ├── portfolio/            # Portfolio domain (components, constants, data, hooks, types, utils)
│   └── scene/                # 3D world (Canvas, components, environment, studio, hooks, store)
├── locales/                  # i18n JSON dictionaries (vi.json, en.json)
├── shared/                   # Reusable cross-feature resources
│   ├── components/           # Shared UI primitives (Button, Card, Badge...)
│   ├── config/               # Static configs (controls.ts, hotspots.ts)
│   ├── constants/            # Normalized cross-feature constants (app.ts, dom.ts, links.ts, scene.ts)
│   ├── hooks/                # Shared React hooks (useThemeEffect.ts)
│   ├── styles/               # CSS design tokens (tokens.css)
│   ├── types/                # Shared TypeScript interfaces/types (common.ts)
│   └── utils/                # Pure utilities (cn.ts, math.ts, proceduralTextures.ts)
├── i18n.ts                   # Translation helper
├── index.css                 # Tailwind CSS v4 entry point
└── main.tsx                  # React entry point
```

---

## 2. Dependency Direction

Always enforce a strict unidirectional dependency flow:

```text
app/ ──▶ features/ ──▶ shared/ & locales/
```

- **`shared/` MUST NEVER import from `features/` or `app/`.** Everything in `shared/` must remain domain-agnostic and reusable.
- **No deep cross-feature imports:**
  - Every feature exposes a barrel `index.ts` as its Public API.
  - When `hud` consumes state or hooks from `scene`, import through `@/features/scene` rather than reaching into internal files.

```ts
// BAD — bypassing a feature's public boundary
import { useCameraController } from '@/features/scene/hooks/useCameraController';

// GOOD — importing via the feature's barrel index.ts
import { useCameraController } from '@/features/scene';
```

---

## 3. Separation of Concerns & File Size

- **Separate logic from presentation:**
  - Extract keyboard listeners, controllers, and state derivations into **custom hooks** (`hooks/`) or **pure functions** (`utils/`).
  - Keep components focused on binding state and rendering JSX / 3D meshes.
- **Keep files focused:** When a component grows beyond ~200 lines or handles multiple distinct visual sections, split it into cohesive sub-components within the same feature folder.
- **Keep data separate from 3D code:** Store all personal content (profile, projects, skills, experience) under `src/features/portfolio/data/` (with external links in `src/features/portfolio/constants/links.ts`) so anyone forking the template can customize it without editing Three.js components.

# 3D Cozy Portfolio · Một góc Đà Lạt

<p align="center">
  <a href="https://nguyenvietquocportfolio-zeta.vercel.app/" target="_blank" rel="noopener noreferrer">
    <img src="./public/og-preview.jpg" alt="3D Cozy Portfolio — Một góc Đà Lạt" width="100%" />
  </a>
</p>

<p align="center">
  <a href="https://nguyenvietquocportfolio-zeta.vercel.app/" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/Live_Demo-Vercel-536B4B?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FQuocdeptraidev%2Fportfolio-3d" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/Deploy_with-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Deploy with Vercel" />
  </a>
  <a href="https://github.com/Quocdeptraidev/portfolio-3d/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-C4744B?style=for-the-badge" alt="MIT License" />
  </a>
  <img src="https://img.shields.io/badge/Maintained-Yes-536B4B?style=for-the-badge" alt="Maintained" />
  <img src="https://img.shields.io/github/last-commit/Quocdeptraidev/portfolio-3d?style=for-the-badge&color=8F6848" alt="Last Commit" />
  <img src="https://img.shields.io/github/stars/Quocdeptraidev/portfolio-3d?style=for-the-badge&color=C99A55" alt="GitHub Stars" />
  <img src="https://img.shields.io/github/issues/Quocdeptraidev/portfolio-3d?style=for-the-badge&color=536B4B" alt="GitHub Issues" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Three.js-r174-000000?style=flat-square&logo=three.js&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/React_Three_Fiber-v9-111827?style=flat-square" alt="React Three Fiber" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Zustand-v5-443E38?style=flat-square" alt="Zustand" />
</p>

> A lightweight, interactive **3D developer portfolio** inspired by cozy **Da Lat wooden dioramas** — built with **React 19**, **TypeScript**, **Three.js (React Three Fiber)**, **Tailwind CSS v4**, and **Vite 6**.
>
> Designed as a clean, **fork-friendly open-source template** with strict **Feature-Based Architecture**, zero external 3D model downloads, and production-grade performance.

---

<details open>
  <summary><h2>Table of Contents</h2></summary>

1. [Live Demo & Highlights](#live-demo--highlights)
2. [Lighthouse & Performance Optimizations](#lighthouse--performance-optimizations)
3. [Interactive 3D Studio & Shortcuts](#interactive-3d-studio--shortcuts)
4. [Tech Stack](#tech-stack)
5. [Folder Structure](#folder-structure)
6. [Getting Started](#getting-started)
7. [Fork & Customize in 5 Minutes](#fork--customize-in-5-minutes)
8. [Available Scripts & Quality Gates](#available-scripts--quality-gates)
9. [Deployment](#deployment)
10. [Community Showcase](#community-showcase)
11. [Contributing, Security & License](#contributing-security--license)

</details>

---

## Live Demo & Highlights

**Production Demo:** [https://nguyenvietquocportfolio-zeta.vercel.app/](https://nguyenvietquocportfolio-zeta.vercel.app/)

- **100% Procedural 3D Diorama (0 KB `.glb/.gltf`):** The wooden cabin, pine forest, fireflies, hydrangea garden, workstation monitor, cork pinboard, wall-mounted CV clipboard, and eaves wind chime are generated purely with Three.js geometry and procedural `CanvasTexture`.
- **Cozy Day / Night Atmosphere:** Smooth lighting, fog, lantern glow, and Tailwind CSS v4 semantic theme switching (`tokens.css`), automatically persisted in `localStorage`.
- **Tailored Interactive Portfolio Views:**
  - **About (Opened by Default):** Recruiter-friendly introduction, Frontend + Backend (NestJS) capabilities, key metrics, and 1-click PDF Resume link.
  - **Workstation Monitor (`Projects`):** 2-column desktop-OS monitor view with personal/company filters, highlights, tech tags, live demos, and GitHub links.
  - **Bookshelf Pinboard (`Skills`):** Corkboard 3×2 layout featuring 26 inline SVG tech icons and verifiable AWS Credly certification card.
  - **Avatar Callout Timeline (`Journey`):** 3D close-up camera framing the character with an animated curved callout arrow, career milestones, and photo lightbox.
  - **Tea Corner (`Contact`):** Anti-spam email assembly, 1-click copy with clipboard fallback, GitHub, LinkedIn, and Resume access.
- **Playful 3D Easter Eggs:**
  - **Brass Wind Chime:** Gently sways with the mountain breeze; clicking triggers a gust animation and synthesizes a pentatonic bell chord via **Web Audio API (0 KB audio assets)**.
  - **Wall-Mounted CV:** Clicking the hanging CV clipboard beside the window opens the PDF resume in a new tab.
  - **Hydrangea Garden:** Clicking the flower bed tilts the watering can, animates water droplets, and bounces the blooms.
- **Built-in Bilingual i18n (`VI / EN`):** Synchronized Vietnamese and English dictionaries persisted across refreshes.
- **Resilient UX:** Portrait-responsive 3D camera scaling for mobile screens + `WebGLErrorBoundary` & `webglcontextlost` fallback backdrop so all 5 sections and Resume remain accessible even on non-WebGL browsers.

---

## Lighthouse & Performance Optimizations

Measured in **Chrome Incognito** against the production Vercel deployment:

<p align="center">
  <img src="./.github/images/lighthouse-score.png" alt="Lighthouse Score: Performance 86, Accessibility 100, Best Practices 100, SEO 100" width="520" />
</p>

| Metric             |  Score  | Key Optimizations Applied                                                                                               |
| :----------------- | :-----: | :---------------------------------------------------------------------------------------------------------------------- |
| **Performance**    | **86**  | Procedural geometry (0 KB 3D models), `InstancedMesh` pine forest, lazy-loaded views, Vite `manualChunks`, WebP images  |
| **Accessibility**  | **100** | WCAG AA contrast tokens (`tokens.css`), `aria-label` landmarks, keyboard navigation (`1–5`, `Q/E/R/T/Esc`), focus rings |
| **Best Practices** | **100** | Strict `noopener noreferrer` external links, WebGL Error Boundary, full GPU `.dispose()`, zero console errors           |
| **SEO**            | **100** | Semantic HTML, `canonical` + Open Graph (`1200×630` JPEG) + Twitter Cards, `robots.txt`, non-blocking Google Fonts      |

### Engineering Practices Under the Hood

- **Zero allocations inside `useFrame`:** Reusable module-level `THREE.Vector3` scratch objects and frame-rate-independent `damp()` interpolation prevent garbage-collection spikes.
- **Mandatory GPU cleanup:** Every manually created `CanvasTexture`, `Geometry`, and `Material` is disposed on unmount to avoid WebGL memory leaks.
- **Code-splitting & lazy loading:** All 5 portfolio views are lazily imported via `src/features/portfolio/views.ts` while Vite splits `react-vendor`, `three-core`, and `r3f-vendor` into cacheable vendor chunks.
- **Smooth HUD scrolling over WebGL:** Avoided heavy `backdrop-blur` on scrollable overlay panels over `<Canvas>` and isolated `onWheel` propagation to maintain 60 FPS scrolling.

---

## Interactive 3D Studio & Shortcuts

| Shortcut / Action    | Result                                                     |
| :------------------- | :--------------------------------------------------------- |
| `Drag` / `Scroll`    | Orbit and zoom around the Da Lat wooden studio             |
| `1` – `5`            | Jump directly to About, Projects, Skills, Journey, Contact |
| `Q` / `E`            | Rotate camera left / right by 45°                          |
| `R`                  | Reset camera to the default diorama view                   |
| `T`                  | Toggle Soft Morning Sun (Day) / Gentle Night (Night)       |
| `Space`              | Pause / resume ambient animations                          |
| `Esc`                | Close the active panel and return to full studio view      |
| Click **Wind Chime** | Ring the brass wind chime with Web Audio pentatonic tones  |
| Click **Wall CV**    | Open the PDF resume directly in a new tab                  |
| Click **Hydrangeas** | Water the garden blooms with the animated watering can     |

---

## Tech Stack

| Layer            | Technologies                                                                    |
| :--------------- | :------------------------------------------------------------------------------ |
| **Core**         | React 19, TypeScript (strict), Vite 6                                           |
| **3D Graphics**  | Three.js (`r174`), `@react-three/fiber` v9, `@react-three/drei` v10             |
| **Styling & UI** | Tailwind CSS v4 (`@tailwindcss/vite`), `clsx`, `tailwind-merge`, `lucide-react` |
| **State & i18n** | Zustand v5, lightweight typed i18n (`src/i18n.ts` + `vi.json` / `en.json`)      |
| **Quality**      | ESLint 9 (Flat Config, `--max-warnings 0`), Prettier, Husky pre-commit/push     |

---

## Folder Structure

Built with a strict unidirectional **Feature-Based Architecture** (`app/ -> features/ -> shared/`):

```text
portfolio-3d/
├── .github/                      # Issue/PR templates & README showcase assets
├── .husky/                       # Automated pre-commit & pre-push quality gates
├── docs/
│   └── rule-coding/              # Coding standards, R3F rules, Tailwind/i18n & Git workflow
├── public/
│   ├── cv/                       # Static PDF resume served directly
│   ├── favicon.svg               # SVG favicon
│   ├── og-preview.jpg            # 1200x630 Open Graph social preview card
│   └── robots.txt                # Search engine crawler policy
├── src/
│   ├── app/
│   │   └── App.tsx               # Root composition, persisted locale & theme hook
│   ├── assets/
│   │   └── images/               # Optimized images (WebP / PNG) for timeline cards
│   ├── features/
│   │   ├── hud/                  # Floating HUD overlay (Header, BottomNav, CameraToolbar)
│   │   ├── portfolio/            # Self-contained portfolio domain
│   │   │   ├── components/       # About, WorkstationMonitor, SkillsPinboard, AvatarTimeline, Contact, TechIcon
│   │   │   ├── constants/        # Domain enums, external links, anti-spam email parts
│   │   │   ├── data/             # Personal content (profile.ts, projects.ts, skills.ts)
│   │   │   ├── hooks/            # Feature hooks (useCopyEmail.ts)
│   │   │   ├── types/            # Portfolio TypeScript interfaces
│   │   │   ├── utils/            # Project badge/filter helpers & email builder
│   │   │   ├── views.ts          # Lazy-loaded view registry & hotspot maps
│   │   │   └── index.ts          # Feature Public API (InspectorPanel)
│   │   └── scene/                # 3D world domain
│   │       ├── components/       # CameraRig, InteractiveMesh, LightingAndSky, WebGLErrorBoundary, Fallback
│   │       ├── environment/      # Atmosphere, InstancedMesh PineTrees, TerrainBase
│   │       ├── hooks/            # useCameraController, useSceneKeyboardControls
│   │       ├── store/            # Zustand scene store (timeOfDay, activeHotspot, hoveredProp)
│   │       ├── studio/           # WoodenCabin, WorkDesk, BookshelfWall, Avatar, TeaCorner, WallResume, WindChime, GardenPatch
│   │       ├── utils/            # WebGL capability check & Web Audio wind chime synthesizer
│   │       ├── PortfolioCanvas.tsx
│   │       └── index.ts          # Feature Public API
│   ├── locales/                  # Synchronized vi.json & en.json dictionaries
│   ├── shared/                   # Domain-agnostic cross-feature primitives
│   │   ├── config/               # Keyboard controls & 3D hotspot camera presets
│   │   ├── constants/            # Cross-feature constants (app, dom, links, scene)
│   │   ├── hooks/                # useThemeEffect
│   │   ├── styles/               # Semantic Day/Night Tailwind v4 design tokens (tokens.css)
│   │   ├── types/                # Shared core types (common.ts)
│   │   └── utils/                # cn, math (clamp/lerp/damp), proceduralTextures, storage
│   ├── i18n.ts
│   ├── index.css
│   └── main.tsx
├── AGENTS.md                     # Entry-point guide for contributors & AI coding agents
├── index.html                    # SEO, Open Graph & non-blocking font loading
└── vite.config.ts                # Path alias @/ and vendor chunk splitting
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20` (recommended `22+`)
- **npm** `>= 10`

### Local Setup

```bash
# 1. Fork the repository on GitHub, then clone your fork
git clone https://github.com/<your-username>/portfolio-3d.git
cd portfolio-3d

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Fork & Customize in 5 Minutes

You do **not** need to edit any Three.js or 3D rendering code to make this portfolio yours. Just follow this checklist:

| Step | File(s) to Edit                                | What to Customize                                                          |
| :--: | :--------------------------------------------- | :------------------------------------------------------------------------- |
|  1   | `src/features/portfolio/constants/links.ts`    | Your GitHub, LinkedIn, project demo/repo URLs, Credly badges & email parts |
|  2   | `src/features/portfolio/data/profile.ts`       | Name, role, location, bio summary, FE/BE capabilities & highlight metrics  |
|  3   | `src/features/portfolio/data/projects.ts`      | Your personal & company projects, highlights, tech tags & links            |
|  4   | `src/features/portfolio/data/skills.ts`        | Tech stack groups, certifications & career timeline milestones             |
|  5   | `public/cv/` & `src/shared/constants/links.ts` | Replace the PDF resume and update `RESUME_PDF_PATH`                        |
|  6   | `src/locales/vi.json` & `src/locales/en.json`  | Update brand name, subtitle & any custom UI strings (keep both in sync)    |
|  7   | `index.html` & `public/og-preview.jpg`         | Update page `<title>`, SEO meta tags, `canonical`/`og:url` & OG image      |
|  8   | `src/shared/styles/tokens.css` _(optional)_    | Tweak Day/Night pastel palette and fonts                                   |
|  9   | `src/shared/config/hotspots.ts` _(optional)_   | Fine-tune camera positions, targets & hotspot labels                       |

> **Tip:** Before opening a PR or deploying, run `npm run check` to verify Prettier formatting, strict ESLint (`--max-warnings 0`), TypeScript (`tsc -b`), and the production Vite bundle in one command.

---

## Available Scripts & Quality Gates

| Command                | Description                                                  |
| :--------------------- | :----------------------------------------------------------- |
| `npm run dev`          | Start the Vite development server at `http://localhost:5173` |
| `npm run check`        | Run full quality gate: `format:check` + `lint` + `build`     |
| `npm run build`        | Run TypeScript project check (`tsc -b`) and build `dist/`    |
| `npm run preview`      | Preview the production `dist/` bundle locally                |
| `npm run typecheck`    | Run strict TypeScript checking without emitting files        |
| `npm run lint`         | Run ESLint across the entire repo with `--max-warnings 0`    |
| `npm run lint:fix`     | Auto-fix ESLint issues where possible                        |
| `npm run format`       | Format all files with Prettier                               |
| `npm run format:check` | Verify Prettier formatting across the entire project         |

Both `.husky/pre-commit` and `.husky/pre-push` automatically enforce `format:check`, `lint`, and `build` so `main` always stays green. Full project rules are documented in [AGENTS.md](./AGENTS.md) and [docs/rule-coding/](./docs/rule-coding/).

---

## Deployment

### Vercel (Recommended — 1-Click)

Deploy your own copy to Vercel in under 60 seconds:

<p>
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FQuocdeptraidev%2Fportfolio-3d" target="_blank" rel="noopener noreferrer">
    <img src="https://vercel.com/button" alt="Deploy with Vercel" />
  </a>
</p>

Or deploy manually from your fork:

1. Click **Use this template** (or **Fork**) on GitHub.
2. Import your repository on [Vercel](https://vercel.com/new).
3. Keep the detected Vite defaults:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy — then update `canonical`, `og:url`, `og:image`, and `twitter:image` in `index.html` with your production URL.

### Cloudflare Pages / Netlify

Works out of the box with `npm run build` and output directory `dist`.

---

## Community Showcase

Built your own portfolio from this template? **Open a Pull Request** to add your site to the table below — we'd love to feature your studio!

| Author               | Live Portfolio                                                                              | Customization Highlights                                       |
| :------------------- | :------------------------------------------------------------------------------------------ | :------------------------------------------------------------- |
| **Nguyen Viet Quoc** | [nguyenvietquocportfolio-zeta.vercel.app](https://nguyenvietquocportfolio-zeta.vercel.app/) | Original Da Lat wooden studio (VI/EN · Day/Night · Wind Chime) |

> **How to add yours:** Fork the repo, add a row to the table above in `README.md`, and submit a Pull Request with title `docs(showcase): add <your-name> portfolio`.

---

## Community Showcase

Built your own portfolio from this template? **Open a Pull Request** to add your site to the table below — we'd love to feature your studio!

| Author               | Live Portfolio                                                                              | Customization Highlights                                       |
| :------------------- | :------------------------------------------------------------------------------------------ | :------------------------------------------------------------- |
| **Nguyen Viet Quoc** | [nguyenvietquocportfolio-zeta.vercel.app](https://nguyenvietquocportfolio-zeta.vercel.app/) | Original Da Lat wooden studio (VI/EN · Day/Night · Wind Chime) |

> **How to add yours:** Fork the repo, add a row to the table above in `README.md`, and submit a Pull Request with title `docs(showcase): add <your-name> portfolio`.

---

## Contributing, Security & License

- **Contributing:** Contributions, bug fixes, and feature suggestions are warmly welcomed! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and follow our [Code of Conduct](./CODE_OF_CONDUCT.md).
- **Security:** If you discover a security issue, please follow the reporting steps in [SECURITY.md](./SECURITY.md).
- **License:** Licensed under the **MIT License** — see [LICENSE](./LICENSE) for full details.

---

<p align="center">
  Crafted with coffee, pine breeze, and clean TypeScript by <a href="https://github.com/Quocdeptraidev"><strong>Nguyen Viet Quoc</strong></a>.
</p>

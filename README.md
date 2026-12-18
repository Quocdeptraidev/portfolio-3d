# 3D Cozy Portfolio · Một góc Đà Lạt

A lightweight, interactive 3D portfolio template inspired by cozy Da Lat wooden dioramas — built with **React 19**, **TypeScript**, **Three.js (React Three Fiber)**, **Tailwind CSS v4**, and **Vite**.

> **Open-source template:** Designed with a clean feature-based architecture so anyone in the community can fork, customize their personal data in minutes, and deploy their own 3D portfolio.

---

## Features

- **Procedural 3D Diorama:** Lightweight Three.js / React Three Fiber scene with day & night lighting, fog, and interactive hotspots.
- **Cozy Da Lat Theme:** Warm pastel Day theme and soft Night theme powered by Tailwind CSS v4 `@theme` design tokens.
- **Built-in i18n:** Ready-to-use Vietnamese (`vi`) and English (`en`) localization in `src/locales/`.
- **Feature-Based Architecture:** Clean separation between `app/`, `features/`, `locales/`, and `shared/`.
- **Developer Experience:** Strict TypeScript, ESLint (Flat Config), Prettier, and Husky pre-commit hooks.

---

## Tech Stack

- **Framework:** React 19, TypeScript, Vite
- **3D Graphics:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), `clsx`, `tailwind-merge`
- **State & Icons:** Zustand, Lucide React
- **Code Quality:** ESLint 9, Prettier, Husky

---

## Project Structure

```text
├── .github/                  # Issue & Pull Request templates
├── .husky/                   # Git pre-commit hooks
├── public/                   # Static assets (favicon, CV, etc.)
└── src/
    ├── app/                  # Application root (App.tsx)
    ├── assets/               # Imported static assets
    ├── features/
    │   ├── hud/              # Floating HUD overlay (header, controls, navigation)
    │   ├── portfolio/        # Portfolio domain (components, constants, data, hooks, types, utils)
    │   └── scene/            # 3D Canvas, environment, studio objects, store
    ├── locales/              # i18n JSON dictionaries (vi.json, en.json)
    ├── shared/
    │   ├── components/       # Reusable UI primitives
    │   ├── config/           # Hotspot & camera configurations
    │   ├── constants/        # Cross-feature shared constants
    │   ├── hooks/            # Cross-feature React hooks
    │   ├── styles/           # Design tokens (tokens.css)
    │   ├── types/            # Shared TypeScript interfaces (common.ts)
    │   └── utils/            # Utilities (cn, math, procedural textures)
    ├── i18n.ts               # Translation helper
    ├── index.css             # Tailwind CSS v4 entry
    └── main.tsx              # React entry point
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20` (recommended `22+`)
- **npm** `>= 10`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

---

## Customizing for Your Own Portfolio

You do **not** need to modify the 3D rendering core to personalize your portfolio:

1. **Profile, Projects & Skills:** Edit files inside `src/features/portfolio/data/` (`profile.ts`, `projects.ts`, `skills.ts`) and external links in `src/features/portfolio/constants/links.ts`.
2. **Translations (VI / EN):** Update `src/locales/vi.json` and `src/locales/en.json`.
3. **Interactive Camera Spots:** Adjust labels and camera focus presets in `src/shared/config/hotspots.ts`.
4. **Colors & Fonts:** Customize Day/Night theme variables in `src/shared/styles/tokens.css`.

---

## Available Scripts

| Command                | Description                                      |
| :--------------------- | :----------------------------------------------- |
| `npm run dev`          | Start Vite development server                    |
| `npm run build`        | Type-check and build production bundle           |
| `npm run preview`      | Preview production build locally                 |
| `npm run typecheck`    | Run TypeScript type checking (`tsc -b --noEmit`) |
| `npm run lint`         | Run ESLint across the codebase                   |
| `npm run lint:fix`     | Automatically fix ESLint issues                  |
| `npm run format`       | Format codebase with Prettier                    |
| `npm run format:check` | Check Prettier formatting                        |

---

## Contributing

Contributions, issues, and feature requests are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and follow our [Code of Conduct](./CODE_OF_CONDUCT.md).

## Security

If you discover a security vulnerability, please follow the instructions in [SECURITY.md](./SECURITY.md).

## License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

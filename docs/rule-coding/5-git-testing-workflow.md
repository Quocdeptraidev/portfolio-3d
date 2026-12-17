# 5. Git, Commit & Quality Workflow

Workflow conventions for maintaining a clean, secure, and contributor-friendly open-source repository.

---

## 1. Branching Strategy (GitHub Flow)

- `main`: Always green, production-ready, and deployable.
- Create focused short-lived branches from `main`:
  - `feat/<feature-name>`: New features (e.g., `feat/wooden-studio`, `feat/portfolio-hud`).
  - `fix/<bug-description>`: Bug fixes (e.g., `fix/camera-zoom-bounds`).
  - `refactor/<scope>`: Structural refactors without behavior changes.
  - `docs/<topic>`: Documentation, rules, README updates.
  - `chore/<task>`: Tooling, dependencies, build configuration.

---

## 2. Commit Messages (Conventional Commits)

Write concise English commit messages in the imperative mood:

```text
<type>(<scope>): <short imperative description>
```

Examples:

- `feat(scene): add pine trees with instanced mesh wind animation`
- `refactor(controls): extract keyboard shortcuts and constants`
- `docs(rules): add coding standards and AGENTS.md guidelines`

---

## 3. Quality Gates Before Commit / PR

Husky (`.husky/pre-commit`) automatically enforces `lint` and `typecheck`. Before opening a pull request, ensure all four checks pass cleanly:

```powershell
npm run format:check
npm run lint
npm run typecheck
npm run build
```

---

## 4. Open-Source Security Hygiene

- **NEVER commit** `.env` files, API keys, tokens, credentials, or private company internals.
- If environment variables are introduced later, commit only a placeholder `.env.example`.
- For private/company projects (e.g., internal GitLab work), describe only your role, tech stack, and technical impact — never expose proprietary code or private URLs.

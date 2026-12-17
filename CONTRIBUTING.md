# Contributing to 3D Cozy Portfolio

Thank you for considering contributing to this project! Every contribution — whether a bug fix, 3D scene optimization, new theme, translation, or documentation improvement — is warmly appreciated.

## Code of Conduct

Please read and respect our [Code of Conduct](./CODE_OF_CONDUCT.md) in all interactions within this repository.

---

## How to Contribute

### 1. Fork & Clone

1. Fork this repository on GitHub.
2. Clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/<your-repo>.git
   cd <your-repo>
   npm install
   ```

### 2. Create a Branch

Create a descriptive branch from `main`:

```bash
git checkout -b feat/your-feature-name
# or
git checkout -b fix/issue-description
```

### 3. Follow Project Conventions

- Keep features isolated inside `src/features/<feature-name>/`.
- Place shared UI, utilities, hooks, types, and data in `src/shared/`.
- Add user-facing strings to both `src/locales/vi.json` and `src/locales/en.json`.
- For Three.js / React Three Fiber code: avoid allocating new geometries, materials, or vectors inside `useFrame`, and dispose custom resources cleanly.

### 4. Verify Before Opening a Pull Request

Run all checks locally before pushing:

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
```

### 5. Submit a Pull Request

- Keep PRs focused and small when possible.
- Include screenshots or short recordings for visual / 3D changes.
- Reference any related issue numbers in the PR description.

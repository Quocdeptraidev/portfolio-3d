# 1. Coding Rules

These rules apply to all TypeScript and React files in the repository to keep code clean, predictable, and strictly typed.

---

## 1. Imports & Path Alias

- Allow at most **1 level of relative imports (`./` or `../`)** within the same module/feature.
- **NEVER** use deep relative imports (`../../...`, `../../../...`). Always use the `@/` alias mapped to `src/`.
- Recommended import order:
  1. External packages (`react`, `three`, `@react-three/fiber`, `lucide-react`, etc.)
  2. Internal alias imports (`@/features/...`, `@/shared/...`, `@/i18n`)
  3. Same-folder relative imports (`./...`)

```ts
// BAD — deep relative import
import { TIME_OF_DAY } from '../../../shared/constants';

// GOOD — path alias
import { TIME_OF_DAY } from '@/shared/constants';
```

---

## 2. No Nested Ternaries

- **NEVER** write nested ternary expressions (`a ? b : c ? d : e`).
- For 3 or more outcomes, extract a **pure helper function** (with early returns) or a **lookup object**.

```ts
// BAD — nested ternary
const targetOpacity = isActive ? 0.72 : isHovered ? 0.45 : 0;

// GOOD — dedicated helper function
function getRingTargetOpacity(isActive: boolean, isHovered: boolean): number {
  if (isActive) return 0.72;
  if (isHovered) return 0.45;
  return 0;
}
```

---

## 3. No Nested `if / else`

- **NEVER** write `if` statements nested inside another `if`, or long `if / else if / else` chains.
- Always prefer one of these patterns:
  1. **Guard Clauses (Early Returns):** Exit early for invalid or edge cases at the top of the function.
  2. **Lookup Object (`Record<Key, Value | Handler>`):** Map keys directly to values or handlers.
  3. **Pure External Helper:** Move branching logic into a clearly named standalone function.

```ts
// BAD — nested if
if (activeHotspot) {
  const hotspot = getHotspotById(activeHotspot);
  if (hotspot) {
    applyPreset(hotspot.camera);
  }
}

// GOOD — helper function with early return
function resolveCameraPreset(activeHotspot: HotspotId | null): CameraPreset {
  if (!activeHotspot) return DEFAULT_CAMERA_PRESET;
  return getHotspotById(activeHotspot)?.camera ?? DEFAULT_CAMERA_PRESET;
}
```

```ts
// GOOD — lookup object instead of chained if / else if
const keyActions: Record<string, () => void> = {
  [KEYBOARD_SHORTCUTS.rotateLeft]: rotateLeft,
  [KEYBOARD_SHORTCUTS.rotateRight]: rotateRight,
  [KEYBOARD_SHORTCUTS.resetView]: resetView,
  [KEYBOARD_SHORTCUTS.toggleTimeOfDay]: toggleTimeOfDay,
  [KEYBOARD_SHORTCUTS.clearHotspot]: clearHotspot,
};

const action = keyActions[key];
if (action) {
  action();
  return;
}
```

---

## 4. Constants Over Magic Strings

- **NEVER** compare against raw string literals (`=== 'day'`, `=== 'INPUT'`, `=== 'reset'`) in business logic.
- Declare all identifiers, states, DOM tag names, and commands as `as const` objects inside `src/shared/constants/` or `src/shared/config/`.
- Derive union types directly from constants (`(typeof CONST)[keyof typeof CONST]`) to guarantee a **Single Source of Truth**.

```ts
// BAD — magic string comparison
if (timeOfDay === 'day') { ... }
if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') { ... }

// GOOD — constant / constant Set comparison
if (timeOfDay === TIME_OF_DAY.DAY) { ... }
if (TYPING_TAGS.has(target.tagName)) { ... }
```

---

## 5. Naming Conventions & Strict TypeScript

- **React / 3D Components:** `PascalCase` (`CameraRig.tsx`, `WoodenCabin.tsx`).
- **Custom Hooks:** `camelCase` prefixed with `use` (`useCameraController.ts`, `useThemeEffect.ts`).
- **Global Constants:** `UPPER_SNAKE_CASE` (`DEFAULT_CAMERA_PRESET`, `TIME_OF_DAY`, `TYPING_TAGS`).
- **Variables, functions, props:** Descriptive `camelCase`, avoiding cryptic abbreviations.
- **Strict TypeScript:**
  - Never use `any`; prefer `unknown`, generics, or accurate inferred types (e.g., `ComponentRef<typeof OrbitControls>`).
  - Provide explicit prop interfaces and return types on shared utilities/helpers.
  - Keep zero unused locals or parameters (`noUnusedLocals`, `noUnusedParameters`).

# 4. UI, Tailwind CSS v4 & i18n Rules

Standards for building the floating HUD overlay and HTML interface components on top of the 3D viewport.

---

## 1. Design Tokens & Tailwind CSS v4

- Define all Day/Night theme colors, fonts (`Nunito`, `Be Vietnam Pro`), radii, and shadows centrally in `src/shared/styles/tokens.css`, mapped via `@theme inline`.
- **DO NOT** hardcode raw hex color values in JSX (e.g., `bg-[#fbf6e9]`, `text-[#4f5b45]`). Always use semantic Tailwind tokens (`bg-card`, `border-card-border`, `text-ink`, `text-ink-muted`, `bg-pill`, `bg-pill-active`, `text-pine`, `text-sun`, `text-terracotta`, `rounded-card`, `shadow-soft`).
- Keep all global CSS resets inside `@layer base` in `src/index.css` so Tailwind v4 utilities are never overridden.

---

## 2. Class Composition With `cn()`

- Always use the `cn()` utility (`@/shared/utils/cn`, powered by `clsx` + `tailwind-merge`) when combining conditional classes or accepting an external `className` prop.

```tsx
// GOOD
<button
  type="button"
  className={cn(
    'rounded-xl px-4 py-2 text-xs font-medium transition-colors',
    isActive ? 'bg-pill-active text-on-accent' : 'text-ink hover:bg-pill',
  )}
>
  {label}
</button>
```

---

## 3. Non-Blocking HUD Layering

- The root HUD container must use `pointer-events-none` so users can freely orbit and zoom the 3D scene behind it.
- Apply `pointer-events-auto` strictly to interactive widgets (buttons, navigation bars, modals, scrollable drawers).

---

## 4. Localization (i18n) & Accessibility

- **Keep locales in sync:** Every user-facing text string, tooltip (`title`), and `aria-label` must exist in both `src/locales/vi.json` and `src/locales/en.json` with identical key structures.
- **Accessibility baseline:**
  - Always specify `type="button"` on non-submit `<button>` elements.
  - Provide both `aria-label` and `title` for icon-only buttons.
  - Preserve visible `:focus-visible` outlines for keyboard navigation.
  - Design **responsive HUD layouts** so mobile viewports (`< 720px`) remain clean without obscuring the 3D diorama.

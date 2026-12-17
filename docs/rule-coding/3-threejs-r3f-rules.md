# 3. Three.js & React Three Fiber (R3F) Rules

Follow these GPU and runtime performance rules to keep the 3D diorama running smoothly at 60 FPS across desktops, laptops, and mobile devices.

---

## 1. Zero Allocations Inside `useFrame`

- **NEVER** instantiate `new THREE.Vector3()`, `new THREE.Color()`, `new THREE.Object3D()`, or `new THREE.Matrix4()` inside `useFrame` (causes GC pauses and frame drops).
- Reuse scratch instances (`tempOffset`, `dummy`, constant `THREE.Color` values) declared at **module scope** or via `useMemo` / `useRef`.
- Always clamp frame delta: `const delta = Math.min(rawDelta, 0.1)` to prevent animation jumps when returning from a background browser tab.

```ts
// BAD — allocates a new Color 60 times per second
useFrame(() => {
  mesh.color.lerp(new THREE.Color('#1d2630'), 0.1);
});

// GOOD — reuses module-level constant
const NIGHT_BG = new THREE.Color('#1d2630');
useFrame((_, rawDelta) => {
  const delta = Math.min(rawDelta, 0.1);
  mesh.color.lerp(NIGHT_BG, 1 - Math.exp(-3.5 * delta));
});
```

---

## 2. Never Call `setState` Inside `useFrame`

- **NEVER** invoke React `useState` setters inside `useFrame` (triggers 60 React re-renders per second).
- Mutate transforms, light intensities, colors, and opacities directly through `useRef` or memoized Three.js materials.

---

## 3. GPU Memory Management (Memoize & Dispose)

- Every `THREE.Geometry`, `THREE.Material`, and `THREE.CanvasTexture` created manually in `useMemo` **MUST** call `.dispose()` in a `useEffect` cleanup function.
- Share a single memoized `Material` / `Geometry` across identical meshes (e.g., hanging lanterns, pine trees) instead of duplicating instances.

```ts
const texture = useMemo(() => createWoodTexture(), []);

useEffect(() => {
  return () => {
    texture.dispose();
  };
}, [texture]);
```

---

## 4. Draw Calls, Rendering Quality & Interactions

- **Use `InstancedMesh`** for repeated objects (pine forest, floating sunbeams/fireflies, grass tufts, pebbles).
- **Cap pixel ratio with `dpr={[1, 2]}`** on `<Canvas>` to stay crisp on Retina screens without overloading mobile GPUs.
- **Respect `isPaused`:** Every ambient animation (wind sway, fireflies, tea steam, character breathing) must pause cleanly when `isPaused` is `true` in `useSceneStore`.
- **Raycast propagation:** Wrap all clickable 3D hotspots with `InteractiveMesh` and call `event.stopPropagation()` to prevent clicks from leaking through to `onPointerMissed`.

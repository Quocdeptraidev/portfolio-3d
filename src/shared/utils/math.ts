export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function lerp(start: number, end: number, alpha: number): number {
  return start + (end - start) * alpha;
}

/**
 * Nội suy mượt không phụ thuộc FPS (frame-rate independent damping).
 */
export function damp(
  current: number,
  target: number,
  lambda: number,
  deltaSeconds: number,
): number {
  return lerp(current, target, 1 - Math.exp(-lambda * deltaSeconds));
}

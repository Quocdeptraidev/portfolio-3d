/**
 * Helper tạo HTMLCanvasElement cho procedural texture (vân gỗ, mặt cỏ, màn hình code...).
 * Sau khi cài Three.js, các hàm này sẽ được bọc bằng `new THREE.CanvasTexture(canvas)`.
 */
export function createOffscreenCanvas(
  width: number,
  height: number,
): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D | null } {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return {
    canvas,
    ctx: canvas.getContext('2d'),
  };
}

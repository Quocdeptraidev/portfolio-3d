import * as THREE from 'three';

/**
 * Tạo HTMLCanvasElement dùng làm nguồn vẽ texture 2D procedural.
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

/**
 * Tạo procedural texture thảm cỏ dịu mắt phong cách Đà Lạt.
 * Caller cần gọi `texture.dispose()` khi unmount.
 */
export function createGrassTexture(): THREE.CanvasTexture {
  const size = 256;
  const { canvas, ctx } = createOffscreenCanvas(size, size);

  if (ctx) {
    ctx.fillStyle = '#8ea276';
    ctx.fillRect(0, 0, size, size);

    // Chấm cỏ mềm với seed cố định để kết quả ổn định giữa các lần tải
    let seed = 42;
    const nextRand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const tones = ['#84996c', '#98ac80', '#7c9166', '#a4b68c'];
    for (let i = 0; i < 650; i++) {
      ctx.fillStyle = tones[i % tones.length];
      const x = nextRand() * size;
      const y = nextRand() * size;
      const r = 1.5 + nextRand() * 4.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Tạo procedural texture vân gỗ thông ấm áp cho sàn, bậc thang và nhà gỗ.
 * Caller cần gọi `texture.dispose()` khi unmount.
 */
export function createWoodTexture(baseColor = '#c9a277', grainColor = '#b48a5f'): THREE.CanvasTexture {
  const size = 256;
  const { canvas, ctx } = createOffscreenCanvas(size, size);

  if (ctx) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, size, size);

    // Các sọc vân gỗ mảnh
    ctx.strokeStyle = grainColor;
    ctx.globalAlpha = 0.35;
    for (let y = 0; y < size; y += 6) {
      ctx.lineWidth = y % 18 === 0 ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= size; x += 32) {
        const wave = Math.sin(x * 0.04 + y * 0.15) * 1.8;
        ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }

    // Khe ván ghép
    ctx.globalAlpha = 0.25;
    ctx.strokeStyle = '#6f5236';
    ctx.lineWidth = 1.5;
    for (let y = 32; y < size; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

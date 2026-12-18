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
export function createWoodTexture(
  baseColor = '#c9a277',
  grainColor = '#b48a5f',
): THREE.CanvasTexture {
  const size = 256;
  const { canvas, ctx } = createOffscreenCanvas(size, size);

  if (ctx) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, size, size);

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

/**
 * Tạo procedural texture màn hình code trên bàn làm việc.
 * Caller cần gọi `texture.dispose()` khi unmount.
 */
export function createMonitorScreenTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 160;
  const { canvas, ctx } = createOffscreenCanvas(width, height);

  if (ctx) {
    ctx.fillStyle = '#1f2933';
    ctx.fillRect(0, 0, width, height);

    // Thanh tiêu đề cửa sổ editor
    ctx.fillStyle = '#293542';
    ctx.fillRect(0, 0, width, 20);
    const dotColors = ['#d78a60', '#e5c07b', '#8ca87a'];
    dotColors.forEach((color, idx) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(12 + idx * 11, 10, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Sidebar nhỏ bên trái
    ctx.fillStyle = '#19222b';
    ctx.fillRect(0, 20, 44, height - 20);
    ctx.fillStyle = '#47596b';
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(8, 30 + i * 16, 26, 5);
    }

    // Các dòng code syntax highlight
    const lines: Array<{ indent: number; width: number; color: string }> = [
      { indent: 0, width: 70, color: '#e69d73' },
      { indent: 12, width: 110, color: '#8ca87a' },
      { indent: 12, width: 85, color: '#ffcf86' },
      { indent: 24, width: 120, color: '#d7e2ec' },
      { indent: 24, width: 95, color: '#8ca87a' },
      { indent: 12, width: 65, color: '#e69d73' },
      { indent: 0, width: 40, color: '#ffcf86' },
      { indent: 0, width: 95, color: '#9ec2ff' },
      { indent: 12, width: 130, color: '#d7e2ec' },
    ];

    lines.forEach((line, idx) => {
      ctx.fillStyle = line.color;
      ctx.fillRect(54 + line.indent, 30 + idx * 13, line.width, 5);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Tạo procedural texture bảng ghim gỗ bần (corkboard) với các giấy ghi chú pastel.
 * Caller cần gọi `texture.dispose()` khi unmount.
 */
export function createPinboardTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 160;
  const { canvas, ctx } = createOffscreenCanvas(width, height);

  if (ctx) {
    ctx.fillStyle = '#b98f66';
    ctx.fillRect(0, 0, width, height);

    // Các tờ ghi chú pastel
    const notes = [
      { x: 18, y: 18, w: 62, h: 56, color: '#fbf6e9', pin: '#d78a60' },
      { x: 96, y: 24, w: 66, h: 52, color: '#e3ecd9', pin: '#657b56' },
      { x: 176, y: 16, w: 60, h: 64, color: '#fce8d5', pin: '#c99a55' },
      { x: 34, y: 90, w: 78, h: 50, color: '#f6eccb', pin: '#d78a60' },
      { x: 132, y: 92, w: 94, h: 48, color: '#fbf6e9', pin: '#657b56' },
    ];

    notes.forEach((note) => {
      ctx.fillStyle = 'rgba(65, 45, 28, 0.18)';
      ctx.fillRect(note.x + 3, note.y + 4, note.w, note.h);

      ctx.fillStyle = note.color;
      ctx.fillRect(note.x, note.y, note.w, note.h);

      // Vài dòng gạch giả chữ viết
      ctx.fillStyle = 'rgba(79, 91, 69, 0.35)';
      ctx.fillRect(note.x + 8, note.y + 18, note.w - 18, 4);
      ctx.fillRect(note.x + 8, note.y + 28, note.w - 26, 4);
      ctx.fillRect(note.x + 8, note.y + 38, note.w - 20, 4);

      // Đinh ghim tròn nhỏ
      ctx.fillStyle = note.pin;
      ctx.beginPath();
      ctx.arc(note.x + note.w / 2, note.y + 7, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Tạo procedural texture tấm thảm dệt ấm áp giữa phòng Studio.
 * Caller cần gọi `texture.dispose()` khi unmount.
 */
export function createRugTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 192;
  const { canvas, ctx } = createOffscreenCanvas(width, height);

  if (ctx) {
    ctx.fillStyle = '#efe5d1';
    ctx.fillRect(0, 0, width, height);

    // Viền ngoài xanh rêu
    ctx.strokeStyle = '#758b64';
    ctx.lineWidth = 10;
    ctx.strokeRect(14, 14, width - 28, height - 28);

    // Viền trong cam đất
    ctx.strokeStyle = '#d78a60';
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, width - 56, height - 56);

    // Hoa văn thoi nhẹ ở giữa
    ctx.strokeStyle = '#c99a55';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(width / 2, 48);
    ctx.lineTo(width - 68, height / 2);
    ctx.lineTo(width / 2, height - 48);
    ctx.lineTo(68, height / 2);
    ctx.closePath();
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Tạo procedural texture tờ giấy CV A4 treo tường dễ nhận diện từ góc nhìn 3D.
 * Caller cần gọi `texture.dispose()` khi unmount.
 */
export function createResumeSheetTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 340;
  const { canvas, ctx } = createOffscreenCanvas(width, height);

  if (ctx) {
    // Nền giấy kem ấm áp chuẩn A4
    ctx.fillStyle = '#fbf7ee';
    ctx.fillRect(0, 0, width, height);

    // Dải tiêu đề xanh thông phía trên
    ctx.fillStyle = '#536b4b';
    ctx.fillRect(0, 0, width, 86);

    // Chữ "CV" lớn nổi bật giúp nhà tuyển dụng nhận ra ngay từ góc nhìn xa
    ctx.fillStyle = '#fbf7ee';
    ctx.font = '800 44px sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('CV', 22, 46);

    // Badge cam đất nhỏ góc phải tiêu đề
    ctx.fillStyle = '#d78a60';
    ctx.fillRect(102, 26, 130, 14);
    ctx.fillStyle = 'rgba(251, 247, 238, 0.78)';
    ctx.fillRect(102, 49, 98, 9);
    ctx.fillRect(102, 64, 72, 7);

    // Các khối nội dung mô phỏng mục Summary, Experience, Projects, Skills
    const sections = [
      { y: 108, titleW: 86, lines: [208, 192, 165] },
      { y: 176, titleW: 104, lines: [204, 180, 196] },
      { y: 244, titleW: 78, lines: [188, 152] },
    ];

    sections.forEach((section) => {
      ctx.fillStyle = '#c4744b';
      ctx.fillRect(22, section.y, section.titleW, 9);

      ctx.fillStyle = '#8b9687';
      section.lines.forEach((lineWidth, idx) => {
        ctx.fillRect(22, section.y + 18 + idx * 13, lineWidth, 6);
      });
    });

    // Hàng tag kỹ năng nhỏ dưới chân trang
    const tagColors = ['#657b56', '#d78a60', '#c99a55', '#536b4b'];
    tagColors.forEach((color, idx) => {
      ctx.fillStyle = color;
      ctx.fillRect(22 + idx * 54, 304, 46, 14);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

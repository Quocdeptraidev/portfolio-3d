export const WEBGL_PROFILES = {
  UNSUPPORTED: 'unsupported',
  LOW: 'low',
  STANDARD: 'standard',
} as const;

export type WebGLProfile = (typeof WEBGL_PROFILES)[keyof typeof WEBGL_PROFILES];

const SOFTWARE_RENDERER_PATTERN =
  /swiftshader|llvmpipe|softpipe|software|microsoft basic render|mesa offscreen/i;

let cachedProfile: WebGLProfile | null = null;

function releaseContext(context: WebGLRenderingContext | WebGL2RenderingContext): void {
  context.getExtension('WEBGL_lose_context')?.loseContext();
}

function isSoftwareRenderer(context: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  const debugInfo = context.getExtension('WEBGL_debug_renderer_info');
  if (!debugInfo) return false;
  const renderer = String(context.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? '');
  return SOFTWARE_RENDERER_PATTERN.test(renderer);
}

/**
 * Phát hiện khả năng WebGL thực tế của thiết bị (có cache kết quả để tránh tạo nhiều context):
 * - `unsupported`: không hỗ trợ WebGL
 * - `low`: chạy giả lập CPU (SwiftShader / Software renderer) hoặc bị cảnh báo hiệu năng
 * - `standard`: GPU phần cứng bình thường
 */
export function detectWebGLProfile(): WebGLProfile {
  if (cachedProfile !== null) return cachedProfile;

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return WEBGL_PROFILES.UNSUPPORTED;
  }

  try {
    const canvas = document.createElement('canvas');
    const strictOptions: WebGLContextAttributes = { failIfMajorPerformanceCaveat: true };
    const hardwareContext =
      canvas.getContext('webgl2', strictOptions) ?? canvas.getContext('webgl', strictOptions);

    if (hardwareContext) {
      const software = isSoftwareRenderer(hardwareContext);
      releaseContext(hardwareContext);
      cachedProfile = software ? WEBGL_PROFILES.LOW : WEBGL_PROFILES.STANDARD;
      return cachedProfile;
    }

    const fallbackContext = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    if (!fallbackContext) {
      cachedProfile = WEBGL_PROFILES.UNSUPPORTED;
      return cachedProfile;
    }

    releaseContext(fallbackContext);
    cachedProfile = WEBGL_PROFILES.LOW;
    return cachedProfile;
  } catch {
    cachedProfile = WEBGL_PROFILES.UNSUPPORTED;
    return cachedProfile;
  }
}

/**
 * Kiểm tra an toàn xem trình duyệt/thiết bị hiện tại có hỗ trợ WebGL hay không.
 */
export function isWebGLSupported(): boolean {
  return detectWebGLProfile() !== WEBGL_PROFILES.UNSUPPORTED;
}

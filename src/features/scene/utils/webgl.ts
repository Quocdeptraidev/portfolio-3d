/**
 * Kiểm tra an toàn xem trình duyệt/thiết bị hiện tại có hỗ trợ WebGL hay không,
 * đồng thời giải phóng context tạm ngay sau khi kiểm tra.
 */
export function isWebGLSupported(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

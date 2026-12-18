/**
 * Đọc giá trị từ localStorage an toàn (không lỗi khi chạy SSR hoặc chế độ ẩn danh chặn storage).
 */
export function readStorageItem(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Lưu giá trị vào localStorage an toàn (bỏ qua nếu trình duyệt chặn quyền ghi).
 */
export function writeStorageItem(key: string, value: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Bỏ qua an toàn khi bị chặn quota hoặc private browsing
  }
}

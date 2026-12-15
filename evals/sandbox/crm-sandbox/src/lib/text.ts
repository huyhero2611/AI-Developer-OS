/** Cắt khoảng trắng hai đầu; trả về null nếu chuỗi undefined, null hoặc rỗng sau khi cắt. */
export function trimToNull(value: string | null | undefined): string | null {
  if (value == null) {
    return null;
  }
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

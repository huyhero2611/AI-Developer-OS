package com.example.crm.common;

public final class TextUtils {

    private TextUtils() {
    }

    /** Cắt khoảng trắng hai đầu; trả về null nếu chuỗi null hoặc rỗng sau khi cắt. */
    public static String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}

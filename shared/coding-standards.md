# Coding Standards

## Chung

- Đặt tên rõ nghĩa, nhất quán trong toàn dự án.
- Hàm làm một việc, giữ ngắn. Tránh lồng điều kiện quá sâu.
- Comment giải thích lý do, không lặp lại điều code đã nói.
- Không để code chết, log debug hay TODO không có người nhận.
- Xử lý lỗi rõ ràng. Không nuốt exception.

## Java / Spring Boot

- Java 21, theo cấu trúc controller → service → repository.
- Dùng DTO cho request và response, không trả entity trực tiếp.
- Validate đầu vào bằng Bean Validation.
- Xử lý lỗi tập trung bằng `@ControllerAdvice`, trả về định dạng lỗi thống nhất.
- Cấu hình theo môi trường qua `application.yml` và biến môi trường.
- Migration database bằng công cụ có kiểm soát phiên bản (Flyway hoặc Liquibase).

## TypeScript / Next.js

- Bật `strict` trong TypeScript. Hạn chế `any`.
- Tách component hiển thị và logic gọi API.
- Validate dữ liệu form phía client, nhưng luôn validate lại ở backend.
- Xử lý đủ trạng thái loading, lỗi và rỗng.

## Git

- Commit nhỏ, thông điệp nêu rõ thay đổi và lý do.
- Mỗi tính năng một nhánh, merge sau khi review.

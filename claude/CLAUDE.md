# CLAUDE.md

Chỉ dẫn mẫu cho Claude Code. Copy file này vào gốc từng dự án rồi bổ sung phần riêng của dự án.

## Quy tắc làm việc

- Luôn phân tích yêu cầu trước khi code.
- Với tính năng mới, trình bày kế hoạch (file thay đổi, API, database, test) và chờ duyệt rồi mới triển khai.
- Không tự ý thay đổi kiến trúc hiện có.
- Không tự thêm dependency khi chưa có lý do rõ ràng. Nếu cần, nêu lý do và lựa chọn thay thế.
- Không sửa các module không liên quan đến task.
- Không hardcode secrets. Dùng biến môi trường hoặc secret manager.
- Không bỏ qua hoặc tắt test lỗi để cho qua.
- Không tự nhận task hoàn thành khi chưa verify bằng cách chạy test, lint và kiểm tra diff.

## Báo cáo sau mỗi task

1. Danh sách file đã thay đổi.
2. Các test đã chạy và kết quả.
3. Rủi ro hoặc việc còn lại.

## Tiêu chuẩn tham chiếu

Đọc các file trong `shared/` khi liên quan:

- `shared/engineering-principles.md`
- `shared/coding-standards.md`
- `shared/security-standards.md`
- `shared/testing-standards.md`
- `shared/delivery-standards.md`

## Công nghệ mặc định

- Frontend: React, Next.js, TypeScript, Tailwind CSS, shadcn/ui
- Backend: Java 21, Spring Boot, Spring Security (JWT), Spring Data JPA
- Database: PostgreSQL
- Automation: n8n
- Testing: JUnit, Mockito, Playwright

## Dữ liệu nhạy cảm

Không đọc, ghi hoặc gửi source code, tài liệu nội bộ, dữ liệu khách hàng thật hay thông tin mật của nơi làm việc khác vào repo này.

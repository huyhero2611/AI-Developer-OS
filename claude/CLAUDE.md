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

## Skills cần dùng

Các skill nằm trong thư mục `skills/` của repo AI-Developer-OS. Khi dùng cho một dự án, copy các thư mục skill cần thiết vào `.claude/skills/` của dự án đó.

| Skill | Dùng khi |
|---|---|
| `requirement-analysis` | Nhận yêu cầu hoặc tính năng mới, trước khi lập kế hoạch |
| `solution-architecture` | Yêu cầu đã duyệt, trước khi triển khai tính năng chạm database, API hoặc nhiều module |
| `minimal-code` | Mỗi khi sắp viết hoặc sửa code |
| `backend-development` | Viết hoặc sửa phần server của Next.js (route handler, service, Prisma, Zod) |
| `frontend-development` | Viết hoặc sửa giao diện Next.js và TypeScript |
| `testing-engineering` | Viết test, sửa lỗi, debug, và trước khi báo hoàn thành |
| `code-review` | Tự review diff trước khi báo xong, hoặc review thay đổi của người khác |
| `git-commit-and-pr` | Tạo nhánh, commit, đẩy code, viết mô tả pull request |
| `project-context-mini-crm` | Làm việc trong dự án Mini CRM |

Thứ tự thông thường cho một tính năng:

1. `requirement-analysis`, chờ duyệt.
2. `solution-architecture`, chờ duyệt.
3. Triển khai từng bước nhỏ với `minimal-code` cùng skill của lớp đang làm (`backend-development` hoặc `frontend-development`), viết test theo `testing-engineering`.
4. `code-review` trên chính diff của mình.
5. `git-commit-and-pr`.

Nếu một skill chưa có hoặc phần nào trong skill ghi `CHƯA ĐIỀN`, hỏi người dùng thay vì tự đoán.

## Công nghệ mặc định

- Kiến trúc: Next.js (App Router) fullstack, một dự án TypeScript duy nhất. Route handler mỏng, logic ở `src/server/<module>/`.
- Ngôn ngữ: TypeScript `strict`
- Frontend: React, Next.js, Tailwind CSS, shadcn/ui
- Backend: route handler và service trong Next.js, Zod để validate, xác thực JWT hoặc session (chốt ở bước thiết kế)
- Database: PostgreSQL, truy cập bằng Prisma, migration bằng `prisma migrate`
- Testing: Vitest, Playwright

## Dữ liệu nhạy cảm

Không đọc, ghi hoặc gửi source code, tài liệu nội bộ, dữ liệu khách hàng thật hay thông tin mật của nơi làm việc khác vào repo này.

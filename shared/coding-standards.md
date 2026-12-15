# Coding Standards

## Chung

- Đặt tên rõ nghĩa, nhất quán trong toàn dự án.
- Hàm làm một việc, giữ ngắn. Tránh lồng điều kiện quá sâu.
- Comment giải thích lý do, không lặp lại điều code đã nói.
- Không để code chết, log debug hay TODO không có người nhận.
- Xử lý lỗi rõ ràng. Không nuốt exception.

## TypeScript / Next.js (fullstack)

- Bật `strict` trong TypeScript. Hạn chế `any`, không dùng `as` để ép kiểu cho qua lỗi.
- Route handler mỏng: validate, gọi service, trả phản hồi. Logic nghiệp vụ ở `src/server/<module>/service.ts`, truy cập Prisma ở `repository.ts`.
- Validate mọi dữ liệu đầu vào bằng Zod, kiểu lấy từ `z.infer`. Luôn validate lại ở server dù client đã validate.
- Không trả model Prisma thẳng ra ngoài, chuyển qua mapper thành phản hồi.
- Xử lý lỗi tập trung (`handleError`), trả về định dạng lỗi thống nhất.
- Cấu hình theo môi trường qua biến môi trường, không đặt secret trong biến `NEXT_PUBLIC_`.
- Migration database bằng `prisma migrate`, mỗi migration nhỏ và không sửa migration đã áp dụng.
- Không gọi Prisma hay import mã `src/server/` trong client component.
- Xử lý đủ trạng thái loading, lỗi và rỗng ở giao diện.

## Git

- Commit nhỏ, thông điệp nêu rõ thay đổi và lý do.
- Mỗi tính năng một nhánh, merge sau khi review.

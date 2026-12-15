---
name: project-context-mini-crm
description: Dùng khi làm việc trong dự án Mini CRM (Next.js fullstack + Prisma + PostgreSQL). Cung cấp ngữ cảnh dự án gồm mục tiêu, phạm vi MVP, vai trò người dùng, thuật ngữ nghiệp vụ, quy ước đặt tên, ERD và API contract để không phải đoán lại.
---

# Project Context: Mini CRM

Skill này là bộ nhớ của dự án. Cập nhật mỗi khi có quyết định mới. Phần nào ghi `CHƯA ĐIỀN` thì chưa được chốt: không tự bịa nội dung, hãy hỏi hoặc chạy `requirement-analysis` và `solution-architecture` trước.

Khi bắt đầu dự án thật, copy thư mục này vào `.claude/skills/` của repo `mini-crm` để Claude Code tự đọc.

## Mục tiêu

Một hệ thống CRM nhỏ có thể bán cho khách hàng thật, không phải bản demo chỉ để đưa vào CV. Làm theo từng module, mỗi module đạt Definition of Done (xem `shared/delivery-standards.md`) rồi mới sang module kế tiếp.

## Công nghệ

| Lớp | Công nghệ |
|---|---|
| Kiến trúc | Next.js (App Router) fullstack, một dự án TypeScript `strict` |
| Giao diện | React, Tailwind CSS, shadcn/ui |
| Server | Route handler mỏng, logic ở `src/server/<module>/`, Zod để validate |
| Xác thực | JWT hoặc session (chốt ở bước thiết kế) |
| Database | PostgreSQL, Prisma, `prisma migrate` |
| Testing | Vitest, Playwright |
| Triển khai | Vercel, PostgreSQL online (gói miễn phí), Docker nếu cần |

## Phạm vi MVP

| Module | Chức năng |
|---|---|
| Authentication | Đăng nhập, đăng xuất, JWT hoặc session |
| Dashboard | Tổng quan khách hàng, đơn hàng, doanh thu |
| Customer | Thêm, sửa, xóa, xem, tìm kiếm, lọc |
| Order | Tạo và quản lý đơn hàng |
| User | Quản lý tài khoản, phân quyền Admin và Staff |
| Report | Thống kê, xuất Excel |

Ngoài phạm vi MVP: mọi thứ chưa nằm trong bảng trên. Ý tưởng mới ghi vào mục "Backlog" bên dưới, không tự làm.

## Vai trò người dùng

- **Admin:** toàn quyền, quản lý người dùng.
- **Staff:** CHƯA ĐIỀN (quyền cụ thể trên từng module, chốt ở bước `requirement-analysis`).

## Thuật ngữ nghiệp vụ

CHƯA ĐIỀN. Mỗi thuật ngữ một dòng: tên, nghĩa, tên dùng trong code. Ví dụ định dạng:

| Thuật ngữ | Nghĩa | Tên trong code |
|---|---|---|
| (điền) | (điền) | (điền) |

## Quy ước đặt tên

CHƯA ĐIỀN. Chốt ở ngày thiết kế kiến trúc: tên bảng và cột, tên route, tên module trong `src/server/`, tên component.

## Mô hình dữ liệu (ERD)

CHƯA ĐIỀN. Dán sơ đồ hoặc mô tả bảng, khóa, quan hệ sau khi `solution-architecture` được duyệt.

## API contract

CHƯA ĐIỀN. Liệt kê endpoint, dữ liệu vào ra, mã lỗi, quyền truy cập sau khi được duyệt.

## Quyết định đã chốt

Liệt kê ngắn, mỗi quyết định kèm đường dẫn tới bản ghi quyết định (ADR) nếu có.

- (chưa có)

## Backlog (ngoài phạm vi, để sau)

- (chưa có)

## Bài học

(Thêm một dòng khi phát hiện ngữ cảnh dự án bị hiểu sai. Ghi ngày và điều cần nhớ.)

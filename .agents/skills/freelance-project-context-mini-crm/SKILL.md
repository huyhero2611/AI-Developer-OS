---
name: freelance-project-context-mini-crm
description: Định vị phạm vi và quyết định khi lên yêu cầu, thiết kế hoặc triển khai Mini CRM trong roadmap freelance. Không áp dụng quy ước fixture cho sản phẩm thật.
---

# Ngữ cảnh Mini CRM

- Mục tiêu roadmap: sản phẩm đầu tiên để demo và chào khách. Phạm vi dự kiến gồm đăng nhập/đăng xuất, Admin/Staff, dashboard, khách hàng (CRUD/tìm/lọc), đơn hàng, báo cáo và xuất Excel. Chỉ triển khai module được giao.
- Stack dự kiến: một ứng dụng Next.js App Router với React/TypeScript strict, Tailwind/shadcn/ui, Zod, PostgreSQL với Prisma, Vitest và Playwright.
- Đọc spec, schema, API contract và quyết định của dự án thật nếu có. Quyền cụ thể của Staff, JWT hay session, thuật ngữ, quy ước đặt tên, ERD và API contract chưa được chốt trong bản nền.
- Fixture eval chỉ minh họa Customer/Order với SQLite, không có auth. Không lấy schema, quyền hay quy tắc tính tiền của fixture làm yêu cầu thật.
- Nếu quyết định còn mở chặn task, nêu lựa chọn và tác động. Sau khi chốt, ghi ở tài liệu nghiệp vụ của dự án thật để cả hai agent có thể dùng.

---
name: freelance-frontend-development
description: Xây trang, component và form Next.js App Router với TypeScript, Tailwind và shadcn/ui. Bao phủ trạng thái dữ liệu, form và khả năng truy cập.
---

# Frontend Next.js

- Dùng lại UI và design token. Lấy dữ liệu trên server khi phù hợp; chỉ dùng Client Component cho tương tác cần trình duyệt. Không import service server hay Prisma vào client; chỉ serialize trường giao diện cần.
- Xử lý loading, lỗi, rỗng và có dữ liệu. Ví dụ: “chưa có khách hàng” khác “không có kết quả với bộ lọc hiện tại”.
- Bám API contract và TypeScript strict. Tái dùng schema client-safe nếu có; validation server vẫn quyết định. Hiển thị lỗi đúng trường, giữ input khi gửi lỗi và ngăn gửi trùng trong lúc pending.
- Dùng markup ngữ nghĩa, label, focus nhìn thấy được và bàn phím. Kiểm tra màn hình hẹp. Tính giá trị dẫn xuất khi render và giữ state gần nơi dùng thay vì thêm state/effect đồng bộ không cần thiết.
- Xác minh luồng UI bằng cơ chế test sẵn có; ghi rõ nếu chưa mở được ứng dụng hoặc chưa chạy luồng trên trình duyệt.

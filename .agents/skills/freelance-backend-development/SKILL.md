---
name: freelance-backend-development
description: Triển khai API, Server Actions, logic nghiệp vụ hoặc schema trên Next.js App Router với Zod và Prisma. Không dùng cho thay đổi chỉ ở UI.
---

# Backend Next.js, Zod và Prisma

- Giữ route handler hoặc Server Action mỏng: parse input bằng Zod, xác thực và kiểm quyền phía server, gọi service, trả DTO/lỗi đúng contract. Middleware, layout hay nút ẩn không thay cho kiểm quyền trên bản ghi.
- Đặt quy tắc nghiệp vụ trong service; theo repository, mapper và helper lỗi sẵn có. Dùng Prisma client dùng chung. Giữ secrets và dữ liệu nội bộ ở server, tránh log dữ liệu nhạy cảm.
- Đưa invariant vào ràng buộc database khi phù hợp. Ví dụ: xử lý lỗi unique thành phản hồi xung đột ngay cả khi đã kiểm tra trùng trước đó. Dùng giao dịch cho nhóm thao tác ghi phải đi cùng nhau.
- Tránh N+1, chọn đúng trường và phân trang với thứ tự ổn định. Chạy song song các lượt đọc độc lập khi phù hợp; không giữ thông tin theo request trong biến mutable cấp module. Nếu cần SQL thô, dùng truy vấn tham số hóa.
- Không chỉnh migration đã áp dụng. Nếu đổi schema, kiểm tra dữ liệu cũ và chỉ chạy migration trên database dev/test đã được phép.
- Kiểm chứng luồng bình thường cùng input lỗi, quyền và xung đột dữ liệu liên quan đến thay đổi.

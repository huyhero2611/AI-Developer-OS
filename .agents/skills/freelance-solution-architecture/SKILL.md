---
name: freelance-solution-architecture
description: Thiết kế module hoặc tính năng freelance có thay đổi schema, API hay nhiều tầng. Làm rõ ranh giới, luồng dữ liệu, đánh đổi và cách kiểm chứng.
---

# Thiết kế giải pháp

- Bắt đầu từ tiêu chí nghiệm thu, ràng buộc vận hành và đường đi hiện có. Không tách Next.js thành nhiều dịch vụ nếu một module trong ứng dụng hiện tại đủ dùng.
- Nêu lựa chọn đơn giản nhất và phương án thay thế khả thi khi có đánh đổi đáng kể. Chỉ tạo ADR cho quyết định lâu dài cần ghi lại.
- Mô tả quyền, ranh giới module, request/response và lỗi, bảng/khóa/ràng buộc cùng hành vi với dữ liệu cũ. Ví dụ: xác định lúc chốt giá đơn hàng và các bản ghi phải ghi trong cùng giao dịch.
- Chia phần triển khai thành các bước kiểm chứng được. Với schema đang có dữ liệu, nêu thứ tự migration, backfill và phương án phục hồi nếu thất bại. Không tự chạy migration trên hệ thống thật.
- Ghi riêng quyết định còn mở và tác động. Nếu chỉ được yêu cầu thiết kế, bàn giao phương án, không triển khai.

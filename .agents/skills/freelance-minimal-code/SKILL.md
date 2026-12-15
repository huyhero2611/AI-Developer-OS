---
name: freelance-minimal-code
description: Thu nhỏ phạm vi thay đổi khi sửa bug, thêm trường hoặc mở rộng tính năng trên codebase hiện có mà không cắt giảm tính đúng đắn.
---

# Thay đổi nhỏ nhất đủ dùng

- Lần theo entry point, caller, schema và test. Tìm hàm, component, schema hoặc dependency đã giải quyết việc tương tự trước khi thêm mới.
- Mở rộng đường đi hiện có thay vì tạo luồng song song. Ví dụ: thêm một trường tùy chọn vào schema, lưu trữ và DTO hiện tại thay vì tạo endpoint riêng; xác định phản hồi khi bản ghi cũ chưa có trường.
- Không thêm abstraction cho lần dùng chưa tồn tại. Thêm lớp mới khi có lý do cụ thể như ranh giới dữ liệu, giao dịch hoặc kiểm thử, không tối ưu theo số dòng.
- Giữ validation, phân quyền, tương thích, migration và test cần thiết. Loại thay đổi định dạng hoặc refactor không phục vụ tiêu chí nghiệm thu.
- Rà diff theo phạm vi và nêu phần đã tái sử dụng. Khi đo kích thước diff, tính cả tệp mới và tách riêng lockfile hoặc mã sinh tự động.

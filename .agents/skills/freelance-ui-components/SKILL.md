---
name: freelance-ui-components
description: Xây hoặc tùy biến bộ component, semantic token, theme sáng tối và màu nhấn cho dự án web freelance. Dùng khi thêm primitive, tái sử dụng mẫu UI hoặc đổi theme.
---

# Component và hệ theme

- Tìm primitive, quy ước theme và điểm dùng trong repo trước khi tạo mới. Nếu cần thư viện, kiểm tra tài liệu chính thức, độ tương thích, cách cập nhật và giấy phép. Với registry mã nguồn như shadcn/ui, chỉ kéo những component thật sự cần và ghi nguồn.
- Tùy biến lớp component dùng chung bằng biến thể rõ nghĩa và token theo vai trò: nền, chữ, viền, focus, hành động chính, thông báo. Màu nhấn có thể đổi theo sở thích; màu cảnh báo, thành công và lỗi phải giữ ý nghĩa.
- Nếu hỗ trợ sáng, tối và theo hệ thống, lưu lựa chọn người dùng, không mất lựa chọn khi tải lại và tránh nháy màu lúc mở trang. Màu nhấn phải dùng được ở cả sáng lẫn tối.
- Giữ semantics, nhãn, bàn phím, focus và hành vi portal của primitive khi đổi kiểu. Dùng button cho hành động, link cho điều hướng, bảng thật cho dữ liệu dạng bảng.
- Không ghi đè component đã custom bằng scaffold mới. Ví dụ: sửa một variant nút nguy hiểm dùng chung thay vì tạo riêng class đỏ ở mỗi màn hình.

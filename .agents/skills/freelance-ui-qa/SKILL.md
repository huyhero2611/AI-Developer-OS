---
name: freelance-ui-qa
description: Kiểm thử hồi quy giao diện web sau khi chỉnh theme, component hoặc responsive. Xác minh qua trình duyệt, bàn phím, tương phản và luồng nghiệp vụ bị ảnh hưởng.
---

# Kiểm thử giao diện

- Chạy luồng bị ảnh hưởng với dữ liệu giả trên desktop và một màn hình hẹp. Khi thay đổi full width, kiểm tra thêm màn hình rộng; đo hai mép vùng làm việc thay vì chỉ nhìn ảnh.
- Bảng có thể cuộn ngang trong vùng riêng; trang không tràn ngang. Thanh nổi không che nút cuối, hàng cuối hoặc phần tử đang có focus.
- Nếu có chế độ sáng, tối, theo hệ thống và màu nhấn, kiểm tra các tổ hợp bị ảnh hưởng, tải lại để xác minh lựa chọn được giữ, và soát token chữ thường theo mục tiêu WCAG AA 4,5:1.
- Thử Tab, Enter và Escape với menu/hộp thoại. Focus phải quay về nút mở; chọn quay lại không được gửi thao tác ghi.
- Chạy lại kiểm tra repo hỗ trợ và ghi rõ trang, kích thước màn hình, trạng thái đã xem và giới hạn. Ảnh chụp không thay cho bằng chứng luồng nghiệp vụ.

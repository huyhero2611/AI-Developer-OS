---
name: freelance-git-commit-and-pr
description: Chuẩn bị commit gọn hoặc nội dung PR cho thay đổi freelance khi người dùng yêu cầu thao tác Git hoặc bàn giao qua PR.
---

# Commit và pull request

- Đọc trạng thái, diff staged/unstaged và vài commit gần đây. Giữ phần người dùng đang làm; stage theo file/hunk thuộc task, không gom tệp môi trường, dữ liệu thật hay output build.
- Commit có một mục đích và theo style lịch sử repo. Ví dụ: “Add customer search by name” cụ thể hơn “Update CRM”. Không bỏ hook để ép commit.
- PR nêu lý do, hành vi thay đổi, kiểm tra thực tế và rủi ro. Nếu có migration, ghi thứ tự triển khai và khả năng phục hồi; nếu đổi UI, dùng ảnh minh họa khi có.
- So sánh với đúng nhánh đích; không tự đổi nhánh, commit, push, mở PR hay sửa lịch sử remote khi việc đó không nằm trong yêu cầu.

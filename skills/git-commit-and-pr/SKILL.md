---
name: git-commit-and-pr
description: Dùng khi tạo commit, đặt tên nhánh, đẩy code hoặc viết mô tả pull request. Commit nhỏ với thông điệp rõ, một nhánh cho mỗi tính năng, PR có mô tả và checklist, không commit secrets.
---

# Git Commit and PR

Mục tiêu: lịch sử Git dễ đọc, dễ review và dễ revert.

## Khi nào dùng

- Chuẩn bị commit hoặc push.
- Tạo nhánh cho tính năng hoặc sửa lỗi mới.
- Viết mô tả pull request.

## Nhánh

- Mỗi tính năng hoặc lỗi một nhánh, tách từ nhánh chính.
- Tên nhánh ngắn, có loại và nội dung, ví dụ `feat/customer-search`, `fix/order-total-rounding`.
- Không làm việc trực tiếp trên nhánh chính trừ khi chủ dự án cho phép.

## Commit

- Mỗi commit một thay đổi có ý nghĩa, build và test vẫn chạy được sau commit đó.
- Dòng tiêu đề dưới khoảng 72 ký tự, viết ở thể mệnh lệnh, nói thay đổi làm gì. Ví dụ: `Add customer search by name`.
- Thân commit (khi cần) giải thích **vì sao** thay đổi, không chép lại diff.
- Chọn một ngôn ngữ cho thông điệp commit và giữ nhất quán trong cả repo. Ghi lựa chọn đó vào `CLAUDE.md` của dự án.
- Không trộn định dạng lại code, đổi tên hàng loạt với thay đổi hành vi trong cùng một commit.

## Trước khi commit

1. Chạy `git status` và `git diff` để xem đúng những gì sẽ được commit.
2. Chắc chắn không có secrets, file `.env`, khóa API, dữ liệu khách hàng thật hay file build.
3. Chạy test và lint liên quan.
4. Thêm file cụ thể theo tên, tránh `git add .` khi chưa xem lại diff.

## Pull request

- PR nhỏ, tập trung một mục đích, dễ review trong một lần.
- Mô tả gồm: mục đích, thay đổi chính, cách kiểm thử, rủi ro, ảnh chụp màn hình nếu có thay đổi giao diện.
- Dùng checklist Definition of Done trong `shared/delivery-standards.md`.

Mẫu mô tả:

```
## Mục đích
...

## Thay đổi chính
- ...

## Cách kiểm thử
- [ ] Đã chạy test liên quan: ...
- [ ] Đã thử thủ công: ...

## Rủi ro và việc còn lại
- ...
```

## Quy tắc

- Không `push --force` lên nhánh chính hoặc nhánh người khác đang dùng.
- Không sửa lịch sử đã đẩy lên remote khi chưa được đồng ý.
- Không bỏ qua hook hoặc kiểm tra (`--no-verify`) để cho qua.
- Nếu lỡ commit secret: coi như đã lộ, thu hồi và tạo lại khóa, rồi mới dọn lịch sử.

## Bài học

(Thêm một dòng mỗi khi commit hoặc PR gây rắc rối. Ghi ngày và quy tắc mới.)

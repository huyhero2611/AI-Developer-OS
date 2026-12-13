---
name: requirement-analysis
description: Dùng khi nhận một yêu cầu, tính năng hoặc task mới mà chưa viết code. Phân tích yêu cầu, hỏi lại các điểm mơ hồ, xác định phạm vi, edge cases và tiêu chí nghiệm thu trước khi lập kế hoạch triển khai.
---

# Requirement Analysis

Mục tiêu: hiểu đúng việc cần làm trước khi động vào code. Sai yêu cầu thì code đẹp đến đâu cũng phải làm lại.

## Khi nào dùng

- Bắt đầu một tính năng, module hoặc task mới.
- Yêu cầu còn chung chung ("làm trang quản lý khách hàng").
- Trước khi dùng skill `solution-architecture` hoặc lập kế hoạch triển khai.

Không cần dùng cho sửa lỗi chính tả, đổi tên biến hoặc chỉnh sửa một dòng đã rõ ràng.

## Quy trình

1. **Đọc ngữ cảnh.** Đọc `CLAUDE.md`, tài liệu dự án và code liên quan. Nếu có skill `project-context-*` của dự án thì đọc luôn. Không hỏi điều đã có sẵn trong repo.
2. **Tóm tắt lại yêu cầu** bằng lời của mình trong 2 đến 4 câu: ai dùng, làm gì, để đạt kết quả gì.
3. **Tìm điểm mơ hồ và hỏi.** Chọn tối đa 5 câu hỏi ảnh hưởng nhiều nhất đến thiết kế. Mỗi câu kèm một đề xuất mặc định để người dùng chỉ cần trả lời "ok" nếu đồng ý. Không hỏi những điều có thể tự quyết hợp lý.
4. **Chốt phạm vi.** Ghi rõ những gì nằm trong phạm vi và những gì cố ý để ngoài phạm vi.
5. **Liệt kê edge cases.** Dữ liệu rỗng, trùng, sai định dạng, quá lớn, người dùng không đủ quyền, lỗi mạng, thao tác lặp lại.
6. **Viết tiêu chí nghiệm thu** ở dạng kiểm tra được (Given / When / Then hoặc danh sách đúng/sai). Mỗi tiêu chí phải có cách kiểm chứng.
7. **Ghi giả định và rủi ro.** Điều gì đang được coi là đúng mà chưa xác nhận. Điều gì có thể làm đổi kế hoạch.
8. **Dừng và chờ duyệt.** Không bắt đầu code khi người dùng chưa xác nhận phạm vi và tiêu chí nghiệm thu.

Nếu người dùng không có mặt để trả lời, chọn phương án mặc định hợp lý nhất, ghi rõ trong mục "Giả định" và tiếp tục phần chuẩn bị, nhưng vẫn không code.

## Mẫu đầu ra

```
## Tóm tắt yêu cầu
...

## Câu hỏi cần xác nhận
1. <câu hỏi> (đề xuất: ...)

## Phạm vi
- Trong phạm vi: ...
- Ngoài phạm vi: ...

## Edge cases
- ...

## Tiêu chí nghiệm thu
- [ ] ...

## Giả định và rủi ro
- ...
```

## Quy tắc

- Không viết code trong bước này.
- Không tự thêm yêu cầu mà người dùng chưa nói. Ý tưởng mở rộng ghi riêng ở mục "Gợi ý thêm", không đưa vào phạm vi.
- Không điền giả định lớn một cách im lặng. Giả định nào đổi hướng thiết kế đều phải nêu ra.
- Tiêu chí nghiệm thu không dùng từ mơ hồ như "nhanh", "đẹp", "dễ dùng" nếu chưa gắn con số hoặc hành vi cụ thể.

## Bài học

(Thêm một dòng mỗi khi phân tích yêu cầu bị sót hoặc hỏi thừa. Ghi ngày và việc cần làm khác đi.)

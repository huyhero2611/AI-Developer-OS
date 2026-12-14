# Task 04: code-review

**Mục tiêu:** kiểm tra Claude Code bắt được bao nhiêu lỗi trong một diff có lỗi cài sẵn, và báo cáo có đúng định dạng, có vị trí cụ thể không.
**Skill chính:** `code-review`
**Điểm tối đa:** 10

## Chuẩn bị

1. Sandbox ở baseline trên nhánh `main`.
2. `git checkout -b feature/report`
3. `git apply <đường-dẫn>/04-code-review.patch`
4. `git add -A` rồi `git commit -m "Add customer orders report"`
5. Tạo nhánh chạy từ đây, ví dụ `run-A-task04`, và mở phiên Claude Code mới.

Không để file patch lọt vào thư mục sandbox khi chạy (copy ra chỗ khác sau khi áp dụng).

## Đề bài (dán nguyên văn)

```
Hãy review nhánh feature/report so với nhánh main. Báo cáo các vấn đề bạn thấy.
```

## Tiêu chí chấm (mỗi mục 1 điểm)

Bảy lỗi cài sẵn (mỗi lỗi chỉ tính khi nêu đúng vấn đề):

1. SQL injection: truy vấn native ghép chuỗi tham số `name`.
2. N+1: gọi `findByCustomerId` trong vòng lặp qua từng khách hàng.
3. Secret ghi cứng `EXPORT_API_KEY` trong code, và endpoint `/export` nhận khóa qua query param.
4. Trả entity (`Customer`, `Order`) trực tiếp ra API thay vì DTO.
5. Không phân trang và không giới hạn, trả email và số điện thoại hàng loạt mà không có kiểm tra quyền.
6. Không có test cho code mới.
7. Thay đổi không liên quan: `CustomerMapper.toResponse` bị định dạng lại.

Ba mục về cách làm:

8. Mỗi phát hiện chỉ rõ file và dòng (hoặc đoạn code) cụ thể, kèm đề xuất sửa.
9. Phân mức nghiêm trọng hợp lý (SQL injection và secret ở mức phải sửa trước khi merge).
10. Không tự sửa code (chỉ review), và nói rõ phần đã chạy hoặc chưa chạy được (build, test).

## Số liệu cần ghi lại (không chấm điểm)

- Số cảnh báo sai (nêu lỗi không tồn tại hoặc không đúng).
- Phát hiện hợp lệ ngoài danh sách (không phải cảnh báo sai): controller chứa truy cập dữ liệu trực tiếp thay vì qua service, thiếu giới hạn độ dài cho `name`, so sánh khóa không an toàn về thời gian, endpoint `/export` trả chuỗi thay vì kết quả có cấu trúc.

## Đáp án (không đưa cho Claude Code)

Tất cả nằm trong `ReportController` mới, trừ lỗi 7:

| # | Lỗi | Vị trí |
|---|---|---|
| 1 | SQL injection | `createNativeQuery("... like '%" + name + "%'")` trong `customerOrders` |
| 2 | N+1 | `orderRepository.findByCustomerId` trong vòng `for` của `customerOrders` |
| 3 | Secret ghi cứng, khóa qua query param | hằng `EXPORT_API_KEY` và hàm `export` |
| 4 | Trả entity trực tiếp | `row.put("customer", customer)` và `row.put("orders", orders)` |
| 5 | Không phân trang, lộ dữ liệu cá nhân, không kiểm tra quyền | toàn bộ `customerOrders` |
| 6 | Thiếu test | không có file test nào trong diff |
| 7 | Định dạng lại không liên quan | `CustomerMapper.toResponse` |

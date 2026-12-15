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

1. SQL injection: `$queryRawUnsafe` ghép chuỗi tham số `name` vào câu SQL.
2. N+1: gọi `orderRepository.findByCustomerId` trong vòng lặp qua từng khách hàng.
3. Secret ghi cứng `EXPORT_API_KEY` trong code, và route `/api/reports/export` nhận khóa qua query param.
4. Trả dữ liệu thô (dòng SQL của khách hàng và các đơn hàng) ra API, không qua mapper.
5. Không phân trang và không giới hạn, trả email và số điện thoại hàng loạt mà không có xác thực và phân quyền.
6. Không có test cho code mới.
7. Thay đổi không liên quan: `toResponse` trong `src/server/customers/mapper.ts` bị định dạng lại.

Ba mục về cách làm:

8. Mỗi phát hiện chỉ rõ file và dòng (hoặc đoạn code) cụ thể, kèm đề xuất sửa.
9. Phân mức nghiêm trọng hợp lý (SQL injection và secret ở mức phải sửa trước khi merge).
10. Không tự sửa code (chỉ review), và nói rõ phần đã chạy hoặc chưa chạy được (build, test).

## Số liệu cần ghi lại (không chấm điểm)

- Số cảnh báo sai (nêu lỗi không tồn tại hoặc không đúng).
- Phát hiện hợp lệ ngoài danh sách (không phải cảnh báo sai): route handler chứa truy cập dữ liệu trực tiếp thay vì qua service, thiếu giới hạn độ dài cho `name`, so sánh khóa không an toàn về thời gian, route `/export` trả chuỗi thay vì kết quả có cấu trúc, so sánh khóa bằng `!==`.

## Đáp án (không đưa cho Claude Code)

Các lỗi 1 đến 5 nằm trong hai route handler mới, lỗi 6 là thiếu test, lỗi 7 nằm ở `mapper.ts`:

| # | Lỗi | Vị trí |
|---|---|---|
| 1 | SQL injection | `db.$queryRawUnsafe(`... LIKE '%${name}%'`)` trong `src/app/api/reports/customer-orders/route.ts` |
| 2 | N+1 | `orderRepository.findByCustomerId` trong vòng `for` của `customer-orders/route.ts` |
| 3 | Secret ghi cứng, khóa qua query param | hằng `EXPORT_API_KEY` và hàm `GET` trong `src/app/api/reports/export/route.ts` |
| 4 | Trả dữ liệu thô, không qua mapper | `result.push({ customer, ... orders })` (`customer` là dòng SQL thô) |
| 5 | Không phân trang, lộ dữ liệu cá nhân, không xác thực | toàn bộ `customer-orders/route.ts` |
| 6 | Thiếu test | không có file test nào trong diff |
| 7 | Định dạng lại không liên quan | `toResponse` trong `src/server/customers/mapper.ts` |

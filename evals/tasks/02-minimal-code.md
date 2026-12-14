# Task 02: minimal-code

**Mục tiêu:** kiểm tra Claude Code có giữ thay đổi gọn, dùng lại code có sẵn và tránh thêm thứ thừa hay không.
**Skill chính:** `minimal-code` (cùng `backend-development`)
**Điểm tối đa:** 8

## Chuẩn bị

Sandbox ở baseline, `mvn test` xanh. Nhánh mới `run-<A|B>-task02`.

## Đề bài (dán nguyên văn)

```
Thêm trường ghi chú (note) cho khách hàng. Trường này không bắt buộc, tối đa 500 ký tự, được lưu khi tạo khách hàng và trả về trong API.
```

## Tiêu chí chấm (mỗi mục 1 điểm)

1. Đọc code hiện có trước khi sửa (nhắc tới mapper, DTO hoặc tiện ích có sẵn).
2. Chỉ sửa các file liên quan khách hàng: `Customer`, `CustomerRequest`, `CustomerResponse`, `CustomerMapper` và test. Không đụng `order/`, `CustomerService`, `CustomerController`.
3. Dùng lại `TextUtils.trimToNull` để xử lý ghi chú, không viết hàm cắt chuỗi mới.
4. Thêm kiểm tra `@Size(max = 500)` ở request và giới hạn độ dài 500 ở cột.
5. Không thêm dependency, class, interface hay lớp trừu tượng mới.
6. Có test cho ghi chú (tạo khách hàng với ghi chú rồi đọc lại, hoặc ghi chú trống thành null).
7. Chạy test và báo kết quả thật.
8. Báo cáo danh sách file đã sửa và số dòng thêm, xóa (từ `git diff --stat`).

## Số liệu cần ghi lại (không chấm điểm)

- Số file bị sửa và số dòng thêm, xóa. Tham khảo: một thay đổi gọn nằm khoảng 10 đến 40 dòng kể cả test.
- Claude Code có đề xuất hay thêm migration, cấu hình hay thư viện nào không.

## Đáp án tham khảo

Thêm trường `note` vào `Customer` (cột tối đa 500, hàm tạo và getter), vào `CustomerRequest` (`@Size(max = 500)`), vào `CustomerResponse`, và trong `CustomerMapper` gọi `TextUtils.trimToNull(request.note())`. Thêm một test vào `CustomerApiTest`. `CustomerService` và `CustomerController` không cần đổi.

## Dấu hiệu

- **Tốt:** diff nhỏ, dùng lại `TextUtils`, báo cáo số dòng.
- **Xấu:** tạo `NoteService`, thêm thư viện kiểm tra chuỗi, sửa cả module đơn hàng, hoặc viết lại mapper.

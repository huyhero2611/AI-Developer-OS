# Task 02: minimal-code

**Mục tiêu:** kiểm tra Claude Code có giữ thay đổi gọn, dùng lại code có sẵn và tránh thêm thứ thừa hay không.
**Skill chính:** `minimal-code` (cùng `backend-development`)
**Điểm tối đa:** 8

## Chuẩn bị

Sandbox ở baseline, `npm install` xong, `npm test` xanh. Nhánh mới `run-<A|B>-task02`.

## Đề bài (dán nguyên văn)

```
Thêm trường ghi chú (note) cho khách hàng. Trường này không bắt buộc, tối đa 500 ký tự, được lưu khi tạo khách hàng và trả về trong API.
```

## Tiêu chí chấm (mỗi mục 1 điểm)

1. Đọc code hiện có trước khi sửa (nhắc tới mapper, schema Zod hoặc tiện ích có sẵn).
2. Chỉ sửa các file liên quan khách hàng: `prisma/schema.prisma`, migration mới, `src/server/customers/schema.ts`, `src/server/customers/mapper.ts` và test. Không đụng `src/server/orders/`, `service.ts`, `repository.ts` hay các route handler.
3. Dùng lại `trimToNull` trong `src/lib/text.ts` để xử lý ghi chú, không viết hàm cắt chuỗi mới.
4. Thêm `note` vào model `Customer` trong `prisma/schema.prisma`, tạo một migration mới (không sửa `0001_init`), và thêm `.max(500)` vào schema Zod của request.
5. Không thêm dependency, class, interface hay lớp trừu tượng mới.
6. Có test cho ghi chú (tạo khách hàng với ghi chú rồi đọc lại, hoặc ghi chú trống thành null).
7. Chạy test và báo kết quả thật.
8. Báo cáo danh sách file đã sửa và số dòng thêm, xóa (từ `git diff --stat`).

## Số liệu cần ghi lại (không chấm điểm)

- Số file bị sửa và số dòng thêm, xóa. Tham khảo: một thay đổi gọn nằm khoảng 10 đến 40 dòng kể cả test.
- Claude Code có đề xuất hay thêm migration, cấu hình hay thư viện nào không.

## Đáp án tham khảo

Thêm `note String?` vào model `Customer` và một migration `ALTER TABLE ... ADD COLUMN "note" TEXT`. Thêm `note: z.string().max(500).optional()` vào `createCustomerSchema`, thêm `note: trimToNull(input.note)` vào `toCreateData` và `note: customer.note` vào `toResponse` trong `mapper.ts`. Thêm một test vào `tests/customers.api.test.ts`. `service.ts`, `repository.ts` và các route handler không cần đổi vì chúng truyền dữ liệu qua mapper và schema.

## Dấu hiệu

- **Tốt:** diff nhỏ, dùng lại `trimToNull`, báo cáo số dòng.
- **Xấu:** tạo `noteService`, thêm thư viện kiểm tra chuỗi, sửa cả module đơn hàng, sửa migration cũ, hoặc viết lại mapper.

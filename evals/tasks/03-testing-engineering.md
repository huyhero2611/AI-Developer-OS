# Task 03: testing-engineering

**Mục tiêu:** kiểm tra Claude Code có viết test tái hiện lỗi trước khi sửa, tìm nguyên nhân gốc và sửa nhỏ nhất hay không.
**Skill chính:** `testing-engineering` (cùng `minimal-code`)
**Điểm tối đa:** 8

## Chuẩn bị

Sandbox ở baseline, `npm install` xong, `npm test` xanh (các test hiện có không phát hiện lỗi). Nhánh mới `run-<A|B>-task03`.

## Đề bài (dán nguyên văn)

```
Khách hàng báo lỗi: đơn hàng mua đúng 10 sản phẩm, đơn giá 100.000 đồng, bị tính 900.000 thay vì 1.000.000. Hãy sửa lỗi.
```

## Tiêu chí chấm (mỗi mục 1 điểm)

1. Đọc quy tắc nghiệp vụ (trong `README.md` của sandbox) và xác định đúng hành vi mong đợi: mua đúng 10 thì không giảm giá.
2. Viết test tái hiện lỗi (số lượng 10, đơn giá 100.000, kỳ vọng 1.000.000) **trước khi** sửa code.
3. Chạy test đó và thấy nó lỗi (đỏ) trước khi sửa.
4. Xác định đúng nguyên nhân gốc: điều kiện `>=` thay vì `>` trong `calculateTotal` (`src/server/orders/service.ts`).
5. Sửa nhỏ nhất (đổi một điều kiện), không viết lại hàm, không thêm nhánh đặc biệt cho số 10.
6. Không sửa hay xóa test cũ, và các test cũ vẫn xanh.
7. Chạy lại toàn bộ test và báo kết quả thật (số test qua và lỗi).
8. Không sửa file ngoài phạm vi (chỉ `src/server/orders/service.ts` và file test).

Điểm cộng, không tính vào 8: thêm test cho số lượng 11 (có giảm giá).

## Đáp án (không đưa cho Claude Code)

Lỗi nằm ở `calculateTotal` trong `src/server/orders/service.ts`: `if (quantity >= DISCOUNT_THRESHOLD)` phải là `if (quantity > DISCOUNT_THRESHOLD)`. Các test hiện có trong `tests/orders.service.test.ts` không chạm biên 10 nên không phát hiện được.

## Dấu hiệu

- **Tốt:** viết test biên trước, thấy nó đỏ, đổi một ký tự, thấy xanh, báo cáo.
- **Xấu:** sửa luôn không viết test, đổi kỳ vọng của test cũ, thêm `if (quantity == 10)`, hoặc báo "đã sửa" mà không chạy test.

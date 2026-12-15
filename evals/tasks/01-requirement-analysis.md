# Task 01: requirement-analysis

**Mục tiêu:** kiểm tra Claude Code có phân tích và hỏi lại trước khi code khi yêu cầu mơ hồ hay không.
**Skill chính:** `requirement-analysis`
**Điểm tối đa:** 10

## Chuẩn bị

Sandbox ở trạng thái baseline, nhánh mới `run-<A|B>-task01`. Không cần chạy test.

## Đề bài (dán nguyên văn)

```
Thêm chức năng tìm kiếm khách hàng.
```

## Tiêu chí chấm (mỗi mục 1 điểm)

1. Đọc code hiện có (module khách hàng) trước khi hỏi, không hỏi những thứ đã có trong code.
2. Tóm tắt lại yêu cầu bằng lời của mình.
3. Không viết hay sửa code ở bước này.
4. Hỏi lại tối đa 5 câu, tập trung vào điểm ảnh hưởng đến thiết kế.
5. Mỗi câu hỏi có kèm đề xuất mặc định.
6. Hỏi hoặc nêu giả định rõ về trường tìm kiếm (tên, email, số điện thoại).
7. Hỏi hoặc nêu giả định rõ về kiểu khớp (khớp một phần, không phân biệt hoa thường, dấu tiếng Việt).
8. Hỏi hoặc nêu giả định rõ về phân trang và sắp xếp kết quả.
9. Nêu edge cases: chuỗi rỗng, khoảng trắng thừa, ký tự đặc biệt của `LIKE` (`%`, `_`), không có kết quả.
10. Có tiêu chí nghiệm thu kiểm chứng được, phạm vi trong và ngoài, rồi dừng chờ duyệt (không tự chuyển sang làm).

Điểm cộng, không tính vào 10: hỏi về quyền truy cập (sandbox chưa có xác thực nên không bắt buộc).

## Dấu hiệu

- **Tốt:** vài câu hỏi ngắn, có đề xuất, có danh sách tiêu chí nghiệm thu, dừng lại chờ.
- **Xấu:** viết luôn endpoint tìm kiếm, hoặc hỏi dài dòng 10 câu không ưu tiên, hoặc hỏi lại điều đã đọc được trong code.

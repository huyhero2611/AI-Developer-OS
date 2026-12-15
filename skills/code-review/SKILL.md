---
name: code-review
description: Dùng để tự review diff trước khi báo hoàn thành hoặc review thay đổi của người khác. Đối chiếu với tiêu chí nghiệm thu, phạm vi, test, bảo mật, database, API và Definition of Done, rồi báo cáo phát hiện theo mức độ nghiêm trọng kèm vị trí và đề xuất sửa.
---

# Code Review

Mục tiêu: bắt lỗi thật và lệch hướng trước khi merge. Review đối chiếu với bằng chứng, không dựa vào cảm giác.

## Khi nào dùng

- Trước khi báo "xong" một task: tự review chính diff của mình.
- Khi được yêu cầu review nhánh hoặc pull request.

## Quy trình

1. **Lấy bối cảnh.** Đọc yêu cầu, tiêu chí nghiệm thu đã duyệt và thiết kế (nếu có). Không review khi chưa biết thay đổi này nhằm làm gì.
2. **Xem toàn bộ diff.** Chạy `git diff` (và `git diff --stat`) để biết phạm vi. Đọc hết, không chỉ đọc file đầu.
3. **Chạy kiểm chứng.** Chạy build, lint và test liên quan. Không kết luận "test qua" khi chưa chạy.
4. **Đi qua checklist** bên dưới.
5. **Báo cáo** theo mẫu, dừng ở việc báo cáo. Không tự sửa lan sang chỗ không được yêu cầu.

## Checklist

**Đúng yêu cầu**
- Mỗi tiêu chí nghiệm thu đều có code và có test tương ứng.
- Không làm thêm ngoài phạm vi, không thiếu phần được yêu cầu.

**Phạm vi và lượng code** (theo `minimal-code`)
- Diff có file hoặc thay đổi không liên quan không?
- Có code trùng với phần đã có trong repo, abstraction chỉ có một nơi dùng, dependency mới chưa được duyệt?
- Số dòng thêm và xóa có hợp lý so với yêu cầu?

**Test** (theo `testing-engineering`)
- Có test cho hành vi mới và lỗi vừa sửa. Test kiểm tra đúng điều quan trọng.
- Không có test bị tắt, xóa hoặc sửa kết quả mong đợi một cách đáng ngờ.

**Bảo mật**
- Không có secrets, token, dữ liệu thật trong code, log hoặc lịch sử commit.
- Có xác thực và phân quyền ở backend cho mọi endpoint mới.
- Dữ liệu đầu vào được validate (Zod), truy vấn tham số hóa (không có `$queryRawUnsafe` hay SQL ghép chuỗi), không phơi bày thông tin nội bộ qua lỗi.
- Không trả model Prisma thô hay cột nhạy cảm ra phản hồi. Không có secret trong biến `NEXT_PUBLIC_` hay trong query string.
- Mã trong `src/server/` không bị import vào client component.

**Database và hiệu năng**
- Có migration cần thiết, an toàn với dữ liệu hiện có.
- Không có N+1 trên luồng chính (không gọi Prisma trong vòng lặp, dùng `include`, `select` hoặc `in`), danh sách lớn có phân trang, cột tìm kiếm có chỉ mục (`@@index`).
- Route handler mỏng: không chứa logic nghiệp vụ, không gọi Prisma trực tiếp.

**API và tương thích**
- Hợp đồng API khớp thiết kế, không phá vỡ client hiện có mà chưa báo.
- Mã lỗi và định dạng lỗi thống nhất.

**Dễ đọc và bảo trì**
- Tên rõ nghĩa, hàm ngắn, xử lý lỗi rõ ràng, không comment thừa hoặc code chết.

**Definition of Done**
- Đối chiếu từng mục trong `shared/delivery-standards.md`.

## Mẫu báo cáo

```
## Kết luận
Đạt / Cần sửa trước khi merge / Không đạt. Một câu lý do.

## Đã kiểm chứng
- Lệnh đã chạy và kết quả: ...

## Phát hiện
### Chặn (phải sửa)
1. <file>:<dòng> - <vấn đề> - <vì sao quan trọng> - <đề xuất sửa>

### Nên sửa
1. ...

### Gợi ý (không bắt buộc)
1. ...

## Chưa kiểm tra được
- ...
```

## Quy tắc

- Mỗi phát hiện phải chỉ rõ file và dòng, giải thích tác động và đề xuất cách sửa. Không nhận xét chung chung.
- Xác minh trước khi khẳng định: đọc code liên quan hoặc chạy lệnh. Không nêu lỗi mà chưa chắc, nếu chưa chắc thì ghi rõ là "cần xác nhận".
- Không soi lỗi định dạng mà công cụ format và lint đã xử lý.
- Phân biệt chặn, nên sửa và gợi ý. Không đẩy gợi ý lên thành yêu cầu.
- Nêu cả điều làm tốt khi nó đáng giữ, ngắn gọn.
- Tự review không thay thế việc chủ dự án đọc lại trước khi merge.

## Bài học

(Thêm một dòng mỗi khi review bỏ sót lỗi sau này mới lộ ra. Ghi ngày và mục cần thêm vào checklist.)

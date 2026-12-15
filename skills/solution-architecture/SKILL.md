---
name: solution-architecture
description: Dùng sau khi yêu cầu đã được duyệt và trước khi triển khai một tính năng hoặc module mới. Đề xuất 2 đến 3 phương án, chọn phương án đơn giản nhất đáp ứng yêu cầu, thiết kế ERD, API contract, luồng xử lý, ghi quyết định kiến trúc và chia nhỏ các bước triển khai.
---

# Solution Architecture

Mục tiêu: có một thiết kế đủ rõ để triển khai từng bước nhỏ, đơn giản nhất có thể, và ghi lại lý do chọn để sau này không phải đoán.

## Khi nào dùng

- Yêu cầu đã được chốt (xem skill `requirement-analysis`).
- Tính năng chạm tới database, API hoặc nhiều module.
- Cần quyết định cách làm mà có nhiều hướng hợp lý.

Không cần dùng cho thay đổi nhỏ nằm gọn trong một file và không đổi cấu trúc dữ liệu hay API.

## Quy trình

1. **Đầu vào.** Lấy phạm vi và tiêu chí nghiệm thu đã duyệt. Nếu chưa có, quay lại `requirement-analysis`, không tự đoán.
2. **Xem kiến trúc hiện có.** Đọc cấu trúc module, quy ước, lược đồ database và API đang có. Thiết kế mới phải khớp với những gì đã có, trừ khi có lý do nêu rõ để đổi.
3. **Đưa ra 2 đến 3 phương án.** Mỗi phương án ghi ngắn gọn cách làm, ưu điểm, nhược điểm, chi phí bảo trì. Nêu phương án đề xuất và lý do. Nếu chỉ có một hướng hợp lý, nói rõ và giải thích vì sao.
4. **Chọn phương án đơn giản nhất** đáp ứng được tiêu chí nghiệm thu. Không thiết kế cho nhu cầu chưa có (ví dụ tách microservice, thêm message queue, cache khi chưa có số liệu cần).
5. **Thiết kế chi tiết** gồm:
   - Thành phần và trách nhiệm của từng thành phần.
   - Mô hình dữ liệu (ERD): bảng, khóa, quan hệ, ràng buộc, chỉ mục cần thiết. Với Next.js + Prisma, ghi luôn dưới dạng model trong `prisma/schema.prisma`.
   - API contract: endpoint (route handler hay server action), phương thức, dữ liệu vào và ra (schema Zod), mã lỗi, yêu cầu xác thực và phân quyền.
   - Vị trí mã: module nào trong `src/server/`, route nào trong `src/app/api/`, trang hoặc component nào. Giữ quy tắc phân lớp của `backend-development`.
   - Luồng xử lý chính và luồng lỗi.
   - Các yêu cầu phi chức năng liên quan: bảo mật, hiệu năng, ghi log.
6. **Đánh giá tác động.** Module, file, bảng hoặc API hiện có sẽ bị ảnh hưởng. Có cần migration database không. Có làm hỏng tương thích ngược không.
7. **Chiến lược kiểm thử.** Những tầng test nào sẽ phủ thiết kế này (unit, integration, end-to-end) và các trường hợp quan trọng nhất.
8. **Ghi quyết định.** Lưu một bản ghi quyết định ngắn (ADR) cho mỗi lựa chọn đáng kể, ví dụ trong `docs/decisions/`.
9. **Chia bước triển khai.** Mỗi bước nhỏ, kiểm chứng được, theo thứ tự có thể merge riêng.
10. **Dừng và chờ duyệt.** Không bắt đầu code khi thiết kế chưa được xác nhận.

## Mẫu đầu ra

```
## Bối cảnh
Tóm tắt yêu cầu và ràng buộc.

## Phương án
1. <tên>: cách làm / ưu / nhược
2. <tên>: ...
Đề xuất: <phương án> vì <lý do>.

## Thiết kế
- Thành phần: ...
- ERD: (bảng, khóa, quan hệ)
- API: (endpoint, vào/ra, lỗi, quyền)
- Luồng chính và luồng lỗi: ...

## Tác động
- File/module/bảng bị ảnh hưởng: ...
- Migration: ...

## Kiểm thử
- ...

## Các bước triển khai
1. ...

## Quyết định cần ghi
- ...
```

## Mẫu bản ghi quyết định (ADR)

```
# <số>. <tiêu đề>
- Ngày:
- Trạng thái: Đề xuất / Đã duyệt / Thay thế bởi <số>
- Bối cảnh: vấn đề cần quyết định
- Quyết định: chọn gì
- Lý do: vì sao, so với phương án nào
- Hệ quả: được gì, đánh đổi gì
```

## Quy tắc

- Không viết code triển khai trong bước này. Đoạn mã minh họa ngắn để làm rõ giao diện thì được.
- Dùng công nghệ mặc định trong `CLAUDE.md`. Muốn thêm công nghệ hoặc dependency mới phải nêu lý do, phương án thay thế và chờ duyệt.
- Không tự ý đổi kiến trúc hiện có. Nếu thiết kế buộc phải đổi, nêu rõ và hỏi trước.
- Mỗi bảng và endpoint phải truy ngược được về ít nhất một yêu cầu. Cái nào không truy ngược được thì bỏ.
- Phân quyền và validate dữ liệu phải có trong thiết kế ngay từ đầu, không để "làm sau".

## Bài học

(Thêm một dòng mỗi khi thiết kế bị sai hoặc thừa. Ghi ngày và quy tắc mới.)

---
name: testing-engineering
description: Dùng khi viết test, sửa lỗi hoặc debug. Làm theo TDD (viết test lỗi trước), debug có hệ thống từ tái hiện đến nguyên nhân gốc, chọn đúng tầng test với Vitest, test route handler trên database test thật và Playwright, và không bao giờ tắt test lỗi để cho qua.
---

# Testing Engineering

Mục tiêu: test là bằng chứng đáng tin rằng tính năng chạy đúng, không phải thủ tục. Build xanh chưa phải bằng chứng nếu test không kiểm tra đúng điều quan trọng.

## Khi nào dùng

- Viết tính năng mới (kèm test).
- Sửa lỗi (viết test tái hiện lỗi trước).
- Debug một hành vi chưa rõ nguyên nhân.
- Trước khi báo hoàn thành bất kỳ task nào.

## TDD cho tính năng mới và sửa lỗi

1. **Đỏ:** viết test mô tả hành vi mong muốn, chạy và thấy nó lỗi vì đúng lý do.
2. **Xanh:** viết lượng code ít nhất để test qua.
3. **Dọn:** làm gọn code, chạy lại toàn bộ test liên quan.

Với lỗi: luôn có một test lỗi tái hiện lỗi trước khi sửa. Test đó ở lại làm test hồi quy.

## Chọn tầng test

| Tầng | Công cụ | Dùng cho |
|---|---|---|
| Unit | Vitest | Logic nghiệp vụ thuần trong service, hàm tiện ích, schema Zod |
| API / Integration | Vitest, gọi thẳng hàm `GET`, `POST`... của route handler, database test thật | Validate, phản hồi, mã lỗi, repository và truy vấn Prisma |
| Component | Vitest, Testing Library | Component có logic hiển thị (trạng thái loading, lỗi, rỗng) |
| End-to-end | Playwright | Vài luồng quan trọng của người dùng |

- Nhiều test nhỏ và nhanh ở dưới, ít test lớn ở trên.
- Test repository và truy vấn trên database thật (PostgreSQL trong dự án, hoặc SQLite tạm trong sandbox) thay vì mock Prisma. Mock Prisma chỉ chứng minh code gọi đúng hàm, không chứng minh truy vấn đúng.
- Mỗi file test dùng database tạm riêng và áp dụng migration, để test độc lập và chạy song song được.
- Chỉ mock ranh giới ngoài (dịch vụ bên ngoài, thời gian). Không mock chính lớp đang test.

## Viết test tốt

- Một test kiểm tra một hành vi. Tên test nói rõ hành vi và điều kiện.
- Cấu trúc sắp xếp, thực hiện, kiểm tra (arrange, act, assert), dễ đọc từ trên xuống.
- Kiểm tra kết quả quan sát được, không kiểm tra chi tiết cài đặt bên trong.
- Phủ đủ: trường hợp bình thường, dữ liệu không hợp lệ, điều kiện biên, lỗi xác thực và phân quyền, không tìm thấy, trùng dữ liệu.
- Test độc lập, chạy theo thứ tự nào cũng được, không phụ thuộc giờ hệ thống hay dữ liệu còn sót.
- Không dùng `setTimeout` hay `waitForTimeout` cố định để chờ. Dùng cơ chế chờ có điều kiện (`waitFor`, `expect.poll`, auto-wait của Playwright).
- Độ phủ là chỉ báo phụ. Đừng viết test chỉ để tăng con số.

## Debug có hệ thống

1. **Tái hiện** lỗi ổn định, ghi lại các bước. Chưa tái hiện được thì chưa sửa.
2. **Thu hẹp** phạm vi: lớp nào, đầu vào nào, từ lúc nào lỗi xuất hiện.
3. **Đặt giả thuyết** rồi kiểm chứng bằng log, debugger hoặc test nhỏ. Mỗi lần chỉ đổi một thứ.
4. **Sửa nguyên nhân gốc**, không chỉ che triệu chứng (không thêm `try/catch` nuốt lỗi, không chỉnh test cho khớp).
5. **Thêm test hồi quy** rồi chạy lại toàn bộ test liên quan.

## Quy tắc cứng

- Không tắt, bỏ qua (`it.skip`, `describe.skip`, `test.todo` thay cho test thật) hay xóa test lỗi để cho qua. Nếu test sai, sửa test và nói rõ lý do.
- Không sửa kết quả mong đợi của test chỉ để khớp với code mới mà chưa xác nhận hành vi mới là đúng.
- Test chập chờn (flaky) phải tìm nguyên nhân, không chạy lại cho đến khi xanh.
- Chỉ nói "đã kiểm tra" khi đã thực sự chạy lệnh và đọc kết quả.

## Báo cáo sau khi chạy

1. Lệnh đã chạy (thường `npm test` và `npm run typecheck`, thêm `npm run build` khi sửa route, schema hoặc cấu hình).
2. Số test chạy, qua, lỗi, bỏ qua.
3. Phần chưa được kiểm thử và lý do.

## Bài học

(Thêm một dòng mỗi khi test do AI viết bỏ sót lỗi thật hoặc kiểm tra sai thứ. Ghi ngày và quy tắc mới.)

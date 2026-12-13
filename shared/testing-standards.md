# Testing Standards

## Nguyên tắc

- Mỗi tính năng đi kèm test. Không bỏ qua hoặc tắt test lỗi để chạy kịp tiến độ.
- Test phải đáng tin cậy: chạy lại nhiều lần cho cùng kết quả.
- Sửa bug thì thêm test tái hiện bug trước.

## Các tầng test

| Tầng | Công cụ | Phạm vi |
|---|---|---|
| Unit | JUnit, Mockito | Logic trong service, hàm tiện ích |
| Integration / API | Spring Boot Test, Testcontainers (PostgreSQL) | Controller, repository, luồng nhiều lớp |
| End-to-end | Playwright | Luồng quan trọng của người dùng |

## Cần có cho mỗi tính năng

- Trường hợp bình thường.
- Dữ liệu không hợp lệ và các điều kiện biên.
- Lỗi xác thực và phân quyền.
- Trường hợp không tìm thấy hoặc dữ liệu trùng.

## Trước khi báo hoàn thành

1. Chạy toàn bộ test liên quan và ghi lại kết quả.
2. Chạy lint và build.
3. Xem lại diff để chắc không sửa nhầm module khác.

---
name: backend-development
description: Dùng khi viết hoặc sửa backend Java 21 và Spring Boot. Quy ước phân lớp controller, service, repository, DTO, validation, xử lý lỗi tập trung, transaction, JPA (tránh N+1), migration database, JWT và cấu hình theo môi trường.
---

# Backend Development (Java 21 + Spring Boot)

Mục tiêu: backend nhất quán, dễ test, an toàn và ít code. Dùng cùng với `minimal-code`. Nếu dự án đã có quy ước khác, theo dự án và ghi sự khác biệt vào `CLAUDE.md`.

## Khi nào dùng

- Thêm hoặc sửa API, service, repository, entity, cấu hình bảo mật.
- Thêm migration database.

## Phân lớp

| Lớp | Trách nhiệm | Không được làm |
|---|---|---|
| Controller | Nhận request, validate, gọi service, trả response | Chứa logic nghiệp vụ, truy cập repository trực tiếp |
| Service | Logic nghiệp vụ, quản lý transaction | Biết về HTTP (request, response, status code) |
| Repository | Truy cập dữ liệu | Chứa logic nghiệp vụ |

- Dùng constructor injection, trường `final`. Không dùng field injection.
- Một lớp một trách nhiệm. Tên lớp nói rõ việc nó làm.

## DTO và validation

- Dùng DTO riêng cho request và response, không trả entity ra ngoài. Có thể dùng `record` của Java cho DTO.
- Validate đầu vào bằng Bean Validation (`@Valid`, `@NotBlank`, `@Size`, `@Email`...) ngay ở controller.
- Luôn kiểm tra lại các ràng buộc nghiệp vụ ở service (ví dụ trùng email, quyền sở hữu dữ liệu).
- Không tin dữ liệu từ client, kể cả id trong đường dẫn: kiểm tra người dùng có quyền với bản ghi đó.

## Xử lý lỗi

- Xử lý lỗi tập trung bằng `@RestControllerAdvice`, trả định dạng lỗi thống nhất cho toàn API.
- Dùng exception nghiệp vụ riêng (ví dụ không tìm thấy, xung đột, không đủ quyền) rồi ánh xạ sang mã HTTP ở một nơi.
- Không trả stack trace hay thông tin nội bộ cho client. Log chi tiết ở server.
- Không nuốt exception. Bắt thì phải xử lý hoặc ném lại có ngữ cảnh.

## Transaction

- Đặt `@Transactional` ở lớp service, không ở controller.
- Giao dịch chỉ đọc đánh dấu `readOnly = true`.
- Giữ transaction ngắn, không gọi dịch vụ ngoài chậm bên trong transaction.

## JPA và truy vấn

- Quan hệ mặc định lazy. Tránh N+1: khi cần dữ liệu liên quan, dùng `join fetch`, `@EntityGraph` hoặc truy vấn chiếu (projection) vào DTO.
- Danh sách lớn luôn phân trang (`Pageable`), không trả toàn bộ bảng.
- Truy vấn tham số hóa, không ghép chuỗi SQL.
- Thêm chỉ mục cho cột dùng để tìm kiếm, lọc và khóa ngoại thường dùng.
- Tắt `spring.jpa.open-in-view` để tránh truy vấn lười lọt ra ngoài lớp service.
- Không dùng entity trong cache hoặc làm khóa bừa bãi. Cẩn thận với `equals` và `hashCode` của entity.

## Migration database

- Dùng công cụ migration có phiên bản (Flyway hoặc Liquibase), đặt `ddl-auto` ở chế độ chỉ kiểm tra hoặc tắt trên môi trường thật.
- Mỗi migration nhỏ, chạy được lại trên bản sao dữ liệu, không sửa migration đã chạy ở môi trường khác.
- Thay đổi phá vỡ dữ liệu (xóa cột, đổi kiểu) phải có kế hoạch riêng và được duyệt.

## Bảo mật

- Xác thực bằng JWT không trạng thái với Spring Security. Token có thời hạn ngắn, kiểm tra chữ ký và hạn ở mọi request.
- Băm mật khẩu bằng `PasswordEncoder` (bcrypt hoặc argon2). Không bao giờ lưu hay log mật khẩu.
- Phân quyền kiểm tra ở backend cho từng endpoint (ví dụ Admin, Staff), không chỉ ẩn nút ở giao diện.
- Cấu hình CORS chặt, chỉ cho nguồn cần thiết.
- Secrets đọc từ biến môi trường, không đưa vào code hay `application.yml` trong repo. Chi tiết xem `shared/security-standards.md`.

## Cấu hình và log

- Cấu hình theo môi trường qua `application.yml` kèm profile. Nhóm cấu hình tự định nghĩa bằng `@ConfigurationProperties`.
- Dùng SLF4J. Không log dữ liệu nhạy cảm (mật khẩu, token, dữ liệu cá nhân đầy đủ).
- Log đủ ngữ cảnh để lần ra lỗi (id yêu cầu, id đối tượng), không log trong vòng lặp nóng.

## Trước khi báo hoàn thành

1. Chạy test liên quan và build (skill `testing-engineering`).
2. Kiểm tra truy vấn sinh ra không bị N+1 trên luồng chính.
3. Rà lại phân quyền và validate cho mọi endpoint mới.
4. Báo cáo theo mẫu trong `CLAUDE.md`.

## Bài học

(Thêm một dòng mỗi khi backend do AI sinh ra bị sửa vì sai quy ước. Ghi ngày và quy tắc mới.)

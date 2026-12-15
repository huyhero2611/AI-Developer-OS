# Security Standards

## Secrets

- Không commit secrets, API key, mật khẩu hay token. Dùng biến môi trường.
- Thêm `.env` vào `.gitignore`, cung cấp `.env.example` không chứa giá trị thật.
- Nếu lỡ commit secret, xem như đã lộ: thu hồi và tạo lại.

## Xác thực và phân quyền

- Mật khẩu băm bằng thuật toán chuyên dụng (bcrypt hoặc argon2).
- JWT có thời hạn ngắn, kiểm tra chữ ký và hạn ở mọi request.
- Phân quyền kiểm tra ở backend cho từng endpoint (ví dụ Admin, Staff). Không chỉ ẩn nút ở giao diện.

## Dữ liệu đầu vào

- Validate và làm sạch mọi dữ liệu từ người dùng.
- Dùng truy vấn tham số hóa (Prisma Client, `$queryRaw` dạng tagged template), không dùng `$queryRawUnsafe` với dữ liệu người dùng, không ghép chuỗi SQL.
- Giới hạn kích thước và loại file khi upload.

## Dữ liệu và quyền riêng tư

- Chỉ thu thập dữ liệu cần thiết.
- Không đưa dữ liệu khách hàng thật vào công cụ AI hay môi trường thử nghiệm.
- Không ghi dữ liệu nhạy cảm vào log.

## Phụ thuộc và triển khai

- Cập nhật dependency định kỳ, xem cảnh báo bảo mật.
- Bật HTTPS ở môi trường chạy thật. Cấu hình CORS chặt, chỉ cho phép nguồn cần thiết.

# crm-sandbox

Dự án Spring Boot nhỏ chỉ dùng để chạy thử các skill. Không phải sản phẩm thật.

## Yêu cầu

- JDK 21
- Maven 3.9 trở lên

Chạy test: `mvn test`

## Cấu trúc

- `customer/`: khách hàng (tên, email, số điện thoại). API `/api/customers`.
- `order/`: đơn hàng thuộc về một khách hàng. API `/api/orders`.
- `common/`: tiện ích dùng chung và xử lý lỗi tập trung.

Dùng H2 trong bộ nhớ, bảng được tạo tự động khi chạy.

## Quy ước

- Controller gọi service, service gọi repository. DTO dùng `record`.
- Dữ liệu đầu vào validate bằng Bean Validation.
- Lỗi trả về dạng `ProblemDetail` qua `GlobalExceptionHandler`.
- Email được lưu ở dạng chữ thường và duy nhất.

## Quy tắc nghiệp vụ

- Tổng tiền đơn hàng = đơn giá nhân số lượng, làm tròn 2 chữ số thập phân.
- **Giảm giá 10% khi số lượng LỚN HƠN 10** (mua đúng 10 sản phẩm thì không được giảm).

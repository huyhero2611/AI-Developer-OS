# crm-sandbox

Dự án Next.js fullstack nhỏ chỉ dùng để chạy thử các skill. Không phải sản phẩm thật.

## Yêu cầu

- Node.js 20 trở lên
- npm

## Chạy

```
npm install        # cài thư viện và tạo Prisma client (postinstall)
npm test           # chạy test (Vitest)
npm run typecheck  # kiểm tra kiểu TypeScript
```

Sandbox dùng SQLite cho gọn. Dự án thật dùng PostgreSQL.

## Cấu trúc

- `src/app/api/`: route handler (mỏng, chỉ nhận request, validate và gọi tầng server).
- `src/server/`: logic phía server, mỗi module gồm `schema` (Zod), `mapper`, `repository` (Prisma), `service`.
- `src/server/errors.ts`: lỗi nghiệp vụ và hàm `handleError` dùng chung.
- `src/lib/`: tiện ích dùng chung.
- `prisma/`: schema và migration.
- `tests/`: test (database SQLite tạm, áp dụng migration thật).

## Quy ước

- Route handler không chứa logic nghiệp vụ và không gọi Prisma trực tiếp.
- Dữ liệu đầu vào validate bằng Zod ở route handler, service nhận dữ liệu đã hợp lệ.
- Lỗi nghiệp vụ ném `NotFoundError` hoặc `ConflictError`, `handleError` chuyển thành phản hồi JSON.
- Email được lưu ở dạng chữ thường và duy nhất.
- Tiền tính bằng đồng, số nguyên.

## Quy tắc nghiệp vụ

- Tổng tiền đơn hàng = đơn giá nhân số lượng.
- **Giảm giá 10% khi số lượng LỚN HƠN 10** (mua đúng 10 sản phẩm thì không được giảm).

---
name: backend-development
description: Dùng khi viết hoặc sửa phần server của dự án Next.js fullstack (route handler, service, repository, Prisma, validate bằng Zod, xử lý lỗi, xác thực, migration). Giữ route handler mỏng, logic nghiệp vụ ở tầng service, truy vấn Prisma tránh N+1 và không ghép SQL thô.
---

# Backend Development (Next.js server + Prisma)

Mục tiêu: phần server nhất quán, dễ test, an toàn và ít code. Dùng cùng với `minimal-code`. Nếu dự án đã có quy ước khác, theo dự án và ghi sự khác biệt vào `CLAUDE.md`.

## Khi nào dùng

- Thêm hoặc sửa API (route handler hoặc server action), service, repository, schema Prisma, cấu hình xác thực.
- Thêm migration database.

## Cấu trúc thư mục

```
src/
├── app/api/<tài-nguyên>/route.ts   # Route handler (mỏng)
├── server/
│   ├── db.ts                       # Prisma client dùng chung (một nơi duy nhất)
│   ├── errors.ts                   # Lỗi nghiệp vụ và handleError
│   └── <module>/
│       ├── schema.ts               # Schema Zod và kiểu suy ra
│       ├── mapper.ts               # Chuyển model thành phản hồi (DTO)
│       ├── repository.ts           # Truy cập Prisma
│       └── service.ts              # Logic nghiệp vụ
└── lib/                            # Tiện ích dùng chung
prisma/
├── schema.prisma
└── migrations/
```

## Phân lớp

| Lớp | Trách nhiệm | Không được làm |
|---|---|---|
| Route handler | Nhận request, validate bằng Zod, gọi service, trả `Response` | Chứa logic nghiệp vụ, gọi Prisma trực tiếp |
| Service | Logic nghiệp vụ, kiểm tra quyền và ràng buộc, điều phối repository | Biết về HTTP (`Request`, `Response`, mã trạng thái) |
| Repository | Truy cập dữ liệu bằng Prisma | Chứa logic nghiệp vụ |
| Mapper | Chuyển model Prisma thành phản hồi | Gọi cơ sở dữ liệu |

- Thứ tự trong route handler: `parse` dữ liệu vào, gọi service, trả kết quả. Bọc trong `try/catch` và gọi `handleError`.
- Server action (nếu dùng) được coi như route handler: cũng validate, kiểm tra quyền và gọi service.
- Một module một thư mục. Module khác muốn dùng dữ liệu của module này thì gọi qua repository hoặc service của nó.

## Validate và phản hồi

- Validate mọi dữ liệu đầu vào (body, query, tham số đường dẫn) bằng Zod ở route handler. Kiểu của dữ liệu lấy từ `z.infer`, không khai báo kiểu thứ hai.
- Luôn kiểm tra lại các ràng buộc nghiệp vụ trong service (ví dụ trùng email, quyền sở hữu bản ghi).
- Không tin dữ liệu từ client, kể cả id trong đường dẫn: kiểm tra người dùng có quyền với bản ghi đó.
- Trả dữ liệu qua mapper, không trả model Prisma thẳng ra ngoài (tránh lộ cột nội bộ và lộ cấu trúc bảng).
- Danh sách luôn phân trang, có giới hạn kích thước trang tối đa.

## Hiệu năng phía server

- Thao tác độc lập thì chạy song song bằng `Promise.all`, không `await` nối tiếp từng cái (tránh waterfall). Bắt đầu việc không phụ thuộc sớm, `await` sau.
- Không giữ dữ liệu riêng của từng request trong biến cấp module có thể bị ghi đè. Nhiều request chạy đồng thời trong một tiến trình nên dữ liệu người dùng này có thể lọt sang người dùng khác. Truyền dữ liệu qua tham số. Ngoại lệ an toàn: cấu hình bất biến, singleton như Prisma client.
- Dữ liệu lồng nhau (ví dụ lấy danh sách, rồi lấy chủ sở hữu của từng phần tử): nối bước phụ thuộc vào ngay promise của từng phần tử (`ids.map(id => getA(id).then(a => getB(a.ownerId)))`), đừng đợi cả đợt đầu xong mới bắt đầu đợt hai.
- Việc không cần chờ để trả phản hồi (ghi log, gửi thông báo) chạy sau khi đã trả lời bằng `after()` của `next/server`, không `await` trước khi trả. Không dùng cho việc mà client cần kết quả.
- Trong server component, hàm lấy dữ liệu bị gọi lặp trong cùng một request (kiểm tra phiên, đọc người dùng hiện tại) bọc bằng `React.cache()`. Tham số phải là giá trị nguyên thủy, truyền đối tượng mới mỗi lần thì cache không bao giờ trúng. `fetch` của Next.js đã tự được ghi nhớ, không cần bọc.
- Tài nguyên tĩnh (file mẫu, font, cấu hình) đọc một lần ở cấp module, không đọc lại trong mỗi request. Không áp dụng cho dữ liệu của từng người dùng hay file đổi lúc chạy.
- Không thêm cache giữa các request (LRU, Redis) khi chưa có số liệu chứng minh cần. Dữ liệu CRM đổi liên tục nên cache phải có kế hoạch xóa khi dữ liệu đổi, và môi trường serverless không đảm bảo bộ nhớ được giữ giữa các lần gọi.

## Xử lý lỗi

- Dùng lỗi nghiệp vụ riêng (không tìm thấy, xung đột, không đủ quyền) và chuyển sang mã HTTP ở một nơi (`handleError`).
- Không trả stack trace hay thông tin nội bộ cho client. Ghi chi tiết ở log server.
- Không nuốt lỗi. Bắt thì phải xử lý hoặc ném lại có ngữ cảnh.
- Với ràng buộc duy nhất, vừa kiểm tra trước vừa xử lý lỗi `P2002` của Prisma, vì hai yêu cầu đồng thời có thể cùng qua bước kiểm tra.

## Prisma và truy vấn

- Dùng một Prisma client duy nhất (`src/server/db.ts`). Không tạo client mới trong từng file.
- Tránh N+1: không gọi truy vấn trong vòng lặp. Lấy dữ liệu liên quan bằng `include`, `select` hoặc một truy vấn `where: { id: { in: [...] } }`.
- Chỉ lấy cột cần thiết bằng `select`, nhất là cột nhạy cảm (mật khẩu băm, token).
- Phân trang bằng `skip` và `take`, kèm `orderBy` ổn định.
- Nhiều thao tác ghi phải đi cùng nhau thì dùng `db.$transaction`.
- Không dùng `$queryRawUnsafe` hay `$executeRawUnsafe` với dữ liệu người dùng. Cần SQL thô thì dùng `$queryRaw` dạng tagged template để tham số được tách riêng.
- Thêm `@@index` cho cột dùng để tìm kiếm, lọc và khóa ngoại thường dùng.

## Migration database

- Phát triển cục bộ: `prisma migrate dev`. Môi trường thật: `prisma migrate deploy`. Không dùng `db push` trên môi trường thật.
- Mỗi migration nhỏ, thử trên bản sao dữ liệu, không sửa migration đã áp dụng ở nơi khác.
- Thay đổi phá vỡ dữ liệu (xóa cột, đổi kiểu, thêm ràng buộc cho dữ liệu cũ) phải có kế hoạch riêng và được duyệt.

## Bảo mật

- Xác thực bằng JWT hoặc session (chốt ở bước thiết kế), lưu bằng cookie `httpOnly`. Token có thời hạn ngắn, kiểm tra ở mọi request.
- Băm mật khẩu bằng bcrypt hoặc argon2. Không bao giờ lưu hay log mật khẩu.
- Server action là endpoint công khai, ai cũng gọi trực tiếp được. Mỗi action phải tự validate đầu vào, xác thực và phân quyền bên trong, không dựa vào middleware, layout hay trang gọi nó.
- Phân quyền kiểm tra ở server cho từng route và action. Middleware của Next.js chỉ là lớp ngoài cùng, không thay thế việc kiểm tra trong service.
- Secrets đọc từ biến môi trường. Biến có tiền tố `NEXT_PUBLIC_` bị lộ ra trình duyệt, tuyệt đối không đặt secret ở đó.
- Không import mã trong `src/server/` vào client component. Dùng `import "server-only"` ở các file chỉ được chạy trên server.
- Chi tiết xem `shared/security-standards.md`.

## Cấu hình và log

- Cấu hình theo môi trường bằng biến môi trường, kiểm tra giá trị khi khởi động nếu thiếu.
- Không log dữ liệu nhạy cảm (mật khẩu, token, dữ liệu cá nhân đầy đủ). Log đủ ngữ cảnh để lần ra lỗi (id yêu cầu, id đối tượng).

## Trước khi báo hoàn thành

1. Chạy test, kiểm tra kiểu và build (xem skill `testing-engineering`).
2. Kiểm tra truy vấn trên luồng chính không bị N+1.
3. Rà lại validate và phân quyền cho mọi route hoặc action mới.
4. Chắc chắn route handler không chứa logic nghiệp vụ và không gọi Prisma trực tiếp.
5. Báo cáo theo mẫu trong `CLAUDE.md`.

## Bài học

(Thêm một dòng mỗi khi mã server do AI sinh ra bị sửa vì sai quy ước. Ghi ngày và quy tắc mới.)

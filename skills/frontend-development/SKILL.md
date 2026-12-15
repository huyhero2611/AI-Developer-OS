---
name: frontend-development
description: Dùng khi viết hoặc sửa giao diện Next.js với TypeScript, Tailwind CSS và shadcn/ui. Quy ước cấu trúc component, tách logic gọi API, TypeScript strict, xử lý đủ trạng thái loading lỗi rỗng, validate form, khả năng truy cập và bảo mật phía client.
---

# Frontend Development (Next.js + TypeScript)

Mục tiêu: giao diện đúng, dễ bảo trì và ít code. Dùng cùng với `minimal-code`. Nếu dự án đã có cấu trúc riêng (ví dụ App Router hay Pages Router), theo cấu trúc đang có.

## Khi nào dùng

- Thêm hoặc sửa trang, component, form, gọi API từ giao diện.

## TypeScript

- Bật `strict`. Hạn chế `any`; cần thì dùng `unknown` rồi thu hẹp kiểu.
- Định kiểu rõ cho dữ liệu từ API (request và response), bám đúng API contract của backend.
- Không bỏ qua lỗi kiểu bằng `@ts-ignore` khi chưa có lý do ghi rõ.

## Cấu trúc và component

- Component nhỏ, một trách nhiệm. Tách phần hiển thị khỏi phần gọi API và xử lý dữ liệu.
- Gom việc gọi API vào một lớp riêng (hàm hoặc hook) thay vì rải `fetch` khắp component.
- Ưu tiên dùng lại component sẵn có của dự án và shadcn/ui trước khi viết mới.
- Với Next.js, phân biệt rõ phần chạy trên server và phần chạy trên client; chỉ đánh dấu component là client (`"use client"`) khi thật sự cần trạng thái hoặc sự kiện của trình duyệt.
- Trong dự án fullstack, không gọi Prisma và không import mã `src/server/` trong client component. Server component gọi service, client component gọi API hoặc server action.
- Dùng lại schema Zod của server cho form để quy tắc validate chỉ có một nguồn, và vẫn validate lại ở server.
- Khi truyền dữ liệu từ server component sang client component, chỉ truyền các trường thật sự dùng (ví dụ `name` chứ không phải cả đối tượng `user`). Mọi thứ truyền qua ranh giới này đều bị serialize vào trang, và có thể lộ cột nhạy cảm.
- Lấy dữ liệu độc lập song song, không nối tiếp (tránh waterfall). Dùng ranh giới `Suspense` để phần chậm không chặn cả trang.
- Tải động (`next/dynamic`) cho phần nặng chỉ dùng có điều kiện, và import trực tiếp từ file thay vì file barrel khi thư viện lớn.
- Giá trị tính được từ props hoặc state thì tính ngay lúc render, không lưu vào state rồi đồng bộ bằng `useEffect` (thêm một lần render và dễ lệch dữ liệu).
- Không định nghĩa component bên trong component khác. Mỗi lần render sẽ tạo ra kiểu component mới nên React gỡ và dựng lại, gây mất trạng thái, mất focus ô nhập, chạy lại effect. Khai báo ở cấp file và truyền props.
- Giữ trạng thái ở mức thấp nhất đủ dùng. Không đưa mọi thứ lên trạng thái toàn cục.

## Bốn trạng thái của mỗi màn hình dữ liệu

Mọi màn hình lấy dữ liệu phải xử lý đủ:

1. **Đang tải** (loading).
2. **Lỗi** (có thông điệp dễ hiểu và cách thử lại).
3. **Rỗng** (chưa có dữ liệu).
4. **Có dữ liệu.**

Thiếu một trong bốn trạng thái là chưa xong.

## Form và validate

- Validate ở client để phản hồi nhanh, nhưng backend vẫn là nơi quyết định. Không coi validate client là bảo mật.
- Hiển thị lỗi ngay cạnh trường nhập, nội dung nói rõ cách sửa.
- Vô hiệu hóa nút gửi khi đang gửi để tránh gửi hai lần.
- Dùng thư viện form và validate đã có trong dự án. Muốn thêm thư viện mới thì theo `minimal-code`.

## Bảo mật phía client

- Không đưa secrets vào code client. Biến môi trường có tiền tố `NEXT_PUBLIC_` sẽ lộ ra trình duyệt.
- Không lưu token nhạy cảm ở nơi script tùy ý đọc được nếu có lựa chọn an toàn hơn (ví dụ cookie `httpOnly`). Chốt cách lưu ở bước thiết kế.
- Không chèn HTML thô từ dữ liệu người dùng (tránh `dangerouslySetInnerHTML` khi chưa làm sạch).
- Ẩn nút theo quyền chỉ để dễ dùng, không thay thế kiểm tra quyền ở backend.

## Giao diện và khả năng truy cập

- Dùng thẻ ngữ nghĩa đúng (button cho hành động, a cho điều hướng), nhãn cho mọi trường nhập, thứ tự Tab hợp lý.
- Không truyền đạt thông tin chỉ bằng màu. Độ tương phản đủ đọc.
- Giao diện dùng được trên màn hình nhỏ.
- Dùng token và lớp Tailwind nhất quán, không rải giá trị cố định tùy tiện.

## Kiểm thử

- Test logic và component quan trọng. Luồng chính của người dùng (đăng nhập, tạo, sửa, xóa, tìm kiếm) kiểm tra bằng Playwright, xem `testing-engineering`.
- Chụp ảnh màn hình khi báo cáo thay đổi giao diện nếu có thể.

## Trước khi báo hoàn thành

1. Chạy lint, kiểm tra kiểu và build.
2. Chạy test liên quan.
3. Tự kiểm tra đủ bốn trạng thái và lỗi từ API.
4. Báo cáo theo mẫu trong `CLAUDE.md`.

## Bài học

(Thêm một dòng mỗi khi giao diện do AI sinh ra bị sửa vì sai quy ước. Ghi ngày và quy tắc mới.)

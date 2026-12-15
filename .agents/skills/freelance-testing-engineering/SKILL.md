---
name: freelance-testing-engineering
description: Chẩn đoán lỗi ứng dụng, thiết kế regression test và xác minh tính năng Next.js bằng Vitest hoặc Playwright theo cấu hình hiện có.
---

# Kiểm thử và chẩn đoán

- Xác định hành vi mong đợi và test hiện có. Với lỗi tái hiện được, chứng minh lỗi bằng test hoặc bài kiểm tra tối thiểu trước khi sửa; xác nhận nó thất bại vì đúng nguyên nhân.
- Chọn tầng thấp nhất bắt được hồi quy: Vitest cho quy tắc thuần, integration cho HTTP/Prisma và database, Playwright cho luồng trình duyệt xuyên tầng. Không mock chính ranh giới cần kiểm chứng.
- Với một ngưỡng nghiệp vụ, thử ngay dưới, bằng và trên ngưỡng; với sửa quyền, thử cả người có và không có quyền. Chỉ thêm case có khả năng phát hiện lỗi mới.
- Dùng dữ liệu giả được cô lập, không trỏ vào môi trường thật; bảo đảm fixture được dọn. Test SQLite không chứng minh hành vi đặc thù PostgreSQL.
- Chạy lại ca thất bại và các kiểm tra liên quan. Báo lệnh, kết quả và phần chưa kiểm chứng; không tắt test hoặc nới assertion chỉ để xanh.

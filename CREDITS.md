# Credits

Bộ skills trong repo này là của riêng chủ repo. Các repo bên dưới chỉ được dùng làm tài liệu tham khảo. File này ghi lại mỗi skill lấy ý từ đâu, để minh bạch nguồn và giữ đúng giấy phép.

## Nguyên tắc

- Skill được viết lại theo quy ước, stack và lối làm việc của chủ repo, không sao chép nguyên văn.
- Nếu một ngày lấy nội dung nguyên văn từ repo nào, phải giữ thông báo bản quyền và giấy phép của repo đó trong thư mục skill tương ứng và ghi vào bảng dưới.
- Skill bên ngoài phải được đọc kỹ (kể cả script đi kèm) trước khi lấy ý tưởng hay nội dung.

## Nguồn tham khảo

| Nguồn | Dùng để | Giấy phép (theo thông tin đã đọc) |
|---|---|---|
| [anthropics/skills](https://github.com/anthropics/skills) | Chuẩn định dạng `SKILL.md` (frontmatter `name`, `description`, rồi nội dung hướng dẫn) và thư mục `template/` | Repo ghi nhiều skill theo Apache 2.0 và có file `THIRD_PARTY_NOTICES.md`. Cần đọc file đó trước khi lấy nội dung cụ thể |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Tham khảo skill `react-best-practices` (70 quy tắc, 8 nhóm) cho phần React và Next.js. Đã đọc `SKILL.md` và 11 file quy tắc: `server-auth-actions`, `server-no-shared-module-state`, `async-api-routes`, `server-serialization`, `server-cache-react`, `server-after-nonblocking`, `server-hoist-static-io`, `server-parallel-nested-fetching`, `server-cache-lru`, `rerender-derived-state-no-effect`, `rerender-no-inline-components` (đọc qua công cụ tóm tắt, không phải bản gốc từng chữ). Chưa đọc các quy tắc còn lại | Frontmatter của `SKILL.md` ghi MIT. Chưa đọc được file LICENSE của repo (tải lỗi), nên chỉ lấy ý tưởng và viết lại bằng lời của mình |
| [pstack (cursor/plugins)](https://github.com/cursor/plugins/tree/main/pstack) | Tham khảo triết lý viết ít code hơn và kiểm chứng thực tế | Giấy phép riêng của thư mục pstack chưa xác nhận. Chỉ lấy ý tưởng, không lấy nội dung |

### Thay đổi nguồn

Dự án chuyển từ Java và Spring Boot sang Next.js fullstack với Prisma, nên `decebals/claude-code-java` (chỉ dành cho Java) không còn là nguồn tham khảo. Các skill từng ghi nguồn này đã được viết lại cho stack mới từ kiến thức chuẩn của Next.js, Prisma, Zod và Vitest. Nguồn tham khảo thay thế cho phần Node.js và Prisma chưa được chốt.

## Ghi công theo từng skill

| Skill | Lấy ý từ | Mức độ lấy | Ghi chú |
|---|---|---|---|
| requirement-analysis | anthropics/skills | Chỉ định dạng | Nội dung quy trình và mẫu đầu ra viết mới |
| freelance-requirements-discovery-to-spec | Skill cục bộ `requirements-discovery-to-spec` (ngoài repo) | Chỉ ý tưởng | Chuyển quy trình discovery và rà độ sẵn sàng sang tiếng Việt; bổ sung mẫu BRD/SRS và cách nối yêu cầu với task, kiểm chứng. Không sao chép nguyên văn |
| minimal-code | pstack | Chỉ ý tưởng | Ý tưởng "ít code hơn" và đo phạm vi ảnh hưởng (blast radius). Chỉ biết tên và mô tả ngắn qua bài viết của bên thứ ba, chưa đọc nội dung gốc. Toàn bộ nội dung viết mới |
| solution-architecture | Không có | Không | Quy trình, mẫu đầu ra và mẫu ADR viết mới |
| backend-development | vercel-labs/agent-skills (server-auth-actions, server-no-shared-module-state, async-api-routes, server-parallel-nested-fetching, server-after-nonblocking, server-cache-react, server-hoist-static-io, server-cache-lru) | Chỉ ý tưởng | Server action là endpoint công khai, không giữ dữ liệu request ở biến module, chạy song song (kể cả dữ liệu lồng nhau), `after()`, `React.cache()`, đọc tài nguyên tĩnh một lần, cẩn trọng với cache giữa các request. Viết lại bằng lời của mình. Phần còn lại (Prisma, Zod, migration) viết mới từ kiến thức chuẩn |
| testing-engineering | pstack (tdd, kiểm chứng thực tế) | Chỉ ý tưởng | Chưa đọc nội dung gốc của pstack. Quy trình TDD, debug và chọn tầng test (Vitest, Playwright) viết mới |
| code-review | pstack | Chỉ ý tưởng | Chưa đọc nội dung gốc của pstack. Checklist và mẫu báo cáo viết mới, đối chiếu với `shared/delivery-standards.md` |
| frontend-development | vercel-labs/agent-skills (server-serialization, async-, bundle-, rerender-derived-state-no-effect, rerender-no-inline-components) | Chỉ ý tưởng | Chỉ truyền trường cần dùng qua ranh giới server/client, tránh waterfall, tải động, tính giá trị dẫn xuất lúc render, không lồng component. Viết lại bằng lời của mình. Phần còn lại viết mới theo stack Next.js, TypeScript, Tailwind, shadcn/ui. Các quy tắc re-render, hiển thị và JavaScript còn lại của repo cố ý chưa đưa vào để skill gọn |
| project-context-mini-crm | Không có | Không | Viết mới. Nhiều phần còn `CHƯA ĐIỀN` chờ bước thiết kế |
| git-commit-and-pr | Không có | Không | Quy tắc viết mới |

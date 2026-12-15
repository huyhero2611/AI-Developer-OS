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
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) (ứng viên, chưa chốt) | Tham khảo skill `react-best-practices` cho phần React và Next.js. Đã đọc phần mô tả của `SKILL.md`, chưa đọc từng file trong `rules/` | MIT theo thông tin đã đọc, cần kiểm tra file LICENSE trước khi lấy nội dung |
| [pstack (cursor/plugins)](https://github.com/cursor/plugins/tree/main/pstack) | Tham khảo triết lý viết ít code hơn và kiểm chứng thực tế | Giấy phép riêng của thư mục pstack chưa xác nhận. Chỉ lấy ý tưởng, không lấy nội dung |

### Thay đổi nguồn

Dự án chuyển từ Java và Spring Boot sang Next.js fullstack với Prisma, nên `decebals/claude-code-java` (chỉ dành cho Java) không còn là nguồn tham khảo. Các skill từng ghi nguồn này đã được viết lại cho stack mới từ kiến thức chuẩn của Next.js, Prisma, Zod và Vitest. Nguồn tham khảo thay thế cho phần Node.js và Prisma chưa được chốt.

## Ghi công theo từng skill

| Skill | Lấy ý từ | Mức độ lấy | Ghi chú |
|---|---|---|---|
| requirement-analysis | anthropics/skills | Chỉ định dạng | Nội dung quy trình và mẫu đầu ra viết mới |
| minimal-code | pstack | Chỉ ý tưởng | Ý tưởng "ít code hơn" và đo phạm vi ảnh hưởng (blast radius). Chỉ biết tên và mô tả ngắn qua bài viết của bên thứ ba, chưa đọc nội dung gốc. Toàn bộ nội dung viết mới |
| solution-architecture | Không có | Không | Quy trình, mẫu đầu ra và mẫu ADR viết mới |
| backend-development | Không có | Không | Viết mới từ kiến thức chuẩn của Next.js, Prisma, Zod. Chưa đối chiếu với tài liệu tham khảo bên ngoài |
| testing-engineering | pstack (tdd, kiểm chứng thực tế) | Chỉ ý tưởng | Chưa đọc nội dung gốc của pstack. Quy trình TDD, debug và chọn tầng test (Vitest, Playwright) viết mới |
| code-review | pstack | Chỉ ý tưởng | Chưa đọc nội dung gốc của pstack. Checklist và mẫu báo cáo viết mới, đối chiếu với `shared/delivery-standards.md` |
| frontend-development | Không có | Không | Viết mới theo stack Next.js, TypeScript, Tailwind, shadcn/ui |
| project-context-mini-crm | Không có | Không | Viết mới. Nhiều phần còn `CHƯA ĐIỀN` chờ bước thiết kế |
| git-commit-and-pr | Không có | Không | Quy tắc viết mới |

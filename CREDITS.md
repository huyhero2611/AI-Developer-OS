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
| [decebals/claude-code-java](https://github.com/decebals/claude-code-java) | Tham khảo bộ skill Java (spring-boot-patterns, jpa-patterns, java-code-review, security-audit, test-quality...) | MIT, phải giữ thông báo bản quyền nếu lấy nội dung |
| [pstack (cursor/plugins)](https://github.com/cursor/plugins/tree/main/pstack) | Tham khảo triết lý viết ít code hơn và kiểm chứng thực tế | Giấy phép riêng của thư mục pstack chưa xác nhận. Chỉ lấy ý tưởng, không lấy nội dung |

## Ghi công theo từng skill

| Skill | Lấy ý từ | Mức độ lấy | Ghi chú |
|---|---|---|---|
| requirement-analysis | anthropics/skills | Chỉ định dạng | Nội dung quy trình và mẫu đầu ra viết mới |
| minimal-code | pstack | Chỉ ý tưởng | Ý tưởng "ít code hơn" và đo phạm vi ảnh hưởng (blast radius). Chỉ biết tên và mô tả ngắn qua bài viết của bên thứ ba, chưa đọc nội dung gốc. Toàn bộ nội dung viết mới |
| solution-architecture | claude-code-java (architecture-review) | Chỉ tên skill | Chưa đọc được nội dung gốc (dịch vụ đọc web bị giới hạn lượt truy cập). Quy trình, mẫu đầu ra và mẫu ADR viết mới |
| backend-development | claude-code-java (spring-boot-patterns, jpa-patterns) | Chỉ tên skill | Chưa đọc được nội dung gốc. Quy ước viết từ kiến thức chuẩn của Spring Boot, JPA và Spring Security |
| testing-engineering | pstack (tdd, kiểm chứng thực tế), claude-code-java (test-quality) | Chỉ tên skill và ý tưởng | Chưa đọc nội dung gốc của cả hai. Quy trình TDD, debug và chọn tầng test viết mới |
| code-review | claude-code-java (java-code-review, security-audit), pstack | Chỉ tên skill và ý tưởng | Chưa đọc nội dung gốc. Checklist và mẫu báo cáo viết mới, đối chiếu với `shared/delivery-standards.md` |
| frontend-development | Không có | Không | Viết mới theo stack Next.js, TypeScript, Tailwind, shadcn/ui |
| project-context-mini-crm | Không có | Không | Viết mới. Nhiều phần còn `CHƯA ĐIỀN` chờ bước thiết kế |
| git-commit-and-pr | claude-code-java (git-commit) | Chỉ tên skill | Chưa đọc nội dung gốc. Quy tắc viết mới |

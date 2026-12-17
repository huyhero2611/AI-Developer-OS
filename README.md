# AI-Developer-OS

Bộ quy trình và tiêu chuẩn để dùng Codex hoặc Claude Code nhất quán trên các dự án freelance.

## Mục tiêu

- Một bộ nguyên tắc chung cho mọi dự án, không viết lại mỗi lần.
- Coding agent phân tích, lập kế hoạch phù hợp với phạm vi, triển khai và kiểm chứng trước khi báo hoàn thành.
- Tái sử dụng được cho Mini CRM, AI document assistant và các dự án sau.

## Cấu trúc

```
AI-Developer-OS/
├── README.md
├── AGENTS.md                   # Chỉ dẫn cho Codex trong repo này
├── .agents/skills/             # Skills cho Codex
├── CREDITS.md                   # Nguồn tham khảo và giấy phép
├── shared/                      # Tiêu chuẩn dùng chung
│   ├── engineering-principles.md
│   ├── coding-standards.md
│   ├── security-standards.md
│   ├── testing-standards.md
│   └── delivery-standards.md
├── skills/                      # Skills cho Claude Code
├── evals/                       # Task mẫu và repo thử để kiểm tra skills
└── claude/
    └── CLAUDE.md                # Chỉ dẫn mẫu, copy vào gốc từng dự án
```

## Quy trình làm việc cho mỗi tính năng

1. **Analyze**: đọc yêu cầu, xác định phạm vi và edge cases.
2. **Plan**: đề xuất file thay đổi, API, database và test cases. Dùng plan mode để chưa sửa file.
3. **Implement**: triển khai từng phần nhỏ.
4. **Verify**: chạy test, lint, kiểm tra diff.
5. **Review**: người dùng kiểm tra rồi mới cho phép merge.

Giao từng tính năng một, không giao cả sản phẩm trong một prompt.

## Sử dụng skills

- **Codex:** mở repo và gọi skill theo tên, ví dụ `$freelance-requirement-analysis`. Với dự án khác, sao chép thư mục skill cần dùng vào `.agents/skills/` của dự án đó. Các skill không cần bộ Claude để chạy. Đặt chỉ dẫn riêng của dự án trong `AGENTS.md` của dự án đó.
- **Claude Code:** tiếp tục dùng bộ [`skills/`](./skills/) và mẫu [`CLAUDE.md`](./claude/CLAUDE.md). Khi đưa sang dự án khác, đặt các thư mục skill trong `.claude/skills/`.

| Codex (`.agents/skills/`) | Claude Code (`skills/`) | Dùng khi |
|---|---|---|
| `freelance-requirement-analysis` | `requirement-analysis` | Chốt phạm vi và nghiệm thu |
| `freelance-minimal-code` | `minimal-code` | Giữ thay đổi nhỏ, tái sử dụng code |
| `freelance-solution-architecture` | `solution-architecture` | Thiết kế API, dữ liệu và module |
| `freelance-backend-development` | `backend-development` | Next.js server, Prisma, Zod |
| `freelance-frontend-development` | `frontend-development` | Next.js UI, form và trạng thái dữ liệu |
| `freelance-testing-engineering` | `testing-engineering` | Debug, kiểm thử và xác minh |
| `freelance-code-review` | `code-review` | Rà diff và báo phát hiện |
| `freelance-project-context-mini-crm` | `project-context-mini-crm` | Tra cứu phạm vi và quyết định Mini CRM |
| `freelance-git-commit-and-pr` | `git-commit-and-pr` | Commit và PR khi được yêu cầu |

Tiền tố `freelance-` phân biệt bộ Codex của repo với skill trùng mục đích có sẵn trong trình chạy. Xem [cách chạy eval A/B](./evals/README.md#chạy-với-codex) trước khi kết luận skill giúp cải thiện kết quả.

### Bộ UI/UX dùng chung cho Codex

- [`freelance-ux-audit`](./.agents/skills/freelance-ux-audit/SKILL.md): đánh giá luồng, bố cục và ưu tiên vấn đề.
- [`freelance-ui-components`](./.agents/skills/freelance-ui-components/SKILL.md): xây component, token, theme và màu nhấn.
- [`freelance-ui-qa`](./.agents/skills/freelance-ui-qa/SKILL.md): kiểm tra responsive, theme, bàn phím và luồng nghiệp vụ.

Bộ này không phụ thuộc Mini CRM hay một thư viện UI cụ thể; khi đưa sang dự án khác, giữ quy ước riêng của dự án đó.

## Lưu ý

- Không đưa source code, tài liệu nội bộ hay dữ liệu của công ty hiện tại vào repo hoặc công cụ AI.
- Đo tiến độ bằng sản phẩm chạy được, test pass và tính năng đã nghiệm thu, không đo bằng số dòng code AI sinh ra.

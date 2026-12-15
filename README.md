# AI-Developer-OS

Bộ quy trình và tiêu chuẩn để dùng Claude Code (coding agent) làm việc nhất quán trên các dự án freelance.

## Mục tiêu

- Một bộ nguyên tắc chung cho mọi dự án, không viết lại mỗi lần.
- Claude Code luôn phân tích, lập kế hoạch, triển khai, kiểm chứng rồi mới báo hoàn thành.
- Tái sử dụng được cho Mini CRM, AI document assistant và các dự án sau.

## Cấu trúc

```
AI-Developer-OS/
├── README.md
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

## Skills dự kiến (6 skills đầu tiên)

| Skill | Mục tiêu |
|---|---|
| requirement-analysis | Phân tích yêu cầu |
| solution-architecture | Thiết kế giải pháp |
| frontend-development | React / Next.js |
| backend-development | Next.js server, Prisma, Zod |
| testing-engineering | Kiểm thử |
| code-review | Review code |

## Lưu ý

- Không đưa source code, tài liệu nội bộ hay dữ liệu của công ty hiện tại vào repo hoặc công cụ AI.
- Đo tiến độ bằng sản phẩm chạy được, test pass và tính năng đã nghiệm thu, không đo bằng số dòng code AI sinh ra.

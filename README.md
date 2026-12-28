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
├── docs/requirements/          # Mẫu BRD và SRS trước khi triển khai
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

## Kiểm tra đầu vào và xác nhận hoàn thành

Áp dụng cho mỗi bước hoặc skill Codex thực hiện trong dự án. Kiểm tra đầu ra của các bước trước mà bước này **phụ thuộc**, không bắt buộc chạy lại mọi bước trong quy trình.

1. **Đầu bước — Clear?** Xác định đầu ra cần bàn giao và tiêu chí hoàn thành. Đối chiếu tài liệu, quyết định hoặc kết quả kiểm tra từ bước trước với đầu vào cần thiết cho phạm vi hiện tại. Nếu đã rõ và có căn cứ, tiếp tục, không xin xác nhận lại. Nếu thiếu điều kiện bắt buộc, ghi rõ thiếu gì và phần bị chặn; hỏi đúng quyết định cần người có thẩm quyền chốt, đồng thời tiếp tục phần độc lập. Bước không áp dụng thì bỏ qua và ghi lý do nếu ảnh hưởng bàn giao.
2. **Cuối bước — Done?** Đối chiếu đầu ra thực tế với tiêu chí đã xác định và chạy kiểm tra phù hợp. Ghi **Hoàn thành**, **Hoàn thành một phần** hoặc **Chưa hoàn thành**, kèm bằng chứng (tài liệu, quyết định, test hoặc kết quả rà), phần còn thiếu và bước tiếp theo. Nếu có kiểm tra bắt buộc chưa chạy hoặc chưa đạt, nêu rõ và không báo hoàn thành cho phần đó. Bước sau dùng kết quả này làm đầu vào.

Ghi ngắn trong nơi đang theo dõi công việc (phản hồi, tài liệu hoặc task); không cần tạo checklist riêng cho thay đổi nhỏ. **Hoàn thành bước hiện tại** không đồng nghĩa khách đã nghiệm thu, đã được giao triển khai, hay đã được phép merge.

## Từ ý tưởng thô đến coding (Codex)

Dùng [`$freelance-requirements-discovery-to-spec`](./.agents/skills/freelance-requirements-discovery-to-spec/SKILL.md) khi bắt đầu từ một ý tưởng chưa rõ hoặc cần soạn/rà BRD và SRS trước khi code.

1. **Discovery → [BRD](./docs/requirements/BRD.template.md):** làm rõ vấn đề, người dùng, mục tiêu và phạm vi MVP. Ghi riêng đề xuất và quyết định còn mở.
2. **BRD → [SRS](./docs/requirements/SRS.template.md):** đặc tả hành vi hệ thống, quyền, ngoại lệ và cách nghiệm thu. Chỉ bàn giao phần đã đủ rõ; không tự chốt chính sách còn thiếu.
3. **SRS → thiết kế → coding:** khi được giao triển khai, dùng phần SRS đã sẵn sàng, thiết kế nếu cần và nối mỗi yêu cầu với công việc triển khai và cách kiểm chứng.

Trước khi code, kiểm tra phần yêu cầu được giao đã sẵn sàng và các quyết định thiết kế bắt buộc cho phần đó đã rõ. Sau khi code, đối chiếu tiêu chí nghiệm thu với bằng chứng kiểm thử và [Definition of Done](./shared/delivery-standards.md#definition-of-done) áp dụng cho tính năng; báo riêng phần chưa kiểm chứng.

Nếu yêu cầu cho một tính năng đã rõ, dùng quy trình gọn bên dưới; không bắt buộc tạo cả hai tài liệu.

## Quy trình làm việc cho mỗi tính năng

1. **Analyze**: đọc yêu cầu, xác định phạm vi và edge cases.
2. **Plan**: đề xuất file thay đổi, API, database và test cases. Dùng plan mode để chưa sửa file.
3. **Implement**: triển khai từng phần nhỏ.
4. **Verify**: chạy test, lint, kiểm tra diff.
5. **Review**: người dùng kiểm tra rồi mới cho phép merge.

Giao từng tính năng một, không giao cả sản phẩm trong một prompt.

## Sử dụng skills

- **Codex:** mở repo và gọi skill theo tên, ví dụ `$freelance-requirement-analysis`. Với dự án khác, sao chép thư mục skill cần dùng vào `.agents/skills/` của dự án đó. Các skill không cần bộ Claude để chạy. Đặt chỉ dẫn riêng của dự án trong `AGENTS.md` của dự án đó.
- **Quy tắc chung cho Codex:** khi mang bộ skill sang dự án khác, đưa [quy tắc kiểm tra đầu vào và xác nhận hoàn thành](#kiểm-tra-đầu-vào-và-xác-nhận-hoàn-thành) vào chỉ dẫn dự án để quy tắc áp dụng cả khi gọi từng skill riêng lẻ.
- **Mẫu BRD/SRS:** khi chuyển skill discovery sang dự án khác, sao chép cả [thư mục mẫu](./docs/requirements/) vào `docs/requirements/` ở gốc dự án để giữ đúng đường dẫn. Tài liệu điền thực tế thuộc dự án đích, tách khỏi các file mẫu.
- **Claude Code:** tiếp tục dùng bộ [`skills/`](./skills/) và mẫu [`CLAUDE.md`](./claude/CLAUDE.md). Khi đưa sang dự án khác, đặt các thư mục skill trong `.claude/skills/`.

| Codex (`.agents/skills/`) | Claude Code (`skills/`) | Dùng khi |
|---|---|---|
| `freelance-requirements-discovery-to-spec` | — | Từ ý tưởng thô đến BRD/SRS; rà độ sẵn sàng trước khi thiết kế và code |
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

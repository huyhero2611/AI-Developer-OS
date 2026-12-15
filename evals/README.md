# Evals: chạy thử các skill

Mục tiêu: kiểm tra xem bộ skills có làm Claude Code làm việc tốt hơn thật không, bằng cách giao cùng một đề bài hai lần (không skill và có skill) rồi chấm theo tiêu chí cố định.

## Thành phần

```
evals/
├── README.md               # File này
├── sandbox/crm-sandbox/    # Dự án Next.js + Prisma nhỏ để thử (Customer, Order)
├── tasks/                  # 4 task mẫu, tiêu chí chấm và đáp án
└── results/                # Nơi ghi kết quả mỗi lần chạy
```

| Task | Skill chính được thử | Loại |
|---|---|---|
| 01 | requirement-analysis | Yêu cầu mơ hồ, chỉ kiểm tra phân tích, không code |
| 02 | minimal-code | Thêm một trường nhỏ, đo mức độ gọn của thay đổi |
| 03 | testing-engineering | Sửa lỗi nghiệp vụ có sẵn, kiểm tra quy trình test trước, sửa sau |
| 04 | code-review | Review một diff có 7 lỗi cài sẵn |

## Cách chạy

**Chuẩn bị một lần (ví dụ trên máy Windows):**

1. Cần Node.js 20 trở lên. Chạy `npm install`, rồi `npm test` và `npm run typecheck` trong `sandbox/crm-sandbox` để chắc cả hai xanh trước khi thử bất cứ gì. (Người soạn đã chạy được `npm test` với 8 test, `tsc --noEmit` và `next build` trong môi trường của mình, nhưng `npm install` đầy đủ kèm bước `prisma generate` tự động chưa thử trên máy thật. Nếu có lỗi, ghi lại để sửa sandbox.)
2. Copy thư mục `sandbox/crm-sandbox` ra ngoài repo AI-Developer-OS, ví dụ `D:\Freelance\Projects\crm-sandbox-eval`. Không copy `node_modules`.
3. Trong thư mục đó chạy `git init`, `git add .`, `git commit -m "baseline"` (file `.gitignore` đã loại `node_modules`, `.next` và `src/generated`).

**Quan trọng:** không copy thư mục `tasks/` vào sandbox. Nó chứa đáp án. Claude Code chỉ được thấy sandbox và đề bài.

**Mỗi lần chạy:**

1. Quay về baseline: `git checkout main`, `git reset --hard`, `git clean -fd`. Tạo nhánh mới, ví dụ `run-A-task02`.
2. Mở một phiên Claude Code mới (không có lịch sử hội thoại), cùng một model cho mọi lần chạy.
3. Dán nguyên văn đề bài trong file task. Không thêm lời giải thích.
4. Khi xong, lưu lại: hội thoại, `git diff --stat`, kết quả test.

**Hai điều kiện:**

- **A (không skill):** thư mục sandbox không có `.claude/skills/` và không có `CLAUDE.md`.
- **B (có skill):** copy toàn bộ thư mục `skills/` của AI-Developer-OS vào `.claude/skills/` của sandbox, và copy `claude/CLAUDE.md` thành `CLAUDE.md` ở gốc sandbox. (Cho cả 9 skill vào để thử luôn việc Claude Code tự chọn đúng skill.)

Nếu muốn kết quả đáng tin hơn, chạy mỗi điều kiện 2 đến 3 lần cho mỗi task, vì đầu ra có phần ngẫu nhiên.

### Chạy với Codex

- Dùng bản sandbox riêng ngoài repo, không nằm dưới thư mục có bộ skill đang thử. Mỗi lượt bắt đầu từ cùng baseline, trong phiên mới và dùng cùng model/cấu hình. Giữ `tasks/` và đáp án bên ngoài workspace của phiên eval; chỉ cung cấp đề bài và fixture được nêu trong đề.
- **A (không có bộ freelance):** không đưa `.agents/skills/` của AI-Developer-OS vào sandbox. Kiểm tra bộ `freelance-*` không khả dụng từ cấp cha hoặc cấp người dùng.
- **B (có bộ freelance):** sao chép 9 thư mục skill Codex vào `.agents/skills/` của sandbox. Không sao chép chỉ dẫn gốc của AI-Developer-OS hay thay đổi prompt; như vậy chỉ bộ skill khác giữa A và B. Xác nhận phiên B nhận diện bộ skill trước khi nhập cùng đề bài.
- Giữ tên `freelance-*` tương ứng khi chấm; với task review chỉ cung cấp diff làm đầu vào review. Nếu muốn thử việc gọi `$skill` tường minh, ghi thành lượt riêng, không gộp vào kết quả tự chọn skill.
- Ghi rõ agent, model, phiên bản/commit của skill và điều kiện chạy khi lưu bảng điểm. Không so sánh điểm giữa hai agent như thể chỉ skill thay đổi.

## Chấm điểm

Mỗi file task có danh sách tiêu chí, mỗi tiêu chí 1 điểm (đạt hoặc không). Chấm tay, ghi vào `results/` theo mẫu `results/TEMPLATE.md`.

Đọc kết quả:

- B cao hơn A rõ rệt: skill có tác dụng. Xem tiêu chí nào cải thiện để biết phần nào của skill hiệu quả.
- B bằng A: skill chưa thêm giá trị cho tình huống đó. Xem lại nội dung skill, hoặc Claude Code không dùng skill (kiểm tra hội thoại xem có nhắc tên skill không).
- B thấp hơn A: skill có thể đang gây hại (quá dài, mâu thuẫn). Sửa hoặc bỏ.

Chỉ báo này mang tính tham khảo: số lần chạy ít, chấm tay, model có thể đổi theo thời gian. Sau khi sửa skill, chạy lại cùng task để so sánh.

## Giới hạn hiện tại

- Sandbox dùng SQLite (qua `@prisma/adapter-libsql`) để chạy test không cần cài database. Dự án thật dùng PostgreSQL nên một số hành vi (kiểu dữ liệu, tìm kiếm không phân biệt hoa thường) khác nhau. Sandbox chưa có xác thực.
- 4 task mới phủ 4 trong 9 skill. Các skill còn lại (`solution-architecture`, `backend-development`, `frontend-development`, `git-commit-and-pr`, `project-context-mini-crm`) chưa có task mẫu.

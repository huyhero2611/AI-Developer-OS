# AI-Developer-OS

Kho quy trình freelance, không phải mã nguồn Mini CRM thật. Fixture trong evals/sandbox/crm-sandbox/ dùng SQLite; không lấy đó làm nguồn quyết định cho Mini CRM PostgreSQL.

- Codex dùng bộ .agents/skills/; Claude Code dùng skills/ và claude/CLAUDE.md. Chỉ sửa bộ agent được yêu cầu, giữ hai bộ độc lập.
- Với mỗi bước hoặc skill trong quy trình dự án, thực hiện [kiểm tra đầu vào và xác nhận hoàn thành](./README.md#kiểm-tra-đầu-vào-và-xác-nhận-hoàn-thành). Không bắt đầu phần còn thiếu tiền đề bắt buộc và không báo hoàn thành nếu còn thiếu bằng chứng kiểm chứng.
- Khi liên quan, đối chiếu các tiêu chuẩn engineering, coding, security, testing và delivery trong shared/. Dự án đích có thể có quy ước riêng.
- Bám yêu cầu và kiến trúc hiện có. Chạy kiểm tra liên quan mà repo hỗ trợ và báo rõ thay đổi, kết quả, phần chưa xác minh.
- Không đưa dữ liệu khách hàng thật, bí mật, mã nguồn hay tài liệu nội bộ của nơi làm việc vào repo hoặc prompt.

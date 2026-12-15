---
name: freelance-code-review
description: Review phòng thủ cho diff freelance hoặc tự rà trước bàn giao, tập trung vào lỗi hành vi, phân quyền, dữ liệu và khoảng trống kiểm thử.
---

# Review diff freelance

- Xác định diff/baseline và tiêu chí nghiệm thu. Theo caller và dữ liệu qua frontend, HTTP, service và storage; build xanh không chứng minh mọi hành vi đúng.
- Ưu tiên lỗi có điều kiện xảy ra rõ: dữ liệu cũ, tương thích API, cạnh tranh khi ghi, giao dịch, kiểm quyền và trường riêng tư.
- Mỗi phát hiện có mức độ, file:dòng, điều kiện, tác động và hướng sửa. Ví dụ: kiểm tra trùng trước khi ghi nhưng không xử lý lỗi unique khi hai request ghi đồng thời có thể trả 500 thay vì 409.
- Phân biệt phát hiện có bằng chứng với điều chưa xác minh. Nếu không có phát hiện, nêu phần đã xem và giới hạn kiểm tra.
- Nếu chỉ được yêu cầu review, không sửa file. Khi tự rà diff triển khai của mình, sửa lỗi trong phạm vi rồi chạy lại kiểm tra liên quan.

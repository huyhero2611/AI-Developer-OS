---
name: minimal-code
description: Dùng mỗi khi sắp viết hoặc sửa code. Tìm code có sẵn trước, giữ thay đổi nhỏ nhất đáp ứng đúng yêu cầu, tránh abstraction và dependency thừa, rồi báo cáo số dòng thêm và xóa cùng phạm vi ảnh hưởng.
---

# Minimal Code

Mục tiêu: đạt yêu cầu bằng ít code nhất, nhưng không đánh đổi test, bảo mật hay xử lý lỗi. Code không viết ra thì không phải bảo trì.

## Khi nào dùng

- Trước khi viết tính năng mới hoặc sửa lỗi.
- Khi định thêm hàm, lớp, thư viện hoặc lớp trừu tượng mới.
- Khi diff có vẻ lớn hơn nhu cầu.

## Trước khi viết

1. **Tìm trước.** Tìm trong repo xem đã có hàm, component, tiện ích hoặc cấu hình làm được việc này chưa. Dùng lại hoặc mở rộng nhẹ thay vì viết mới.
2. **Hỏi "có cách không thêm code không?"** Thử theo thứ tự: đổi cấu hình, xóa đi một phần, dùng thư viện đã có trong dự án, rồi mới đến viết mới.
3. **Đo phạm vi ảnh hưởng.** Liệt kê file, module và nơi gọi sẽ bị tác động. Nếu danh sách dài hơn mong đợi, dừng lại và xem lại hướng làm.

## Khi viết

- Viết đúng thứ cần để thỏa tiêu chí nghiệm thu, không hơn.
- Chưa tạo abstraction (interface, lớp cơ sở, factory, hàm chung) khi mới có một nơi dùng. Có lần dùng thứ hai mới gom lại.
- Không thêm dependency mới. Nếu thật sự cần, nêu lý do, các lựa chọn thay thế và chi phí bảo trì, rồi chờ duyệt.
- Không thêm tính năng, tùy chọn hay cấu hình ngoài yêu cầu.
- Không refactor phần không liên quan đến task. Thấy vấn đề thì ghi lại để làm riêng.
- Xóa code chết, import thừa và log debug do chính mình tạo ra.
- Không viết comment lặp lại điều code đã nói. Chỉ comment khi cần giải thích lý do.

## Không được cắt giảm

"Ít code" không có nghĩa là bỏ các phần sau, dù chúng làm diff lớn hơn:

- Test cho hành vi mới và cho lỗi vừa sửa.
- Validate dữ liệu đầu vào và xử lý lỗi.
- Kiểm tra xác thực, phân quyền và các yêu cầu bảo mật.
- Migration database cần thiết.

## Sau khi viết

Chạy `git diff --stat` và báo cáo:

1. Số dòng thêm và số dòng xóa.
2. Các file và module bị đụng tới.
3. Nếu thay đổi lớn: vì sao không thể nhỏ hơn.
4. Phần code có sẵn đã được dùng lại.

## Dấu hiệu cần dừng lại xem xét

- Thêm một lớp trừu tượng mà chỉ có một nơi dùng.
- Sao chép một đoạn code có sẵn thay vì gọi lại nó.
- Sửa nhiều file không nằm trong phạm vi task.
- Thêm thư viện chỉ để dùng một hàm nhỏ.
- Diff chủ yếu là định dạng lại code chứ không phải thay đổi hành vi.

## Bài học

(Thêm một dòng mỗi khi AI viết thừa code hoặc bỏ sót thứ cần có. Ghi ngày và quy tắc mới.)

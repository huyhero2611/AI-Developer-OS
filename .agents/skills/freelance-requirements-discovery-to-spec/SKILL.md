---
name: freelance-requirements-discovery-to-spec
description: Làm rõ ý tưởng thô hoặc brief chưa đủ, soạn BRD và SRS, hoặc rà đặc tả trước khi bàn giao cho engineering và QA. Không dùng để triển khai một đặc tả đã chốt.
---

# Từ ý tưởng đến BRD và SRS

Giao đúng đầu ra được yêu cầu: câu hỏi làm rõ, bản BRD/SRS, hoặc nhận xét về đặc tả có sẵn. Dùng định dạng của dự án nếu có; không viết lại tài liệu đã đủ chỉ để theo mẫu. Việc soạn hoặc rà đặc tả không phải là yêu cầu sửa mã.

## Làm rõ bài toán và lập BRD

- **Đầu bước:** xác định người dùng muốn câu hỏi làm rõ, BRD hay SRS. Nếu mới có ý tưởng thô, dùng nó để bắt đầu discovery; không coi đó là phạm vi đã chốt.
- Đọc brief, trao đổi và luồng hiện tại. Xác định ai gặp vấn đề, lúc nào, đang xử lý ra sao, và kết quả nào cần thay đổi. Phân biệt **kết quả mong muốn** với **tính năng được đề xuất**.
- Hỏi trước những quyết định có thể đổi mục tiêu, phạm vi, chi phí, quyền hoặc tiêu chí nghiệm thu. Với mỗi câu, nêu quyết định ảnh hưởng gì; chỉ đưa phương án và đánh đổi khi chúng giúp người dùng chọn. Không hỏi lại điều đã có căn cứ.
- Dùng [mẫu BRD](../../../docs/requirements/BRD.template.md) để ghi vấn đề, mục tiêu đo được, phạm vi MVP và nhu cầu nghiệp vụ (`BR-*`). Ghi nguồn và tách **Đã chốt / Đề xuất / Còn mở**. Không tự điền số liệu, chính sách hay phê duyệt. Nếu hai nguồn mâu thuẫn, ghi rõ mâu thuẫn và phần bị ảnh hưởng.
- **Cuối bước:** nếu chỉ được giao làm rõ, bàn giao câu hỏi ưu tiên và tác động, không báo đã chốt BRD. Nếu được giao lập BRD, chỉ đánh dấu phần sẵn sàng sang SRS khi vấn đề, kết quả mong muốn và ranh giới nghiệp vụ đã rõ, có nguồn dẫn; ghi riêng phần còn mở và quyết định cần chốt.

## Chuyển BRD thành SRS

- **Đầu bước:** kiểm tra phần BRD cần dùng đã sẵn sàng hoặc đã có brief/quyết định tương đương. Nếu chưa đủ căn cứ, quay lại làm rõ phần phụ thuộc; không biến đề xuất thành yêu cầu đã chốt.
- Dùng [mẫu SRS](../../../docs/requirements/SRS.template.md). Mỗi yêu cầu chức năng (`FR-*`) hoặc phi chức năng (`NFR-*`) dẫn về nhu cầu `BR-*` hoặc ràng buộc có nguồn, và có tiêu chí (`AC-*`) kiểm chứng được.
- Mô tả tác nhân, điều kiện, quyền, luồng chính, ngoại lệ và kết quả quan sát được. Chỉ thêm dữ liệu, tích hợp, migration hoặc yêu cầu phi chức năng nếu có liên quan; ghi cách đo và điều kiện đo khi có ngưỡng. Không biến lựa chọn API, schema hoặc framework thành yêu cầu nghiệp vụ nếu đó không phải ràng buộc đã chốt.
- Có thể viết tiếp phần đã rõ và dùng giả định có nhãn cho chi tiết dễ đảo ngược. Nếu quyết định còn thiếu buộc kỹ sư phải tự đặt chính sách hoặc QA không biết kết quả đúng, đánh dấu **chỉ phần bị ảnh hưởng** là nháp/chưa sẵn sàng. Ghi quyết định còn thiếu, tác động và người quyết định nếu biết. Khi quyết định đổi, cập nhật các yêu cầu và tiêu chí liên quan cùng lúc.

## Bàn giao trước khi code

- Một phần SRS sẵn sàng khi có phạm vi có căn cứ, quy tắc và ngoại lệ quan trọng đã rõ, và tiêu chí kiểm chứng hành vi được. **Sẵn sàng về đặc tả** không đồng nghĩa khách đã phê duyệt hoặc người dùng đã giao triển khai.
- **Cuối bước:** đối chiếu từng nhu cầu nghiệp vụ trong phạm vi bàn giao với đặc tả và tiêu chí nghiệm thu, hoặc ghi rõ nhu cầu nào còn thiếu. Báo hoàn thành, hoàn thành một phần hoặc chưa hoàn thành trong phạm vi được giao; dẫn đến bản tài liệu và ID làm căn cứ, nêu phần còn bị chặn.
- Khi được giao triển khai phần đã sẵn sàng, chuyển sang thiết kế giải pháp nếu cần, rồi nối `BR-* → FR-*/NFR-* → AC-* → task → test hoặc bước kiểm tra`. Dùng ID trong kế hoạch/backlog và dẫn lại bằng chứng kiểm chứng; không cần tạo thêm tài liệu nếu dự án đã có cách theo dõi tương đương.
- Với thay đổi nhỏ đã rõ, dùng brief ngắn có phạm vi và tiêu chí kiểm chứng, không bắt buộc tạo BRD/SRS riêng.

**Ví dụ:** “Cho duyệt đơn qua email để đỡ chậm” chưa xác nhận quyền duyệt qua email. Nếu bên nghiệp vụ chỉ chốt nhắc người duyệt đã được phân công sau một ngày làm việc, đặc tả là gửi một lời nhắc khi đơn còn chờ, không đổi trạng thái hay quyền duyệt. Kiểm chứng thêm trường hợp đơn đã được xử lý trước hạn thì không gửi. Nếu chưa chốt quy tắc ủy quyền, để riêng phần ủy quyền; không chặn phần nhắc đã rõ.

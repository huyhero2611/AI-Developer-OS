# SRS — <tên sản phẩm hoặc tính năng>

- **Bản / trạng thái:** <phiên bản> · <Nháp / Sẵn sàng một phần / Sẵn sàng>
- **Nguồn phạm vi:** <BRD, phiên bản hoặc quyết định đã chốt>
- **Trong / ngoài phạm vi:** <phần được đặc tả và các loại trừ liên quan>

## Tác nhân và quyền

| Tác nhân | Hành động được phép | Điều kiện hoặc giới hạn |
|---|---|---|
| <vai trò hoặc hệ thống> | <hành động> | <dữ liệu được thấy/sửa và điều kiện từ chối> |

## Yêu cầu chức năng

Lặp khối dưới cho từng hành vi quan trọng. Có thể gom theo luồng, nhưng giữ ID riêng để truy vết.

### FR-01 — <hành vi quan sát được>

- **Nguồn / ưu tiên / trạng thái:** <BR-01 hoặc ràng buộc có nguồn> · <ưu tiên> · <Đã chốt / Đề xuất / Còn mở>
- **Tác nhân, kích hoạt, điều kiện trước:** <ai, khi nào, trạng thái nào>
- **Luồng chính và kết quả:** <hành động, thay đổi trạng thái, kết quả người dùng thấy>
- **Quy tắc và ngoại lệ:** <luồng thay thế, dữ liệu sai, thiếu quyền hoặc lỗi phụ thuộc nếu áp dụng>
- **Tiêu chí AC-01:** Cho trước <điều kiện>, khi <hành động/sự kiện>, thì <kết quả kiểm chứng được>. Thêm ID riêng cho các ngoại lệ quan trọng.

## Dữ liệu, tích hợp và yêu cầu phi chức năng

- **Ràng buộc áp dụng:** <dữ liệu bắt buộc, kiểm tra dữ liệu, tương thích dữ liệu cũ hoặc tích hợp; bỏ mục không liên quan>

| ID | Yêu cầu | Nguồn / trạng thái | Tiêu chí và cách đo |
|---|---|---|---|
| NFR-01 | <yêu cầu phi chức năng có ngưỡng nếu đã chốt> | <BR-ID hoặc ràng buộc có nguồn / trạng thái> | <AC-ID, điều kiện đo và kết quả mong đợi> |

## Bàn giao và kiểm chứng

| Nguồn | Yêu cầu | Tiêu chí | Task triển khai | Test / bước kiểm tra |
|---|---|---|---|---|
| BR-01 | FR-01 | AC-01 | <điền khi lập kế hoạch> | <cách kiểm chứng; bổ sung bằng chứng khi chạy> |

- **Sẵn sàng để bàn giao:** <ID có hành vi, quyền, ngoại lệ và tiêu chí đủ rõ>
- **Chưa sẵn sàng:** <ID bị ảnh hưởng, quyết định còn mở, tác động và người quyết định nếu biết>

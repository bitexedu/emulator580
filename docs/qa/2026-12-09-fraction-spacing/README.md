# Khoảng hở dấu âm và gạch phân số — 09/12/2026

## Lỗi và cách sửa

Dấu âm của font LCD chạm cạnh gạch phân số khi khoảng cách ngoài phân số bằng0. Tái hiện cả ở kết quả −1/2,−3/2,−12/7, nghiệm phức lưu trong A và màn nhập phân số. Đo bằng Range và Canvas ink metrics, không chỉ nhìn ảnh: khoảng hở ở ca lỗi chỉ khoảng0,003px, gần như nối nét.

Đặt khoảng hở hai đơn vị pixel LCD (.125em) hai bên phân số. Dùng cùng quy tắc cho nhập liệu, kết quả và các mẫu lồng; giữ nguyên font gốc, cỡ chữ, số học và thứ tự menu. Tăng cache local v25→v26 để nhận đủ bộ mới. Bản phát hành đồng thời chứa sửa lưu nghiệm phức và bỏ dấu? của844879c.

## Kiểm tra

- `fraction-spacing.browser.test.html`: trước sửa **15 PASS/9 FAIL**; sau sửa **24/24** tại390×844,320×568,1280×800. Có đo khoảng hở nét thật trước/sau dấu âm/cộng, phân số âm khi nhập, mẫu âm và phân số lồng.
- Node: **4668 assert/0 FAIL**, isolation5/5; **164/164** bài bổ sung.
- UI lưu nghiệm phức18/18; nhật ký67/67; cảm ứng tổng hợp Chrome433/433 tại390×844.
- Không đổi giá trị kỳ vọng số học, không thêm dependency. Không coi kiểm tra tổng hợp là nghiệm thu điện thoại vật lý. Giữ nợ45 pending/355 khác biệt và nợ Safari BUG080.
- Ảnh `before.jpg`, `after.jpg` chụp từ màn hình thật. Kích thước cửa sổ Chrome thay đổi giữa hai lần chụp; phép đo so sánh chính xác nằm trong các báo cáo ở cùng kích thước iframe, không dùng tỷ lệ ảnh để tính độ lệch.

## Phát hành

Người dùng đã yêu cầu kiểm tra/sửa trước rồi push. Bản sẽ gắn phiên bản **2026.12.09-qa.1**, đẩy nhánh `codex/complex-root-store` lên kho BITEX và cập nhật website hiện có; không ghép main. Xem RELEASE.md khi hoàn tất để lấy mã nguồn, mã deploy và kết quả kiểm tra trực tiếp trên web.

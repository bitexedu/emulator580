# Lưu nghiệm phức và nhãn nhật ký — 09/12/2026

Nhánh `codex/complex-root-store`, từ `85fb2e9`. Chỉ sửa local; chưa push hoặc cập nhật web.

## Nguyên nhân và bản sửa

`getMemoryValue()` của Equation chỉ chuyển nghiệm thực thành giá trị biến. Hai dạng nghiệm `complex` và `complexDecimal` trả về null: STO không lưu, biến vẫn giữ giá trị cũ và không báo thành công.

Bổ sung lấy phần thực/phần ảo từ nghiệm đang xem, giữ dữ liệu chính xác phần thực và lưu qua cùng đường ghi biến. Không lấy số từ chuỗi S⇔D/Sci, không đổi thuật toán giải phương trình. Giá trị thực mới vẫn xóa phần ảo cũ. Ans và vị trí đang xem được giữ.

MENU/OPTN/STO trong nhật ký và PNG chỉ hiện tên phím, bỏ dấu hỏi. Font ES03 vẫn thiếu đúng ba mã này: hướng dẫn và thông báo Sao chép Word tiếp tục báo rõ, không dùng mã MODE/RCL thay thế. 47 hình phím gốc và thứ tự bấm không thay đổi. Cache local tăng v24 → v25.

## Đối chiếu CASIO chính thức trong Chrome

Nguồn: https://classpad.net/note/#/tools/math, chọn **fx-580VN X**, tự bấm ngày09/12/2026.

| Thao tác | CASIO | Sau sửa |
|---|---|---|
| MENU 9 → 2 → 2; hệ số1,3,5; xem x₁ | (−3+√11 i)/2 | Giống |
| STO A; MENU2; ALPHA A = | −3/2+√11 i/2 | Giống |
| Xem nghiệm liên hợp, STO biến khác; gọi trong Complex | −3/2−√11 i/2 | Giống |
| Cộng hai biến nghiệm liên hợp | −3 | −3 |
| Nhân hai biến nghiệm liên hợp | 5 | 5 |
| Rời Complex sang Calculate rồi quay lại Complex | Phần thực còn −3/2, phần ảo đã xóa | Giữ quy tắc hiện hành giống CASIO |

Trong lần thử tổng/tích, CASIO lưu x₂ vào A và x₁ vào B; lần chụp đối chiếu cuối lưu x₁ vào A để cùng chiều với BITEX. Ảnh `casio-recall-A.jpg` và `bitex-recall-A.jpg` cùng nghiệm x₁.

Muốn gọi đầy đủ nghiệm phức sau khi lưu từ Equation, dùng MENU2 (Complex). Việc rời Complex xóa phần ảo là hành vi CASIO đã quan sát, không được báo nhầm là lỗi lưu mới.

## Kiểm tra

- Baseline:4668 assert/0 FAIL, isolation5/5;155 bài Node đạt.
- Trước sửa:8 bài mới có6 FAIL/2 PASS, ghi trong `complex-before.txt`.
- Sau sửa:4668 assert/0 FAIL, isolation5/5; **164/164 Node**, gồm9 bài cho nhóm lưu nghiệm.
- UI lưu nghiệm: **18/18** tại390×844,320×568,1280×800. Có bấm STO thực qua nút, kiểm vị trí nghiệm, gọi A/B, cộng/nhân, tải lại trang, x/M thuần ảo và chỉ báo M.
- UI nhật ký/Word: **67/67** tại cả ba kích thước trên. Kiểm đủ50 phím,47 hình gốc,nhãn MENU/OPTN/STO không có?, chặn chép Word thiếu mã, chuỗi500 phím và bàn phím PC.
- Chrome cảm ứng tổng hợp: **433/433** tại390×844, gồm đường xuất PNG. Không thay kiểm thử điện thoại vật lý.
- UI phiếu21/11: **24/24** tại390×844.
- Node kiểm thêm nghiệm phức bậc3/4 (dạng căn và thập phân), thay giá trị phức bằng nghiệm thực trong cùng Equation, bảo toàn Ans và bộ nhớ sau tải lại. Các ca mở rộng này là hồi quy toán học, không gắn nhãn đã bấm CASIO.
- Không đổi kỳ vọng số học cũ, không thêm dependency. 45 pending/355 khác biệt và nợ Safari hình học BUG-080 kế thừa chưa xử lý trong nhóm này.

Lệnh kiểm lại:

```sh
node run-tests.js
node --test bridge.test.js keyboard.test.js touch.test.js pwa.test.js feedback.test.js bugs-1811.test.js bugs-1911.test.js bugs-2111.test.js keylog.test.js complex-store.test.js
BITEX_PORT=8802 node serve.js
```

Mở `complex-store.browser.test.html`, `keylog.browser.test.html`, `touch.browser.test.html` và `bugs-2111.browser.test.html`, bấm **Chạy kiểm tra**. Nhật ký chi tiết và ảnh đối chiếu nằm cùng thư mục.

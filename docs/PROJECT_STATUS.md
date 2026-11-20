# PROJECT STATUS - 20/11/2026, phiếu 19/11 đã kiểm chứng 7/7

Kho: `bitexedu/emulator580`. Nhánh: `codex/bugs-1911`, tiếp nối checkpoint `99f223d` và bản web `2026.11.18-qa.2 · efa1ff4`.
Người dùng yêu cầu sửa đầy đủ phiếu 19/11 rồi push cho BITEX như trước. Được push nhánh và cập nhật web; chưa có yêu cầu ghép main.

## Phiếu 19/11

Đã sửa, tự đối chiếu CASIO chính thức trong Chrome và kiểm lại **7/7 mục BUG-113-119**. Mã trống BUG-120-123 không tính là lỗi.

- 113: ALPHA ×10ˣ nhập e; ln(e), nhân ngầm và tích phân có e dùng được.
- 114: sau = hiển thị ngoặc của mẫu số nhân ngầm; không đổi giá trị phép tính.
- 115: SHIFT ENG lần đầu dịch ngược đúng chiều.
- 116: LineI/LineO xuất thập phân với ÷, giữ phân số với phím phân số; Ans/biến và tải lại giữ nguồn hiển thị.
- 117: S⇔D số phức đổi thành phần có căn sang thập phân.
- 118: bậc ba đối xứng sau tịnh tiến giữ nghiệm căn chính xác.
- 119: bậc ba d=0 không Math ERROR; nghiệm √2, -√2, 0 đúng thứ tự.

Chi tiết/bằng chứng: [hồ sơ phiếu 19/11](qa/2026-11-19-bitex/README.md).

## Đã kiểm chứng

- Node hồi quy: **4668 assert, 0 FAIL**, engine isolation **5/5**.
- Các bộ Node: **128/128**, gồm **25** bài phiếu mới và **103** bài trước.
- Chrome toàn bộ hồi quy: **4668 assert, 0 FAIL, 45 pending, 355 known divergences**.
- UI phiếu mới: **35/35** ở 390×844, 320×568 và 1280×800.
- UI phiếu 18/11: **40/40** ở cả ba kích thước.
- Cảm ứng tổng hợp: **433/433** ở 390×844 và 320×568.

Không xóa nợ dự án: 45 pending/355 known divergences là phần kế thừa ngoài phiếu mới. Kiểm tra trên Mac và cảm ứng tổng hợp chưa thay kiểm tra điện thoại vật lý. Giữ nguyên xác nhận BUG-097 của người dùng.

## Phát hành tiếp theo

Đóng gói **2026.11.20-qa.1** từ commit đã kiểm chứng, push nhánh BITEX và cập nhật web https://bitex-calculator-beta.netlify.app/ rồi kiểm SHA-256/phiên bản và thao tác sau phát hành. Bản đang công khai trước bước này vẫn là qa.2 ngày 18/11. PWA cần mở ⋯ -> Cập nhật phiên bản mới để nhận đúng bản.

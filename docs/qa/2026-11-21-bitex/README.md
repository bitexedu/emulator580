# Phiếu BITEX 21/11/2026 - đã sửa và kiểm lại 3/3

Tự đối chiếu ClassPad fx-580VN X chính thức trong Chrome ngày **23/11/2026**. Bản được BITEX ghi trong phiếu là `2026.11.20-qa.1`; bản sửa đã push lên BITEX và phát hành web ngày **23/11**, phiên bản **2026.11.23-qa.1 · ca7a57a**.

Nguồn: `Casio580VNX-Phieu-bao-loi-21.11.26.xlsx`, sheet `Báo lỗi`, dòng 4-6. Có **3** mục có nội dung, BUG-120-122; các mã trống BUG-123-126 không tính thành lỗi. [Nguồn trích nguyên văn/SHA-256](source.json), ảnh gốc `source-image*.png` và ảnh tự bấm `casio-*.jpg` được giữ riêng.

| Mã | Kết quả sau sửa | Kiểm tra thêm |
| --- | --- | --- |
| BUG-120 | Matrix và Vector nhập `Abs(MatA)`/`Abs(VctA)` bằng ngoặc. Không còn dùng mẫu hai vạch trong hai mode này. | Abs của ma trận [1,-2;3,-4] ra [1,2;3,4]; Abs của vectơ (3,-4) ra 5. Calculate/Complex giữ mẫu giá trị tuyệt đối và phím ▶ để thoát. |
| BUG-121 | `9.9999999999×10^99` hợp lệ, hiển thị `9.999999999×10⁹⁹` thay vì Math ERROR. | Đã bấm số âm, Complex và Sci 3 trên CASIO. Sci 3 hiện `9.99×10⁹⁹`. Ans/STO và dữ liệu tải lại giữ giá trị gốc, không cắt theo số trên LCD; ±10^100 và tràn ở bước trung gian vẫn Math ERROR. |
| BUG-122 | Phím ×10ˣ có số mũ ba chữ số báo Syntax ERROR. | Bấm CASIO `100`, `-100`, `099` đều Syntax; `01` ra 10, `00` ra 1. Phím lũy thừa 10^100 vẫn là Math ERROR. Có kiểm mẫu lồng nhau, Verify và Complex. |

## Cách sửa

- Abs chỉ đổi cách tạo biểu thức ở Matrix/Vector; bộ tính ma trận/vectơ không thay đổi.
- Tách miền số hữu hạn `|x| < 10^100` khỏi độ rộng 10 chữ số của LCD. Nếu làm tròn định trị sẽ đẩy mũ99 lên100, chỉ phần hiển thị dùng chuỗi toàn số9 theo số chữ số đã chọn. Giá trị lưu vẫn nguyên vẹn. Dùng cùng kiểm tra miền ở Calculate/Complex, đường hữu tỉ chính xác và bộ nhớ lâu dài; không sửa các tham số/đường lặp SOLVE.
- Quy tắc tối đa hai chữ số thuộc node của phím ×10ˣ, không áp vào node lũy thừa thông thường. Không biến một lỗi tràn giá trị thành lỗi cú pháp ở mọi vị trí.

## Kiểm chứng

- Baseline trước sửa: 4668 assert/0 FAIL, 128/128 bài Node. Bộ mới trước sửa: 12 FAIL/14 bài.
- Sau sửa: **4668 assert/0 FAIL**, engine isolation **5/5**, toàn bộ Node **142/142**, gồm **14** bài mới.
- Chrome toàn bộ hồi quy: **4668 assert, 0 FAIL, 45 pending, 355 known divergences**.
- UI phiếu mới: **24/24** ở **390×844, 320×568, 1280×800**.
- UI phiếu19/11 **35/35**, phiếu18/11 **40/40**, cùng chạy lại ở390×844.
- Cảm ứng tổng hợp **433/433** ở390×844 và320×568. Đây chưa thay nghiệm thu trên điện thoại vật lý.
- Không đổi kỳ vọng bộ cũ; không thêm dependency. Giữ nguyên45 pending/355 khác biệt kế thừa, không coi dự án đã hoàn toàn trùng máy thật chỉ vì phiếu mới đạt.

Chạy lại `node run-tests.js`, `node --test bridge.test.js keyboard.test.js touch.test.js pwa.test.js feedback.test.js bugs-1811.test.js bugs-1911.test.js bugs-2111.test.js`. Qua `node serve.js`, mở `bugs-2111.browser.test.html` để chạy thao tác phím thật trên DOM. [Tổng hợp kiểm tra và hash mã nguồn](checks.json).

## Bàn giao

Nhánh [codex/bugs-2111](https://github.com/bitexedu/emulator580/tree/codex/bugs-2111) đã push, chứa cả hồ sơ/PDF ngày19/11 từ commit23185ea. Website đã lên **2026.11.23-qa.1 · ca7a57a**, không ghép main. Gói đã đóng dấu phiên bản đạt **24/24**; bấm trực tiếp bản công khai đạt **13/13** kiểm tra, gồm đủ BUG-120–122. Đã thử nâng cấp từ bản20/11 qua menu cập nhật. [Mốc phát hành và bằng chứng](RELEASE.md).

# Phiếu BITEX 19/11/2026 - đã sửa và kiểm lại 7/7 lỗi

Đối chiếu/kiểm thử ngày **20/11/2026**. Phiên bản nghiệm thu: **2026.11.20-qa.1**.
Nguồn: `Casio580VNX-Phieu-bao-loi-19.11.26.xlsx`, sheet `Báo lỗi`, dòng 4-10. Phiếu có 7 mục có nội dung, BUG-113-119; BUG-120-123 chỉ có mã trống. Bản trích nguyên văn và SHA-256 tại [source.json](source.json).

| Mã | Bản sửa đã bấm lại | Kết quả |
| --- | --- | --- |
| BUG-113 | Bổ sung gán phím ALPHA ×10ˣ và cách đọc hằng số e. | e = 2.718281828; ln(e) = 1; dùng được 2e và tích phân ln(x) từ 1 đến e. |
| BUG-114 | Thêm ngoặc cho mẫu số nhân ngầm sau =. | 6÷(2(1+2)) = 1; 4π÷(2π) = 2. Không đổi phép tính, Ans hoặc chuỗi xuất dữ liệu. |
| BUG-115 | SHIFT ENG lần đầu dịch ngược chiều ENG. | 123 -> 0.123×10³; 12345 -> 0.012345×10⁶; đi tới/lùi giữ nguyên giá trị. |
| BUG-116 | LineI/LineO phân biệt ÷ với phím phân số. | 1÷5 = 0.2, S⇔D mới thành 1┘5; nhập 1┘5 trực tiếp vẫn giữ phân số. Ans/biến và tải lại giữ nguồn hiển thị. |
| BUG-117 | Không tự nhận dạng lại căn trong bước hiển thị thập phân của S⇔D. | 2√3+2i <-> 3.464101615+2i; SHIFT = cũng ra thập phân. |
| BUG-118 | Đại số chính xác khi bậc ba tịnh tiến thành y³+py=0. | x³+3x²-2=0: -1-√3, -1+√3, -1; đúng dạng căn và thứ tự CASIO. |
| BUG-119 | Tách nhân tử x khi d=0; đọc đúng giá trị trung gian có số mũ thập phân. | x³-2x=0: √2, -√2, 0; hết Math ERROR. Đối chứng x³+x²-2x=0: 1, -2, 0. |

## Đối chiếu và các trường hợp liên quan

- Tự bấm fx-580VN X chính thức tại ClassPad trong Chrome ngày 20/11/2026. Ảnh `casio-*.jpg` là bằng chứng quan sát, không phải ảnh sản phẩm tự dựng.
- Cubic tổng quát giữ đường giải số: x³-x²-2x+2 có nghiệm đầu -1.414213562 trên CASIO. Không tự chuyển mọi nghiệm bậc ba thành căn.
- Đã bấm nhánh phức: x³+x=0 cho i, -i, 0; x³+3x²+6x+4=0 cho -1 rồi -1+√3i. Kiểm thêm nhân hệ số, tịnh tiến, nghiệm bội và thế nghiệm vào đa thức.
- LineO: Ans từ 1┘5 giữ phân số; Ans từ 1÷5 giữ 0.2; 0.1+0.2 giữ 0.3. Giá trị tính toán chính xác tách khỏi cách trình bày.
- Hai kỳ vọng cũ 29/09 về `1÷3` trong LineO được thay theo lần bấm mới: cũ ghi phân số rồi thập phân tuần hoàn; CASIO thực tế cho thập phân rồi phân số. Không sửa đáp số trong phiếu mới hay gán nghiệm theo mã lỗi.
- Bổ sung hai phần tử còn thiếu trong trang kiểm thử trình duyệt, tách cấu hình MathI của bài vẽ riêng khỏi LineI từ bài trước. Không đổi các đáp số của những bài vẽ đó.

## Kiểm thử

- Trước sửa: **4668 assert, 0 FAIL**, **103/103** bài Node. Bộ ca mới tái hiện **18 FAIL** trước sửa.
- Sau sửa: **4668 assert, 0 FAIL**, engine isolation **5/5**; toàn bộ Node **128/128**, gồm **25** bài cho phiếu mới.
- Chrome toàn bộ hồi quy: **4668 assert, 0 FAIL, 45 pending, 355 known divergences**.
- UI phiếu mới: **35/35** ở 390×844, 320×568, 1280×800.
- UI phiếu 18/11: **40/40** ở cả ba kích thước.
- Cảm ứng tổng hợp: **433/433** ở 390×844 và 320×568. Chưa thay thế nghiệm thu điện thoại vật lý.
- Không thêm dependency; không thay tiêu chí SOLVE đã ghi nhận. 45 pending/355 khác biệt kế thừa vẫn giữ, không tính là đã đóng bởi nhóm này.

Chạy lại `node run-tests.js` và `node --test bridge.test.js keyboard.test.js touch.test.js pwa.test.js feedback.test.js bugs-1811.test.js bugs-1911.test.js`. Qua `node serve.js`, mở `bugs-1911.browser.test.html`, `bugs-1811.browser.test.html`, `touch.browser.test.html` để kiểm thao tác trên DOM thật.

## Phát hành

Người dùng yêu cầu push để BITEX kiểm tra. Dùng nhánh `codex/bugs-1911`, đóng gói Netlify từ commit đã kiểm chứng; không tự ghép main. Mã commit/cache/deploy và kiểm tra website được ghi trong `RELEASE.md` khi hoàn tất phát hành.

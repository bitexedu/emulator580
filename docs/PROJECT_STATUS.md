# PROJECT STATUS - 09/12/2026, sửa khoảng hở gạch phân số

## Công việc mới nhất — gạch phân số chạm dấu âm

Người dùng yêu cầu sửa trước rồi push. Đã đo và sửa khoảng hở hai bên phân số theo đơn vị pixel LCD; giữ nguyên font và cỡ chữ. Bản sửa áp dụng cả dấu âm/cộng ở nhập liệu và kết quả, không đổi số học.

- Trước sửa có9 lỗi khoảng hở; sau sửa **24/24** tại390×844,320×568,1280×800.
- Đạt **4668 assert/0 FAIL**, isolation5/5 và **164/164 Node**. UI lưu nghiệm18/18, nhật ký67/67, Chrome cảm ứng433/433.
- Đã **push kho BITEX và cập nhật web** theo yêu cầu: **2026.12.09-qa.1 ·3fd0b0d**, nhánh `codex/complex-root-store`, gồm cả sửa lưu nghiệm phức/nhật ký844879c. Không ghép main. Netlify deploy `6b18ec9936affa6ed3c42a6d`, cache `b15cf926a9125ac1`.
- Chính gói phát hành đạt24/24 khoảng hở,18/18 lưu nghiệm và67/67 nhật ký. Web8/8 kiểm tra đạt, gồm nâng cấp từ bản23/11, đúng mã phiên bản, lưu/gọi nghiệm sau tải lại, tổng−3/tích5 và gạch phân số có khoảng hở. Hồ sơ: [QA phân số09/12](qa/2026-12-09-fraction-spacing/README.md), [phát hành](qa/2026-12-09-fraction-spacing/RELEASE.md). Giữ45 pending/355 khác biệt kế thừa và nợ Safari BUG080.

## Mốc trước — lưu nghiệm phức vào biến

Nhánh **codex/complex-root-store**, từ85fb2e9. Người dùng báo STO trên nghiệm phức và yêu cầu bỏ dấu? ở nhật ký. Đã sửa và kiểm tra local ở mốc này; đã được đưa vào bản phát hành09/12 ghi phía trên.

- Sửa đường lưu Equation: lấy cả phần thực và phần ảo của nghiệm đang xem, hỗ trợ dạng căn và thập phân bậc2–4. Trước sửa nghiệm phức bị bỏ qua, biến giữ giá trị cũ. Giữ nguyên Ans, vị trí nghiệm và độ chính xác khi dùng S⇔D/Sci; không đổi thuật toán giải.
- Tự bấm CASIO580 chính thức trong Chrome ngày09/12: x²+3x+5; lưu hai nghiệm liên hợp vào biến; gọi lại trong Complex; tổng−3, tích5. Cũng kiểm việc rời Complex xóa phần ảo theo CASIO. Muốn dùng đầy đủ nghiệm phức sau khi lưu từ Equation, chọn MENU2.
- Bỏ dấu? sau MENU/OPTN/STO ở nhật ký và PNG. Sao chép Word vẫn báo đúng ba phím chưa có mã ES03; không gán mã giả hoặc bỏ phím.
- Đạt **4668 assert/0 FAIL**, isolation5/5; **164/164 Node** (9 bài mới). UI lưu nghiệm18/18 và nhật ký67/67 tại320×568,390×844,1280×800; Chrome cảm ứng433/433, UI phiếu21/11 đạt24/24. Có kiểm tải lại trang và gọi đủ hai phần nghiệm. Giữ45 pending/355 khác biệt kế thừa; nợ Safari hình học BUG080 không nằm trong nhóm này.

Hồ sơ và ảnh: [QA09/12](qa/2026-12-09-complex-store/README.md). Chạy `complex-store.browser.test.html` và `node --test complex-store.test.js` để kiểm riêng nhóm mới. Bản xem local: http://127.0.0.1:8802/.

Bước tiếp theo: người dùng kiểm tra bản sửa local; cập nhật kho/web khi có yêu cầu phát hành. Bản web hiện vẫn **2026.11.30-qa.1 ·204dca8**.

## Mốc trước — Sao chép Word cho 580

Nhánh **codex/word-keylog-580**, bắt đầu từ3a826ae. Đã **push kho BITEX và phát hành web** theo yêu cầu ngày30/11; chưa ghép main. Bản công khai **2026.11.30-qa.1 ·204dca8**. Người dùng đồng ý giữ cách xử lý hiện tại với ba phím MENU/OPTN/STO thiếu mã ES03.

- Thêm **Sao chép Word** riêng; giữ **Sao chép ký hiệu**, PNG và JSON. Word dùng chuỗi mã văn bản thuần đúng thứ tự bấm, không khoảng trắng/xuống dòng hoặc đổi SHIFT thành tên hàm. SHIFT/ALPHA là bước riêng. Giữ500 phím gần nhất và số bước thật.
- Dùng đúng fontES03.TTF và các ôES03 màu xanh trong PDF người dùng gửi; không lấy mãCW01 của880 hoặc ES04 màu vàng. Dữ liệu, filePDF gốc và hash tại `docs/keymaps/casio-es03/580-keymap.json`; TTF gốc tại `assets/ES03.TTF`.
- **47/50** phím có mã/hình đúng. **MENU, OPTN, STO chưa có trong ES03**: w làMODE, J làRCL, không dùng thay. Nhật ký/PNG gắn dấu? ở phím thiếu; Sao chép Word báo đủ tên/bước và chặn cả lần chép, không âm thầm bỏ phím. Muốn đủ50/50 cần font/keymap có đúng ba phím này.
- Nhật ký SVG và PNG dùng cùng nét gốc lấy thẳng từ font, gồm phân số, căn, log và mẫu mũ; không dùng chữ hệ thống để vẽ lại các phím đã có font. Bộ trích nét dùng CoreText/CryptoKit có sẵn trên Mac, không thêm dependency sản phẩm. Font tải được trong hướng dẫn và được cache ngoại tuyến.
- Đã **bấm47 phím → Sao chép Word → Cmd+V trong Microsoft Word → bôi đen/đổiES03**. Word hiện đúng47 hình phím. File.docx lưu đúng47 ký tự, một đoạn, không dấu cách hoặc ngắt dòng; mọi đoạn chữ dùngES03. Sau khi cài font cần mở lạiWord nếu ứng dụng chưa nhận font.
- Đã tảiPNG/JSON thực tế từSafari, kiểm hình và thứ tự47 phím. Đã đọc cả50 phím trên trình duyệt; báo đúng ba mã thiếu.
- Hồi quy **4668 assert/0 FAIL**, isolation **5/5**; Node **155/155** (13 bài mới). UI mới **66/66** tại320×568,390×844,1280×800; UI phiếu21/11 **24/24**.
- **Safari cảm ứng tổng hợp:432 PASS/1 FAIL**, cùng một phép đo vị trí mũBUG-080 ở cả bản trước3a826ae và bản mới. Đã chạy bản gốc riêng để xác nhận; giữ ghi nhận chưa đạt, không chuyển thànhPASS hoặc coi là lỗi đã xử lý trong nhóm Word. Đây không thay nghiệm thu điện thoại thật. 45 pending/355 khác biệt kế thừa vẫn giữ.

Hồ sơ: [checks.json](qa/2026-11-30-word/checks.json), [Word đã dán/đổi font](qa/2026-11-30-word/BITEX-580-Word-47.docx), [ảnh Word](qa/2026-11-30-word/word-es03-47.jpg), [PNG xuất thực tế](qa/2026-11-30-word/mapped47-export.png). Chạy `node --test keylog.test.js` và `keylog.browser.test.html` để kiểm lại phần mới. `engine.test.html` đã nạp thêm module mới; không đổi đáp số hoặc assert cũ.

Đã kiểm chính gói phát hành66/66, nâng cấp từ bản23/11 thành công,39 tệp công khai trùng SHA-256 và8/8 kiểm tra trực tiếp trên web đạt. Có Cmd+V thực tế vào Word đúng16 mã từ website. [Mốc phát hành và bằng chứng](qa/2026-11-30-word/RELEASE.md).

Bước tiếp theo: BITEX nghiệm thu trên **2026.11.30-qa.1 ·204dca8**. Phạm vi thiếu ba mã đã được chấp nhận; chỉ bổ sung khi có font/keymap đúng. Không tự mở nhóm SOLVE từ nhiệm vụ này.

## Mốc trước — phiếu21/11


Kho: `bitexedu/emulator580`; nhánh sửa lỗi **codex/bugs-2111**, dựa trên23185ea. Người dùng gửi phiếu21/11 và yêu cầu xử lý các lỗi còn lại. Bản sửa đã **push kho BITEX và phát hành web** theo yêu cầu ngày23/11, chưa ghép main.

## Phiếu21/11 đã sửa

Nguồn có3 mục nội dung BUG-120-122; các mã123-126 trống không tính là lỗi. Đã tự bấm CASIO chính thức trong Chrome ngày23/11 trước sửa.

- **120:** Matrix/Vector nhập Abs(MatA)/Abs(VctA) bằng ngoặc; Calculate/Complex giữ mẫu giá trị tuyệt đối. Ma trận[1,-2;3,-4] cho[1,2;3,4], vectơ(3,-4) cho5.
- **121:** tách miền tính |x|<10^100 khỏi độ rộng LCD. Số9.9999999999×10^99 hợp lệ, hiện9.999999999×10⁹⁹; Sci3 hiện9.99×10⁹⁹. Ans/STO và tải lại giữ giá trị gốc; 10^100/tràn trung gian vẫn Math ERROR.
- **122:** node phím×10ˣ từ3 chữ số mũ báo Syntax ERROR, kể cả -100/099. Phím10^100 vẫn Math ERROR; 01/00/±99 hợp lệ.

Chi tiết/ảnh/nguồn: [hồ sơ phiếu21/11](qa/2026-11-21-bitex/README.md).

## Đã kiểm chứng sau sửa

- Hồi quy Node: **4668 assert, 0 FAIL**; engine isolation **5/5**.
- Toàn bộ Node: **142/142**, gồm14 bài mới. Baseline128/128; bộ mới trước sửa12 FAIL/14 bài.
- Chrome toàn bộ hồi quy: **4668 assert, 0 FAIL, 45 pending, 355 known divergences**.
- UI phiếu21/11: **24/24** ở390×844,320×568,1280×800.
- UI phiếu19/11: **35/35**, phiếu18/11: **40/40**, cùng chạy lại ở390×844.
- Cảm ứng tổng hợp: **433/433** ở390×844 và320×568; chưa thay kiểm điện thoại vật lý.
- Không đổi kỳ vọng bộ cũ, không thêm dependency, không sửa đường lặp SOLVE. 45 pending/355 khác biệt kế thừa vẫn giữ.

## Bản web đang công khai

**2026.12.09-qa.1 ·3fd0b0d**, https://bitex-calculator-beta.netlify.app/.
Mã nguồn `3fd0b0d06d57a4991838378a712fbd6bede18056`, nhánh [codex/complex-root-store](https://github.com/bitexedu/emulator580/tree/codex/complex-root-store). Deploy `6b18ec9936affa6ed3c42a6d`; cache `b15cf926a9125ac1`. Đã kiểm gói109/109 và web8/8. Bản trước2026.11.30-qa.1 ·204dca8 đã được thay thế. Không ghép main hoặc push kho cá nhân.

Hồ sơ: [phân số09/12](qa/2026-12-09-fraction-spacing/RELEASE.md), [Word30/11](qa/2026-11-30-word/RELEASE.md).

## Tiếp theo

BITEX kiểm lại trên **2026.12.09-qa.1 ·3fd0b0d**, ưu tiên phân số âm và lưu/gọi nghiệm phức. Người đã cài bản ngoại tuyến: có mạng → ⋯ → Kiểm tra cập nhật → Cập nhật phiên bản mới; đọc đúng mã bản trước nghiệm thu. Giữ45 pending/355 khác biệt kế thừa và nợ Safari BUG080, không tuyên bố toàn bộ simulator hoàn toàn giống máy thật.

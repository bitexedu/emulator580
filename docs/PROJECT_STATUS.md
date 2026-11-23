# PROJECT STATUS - 23/11/2026, phiếu21/11 đã kiểm chứng 3/3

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

**2026.11.23-qa.1 · ca7a57a**, https://bitex-calculator-beta.netlify.app/.
Mã nguồn: `ca7a57a8ac0c21622ae07c1143a172c10601c9de`, đã push nhánh [codex/bugs-2111](https://github.com/bitexedu/emulator580/tree/codex/bugs-2111). Netlify deploy `6b03ae5667fc73aafdea0a51`; cache `5696df24b7efcfbd`. Không ghép main hoặc push kho cá nhân.

- Trước phát hành chạy lại **4668 assert/0 FAIL**, isolation **5/5**, Node **142/142**.
- UI của chính gói có mã phiên bản **24/24** tại390×844.
- Website: metadata trùng;36 tệp công khai khớp SHA-256; HTML chỉ khác một dòng Forms do Netlify chuẩn hóa, hoàn nguyên thì trùng toàn bộ.
- Bấm trực tiếp trên web **13/13**, đủ BUG-120–122. Nâng cấp từ bản20/11 qua menu cập nhật thành công, đọc đúng mã bản mới.
- Hồ sơ/PDF19/11 ở commit23185ea đã được đồng bộ lên kho trong lịch sử nhánh mới.

[Mốc phát hành và bằng chứng](qa/2026-11-21-bitex/RELEASE.md). Mốc web trước:2026.11.20-qa.1 ·1a99054 ([hồ sơ19/11](qa/2026-11-19-bitex/RELEASE.md)).

## Tiếp theo

BITEX nghiệm thu BUG-120–122 trên bản **2026.11.23-qa.1 · ca7a57a**, ưu tiên kiểm lại trên điện thoại thật. Người đã cài bản ngoại tuyến: có mạng → ⋯ → Kiểm tra cập nhật → Cập nhật phiên bản mới. Không tuyên bố toàn bộ simulator đã hoàn toàn giống máy thật từ kết quả của riêng3 ca; giữ45 pending/355 khác biệt kế thừa.

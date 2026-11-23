# PROJECT STATUS - 23/11/2026, phiếu21/11 đã kiểm chứng 3/3

Kho: `bitexedu/emulator580`; nhánh sửa lỗi **codex/bugs-2111**, dựa trên23185ea. Người dùng gửi phiếu21/11 và yêu cầu xử lý các lỗi còn lại. Bản sửa này **chưa push/phát hành web**, chưa ghép main.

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

**2026.11.20-qa.1 · 1a99054**, https://bitex-calculator-beta.netlify.app/.
Mã nguồn đã push:1a990542225aa7c4fe8927b7323e81322da26ec5 trêncodex/bugs-1911. Netlify deploy6afff80107fffed38d803654; cachef00bf865ce6ae056. Phiếu19/11 đã sửa7/7, phát hành và bấm lại14 kiểm tra trên web đạt. [Mốc phát hành](qa/2026-11-19-bitex/RELEASE.md).

Hồ sơ/PDF sau phát hành ngày20/11 ở commit23185ea vẫn local do GitHub Desktop mất kết nối cuối lượt đó; không đồng nghĩa mã sửa19/11 chưa lên web. Commit này đã nằm trong lịch sử nhánh21/11 để đồng bộ cùng đợt tiếp theo.

## Tiếp theo

Bản kiểm tra local chứa3 sửa mới đã sẵn sàng. Bước tiếp theo là đóng gói có mã phiên bản, push nhánh và cập nhật web khi người dùng yêu cầu, rồi BITEX nghiệm thu đúng mã bản. Không tự ghép main hoặc tuyên bố toàn bộ simulator đã hoàn toàn giống máy thật từ kết quả của riêng3 ca.

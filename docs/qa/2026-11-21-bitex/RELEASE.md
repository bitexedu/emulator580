# Phát hành phiếu 21/11 — 23/11/2026

- Website: https://bitex-calculator-beta.netlify.app/
- Phiên bản: **2026.11.23-qa.1 · ca7a57a**.
- Commit mã nguồn: `ca7a57a8ac0c21622ae07c1143a172c10601c9de`.
- Kho BITEX, nhánh [codex/bugs-2111](https://github.com/bitexedu/emulator580/tree/codex/bugs-2111); đã xác nhận trên GitHub và ref origin. Chứa cả hồ sơ/PDF19/11 ở commit23185ea. Không ghép main, không push kho cá nhân.
- Netlify deploy: `6b03ae5667fc73aafdea0a51`, Published lúc10:09 ngày23/11/2026 (giờ Việt Nam).
- Cache ngoại tuyến: `5696df24b7efcfbd`.

## Kiểm chứng bản phát hành

- Chạy lại hồi quy: **4668 assert, 0 FAIL**; engine isolation **5/5**. Toàn bộ Node **142/142**, không có bài thất bại.
- Gói tĩnh39 tệp, đã kiểm đủ hash trước tải lên; UI của chính gói có mã phiên bản đạt **24/24** tại390×844. [Kết quả](package-ui.txt).
- Sau phát hành: `release.json` khớp hoàn toàn; **36 tệp công khai khớp SHA-256**; HTML chỉ khác đúng một dòng Forms do Netlify chuẩn hóa, hoàn nguyên dòng này thì trùng toàn bộ. `_headers` là cấu hình. [Đối chiếu tệp](web-verification.json).
- Bấm trực tiếp website: **13/13** kiểm tra đạt, gồm Abs của ma trận/vectơ, số sát giới hạn, Ans giữ giá trị gốc, phân biệt Syntax ERROR của phím×10ˣ với Math ERROR của lũy thừa thông thường. [Chi tiết](published-ui-checks.json).
- Thử nâng cấp từ **2026.11.20-qa.1 · 1a99054**: menu **Kiểm tra cập nhật → Cập nhật phiên bản mới**, sau tải lại đọc đúng mã **2026.11.23-qa.1 · ca7a57a**. [Ảnh mã bản](published-version.jpg), [ảnh số sát biên](published-upper-limit.jpg).

BITEX kiểm lại BUG-120–122 theo đúng mã bản trên. Máy đã cài ngoại tuyến cần nhận bản mới qua menu cập nhật khi đang có mạng. Nghiệm thu điện thoại vật lý vẫn cần phía BITEX kiểm;45 pending/355 khác biệt kế thừa không được tính là đã giải quyết trong đợt này. Không tạo thêm PDF cho nhóm sửa nhỏ này.

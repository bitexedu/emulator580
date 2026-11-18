# PROJECT STATUS — 18/11/2026

Kho đang làm việc: `bitexedu/emulator580`, nhánh `codex/bugs-1811`.
Baseline `main`: `40607921d1b229684d57511c10831e856a8a3e4e`; web đã phát hành trước nhóm này là `2026.11.16-qa.5`.

Đã sửa nhóm 19 mục BUG-094–112 trong phiếu 18/11. BUG-097: phiếu mong Math ERROR, CASIO chính thức vừa bấm cho 0; giữ đáp án gốc và ghi riêng bằng chứng. Chi tiết và ảnh ở [QA 18/11](qa/2026-11-18-bitex/README.md).

- Hồi quy trước/sau: 4668 assert, 0 FAIL; engine độc lập DOM 5/5.
- Bộ Node gồm xuất dữ liệu/phím/cảm ứng/PWA/góp ý và 40 test mới: 95/95.
- Nhóm 18/11 trên UI: 27/27 ở 390×844, 320×568, 1280×800.
- Hồi quy cảm ứng: 433/433 ở 390×844 và 320×568.
- Bản kiểm tra dự kiến: `2026.11.18-qa.1`, đóng gói từ commit của nhóm này; chưa push, chưa ghép main, chưa cập nhật web công khai.

Không đồng nhất 19 mục mới với toàn bộ nợ dự án: bản qa.5 ghi `pending=45`, `knownDivergences=355`, chưa kiểm kê lại trong nhóm này. Bản test mô phỏng cảm ứng trong Chrome trên Mac, chưa kiểm trên điện thoại vật lý.

Tiếp theo: mở gói có mã phiên bản cho người dùng/BITEX kiểm; chỉ push/ghép/phát hành khi có yêu cầu tương ứng.

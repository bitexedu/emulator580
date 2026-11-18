# PROJECT STATUS — 18/11/2026, đã phát hành qa.2

Kho: `bitexedu/emulator580`, nhánh sửa lỗi `codex/bugs-1811` đã push.
Commit mã nguồn đang phát hành: `efa1ff4134c39d01359a77e0cfbcb3dd3ef9a816`, bao gồm toàn bộ bản sửa 18/11 (`a9d09b0`) và bổ sung BUG-097 (`efa1ff4`).

Web hiện hành: **2026.11.18-qa.2 · efa1ff4** tại https://bitex-calculator-beta.netlify.app/.
Netlify deploy `6afd6c25093dbd490c1ec72c` đã Published; cache `2651737ab05da274`.
Nhánh chưa ghép main; main vẫn ở `40607921d1b229684d57511c10831e856a8a3e4e`. Web dùng gói Netlify Drop từ đúng commit đã kiểm chứng.

Người dùng đã xác nhận BUG-097 đạt, yêu cầu không kiểm tra thêm. Giữ bản vá, đóng phần chờ xác nhận của BUG-097 và không chạy lại phép tính này trong lượt phát hành. Phiếu gốc mong Math ERROR, CASIO đo được 0: vẫn giữ đáp án nguồn và bằng chứng riêng, không sửa phiếu để báo đạt.

## Đã kiểm chứng trước phát hành

- Hồi quy: 4668 assert, 0 FAIL; engine độc lập DOM 5/5.
- Bộ Node đầy đủ: 103/103; riêng phiếu 18/11: 48/48.
- UI: 40/40 ở 390×844, 320×568, 1280×800.
- Cảm ứng tổng hợp: 433/433 ở 390×844 và 320×568.
- Sau phát hành: metadata khớp; 36 tệp công khai khớp SHA-256; HTML chỉ khác chuẩn hóa Forms của Netlify; UI hiện đúng qa.2.

Chi tiết: [mốc phát hành](qa/2026-11-18-bitex/RELEASE-qa2.md), [bổ sung BUG-097](qa/2026-11-18-bitex/BUG-097-RECHECK.md), [phiếu 18/11](qa/2026-11-18-bitex/README.md).

Không tự xóa nợ dự án: kiểm kê kế thừa qa.5 `pending=45`, `knownDivergences=355`, chưa rà lại toàn bộ trong nhóm này. Kiểm tra trình duyệt trên Mac và cảm ứng tổng hợp chưa thay kiểm tra điện thoại vật lý.

Tiếp theo: BITEX dùng đúng qa.2 để phản hồi các mục khác. PWA đang giữ bản cũ cần mở ⋯ → Cập nhật phiên bản mới. Chưa được suy ra yêu cầu ghép vào main từ việc push nhánh và cập nhật web.

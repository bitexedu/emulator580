# Phát hành qa.2 — 18/11/2026

Người dùng yêu cầu “push lên”, sau đó xác nhận BUG-097 đã đạt và không cần kiểm tra thêm. Đã đưa nguyên gói đã kiểm chứng lên kho BITEX và website hiện tại.

- Web: https://bitex-calculator-beta.netlify.app/
- Phiên bản: **2026.11.18-qa.2 · efa1ff4**.
- Commit mã nguồn: `efa1ff4134c39d01359a77e0cfbcb3dd3ef9a816`.
- Nhánh đã push: [codex/bugs-1811](https://github.com/bitexedu/emulator580/tree/codex/bugs-1811), gồm cả `a9d09b0` và `efa1ff4`; đã kiểm lại bằng `git ls-remote`.
- Chưa ghép nhánh này vào main; web triển khai bằng gói Netlify Drop từ đúng commit trên.
- Netlify deployment: `6afd6c25093dbd490c1ec72c`, trạng thái Published.
- Cache ngoại tuyến: `2651737ab05da274`.

## Xác nhận sau phát hành

- `release.json` công khai khớp hoàn toàn gói đã kiểm chứng.
- 36 tệp công khai khớp SHA-256, gồm toàn bộ JS/CSS/font/hình/manifest/service worker.
- `index.html` chỉ khác dòng khai báo form do Netlify chuẩn hóa Forms; thay ngược đúng dòng này thì khớp toàn bộ nguồn.
- `_headers` là cấu hình Netlify, không được phát như tệp công khai.
- Trình duyệt đã được cập nhật qua nút “Cập nhật phiên bản mới” và hiện đúng **2026.11.18-qa.2 · efa1ff4**.
- Không chạy lại BUG-097 theo chỉ đạo mới của người dùng.

Các kiểm tra số học/UI của bản vá đã có trong hồ sơ [BUG-097](BUG-097-RECHECK.md): 4668 assert, 103 bài kiểm tra Node, UI 40/40, cảm ứng tổng hợp 433/433.

Nếu máy đã cài PWA vẫn giữ bản cũ: mở **⋯ → Cập nhật phiên bản mới**. Bước tiếp theo là tiếp nhận các phản hồi khác của BITEX trên cùng qa.2, tránh đối chiếu nhầm phiên bản.

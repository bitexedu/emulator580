# Phát hành09/12/2026 — phân số và lưu nghiệm phức

- Web: https://bitex-calculator-beta.netlify.app/.
- Bản **2026.12.09-qa.1 ·3fd0b0d**; mã nguồn `3fd0b0d06d57a4991838378a712fbd6bede18056`.
- Đã push [nhánh kho BITEX](https://github.com/bitexedu/emulator580/tree/codex/complex-root-store); không ghép main, không push kho cá nhân.
- Netlify deploy `6b18ec9936affa6ed3c42a6d`, Published12:52 ngày09/12/2026, giờ Việt Nam.
- Cache ngoại tuyến `b15cf926a9125ac1`;42 tệp trong gói.

Bản này chứa sửa lưu đầy đủ nghiệm phức vào biến (844879c), bỏ dấu? sau MENU/OPTN/STO trong nhật ký/PNG và tách gạch phân số khỏi dấu âm/cộng (3fd0b0d). Giữ mã font gốc và thuật toán tính toán.

## Kiểm chứng

- Node4668 assert/0 FAIL, isolation5/5;164/164 bài bổ sung.
- UI khoảng hở24/24 tại ba kích thước;18/18 lưu nghiệm;67/67 nhật ký;433/433 cảm ứng tổng hợp Chrome.
- Chính gói phát hành đạt109/109:24 khoảng hở,18 lưu nghiệm,67 nhật ký. Fixture lưu nghiệm đã nhận đường dẫn gói rõ ràng; xem `package-checks.json`.
- Website8/8 kiểm tra đạt, có nâng cấp bằng nút cập nhật từ2026.11.23-qa.1. Mã bản sau nâng cấp đúng2026.12.09-qa.1; nghiệm A có cả phần thực/ảo, tải lại vẫn giữ; tổng−3, tích5. Khoảng hở hai bên phân số trên màn hình công khai2,78125px ở cỡ chữ đang xem. Nhật ký không còn dấu hỏi. Xem `published-checks.json` và `published-screen.jpg`.
- Người đã cài: có mạng → ⋯ → Kiểm tra cập nhật → Cập nhật phiên bản mới; đọc đúng mã bản trước kiểm thử.

Giữ45 pending/355 khác biệt và nợ Safari BUG080 đã ghi trước đó. Không tính kiểm tra cảm ứng tổng hợp là kiểm thử điện thoại vật lý.

Đối chiếu gói/web: metadata khớp;39 tệp công khai trùng SHA-256. HTML chỉ khác đúng dòng Forms do Netlify chuẩn hóa; hoàn nguyên dòng này thì trùng toàn bộ. `_headers` là cấu hình, không phải tệp công khai. Xem `web-verification.json`.

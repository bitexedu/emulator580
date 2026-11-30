# Phát hành Sao chép Word — 30/11/2026

- Web: https://bitex-calculator-beta.netlify.app/
- Phiên bản **2026.11.30-qa.1 · 204dca8**.
- Commit mã nguồn: `204dca89772724172554c946b8c9865502fd58d3`.
- Kho BITEX: [codex/word-keylog-580](https://github.com/bitexedu/emulator580/tree/codex/word-keylog-580). Đã push nhánh; chưa ghép main, không push kho cá nhân.
- Netlify deploy: `6b0cf4a5e3979e47476e8fc9`, Published10:59 ngày30/11/2026 (giờ Việt Nam).
- Cache ngoại tuyến: `ebf6517b81a8852d`.

Người dùng đã chấp nhận giữ cách xử lý hiện tại của MENU/OPTN/STO và yêu cầu phát hành. Có47 hình/mã ES03 đúng; ba phím thiếu vẫn được báo rõ, không gán MODE/RCL thay thế hoặc âm thầm bỏ bước. Giữ Sao chép ký hiệu, PNG, JSON và tải font.

## Bằng chứng kiểm chứng

- Chạy lại **4668 assert/0 FAIL**, isolation **5/5**, Node **155/155**.
- Chính gói tĩnh42 tệp đã gắn mã phiên bản đạt **66/66** tại390×844 trước tải lên. Các hash của gói đã kiểm đầy đủ.
- Website: `release.json` khớp hoàn toàn; **39 tệp công khai khớp SHA-256**, gồm ES03.TTF, nét phím và mã Sao chép Word. HTML chỉ khác một dòng Forms do Netlify chuẩn hóa; hoàn nguyên dòng đó thì trùng toàn bộ. `_headers` là cấu hình.
- **8/8** kiểm tra trực tiếp sau phát hành đạt: nâng cấp từ bản23/11, đúng mã bản, hai nút sao chép, cảnh báo thiếu mã MENU, ghi16 bước của phép tính phân số/căn/mũ, chép Word thành công, Cmd+V thật vào Word đúng16 ký tự, tảiPNG và giữ Sao chép ký hiệu. Một số mục được gộp trong cùng kiểm tra; xem [bảng kết quả](published-ui-checks.json).
- Chuỗi dán từ web: `Ca1$2$+s5$+2^3$=`; không thêm khoảng trắng/xuống dòng. PNG tải từ website đúng1600×336: [ảnh xuất thực tế](published-export.png).
- Trước phát hành đã thử đầy đủ47 mã bằng thao tác bấm → chép → dán vào Microsoft Word → đổiES03; hình phím và file.docx đã kiểm. Sau phát hành thử lại phần dán16 mã; lượt định dạng Word tiếp theo bị hoạt động đồng thời ngắt, không tính là thêm một lần xác nhận đổi font. File font, nét phím và mã xử lý trên web trùng bản đã kiểm trước phát hành.
- [Ảnh mã phiên bản](published-version.jpg), [ảnh nhật ký trên web](published-keylog.jpg), [đối chiếu tệp](web-verification.json).

Giữ nguyên45 pending/355 khác biệt kế thừa và phép đo vị trí mũBUG-080 chưa đạt trên Safari ở cả bản cũ/bản mới. Không tính những phần này là đã sửa trong nhóm Word. Người đã cài bản ngoại tuyến: có mạng → ⋯ → Kiểm tra cập nhật → Cập nhật phiên bản mới; đọc đúng mã bản trước nghiệm thu.

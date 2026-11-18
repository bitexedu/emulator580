# Phiếu BITEX ngày 18/11/2026 — BUG-094 đến BUG-112

> **Cập nhật sau phản hồi:** BUG-097 được mở lại kiểm tra; qa.1 còn sót ở Complex. Xem [bản vá bổ sung qa.2 và phạm vi đã xác nhận](BUG-097-RECHECK.md). Người dùng đã xác nhận BUG-097 đạt sau bản bổ sung; qa.2 đã được [phát hành lên web](RELEASE-qa2.md). Số liệu phía dưới giữ làm hồ sơ qa.1.

Bản sửa kiểm tra nội bộ: **2026.11.18-qa.1**, nhánh `codex/bugs-1811`.
Xuất phát từ `main` **40607921d1b229684d57511c10831e856a8a3e4e** (bản web 2026.11.16-qa.5).
Chưa push, chưa ghép main, chưa cập nhật website công khai.

Đã xử lý 19 mục trong phiếu. 18 mục theo đáp án của phiếu; BUG-097 sửa hành vi underflow về **0** theo CASIO vừa đối chiếu, thay vì Math ERROR như phiếu ghi. Không sửa nội dung đáp án gốc: xem [19 dòng nguồn và mã kiểm tra tệp](source-cases.json).
Các ghi chú nguyên nhân trong phiếu là nhận định của người báo lỗi, không phải chỉ dẫn hay kết luận tự động.

| Mục | Kết quả sau sửa / cách kiểm tra |
|---|---|
| 094 | `(√2)²−2`, `√2×√2−2`, `2−(√2)²`, `(√5)²−5`, `e^(ln3)−3`, `10^(log7)−7` về 0. CALC và TABLE dùng cùng đường tính. Không xóa mọi số nhỏ bằng một ngưỡng gần 0. |
| 095 | Verify các đẳng thức căn và số dưới miền hiển thị trả True. |
| 096 | `0^0` báo Math ERROR; kiểm thêm `0^(-1)` và Complex. |
| 097 | `10^(-99)÷10`, `10^(-99)×0.5` và `(10^(-50))²×0.1` về 0. Biên `10^(-99)` vẫn khác 0; không khôi phục số đã underflow ở bước trung gian. |
| 098 | Đủ định trị âm và số mũ âm hai chữ số; không mất đuôi số mũ hay buộc cuộn ngang. Số mũ dùng vùng chữ hẹp riêng. |
| 099 | `1÷3`, `=`, `SHIFT =` chuyển từ phân số sang `0.3333333333`. |
| 100 | Fix 2: `1.005→1.01`, `2.675→2.68`, `−1.005→−1.01`. Chỉ làm tròn khi định dạng, không cắt bộ nhớ. |
| 101 | Sci 3: `9.995→1.00×10¹`, `−0.0001235→−1.24×10⁻⁴`. |
| 102 | Norm 1: `1.0000000015→1.000000002`, `8.5742074285→8.574207429`. |
| 103 | Ratio giữ giá trị phân số/căn/π của từng hệ số: `√2:1=X:√2→2`, `1:√2=X:2→√2`, `π:1=X:2→2π`. Không dựng phân số từ thập phân đã làm tròn. Kiểm thêm kiểu tỷ lệ thứ hai và S⇔D. |
| 104 | HEX `FFFFFFFF→DEC −1`, HEX `80000000→−2147483648`; BIN 32 chữ số 1 và OCT `37777777777` về −1. Vượt 32 bit vẫn báo lỗi. |
| 105 | Nghịch đảo MatA=[1,2;3,3]: ô (1,2) hiện `0.6666`, dòng dưới `2┘3` như CASIO, không hiện số thô 16 chữ số. Dữ liệu tính toán không bị cắt theo ô lưới. |
| 106 | UnitV(3,2): ô hiện `0.832 / 0.5547`, dòng chọn `0.8320502943`. |
| 107 | `1÷(1+i)→½−½i`, phân số xếp tầng. S⇔D và SHIFT = chuyển sang thập phân. |
| 108 | Complex: `√(−4)→2i`; Calculate vẫn báo Math ERROR. |
| 109 | `1+1:2×3`: lần lượt `2 (Disp)`, `6`, rồi chạy lại từ `2 (Disp)`. Kiểm thêm chuỗi dùng Ans và dấu `:` thừa. |
| 110 | Lưu các biến A–F, M, x/y/z, Ans/PreAns, dạng chính xác và SETUP trong trình duyệt. Tải lại trang vẫn giữ A, Ans, phân số/căn/π, đơn vị góc; RESET Memory xóa đúng dữ liệu lưu. Dữ liệu hỏng/phiên bản lạ và trình duyệt chặn lưu trữ không làm treo máy. Không chuyển dữ liệu lên máy chủ, không đồng bộ giữa thiết bị. |
| 111 | 10 mức `1+(` vẫn ra 11; từ 11 mức báo Stack ERROR. Chuỗi 40 phép cộng không lồng vẫn chạy. Giới hạn số và giới hạn phép tính đang chờ được tách riêng. |
| 112 | Language Tiếng Việt: Stack ERROR hiện `Lỗi nhóm phtính`; khi đổi English vẫn dùng Stack ERROR. |

## Đối chiếu

Dùng **fx-580VN X chính thức trên ClassPad trong Chrome**, không dùng model 880. Ảnh CASIO trong thư mục này được chụp ngày 18/11/2026. BUG-110 lấy tiêu chí giữ bộ nhớ từ mô tả giả lập Windows trong phiếu, kiểm lại trực tiếp bằng tải lại trang của bản BITEX.

- [Triệt tiêu căn](casio-094.jpg), [nghịch đảo ln](casio-094-ln-inverse.jpg).
- [BUG-097 — CASIO hiển thị 0](casio-097.jpg). Đáp số toán học trước giới hạn hiển thị là `10⁻¹⁰⁰`; đây là quy tắc miền số của máy, không phải một nghiệm bằng 0 trong mọi phép toán thực.
- [Ma trận — dòng chọn 2┘3](casio-105-fraction.jpg), [UnitV](casio-106.jpg), [phân số phức](casio-107.jpg).
- [Chuỗi phép tính — bước đầu](casio-109-first.jpg), [bước cuối](casio-109-second.jpg), [lặp từ đầu](casio-109-repeat.jpg).
- [10 mức](casio-111-ten.jpg), [11 mức](casio-111-eleven.jpg), [thông báo Việt](casio-112.jpg).

## Kiểm tra lại

- `node run-tests.js`: **4668 assert, 0 FAIL**, Engine isolation **5/5**; không thay kỳ vọng của bộ cũ.
- `node --test bridge.test.js keyboard.test.js touch.test.js pwa.test.js feedback.test.js bugs-1811.test.js`: **95/95 test**, gồm **40 test mới**; không thêm dependency.
- `bugs-1811.browser.test.html`: **27/27 kiểm tra** cho 19 mục; màn hình iframe 390×844, 320×568 và 1280×800. Kiểm phím thật qua DOM, bao gồm tải lại iframe để kiểm bộ nhớ.
- `touch.browser.test.html`: **433/433 kiểm tra** ở 390×844 và 320×568. Chuẩn bị lại RESET/English trước bộ test vì ứng dụng nay giữ cài đặt. Bộ đọc test đổi chữ số mũ trong span hẹp về cùng ký pháp Unicode khi so sánh; không sửa đáp số kỳ vọng.
- Đây là kiểm tra trình duyệt trên Mac và sự kiện cảm ứng tổng hợp; chưa thay thế kiểm tra iPhone/Android vật lý.

Phạm vi kết luận là **19 mục ngày 18/11**. Bản phát hành trước còn số kiểm kê lịch sử `pending=45`, `knownDivergences=355`; nhóm này không rà lại hay tự xóa các mục đó và không dùng số 19/19 để tuyên bố toàn bộ dự án hết lỗi.

Bước tiếp: BITEX kiểm lại đúng **2026.11.18-qa.1**, nhất là ma trận/vecto, bộ nhớ sau đóng mở ứng dụng và màn hình điện thoại vật lý, trước khi cập nhật web.

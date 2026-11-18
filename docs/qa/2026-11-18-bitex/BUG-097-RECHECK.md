# BUG-097 — kiểm tra bổ sung sau phản hồi ngày 18/11

Bản trước: **2026.11.18-qa.1 / a9d09b0**. Bản bổ sung: **2026.11.18-qa.2**.
Đã push nhánh `codex/bugs-1811` và phát hành qa.2 lên web theo yêu cầu người dùng. Chưa ghép vào main. Xem [mốc phát hành](RELEASE-qa2.md).

## Kết luận có bằng chứng

Ở Calculate, ba phép thử gốc đã về 0 và trùng fx-580VN X chính thức. Tuy nhiên bản qa.1 **còn sót ở Complex**: cùng phép tính vẫn hiện số nhỏ hơn giới hạn, có thể lưu vào Ans/A rồi dùng tiếp. Báo cáo trước chỉ kiểm BUG-097 qua Calculate nên chưa bao phủ lỗi này.

Đã vá kiểm tra phạm vi số trong parser Complex sau từng phép toán, riêng từng thành phần thực/ảo. Số đã underflow không được phục hồi qua phép nhân, Ans, STO hoặc dùng làm mẫu số. Giữ số ở đúng biên 10⁻⁹⁹ và các số nhỏ còn hợp lệ như 10⁻¹³i. Kiểm thêm tràn số ở bước trung gian, đồng thời giữ biên trên hợp lệ trước nhiễu nhị phân vài ulp.

| Phép tính trong Complex | Đáp số toán học trước giới hạn máy | CASIO vừa đo | BITEX qa.1 | Sau bổ sung |
|---|---|---|---|---|
| 1×10⁻⁹⁹÷10 | 10⁻¹⁰⁰ | 0 | 1×10⁻¹⁰⁰ | 0 |
| 1×10⁻⁹⁹×0.5 | 5×10⁻¹⁰⁰ | 0 | 5×10⁻¹⁰⁰ | 0 |
| (1×10⁻⁵⁰)²×0.1 | 10⁻¹⁰¹ | 0 | 1×10⁻¹⁰¹ | 0 |
| 1×10⁻⁹⁹÷10×10¹⁰ | 10⁻⁹⁰ | 0 vì bước chia đã underflow | 1×10⁻⁹⁰ | 0 |
| 1×10⁻⁹⁹ | 10⁻⁹⁹ | 1×10⁻⁹⁹ | 1×10⁻⁹⁹ | 1×10⁻⁹⁹ |
| 1÷(1×10⁻⁹⁹÷10) | 10¹⁰⁰, ngoài phạm vi máy | Math ERROR | Math ERROR do nguyên nhân khác | Math ERROR khi mẫu đã về 0 |

Bằng chứng đo lại trong một tab ClassPad riêng, chọn rõ model **fx-580VN X**:

- [Calculate — phép thử gốc](bug097/casio-calculate-underflow.jpg).
- [Complex — phép thử gốc](bug097/casio-complex-underflow.jpg), [nhân 0.5](bug097/casio-complex-half.jpg), [bình phương](bug097/casio-complex-square.jpg).
- [Underflow trung gian](bug097/casio-complex-intermediate.jpg), [biên dưới vẫn giữ](bug097/casio-complex-boundary.jpg).
- [Chia cho mẫu đã underflow](bug097/casio-complex-underflow-denominator.jpg), [overflow trung gian](bug097/casio-complex-overflow-intermediate.jpg), [biên trên hợp lệ](bug097/casio-complex-upper-boundary.jpg).

## Kiểm tra sau sửa

- Trước sửa bổ sung, thêm 7 test liên quan BUG-097: **6 thất bại**, tái hiện các lối lọt số nhỏ ở Complex.
- Sau sửa: bộ `bugs-1811.test.js` **48/48** (40 test trước và 8 test bổ sung).
- Toàn bộ hồi quy: **4668 assert, 0 FAIL**, kiểm engine độc lập DOM **5/5**.
- Bộ Node đầy đủ: **103/103**, không thêm dependency.
- Giao diện mở rộng: **40/40** ở 390×844, 320×568, 1280×800; gồm ba biến thể trong cả Calculate/Complex, các giá trị biên, Ans, STO và chuỗi dùng kết quả trung gian.
- Cảm ứng tổng hợp: **433/433** ở 390×844 và 320×568; chưa thay kiểm tra điện thoại vật lý.

## Điểm cần phân biệt khi xác nhận BUG-097

Phiếu gốc mong **Math ERROR**, nhưng CASIO chính thức vừa đo trả **0** trong cả Calculate và Complex. [Đáp án gốc trong phiếu vẫn giữ nguyên](source-cases.json); không đổi kỳ vọng nguồn để tuyên bố đạt.

Sau bản sửa bổ sung, người dùng đã xác nhận **“bug97 ok rồi không cần kiểm tra”** trong lượt phát hành ngày 18/11. Đóng phần chờ xác nhận của BUG-097 và giữ nguyên bản vá. Không chạy lại BUG-097 khi phát hành; chỉ xác nhận mã phiên bản và tính toàn vẹn tệp trên web.

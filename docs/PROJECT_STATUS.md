# PROJECT STATUS — 18/11/2026, bổ sung BUG-097

Kho đang làm việc: `bitexedu/emulator580`, nhánh `codex/bugs-1811`.
Baseline `main`: `40607921d1b229684d57511c10831e856a8a3e4e`. Bản web đã phát hành vẫn là `2026.11.16-qa.5`.
Bản kiểm tra trước: `2026.11.18-qa.1`, commit `a9d09b025e983222d624d647d180672897c1a1e2`.

Người dùng phản hồi BUG-097 chưa đạt. Đã mở lại, đối chiếu fx-580VN X trong một tab CASIO riêng và tìm thấy qa.1 còn sót underflow ở Complex. Đã vá bộ kiểm tra phạm vi số sau từng phép toán, kiểm riêng thực/ảo, Ans/STO, giá trị biên và bước trung gian. Không chỉ thay chuỗi hiển thị.

Ở Calculate, ba phép thử gốc trả 0 trùng CASIO. Phiếu mong Math ERROR; vẫn giữ nguyên đáp án nguồn và ghi riêng bằng chứng. Người dùng chưa trả lời biểu thức/kết quả cụ thể của lần phản hồi, nên chưa khẳng định chỗ sót Complex chính là nguyên nhân họ gặp và chưa đóng lại phần xác nhận đó.

- Hồi quy trước/sau: 4668 assert, 0 FAIL; engine độc lập DOM 5/5.
- Bộ Node đầy đủ: 103/103; riêng phiếu 18/11: 48/48, tăng 8 test.
- UI mở rộng: 40/40 ở 390×844, 320×568, 1280×800.
- Cảm ứng tổng hợp: 433/433 ở 390×844 và 320×568.
- Bản kiểm tra bổ sung: `2026.11.18-qa.2`; chưa push, chưa ghép main, chưa cập nhật web.

Chi tiết: [kiểm lại BUG-097](qa/2026-11-18-bitex/BUG-097-RECHECK.md). Hồ sơ 19 mục trước: [QA 18/11](qa/2026-11-18-bitex/README.md).

Không tự xóa nợ dự án: qa.5 ghi `pending=45`, `knownDivergences=355`, chưa kiểm kê lại trong nhóm này. Chưa kiểm trên điện thoại vật lý.

Tiếp theo: mở đúng qa.2 cho người dùng kiểm BUG-097; tiếp nhận biểu thức/kết quả còn lệch nếu có. Không đổi sang Math ERROR trái bằng chứng CASIO chỉ để đánh dấu đạt trong phiếu.

# Lần theo quy trình đối soát và chi thưởng hiện tại

> Trang này giúp bạn walkthrough phần vận hành thủ công có bằng chứng, từ dashboard đến bộ hồ sơ chi thưởng.

**Khi dùng:** xác nhận AS-IS với MKT/Ops/BI/Admin/Accounting hoặc tìm điểm tạo workload.

**Trước khi bắt đầu:** chọn một kỳ chốt và campaign cụ thể; chuẩn bị dashboard/export, T&C version và dữ liệu product.

**Nguồn và giới hạn:** `✅` bốn bước trong pasted BRD Cash Loan; `✅` current service xác nhận Marketing xử lý compensation thủ công; `🟡` bước phê duyệt, payment execution, retry và write-back chưa có SOP đủ nguồn.

## Các bước đã có bằng chứng

1. **Lọc các referral thuộc kỳ trả thưởng.**
   Dùng Campaign ID/Name và thời gian giải ngân để lấy đúng batch cần xử lý.

   *Kết quả:* tập case ứng viên cho kỳ chi.

2. **Kiểm tra điều kiện từng case.**
   Với Cash Loan, kiểm tra code, disbursement, khoản vay còn hiệu lực và lịch sử chưa từng dùng các sản phẩm vay thuộc phạm vi.

   *Kết quả:* danh sách pass/fail có lý do và evidence.

3. **Xuất dữ liệu theo Người giới thiệu.**
   Tổng hợp số người được giới thiệu và số lượt giới thiệu thành công theo Người giới thiệu.

   *Kết quả:* file dùng để tính reward/cap.

4. **Double-check điều kiện và số tiền.**
   Đối chiếu lại case pass, số lượt và công thức `reward mỗi lượt × số lượt hợp lệ`; áp cap/tier nếu campaign có.

   *Kết quả:* payout list có beneficiary và amount.

5. **Làm bộ hồ sơ chi thưởng gửi Admin.**
   Chuẩn bị danh sách và hồ sơ theo quy trình nội bộ.

   *Kết quả có bằng chứng:* hồ sơ được gửi; trạng thái phê duyệt/chi cụ thể cần xác nhận thêm.

## Control points nên có trong walkthrough

| Control point | Câu cần trả lời |
|---|---|
| Cut-off | Event nào thuộc kỳ này; late event sang kỳ nào? |
| Version | Rule/T&C nào áp cho case tại thời điểm conversion? |
| Uniqueness | Một referee/product reference có xuất hiện hai lần không? |
| Eligibility | Ai kết luận pass/fail và lưu reason ở đâu? |
| Amount | Tier, milestone, cap và tax được tính ở bước nào? |
| Budget | Remaining budget lấy từ nguồn nào và được giữ chỗ khi nào? |
| Approval | Ai maker, ai checker, bằng chứng phê duyệt là gì? |
| Payment | File/instruction nào được gửi; payment reference được nhận lại ra sao? |
| Reconciliation | Dashboard, payout list và bank result được so khớp bằng khóa nào? |

## Tại sao quy trình này tạo workload?

- Rule nằm ngoài Referral Service và phải join nhiều nguồn.
- Các product có integration/status khác nhau.
- Export thủ công dễ lệch version hoặc cut-off.
- Reward calculation và budget không có một ledger xuyên suốt.
- Payment result không chắc write-back về referral case.
- Complaint phải tra nhiều file để trả lời “vì sao chưa nhận tiền”.

## Điểm dừng của tài liệu này

Nguồn chưa xác nhận chi tiết maker-checker, tên hệ thống thanh toán, định dạng instruction, retry, reversal và manual adjustment. Vì vậy trang này không tự viết recovery SOP.

<!-- TBD: Xác nhận workflow từ bộ hồ sơ Admin đến payment result và write-back. OQ-06 -->

**Liên quan:** [Consumer Loan đến giải ngân](./theo-doi-referral-consumer-loan.md) · [Đọc năm đề xuất BRD Cash Loan](./doc-nam-de-xuat-brd-cash-loan.md) · [Khoanh vùng tình huống bất thường](./khoanh-vung-tinh-huong-bat-thuong.md)

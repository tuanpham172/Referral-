# So sánh quy tắc CASA, CC, TD và CL

> Trang này là bảng tra cứu nhanh để thấy cùng gọi là referral nhưng mỗi sản phẩm có entry, conversion, retention và reward khác nhau.

**Khi dùng:** refinement rule, mapping event hoặc kiểm tra một proposal “dùng chung cho mọi product” có thực tế không.

**Phạm vi:** snapshot từ current service/scheme inventory và các campaign công khai có thời hạn. Không dùng amount/date dưới đây làm default platform.

**Nguồn và giới hạn:** `✅` Credit Card Q2/2026, TD 04–05/2026 và CL 03–08/2025 có T&C/BRD; `🟡` CASA trình bày pattern lịch sử vì chưa có T&C hiện hành được xác nhận trong nguồn đã truy cập.

## Bảng so sánh

| Khía cạnh | CASA | Credit Card Freedom 2in1 | Term Deposit | Consumer Loan |
|---|---|---|---|---|
| Snapshot | Pattern scheme/current integration | Campaign 01/04–30/06/2026 | Campaign 01/04–31/05/2026 | Campaign 17/03–31/08/2025 + BRD |
| Entry/attribution | Link và/hoặc mã số điện thoại trong onboarding | Personalized link từ Săn thưởng là bắt buộc | Mã số điện thoại nhập khi mở TD | Mã số điện thoại nhập tại ô Mã ưu đãi; chưa có link riêng theo BRD |
| Conversion checkpoint | Mở gói dịch vụ/tài khoản | Hồ sơ được duyệt và mở Freedom 2in1 qua link | Mở khoản TD thành công | Khoản Vay Nhanh được phê duyệt và giải ngân |
| Customer eligibility | Thường new-to-Bank và onboarding hợp lệ | Khách mới hoặc khách hiện hữu chưa từng mở bất kỳ thẻ tín dụng Cake | Chưa từng mở TD Cake, kể cả qua app đối tác | Chưa từng ký hợp đồng thành công/sử dụng Vay Nhanh, Ứng Tiền Nhanh và sản phẩm thuộc T&C |
| Product rule | Campaign-specific: eKYC/NFC và qualifying action | Mở thẻ; referee benefit thêm giao dịch online hợp lệ | Amount từ 500 triệu; tenor từ 6 tháng | Disbursement; BRD còn kiểm khoản vay hiệu lực tại kỳ chi |
| Waiting/retention | Tùy qualifying action/window | Referee transaction trong 7 ngày; referrer reward theo card opening | Không tất toán trong 30 ngày | Không nêu waiting cố định; payout manual 10–30 ngày |
| Reward cho referrer | Thay đổi theo campaign | 200.000 đồng/lượt + milestone cao nhất | 1/2/3 triệu theo tier 500 triệu/1 tỷ/2 tỷ | Public campaign: 100.000 đồng/lượt |
| Benefit cho referee | Có thể có theo campaign | 50% giao dịch online đầu tiên, tối đa 200.000 đồng | Không nêu trong T&C đã đọc | Không nêu trong BRD/public snapshot |
| Limit/budget | Campaign-specific | Ngân sách 178 triệu; base không giới hạn lượt nhưng phụ thuộc budget; milestone giới hạn số giải | Tối đa 5 lượt/người giới thiệu; ngân sách 600 triệu | Cần xác nhận budget/cap trong Portal/BRD delivery |
| Payout | Đối soát/chi theo campaign | Công bố theo đợt; trả trong 30 ngày từ ngày công bố | Công bố danh sách và trả trong thời hạn thể lệ | Manual theo đợt; 10–30 ngày nếu không lỗi |
| Integration risk | Ad hoc + dummy counter có thể drift | Hai nhánh reward referrer/referee; link bắt buộc | Time-based retention và role-label conflict trong PDF | “Disbursed” khác “eligible at payout review” |

## Rule đặc biệt của Credit Card

- Milestone 3/5/10/20 lượt tương ứng 200.000/500.000/2.000.000/4.000.000 đồng.
- Chỉ nhận một mức milestone cao nhất, không cộng dồn.
- Referee benefit loại trừ nhiều nhóm giao dịch/MCC và giao dịch hủy/hoàn/gian lận.
- Đủ điều kiện vẫn có thể không được nhận nếu budget hết theo T&C.

## Rule đặc biệt của TD

- Chỉ khoản TD đầu tiên hợp lệ được xét; khoản mở thêm không làm tăng reward.
- Tier dựa trên giá trị khoản TD đầu tiên.
- Tenor tối thiểu 6 tháng và không tất toán trong 30 ngày.
- Self-referral không hợp lệ.
- Mỗi Người giới thiệu tối đa 5 lượt thưởng.
- Điều 6 PDF đảo nhãn hai vai trò; cần Legal/Product xác nhận bản corrected/canonical wording.

## Rule đặc biệt của Consumer Loan

- Attribution hiện tại dựa trên số điện thoại nhập trong product form.
- Product conversion là giải ngân.
- BRD đối soát thêm lịch sử vay và khoản vay còn hiệu lực tại thời điểm chi.
- Đây là lý do notification tại giải ngân không nên đồng nghĩa payment confirmed.

## Mẫu rule canvas dùng để xác nhận

| Nhóm | Cần điền cho từng campaign |
|---|---|
| Campaign | Product, audience, date range, status, limit, T&C version |
| Attribution | Link/code, identity, TTL, touch model, lock point |
| Conversion | Authoritative event, product reference, event timestamp |
| Eligibility | Newness, amount/config, sequence, retention, exclusions |
| Reward | Người nhận, amount/tier/milestone, cap, tax |
| Budget | Total, reserve/deduct/release, exhaustion treatment |
| Payment | Approval, destination, SLA, retry, reversal, reconciliation |

**Liên quan:** [Credit Card walkthrough](./theo-doi-referral-credit-card.md) · [TD tutorial](./theo-doi-referral-td.md) · [Consumer Loan walkthrough](./theo-doi-referral-consumer-loan.md)

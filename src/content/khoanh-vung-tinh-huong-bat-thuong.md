# Nhận diện và khoanh vùng tình huống bất thường

> Trang này giúp bạn xác định case đang sai ở attribution, product, eligibility, reward hay payment trước khi chuyển đúng owner.

**Khi dùng:** complaint, dashboard mismatch, payout chậm hoặc refinement error/edge case.

**Phạm vi:** chẩn đoán dựa trên evidence. Trang không thay thế SOP recovery vì retry/reversal/manual adjustment chưa được nguồn xác nhận đầy đủ.

**Nguồn và giới hạn:** `✅` edge cases từ tài liệu hiện có; `🔵` thứ tự triage; `🟡` hành động sửa dữ liệu và SLA escalation phải được owner phê duyệt.

## Triage theo thứ tự

1. **Xác định campaign và T&C version.**
2. **Tìm attribution/link/code record.**
3. **Tìm referral attempt và product reference.**
4. **Đối chiếu product event/state.**
5. **Đọc eligibility result và evidence.**
6. **Kiểm tra reward/budget decision.**
7. **Kiểm tra payment attempt/result.**

Không bắt đầu từ payment nếu chưa biết case có Eligible/Approved hay không; không sửa eligibility nếu product event vẫn chưa authoritative.

## Bảng khoanh vùng

| Triệu chứng | Chặng nghi ngờ | Evidence cần kiểm tra | Điều chưa được tự kết luận |
|---|---|---|---|
| Code không được chấp nhận | Campaign/attribution | Campaign status/date, code mapping, usage/limit, product match | Không mặc định code sai do khách nhập |
| Hai referrer cùng claim một referee | Attribution | Click/input timeline, touch model, lock timestamp, audit override | Không tự chọn first/last touch nếu policy chưa chốt |
| Có hai referral ID cho cùng người/product | Attempt/idempotency | Referee identity, campaign, product reference, request/event key | Không xóa record trước khi xác định canonical case |
| Product đã mở nhưng referral chưa successful | Product integration | Referral ID mapping, callback/event, product reference, event result | Không mặc định Product hoặc Referral Service là bên lỗi |
| Event đến sau campaign end | Event-time policy | Event timestamp, processing time, product completion time, T&C | Không tự reject nếu chưa chốt event-time/window rule |
| Dashboard ghi success nhưng Ops loại | Eligibility | Rule version, customer history, retention, amount/config | Success không đồng nghĩa Eligible |
| TD đã mở nhưng reward vẫn pending | Retention | Open date, tenor, amount, termination/cancel signal, ngày đủ 30 | Không approve trước khi retention hoàn tất |
| CC referee không nhận cashback | Benefit branch | Card open, first online transaction, amount, 7-day window, MCC/reversal | Không dùng referrer reward status để suy benefit referee |
| CL đã giải ngân nhưng chưa vào payout list | Eligibility/review batch | First-time borrower, active-loan, cut-off, campaign, code | Không đồng nhất Disbursed với Paid |
| Reward được tính nhưng budget hết | Budget | Remaining budget source, reserve/deduct time, queue/order policy | Không hứa chi nếu T&C cho phép dừng khi hết budget |
| Approved nhưng chưa nhận tiền | Payment | Beneficiary CASA status, payment instruction, attempt/reference/result | Không đánh Paid chỉ vì file đã gửi |
| Payment result `unknown` hoặc thiếu | Reconciliation | Request reference, downstream response, account transaction, retry history | Không retry mù vì có thể double credit |
| Product bị hủy sau payout | Reversal | Product reversal time/reason, campaign clawback rule, payment history | Không tự thu hồi nếu chưa có decision/policy |
| CASA counter lệch BI | Source-of-truth | Dummy campaign counter, onboarding data, BI extract, payout list | Không chọn counter làm nguồn cuối theo thói quen |
| Affiliate code bị leak | Partner/channel | Batch/prefix mapping, usage spike, contributor/channel, fraud signal | Không chuyển attribution hàng loạt nếu chưa điều tra |

## Evidence pack tối thiểu khi escalation

- Campaign ID/name và T&C version.
- Referrer/affiliate, referee và masked identifier phù hợp quyền truy cập.
- Referral code/link, attempt ID và thời điểm ghi nhận.
- Product/order reference, event type/time và trạng thái product.
- Eligibility result/reason và dữ liệu retention/history liên quan.
- Reward amount, cap/budget decision và approval.
- Payment attempt/reference/result.
- Timeline một dòng, nêu rõ event time và processing time nếu khác nhau.

## Cách ghi nhận khi chưa có recovery SOP

Ghi bốn nội dung: **triệu chứng**, **checkpoint cuối có evidence**, **dữ liệu còn thiếu**, **owner cần quyết định**. Không dùng các từ `fixed`, `rejected`, `paid` khi chưa có record chứng minh.

<!-- TBD: Xác nhận retry, manual adjustment, reversal và escalation SLA cho từng chặng. OQ-06 -->

**Liên quan:** [Phân biệt các mốc trạng thái](./phan-biet-cac-moc-trang-thai.md) · [Lần theo đối soát và chi thưởng](./lan-theo-doi-soat-va-chi-thuong.md) · [Chuẩn bị câu hỏi stakeholder](./chuan-bi-cau-hoi-stakeholder.md)

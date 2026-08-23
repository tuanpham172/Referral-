# Phân biệt các mốc từ ghi nhận đến trả thưởng

> Trang này giúp bạn tránh từ “SUCCESS” bị dùng cho nhiều nghĩa khác nhau giữa Product, MKT, Ops và Finance.

**Khi dùng:** thiết kế tracking, notification, dashboard, API/event contract hoặc xử lý complaint.

**Phạm vi:** lifecycle logic phục vụ phân tích. `ReferralCase` và các state chi tiết chưa phải canonical entity/status của hệ thống production.

**Nguồn và giới hạn:** `✅` current flow có attempt và successful; `🔵` lifecycle chi tiết tổng hợp từ product rules; `🟡` reward/payment state là capability đề xuất hoặc bước thủ công chưa chuẩn hóa.

![Vòng đời referral và checkpoint theo sản phẩm](images/referral-lifecycle-product-rules.png)

## Năm cổng nghiệp vụ chính

| Cổng | Câu hỏi cần trả lời | Evidence điển hình |
|---|---|---|
| 1. Captured | Link/code có hợp lệ và đã tạo attempt chưa? | Referral ID, code/link, campaign, timestamp |
| 2. Conversion | Product đã hoàn tất mốc nào? | Product/order reference, event type/time |
| 3. Eligibility | Case có thỏa toàn bộ rule và retention không? | Rule result, customer history, amount/config, query/event |
| 4. Reward | Được thưởng bao nhiêu và ngân sách/cap còn không? | Scheme/tier, reward amount, budget decision |
| 5. Payment | Tiền đã vào CASA chưa? | Payment attempt/reference/result |

Một case chỉ nên đi tiếp khi cổng trước có evidence. Ví dụ TD mở thành công nhưng chưa giữ đủ 30 ngày thì dừng ở conversion/retention pending; Credit Card mở thẻ thành công nhưng giao dịch referee chưa đạt thì referral reward và referee benefit đi hai nhánh khác nhau.

## Lifecycle logic dùng để phân tích

```text
Captured
  → Conversion Pending
  → Conversion Success
  → Eligibility Pending / Pending Verification
  → Eligible / Ineligible
  → Reward Calculated
  → Reward Reserved / Budget Unavailable
  → Payment Processing
  → Paid / Payment Failed
  → Reversed (nếu có quyết định thu hồi)
```

Các terminal khác gồm Expired và Cancelled. “Pending Verification” cần dùng khi chờ retention, thiếu event hoặc thiếu dữ liệu; không nên ép thành Fail ngay.

## Ba lớp status không được trộn

| Lớp | Ví dụ | Owner gần nhất |
|---|---|---|
| Product | Application started, approved, opened, disbursed, terminated | Product/DOP |
| Referral/Eligibility | Captured, conversion received, pending rule, eligible, ineligible | Referral/BI/Ops tùy AS-IS/TO-BE |
| Reward/Payment | Calculated, approved, processing, paid, failed, reversed | MKT/Ops/Accounting/Payment |

Customer-facing tracker có thể gom cho dễ hiểu, nhưng backend/audit cần giữ ba lớp để giải thích nguyên nhân và retry đúng chặng.

## Cách map current và proposed state

| Từ trong nguồn | Cách hiểu an toàn |
|---|---|
| Current `referral attempt` | Captured; chưa chứng minh product conversion |
| Current `successful referral` | Product đã báo mốc thành công hiện hành; chưa chứng minh reward đã paid |
| BRD CL “giới thiệu thành công” | Giải ngân + first-time borrower theo mô tả; cần chốt active-loan/budget timing |
| Proposed `Enrollment COMPLETED` | Quest validation đã hoàn tất; còn Reward Ledger/approval/disbursement |
| `APPROVED` trong Reward Ledger | Nghĩa vụ được duyệt; chưa phải DISBURSED |

## Các transition không nên cho đi tắt

- `Ineligible` không đi thẳng đến `Paid`; phải có re-evaluation/override có audit.
- `PaymentFailed` không đi thẳng đến `Paid`; cần một payment attempt mới.
- `Paid` không quay về `Eligible`; correction cần reversal/adjustment flow.
- `Expired` không tự nhận late conversion nếu chưa có policy reactivation.
- `RewardCalculated` không nên tạo payment nếu budget/cap chưa được quyết định.

## Status hiển thị cho khách cần nói đúng cam kết

| Internal state | Wording gợi ý về mặt ý nghĩa | Không nên nói |
|---|---|---|
| Captured | Đã ghi nhận mã giới thiệu | Giới thiệu thành công |
| Conversion received | Người được giới thiệu đã hoàn tất bước sản phẩm | Bạn chắc chắn nhận thưởng |
| Pending verification | Đang kiểm tra điều kiện chương trình | Bị từ chối |
| Eligible/approved | Đã đủ điều kiện nhận thưởng | Đã nhận tiền |
| Payment processing | Đang chi thưởng | Đã chi thành công |
| Paid | Tiền thưởng đã được chuyển | Không có payment reference |

Wording cuối cùng cần Product/Legal/Ops xác nhận; bảng trên chỉ làm rõ semantics.

**Liên quan:** [Tutorial TD](./theo-doi-referral-td.md) · [So sánh rule các sản phẩm](./so-sanh-quy-tac-san-pham.md) · [Khoanh vùng tình huống bất thường](./khoanh-vung-tinh-huong-bat-thuong.md)

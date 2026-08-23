# Hiểu Referral Platform 2026 được đề xuất

> Trang này giúp bạn đọc platform vision như một mô hình nghiệp vụ đề xuất, không nhầm thành hiện trạng đã triển khai.

**Khi dùng:** thảo luận target architecture nghiệp vụ, event contract, attribution, reward ledger hoặc migration.

**Phạm vi:** PRD Referral Platform 2026 version 0.1, trạng thái **To kickoff**; TD là pilot, CC/CL tiếp tục legacy cho đến khi sẵn sàng migrate.

**Nguồn và giới hạn:** `🟡` toàn bộ trang là proposed target trừ khi có ghi current; operator portal và auto-disbursement chưa được xác nhận là phase đầu.

![Referral Platform đề xuất](images/referral-to-be-workflow.png)

## Mô hình domain được đề xuất

```text
Campaign
├── Quest
│   ├── Validation Rule
│   ├── Referee Benefit
│   └── Referrer Reward Scheme
├── Lead
│   └── Quest Enrollment
│       ├── Referral Promo Code
│       ├── Product Order
│       ├── Quest Events
│       └── Reward Ledger
```

## Vai trò của từng entity

| Entity | Trả lời câu hỏi |
|---|---|
| Campaign | Chương trình nào đang chạy, cho ai, trong thời gian/ngân sách nào? |
| Lead | Ai đã mời referee và referral source nào đang active? |
| Quest | Referee cần hoàn thành hành trình sản phẩm nào và nhận giá trị gì? |
| Enrollment | Referee đã chọn quest nào; referrer nào được snapshot cho quest đó? |
| Event | Product đã phát sinh hành vi/trạng thái nào, lúc nào, cho order nào? |
| Validation | Event và product state có thỏa immediate/time-based rule không? |
| Reward Ledger | Nghĩa vụ trả thưởng nào đã được tạo, duyệt, chi hoặc từ chối? |

## End-to-end flow đề xuất

1. MKT/dev cấu hình Campaign, Quest, rule, reward và budget.
2. Referrer chia sẻ link/code.
3. Referee click/nhập code để Lead được confirm.
4. Referee chọn Quest và enroll.
5. Platform snapshot referrer attribution cho Enrollment.
6. Platform sinh promo code riêng cho enrollment.
7. CTA đưa promo code sang Product Order.
8. Product phát Quest Event kèm order/product metadata.
9. Platform deduplicate và evaluate rule.
10. Enrollment thành Completed, Failed hoặc Expired.
11. Platform tạo Reward Ledger obligation.
12. MKT approve/reject theo policy.
13. Downstream disburse reward.
14. Referrer/referee nhận notification và xem status.

## Last-touch và attribution lock

Một referee có thể được nhiều người mời. Proposed rule cho phép lead confirmed mới nhất trở thành last-touch để auto-fill, nhưng attribution được khóa theo từng Quest Enrollment:

```text
TD enroll với Referrer A → TD giữ A
Sau đó click link Referrer B
CC enroll với Referrer B → CC giữ B
TD cũ không đổi
```

Referee có thể sửa code trước khi confirm enrollment. Sau confirm, code/referrer bị khóa cho quest đó. Đây là to-be rule, không áp ngược vào legacy record nếu chưa có migration rule.

## Immediate và time-based validation

**Immediate:** event đủ điều kiện đến là quest hoàn tất, ví dụ disbursement nếu không có retention.

**Time-based:** product mở thành công, enrollment chờ N ngày, theo dõi cancel/terminate, rồi query trạng thái ngày N+1 trước khi kết luận.

Time-based flow phải chốt event time, boundary ngày, late event, query retry, reopen và reversal. TD pilot là nơi các câu hỏi này trở nên cụ thể nhất.

## Reward Ledger và budget

Reward Ledger được đề xuất là append-only obligation:

```text
PENDING → APPROVED → DISBURSED
        └→ REJECTED
```

Mỗi record cần truy được về enrollment, campaign, beneficiary, amount, approver, payment reference và lý do fail/reject. Tuy nhiên PRD còn mô tả budget tăng/deduct ở hai thời điểm khác nhau và chưa có reserve mechanism rõ; đây là rủi ro trước auto-payout.

## Những gì chưa nên hứa

- Marketing có Portal self-service đầy đủ ngay phase foundation.
- B2C Affiliate được migrate vào model mới.
- Platform trực tiếp chi tiền thay vì chỉ phát reward instruction.
- Retry, reversal, manual adjustment và reconciliation đã có design hoàn chỉnh.
- Legacy CC/CL/CASA sẽ sunset cùng lúc với TD pilot.

<!-- TBD: Chốt phase scope, operator portal, disbursement boundary và migration roadmap. OQ-09 -->

**Liên quan:** [Nhận diện hệ thống và owner](./nhan-dien-he-thong-va-owner.md) · [Đặt AS-IS, BRD và vision cạnh nhau](./dat-as-is-brd-vision-canh-nhau.md) · [Chuẩn bị câu hỏi stakeholder](./chuan-bi-cau-hoi-stakeholder.md)

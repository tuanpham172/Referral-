# Đặt AS-IS, BRD Cash Loan và platform vision cạnh nhau

> Trang này giúp bạn biết một phát biểu đang nói về hệ thống live, nhu cầu gần hạn hay target platform dài hạn.

**Khi dùng:** review scope, roadmap, dependency hoặc tránh meeting “nói cùng một từ nhưng khác phase”.

**Phạm vi:** ba lớp tài liệu độc lập; bảng không khẳng định tất cả BRD Cash Loan sẽ được xây trực tiếp trên Platform 2026.

**Nguồn và giới hạn:** `✅` AS-IS/BRD facts; `🟡` mapping sang target capability và migration cần stakeholder quyết định.

## So sánh ba lớp

| Chủ đề | AS-IS hiện tại | BRD Cash Loan | Platform vision 2026 |
|---|---|---|---|
| Campaign | Portal hiện có campaign/code; rule/payout còn ngoài service | MKT setup CL linh hoạt trên Portal | Campaign/Quest configuration product-agnostic; phase đầu có thể do dev config |
| Discovery | Entry point phân mảnh; CL chưa có trong Săn thưởng theo BRD | Đưa CL vào Săn thưởng/Mời bạn bè | Referrer Hub và Referee Hub trong vision |
| Attribution | Link/code pattern khác nhau theo product | Hỗ trợ SĐT hoặc referral link riêng CL | Lead last-touch, code edit trước enroll, lock theo Quest |
| Product integration | CASA ad hoc; CC/TD callback; CL register + mark success | Cần CL event/status cho tracking và auto-payout | Event contract chuẩn có idempotency/order metadata |
| Eligibility | BI/export/manual join nhiều nguồn | Tự động kiểm campaign, new borrower và budget | Validation immediate/time-based theo Quest |
| Reward | Amount config nhưng không auto distribute | Auto-payout vào CASA và update status | Reward Ledger obligation + approval/disbursement boundary |
| Tracking | Người giới thiệu khó biết tiến độ/ngày trả | Notification, status, amount, remind CTA | Progress/history cho cả Referrer/Referee Hub |
| Affiliate B2C | Current service hỗ trợ batch code/link | BRD title nhắc Affiliate nhưng nội dung là CL referral | B2C Affiliate không rõ/ngoài scope PRD mới |
| Operations | Filter, export, double-check, hồ sơ và payout manual | Giảm workload bằng automation | Portal/approval/reconciliation chưa đầy đủ trong phase đầu |

## Map pain point sang capability

| Pain point | Yêu cầu gần hạn | Capability nền tảng có thể tái dùng | Điều phải confirm |
|---|---|---|---|
| CL không có entry point | Săn thưởng/landing page | Campaign discovery, Quest visibility | Làm riêng CL hay dùng Hub chung? |
| Chỉ có phone code | Customized referral link | Lead/promo code/attribution | Code + link resolve conflict thế nào? |
| Không thấy status | Notification/tracker | Enrollment + Reward Ledger status | Customer-safe status và SLA nào? |
| Manual eligibility | Rule automation | Validation/Event engine | Rule owner và source product nào? |
| Manual payout | Auto credit CASA | Reward Ledger + payment integration | Reserve, approve, retry, reversal? |

## Các tension cần đưa ra bàn

### Portal ngay hay Portal defer?

BRD Cash Loan ưu tiên MKT self-service. PRD platform foundation lại dự kiến operator portal có thể defer và campaign do dev cấu hình. Phải chọn phase hoặc xác định Portal CL là interim solution.

### Auto-payout ngay hay chỉ Reward Ledger?

BRD muốn credit CASA và update status. Platform vision mô tả ledger/approval nhưng boundary disbursement còn mở. Phải chốt target đến `instruction sent` hay đến `CASA credited`.

### CL requirement hay product-agnostic rule?

New borrower/active-loan là rule riêng CL; campaign, attribution, budget và payout là capability dùng chung. Tách hai lớp giúp tránh hardcode rule CL vào core platform.

### B2C Affiliate có còn trong scope?

Current service hỗ trợ B2C, nhưng platform PRD mới tập trung referral/quest và không rõ Affiliate commercial flow. Nếu tên dự án vẫn là Referral/Affiliation, cần quyết định explicitly include, defer hay giữ legacy.

## Cách dùng bảng này trong meeting

Với mỗi yêu cầu, hỏi bốn câu:

1. Đây là **đang có**, **muốn làm cho CL**, hay **target platform**?
2. Phase/release nào chịu trách nhiệm?
3. Interim và target có dùng cùng entity/event/status không?
4. Khi migrate, source of truth chuyển vào lúc nào và chống double processing ra sao?

Nếu chưa trả lời được, ghi thành decision/open question thay vì ghép ba lớp thành một flow giả định.

**Liên quan:** [Đọc năm đề xuất BRD](./doc-nam-de-xuat-brd-cash-loan.md) · [Hiểu Platform 2026](./hieu-referral-platform-2026.md) · [Chuẩn bị câu hỏi stakeholder](./chuan-bi-cau-hoi-stakeholder.md)

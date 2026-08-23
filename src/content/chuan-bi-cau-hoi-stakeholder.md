# Chuẩn bị câu hỏi xác nhận stakeholder

> Trang này giúp bạn biến các sơ đồ thành agenda xác nhận có thứ tự, thay vì hỏi rời rạc theo từng màn hình.

**Khi dùng:** trước buổi meeting với MKT, Product, Ops, BI/Data, Engineering, Finance/Accounting và Legal.

**Trước khi bắt đầu:** gửi bốn sơ đồ hoặc mở cẩm nang; yêu cầu stakeholder xác nhận rõ đang nói AS-IS, BRD Cash Loan hay Platform 2026.

**Nguồn và giới hạn:** câu hỏi được rút từ gap/conflict trong toàn bộ nguồn. Đây là checklist discovery/refinement, chưa phải quyết định đã chốt.

## Mười hai câu bắt buộc phải có câu trả lời

1. **Scope delivery lần này là Cash Loan referral, Referral C2C dùng chung hay gồm cả Affiliate B2C?**
2. **Hệ thống nào thuộc “system integration in scope”, owner của từng hệ thống là ai?**
3. **Mốc authoritative nào tạo referral attempt và mốc nào xác nhận product conversion cho từng product?**
4. **“Giới thiệu thành công” có nghĩa là conversion, qualified, approved hay paid?**
5. **Attribution dùng link, code hay cả hai; lock khi click, nhập code, enroll hay conversion?**
6. **Nếu hai referrer mời cùng người, self-referral hoặc nhập code muộn thì xử lý thế nào?**
7. **Rule new-to-Bank/new-to-Product, amount/config, retention và active-loan lấy từ nguồn nào?**
8. **Budget được reserve/deduct/release ở mốc nào; hết budget thì đối xử với case đã hoàn tất ra sao?**
9. **Auto-payout chịu trách nhiệm đến payment instruction hay đến khi CASA credited?**
10. **Maker-checker, retry, reconciliation, reversal và manual adjustment vận hành thế nào?**
11. **Status nào hiển thị cho referrer/referee, SLA và wording từng status là gì?**
12. **TD pilot và các legacy CASA/CC/CL được cutover khi nào; chống double event/reward ra sao?**

## Đi theo thứ tự trong meeting

### Bước 1 — Chốt phạm vi và lớp tài liệu

- BRD “Affiliate Sign up & Tracking” có phải scope chính thức là Cash Loan referral không?
- Affiliate sign-up, contract, tax và commercial payout có nằm trong delivery không?
- Năm priority BRD sẽ làm cùng release hay chia phase?
- Platform 2026 là dependency bắt buộc hay target dài hạn độc lập?

**Kết quả mong đợi:** một câu scope, danh sách in/out và phase.

### Bước 2 — Walkthrough AS-IS bằng một case thật

- Campaign được tạo ở đâu và ai activate?
- Người giới thiệu lấy link/code ở đâu?
- Product ghi nhận attribution tại màn/bước nào?
- Referral ID và product reference được tạo/lưu khi nào?
- BI/Ops lấy dữ liệu từ đâu, cut-off theo event nào?
- Bộ hồ sơ đi qua ai trước khi tiền vào CASA?
- Payment result có write-back về Portal/Referral Service không?

**Kết quả mong đợi:** swimlane được xác nhận, owner và source data cho từng bước.

### Bước 3 — Chốt business semantics

- `Successful referral` trong service hiện tại được trigger bởi event nào?
- Sau mốc đó còn rule nào khiến case bị loại?
- Retention dùng event, query hay batch report?
- Rule version snapshot theo campaign hay đọc config hiện tại?
- Late/reversed product event ảnh hưởng kết quả thế nào?
- Lý do Ineligible có taxonomy dùng chung không?

**Kết quả mong đợi:** state model và rule checkpoints không còn từ mơ hồ.

### Bước 4 — Chốt attribution

- Phone code và deep link resolve về cùng một attribution record không?
- Có TTL/lookback window không?
- First-touch, last-touch hay explicit code override?
- Referee được sửa code đến mốc nào?
- Attribution lock theo user hay theo product/quest?
- Anonymous invite có được lưu trước khi referee xác nhận không?
- Consent/masking khi nhập số điện thoại và contact integration thế nào?

**Kết quả mong đợi:** một decision table cho normal, conflict, self-referral và late-code.

### Bước 5 — Chốt Portal và campaign operations

- Portal CL dùng module Affiliate Campaign hiện tại hay campaign model mới?
- Field nào immutable sau activation?
- Có draft/approval/maker-checker không?
- Ai được sửa rule, reward, budget, T&C và landing content?
- Pause/end campaign ảnh hưởng referral đang in-progress thế nào?
- Có audit/version history đủ để đối soát không?

**Kết quả mong đợi:** lifecycle campaign, role/permission và editability matrix.

### Bước 6 — Chốt reward và payment

- Reward tính ở product conversion hay sau eligibility/retention?
- Cap theo người/campaign/product được áp transactionally thế nào?
- Budget reservation có cần không?
- Approval tự động hay theo ngưỡng/maker-checker?
- Payment destination luôn là CASA hay có loại khác?
- Payment fail/unknown được retry theo khóa nào?
- Overpayment/fraud/product reversal có clawback không?
- Reconciliation frequency và owner là ai?

**Kết quả mong đợi:** boundary từ RewardCalculated đến Paid/Reversed và control owner.

### Bước 7 — Chốt trải nghiệm và đo lường

- Referrer được thấy tên/masked info nào của referee?
- Status customer-facing map với internal state ra sao?
- Notification trigger, channel và throttling thế nào?
- Landing page hết hạn/hết budget/không eligible hiển thị gì?
- Contact integration phân biệt user có/không có Cake dựa trên dữ liệu nào?
- Funnel/KPI nào là baseline và success metric cho phase này?

**Kết quả mong đợi:** screen/state inventory, notification matrix và measurement funnel.

## Cách ghi outcome sau meeting

| Nội dung | Cách ghi |
|---|---|
| Decision | Câu khẳng định, owner quyết định, ngày và phạm vi áp dụng |
| Rule | Điều kiện + data source + thời điểm evaluate + kết quả fail |
| Integration | Trigger + business data + acknowledgement + retry/reconciliation owner |
| Open question | Câu cụ thể, người trả lời, deadline và artifact bị block |
| Conflict | Hai nguồn/ý kiến, impact và quyết định cần có |
| Out of scope | Nêu rõ giữ legacy, defer phase hay giao quy trình ngoài platform |

## Dấu hiệu meeting chưa đủ để chốt

- Một người nói `successful`, người khác hiểu `paid`.
- Flow kết thúc ở “gửi file” nhưng không có payment result.
- Auto-payout được chấp nhận nhưng budget reservation/retry chưa được nói tới.
- Portal được yêu cầu self-service nhưng không có role/approval/audit.
- Migration chỉ ghi “tích hợp dần” mà không có source-of-truth/cutover rule.
- B2C Affiliate vẫn nằm trong tên dự án nhưng không ai nhận ownership.

**Liên quan:** [Đặt AS-IS, BRD và vision cạnh nhau](./dat-as-is-brd-vision-canh-nhau.md) · [Đọc năm đề xuất BRD](./doc-nam-de-xuat-brd-cash-loan.md) · [FAQ, thuật ngữ và nguồn](./faq-thuat-ngu-va-nguon.md)

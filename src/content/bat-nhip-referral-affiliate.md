# Bắt nhịp Referral/Affiliate trong 10 phút

> Trang này giúp bạn có một mental model đủ dùng trước khi đi vào từng sơ đồ và từng sản phẩm.

**Khi dùng:** đọc đầu tiên hoặc đọc lại trước buổi xác nhận yêu cầu.

**Phạm vi:** phân biệt Referral C2C, Affiliate B2C, hệ thống hiện tại và platform vision 2026.

**Nguồn và giới hạn:** `✅` tổng hợp từ Referral Service/Integration/Portal documents; `🟡` platform 2026 vẫn là đề xuất **To kickoff**, không phải production flow.

## Một câu chốt

Referral/Affiliate không chỉ là sinh một mã giới thiệu. Đây là chuỗi nghiệp vụ nối **nguồn giới thiệu**, **hành trình mở sản phẩm**, **điều kiện đủ thưởng**, **ngân sách** và **chi trả** thành một hồ sơ có thể giải thích được.

```text
Campaign
  → link/code và attribution
  → referral attempt
  → product conversion
  → kiểm tra eligibility/retention
  → tính và phê duyệt reward
  → payout
  → tracking/reconciliation
```

## Referral và Affiliate khác nhau ở đâu?

| Góc nhìn | Referral C2C | Affiliate B2C |
|---|---|---|
| Người tạo nguồn | Khách hàng Cake hiện hữu | Đối tác, publisher, KOL/KOC hoặc contributor |
| Cách phân phối | Chia sẻ cho người quen | Phân phối theo channel với volume lớn |
| Link/code | Thường cá nhân hóa theo referrer | Thường sinh theo batch, có partner/prefix/contributor |
| Cách trả | Reward theo referral đủ điều kiện | Commission theo thỏa thuận thương mại |
| Rủi ro nổi bật | Tranh chấp attribution, mất niềm tin | Legal, fraud, publisher quality, thuế và hợp đồng |

Điểm chung là Cake chỉ nên tạo nghĩa vụ trả thưởng khi người được giới thiệu đạt điều kiện đã công bố. Khác biệt lớn nằm ở **ai được trả**, **cách quản lý nguồn traffic** và **quy trình thương mại**.

## Bốn lớp phải tách khi đọc tài liệu

### 1. Campaign và nguồn giới thiệu

Campaign xác định sản phẩm, thời gian, đối tượng, limit, reward và T&C. Link/code dùng để biết referral đến từ ai và thuộc chương trình nào.

### 2. Product conversion

Mỗi sản phẩm có mốc conversion khác nhau: CASA mở tài khoản, Credit Card mở thẻ, TD mở khoản tiền gửi, Consumer Loan giải ngân.

### 3. Reward qualification

Conversion chưa chắc đủ thưởng. Campaign có thể yêu cầu new-to-product, số tiền tối thiểu, tenor, giao dịch hợp lệ hoặc duy trì sản phẩm trong một khoảng thời gian.

### 4. Payout và reconciliation

Người đủ điều kiện vẫn cần đi qua budget, phê duyệt và chi trả. Hệ thống hiện tại chủ yếu cung cấp dữ liệu; Marketing/Ops/Accounting còn xử lý nhiều bước thủ công.

## Hệ thống hiện tại đang làm gì?

`✅ cake-challenge-referral` hiện hỗ trợ:

- Campaign C2C Referral và B2C Affiliate.
- Referral code/link, bao gồm batch code cho Affiliate.
- Ghi nhận referral attempt.
- Nhận xác nhận product đã hoàn tất và đánh dấu successful referral.
- Portal để cấu hình campaign/code và xuất dữ liệu.

Điểm chưa được hệ thống hiện tại sở hữu xuyên suốt là rule qualification dùng chung, reward obligation, ngân sách, payment status và reconciliation. Vì vậy `Successful` trong service không mặc nhiên đồng nghĩa `Paid`.

## Nhu cầu được đề xuất là gì?

Có hai lớp đề xuất cần đọc riêng:

1. **BRD Cash Loan:** bổ sung chương trình vào Săn thưởng, Portal setup, tracking/notification, auto-payout và landing page.
2. **Referral Platform 2026:** mô hình product-agnostic gồm Campaign, Lead, Quest, Enrollment, Event, Validation và Reward Ledger.

BRD Cash Loan là nhu cầu gần với một sản phẩm; platform vision là kiến trúc nghiệp vụ dài hạn. Hai lớp có thể hỗ trợ nhau nhưng chưa chứng minh sẽ được delivery trong cùng một phase.

## Năm câu phải trả lời được cho mọi workflow

1. Ai là referrer/affiliate và ai là referee?
2. Link/code được ghi nhận và khóa attribution khi nào?
3. Product event nào chứng minh conversion?
4. Điều kiện nào biến conversion thành qualified reward?
5. Ai phê duyệt, trả tiền và xử lý sai lệch?

Nếu một tài liệu chỉ trả lời được câu 1–3, đó chưa phải end-to-end reward workflow.

**Liên quan:** [Theo dõi một referral TD](./theo-doi-referral-td.md) · [Nhận diện hệ thống và owner](./nhan-dien-he-thong-va-owner.md) · [Đặt AS-IS và TO-BE cạnh nhau](./dat-as-is-brd-vision-canh-nhau.md)

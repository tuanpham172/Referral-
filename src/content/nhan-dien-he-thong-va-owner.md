# Nhận diện các hệ thống và bên sở hữu từng chặng

> Trang này giúp bạn biết dữ liệu đi qua đâu và không quy nhầm trách nhiệm cho Referral Service.

**Khi dùng:** trước khi hỏi integration scope, owner hoặc nguyên nhân một referral bị treo.

**Phạm vi:** system context hiện tại và các capability được đề xuất.

**Nguồn và giới hạn:** `✅` current-service boundary; `🔵` owner table là cách đọc tổng hợp; `🟡` owner chính thức, maker-checker và integration contract vẫn cần xác nhận.

![Bức tranh hệ thống Referral và Affiliate](images/referral-system-context.png)

## Cách đọc sơ đồ

Đọc từ trái sang phải và từ trên xuống:

1. MKT/Product/Ops cấu hình campaign trên Growth Portal.
2. Người giới thiệu hoặc Affiliate lấy link/code và chia sẻ.
3. Người được giới thiệu thực hiện hành trình ở hệ thống sản phẩm.
4. Referral domain ghi nhận attempt và conversion signal.
5. BI/MKT/Ops kiểm tra dữ liệu, sau đó Accounting/Payment chi thưởng vào CASA.

Đường liền mô tả những gì có bằng chứng ở current state. Đường/chú thích đề xuất thể hiện năng lực BRD hoặc platform vision, không phải capability đã live.

## Trách nhiệm theo từng khối

| Khối | Trách nhiệm hiện tại có bằng chứng | Điều không nên mặc định |
|---|---|---|
| Growth Portal | Tạo/sửa campaign, sinh code/link, theo dõi usage, export | Không chứng minh có maker-checker hoặc payout automation |
| Referral Service | Validate code, tạo attempt, nhận product reference, đánh dấu successful | Không phải source of truth chắc chắn cho eligibility cuối và Paid |
| App/Săn thưởng | Hiển thị/join/chia sẻ campaign ở một số flow | Không phải mọi product đều có entry point/tracker giống nhau |
| CASA/Onboarding | Nhận code và xử lý referral ad hoc trong onboarding | Dummy counter không mặc nhiên là payout source |
| Credit Card/DOP | Nhận attribution, mở thẻ và báo mốc product | Benefit giao dịch của referee có thể cần rule riêng sau mở thẻ |
| TD | Mở TD, cung cấp amount/tenor/status/retention signal | Referral Service không tự suy ra retention nếu product không cung cấp dữ liệu |
| Cashloan | Register referral, giải ngân và mark successful | “Disbursed” chưa chắc là payout-eligible nếu còn active-loan/history check |
| BI/MKT/Ops | Filter, export, double-check, lập danh sách/bộ hồ sơ | Quy trình chi tiết và owner khác nhau giữa campaign có thể chưa thống nhất |
| Accounting/Payment | Thực hiện chi vào tài khoản CASA | Retry, reversal, maker-checker và reconciliation chưa được nguồn mô tả đủ |

## Current domain và target domain khác nhau

**Current Referral Service** tập trung vào campaign, code/link, attempt và successful referral.

**Target Referral Platform** được đề xuất sở hữu thêm:

- Lead và attribution.
- Quest/Enrollment/Event.
- Eligibility và time-based validation.
- Reward Ledger, budget và payout status.
- Tracking cho referrer/referee.

Sự khác biệt này giải thích vì sao một dashboard hiện tại có thể cho biết “đã giới thiệu thành công” nhưng vẫn cần file đối soát khác để kết luận “được trả bao nhiêu và đã trả chưa”.

## Ba ranh giới cần chốt trong meeting

1. **Product boundary:** product gửi event/data nào và chịu trách nhiệm rule nào?
2. **Referral boundary:** platform chỉ ghi nhận hay cũng quyết định eligibility/budget/reward?
3. **Payment boundary:** platform phát instruction hay chịu trách nhiệm đến trạng thái tiền vào tài khoản?

Nếu ba ranh giới này chưa rõ, integration scope và owner của lỗi sẽ tiếp tục mơ hồ.

**Liên quan:** [Theo dõi xương sống C2C AS-IS](./theo-doi-xuong-song-c2c-as-is.md) · [Hiểu Referral Platform 2026](./hieu-referral-platform-2026.md) · [Chuẩn bị câu hỏi stakeholder](./chuan-bi-cau-hoi-stakeholder.md)

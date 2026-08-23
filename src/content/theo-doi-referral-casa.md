# Theo dõi referral CASA trong onboarding

> Trang này giúp bạn hiểu vì sao CASA trông giống referral “mở tài khoản” nhưng integration và nguồn đối soát có thể khác các sản phẩm còn lại.

**Khi dùng:** khi phân tích entry point onboarding, referral code dạng số điện thoại hoặc dashboard counter CASA.

**Trước khi bắt đầu:** xác định T&C của đúng campaign; CASA có nhiều scheme theo thời kỳ với điều kiện giao dịch/số dư khác nhau.

**Nguồn và giới hạn:** `✅` current service mô tả CASA là integration ad hoc với dummy campaign/counter; `🟡` các qualifying action bên dưới là pattern trong scheme inventory, không phải rule cố định của mọi campaign.

## Các bước

1. **Chia sẻ link/mã mở Cake.**
   Người giới thiệu chia sẻ link và mã giới thiệu, thường là số điện thoại đăng ký Cake.

   *Kết quả:* người được giới thiệu có nguồn tải app/onboarding và mã để nhập.

2. **Bắt đầu onboarding CASA.**
   Người được giới thiệu tải/mở app, nhập mã trong luồng đăng ký và hoàn tất các bước định danh theo campaign.

   *Kết quả:* onboarding biết referrer và ghi nhận attempt theo logic CASA hiện hữu.

3. **Mở gói dịch vụ/tài khoản thành công.**
   Product hoàn tất eKYC và mở tài khoản.

   *Kết quả:* có conversion CASA; chưa chắc đủ reward nếu campaign yêu cầu hành vi sau mở.

4. **Hoàn thành qualifying action.**
   Tùy campaign, scheme inventory ghi nhận các pattern như giao dịch thanh toán/nạp tiền, đầu tư quỹ, duy trì số dư bình quân hoặc mở TD đạt ngưỡng.

   *Kết quả:* BI/Product có dữ liệu để đánh giá reward eligibility.

5. **Đối soát counter và source data.**
   Referral Service có thể dùng dummy campaign/counter để hiển thị hoặc đếm, trong khi eligibility/payout dựa trên nguồn dữ liệu khác.

   *Kết quả:* số liệu dashboard phải được đối chiếu trước khi dùng làm danh sách chi.

6. **Chi thưởng theo từng đợt.**
   MKT/Ops/Accounting xử lý reward theo campaign và dữ liệu đối soát.

   *Kết quả:* payment record cần được liên kết lại với referral case nếu muốn có tracking end-to-end.

## Vì sao dummy counter là điểm rủi ro?

Counter có thể trả lời “đã ghi nhận bao nhiêu referral” nhưng không nhất thiết trả lời:

- Referee có thực sự là khách hàng mới không?
- Có hoàn tất qualifying action trong đúng thời hạn không?
- Giao dịch có bị hủy/reverse không?
- Người giới thiệu có vượt cap không?
- Reward đã được approved hay paid chưa?

Nếu dùng counter làm payout source mà không xác nhận semantics, số liệu có thể drift so với BI hoặc Product.

## Các rule phải hỏi theo campaign

| Nhóm | Cần xác nhận |
|---|---|
| Attribution | Bắt buộc click đúng link, nhập đúng code hay cần cả hai? Có lookback window không? |
| Identity | New-to-Bank được xác định theo CIF, số điện thoại hay trạng thái account? |
| Onboarding | eKYC/NFC nào là bắt buộc; reopen/reactivate có được tính không? |
| Qualifying action | Loại giao dịch, amount, thời hạn, reversal và số dư bình quân tính thế nào? |
| Reward | Trả cho referrer, referee hay cả hai; limit và budget ở đâu? |
| Source of truth | Onboarding, BI, Referral counter hay payment record là nguồn cuối cho từng mốc? |

<!-- TBD: Xác nhận campaign CASA hiện hành và nguồn payout chính thức; không dùng historical scheme làm default. OQ-03 -->

**Liên quan:** [Phân biệt các mốc trạng thái](./phan-biet-cac-moc-trang-thai.md) · [So sánh rule các sản phẩm](./so-sanh-quy-tac-san-pham.md) · [Lần theo đối soát và chi thưởng](./lan-theo-doi-soat-va-chi-thuong.md)

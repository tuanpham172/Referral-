# Theo dõi xương sống C2C AS-IS và điểm tách theo sản phẩm

> Trang này giúp bạn lần một referral C2C qua các bên, đồng thời nhận ra bước nào không giống nhau giữa CASA, CC/TD và Cashloan.

**Khi dùng:** walkthrough hiện trạng với MKT, Product, Engineering, BI/Ops và Accounting.

**Trước khi bắt đầu:** chọn một campaign/product cụ thể và xác định T&C áp dụng; không dùng một rule campaign để đại diện cho toàn platform.

**Nguồn và giới hạn:** `✅` current C2C backbone và integration patterns; `🟡` không có một status/timestamp thống nhất tuyệt đối cho mọi product.

![Quy trình Referral và Affiliate hiện tại](images/referral-as-is-workflow.png)

## Các bước

1. **Cấu hình campaign.**
   MKT/Product/Ops thiết lập Product Type, Target C2C, thời gian, limit, amount và T&C trên Portal.

   *Kết quả:* có campaign active để người giới thiệu tham gia.

2. **Cho người giới thiệu join campaign.**
   Người giới thiệu mở Săn thưởng/Mời bạn bè, xem điều kiện và nhận link/code.

   *Kết quả:* link/code có thể truy về người giới thiệu và campaign.

3. **Ghi nhận attribution trong product flow.**
   Người được giới thiệu click link hoặc nhập code khi mở sản phẩm.

   *Kết quả:* Referral Service validate và tạo referral attempt hoặc product ghi nhận theo pattern riêng.

4. **Hoàn thành product conversion.**
   Người được giới thiệu mở tài khoản/thẻ/TD hoặc được giải ngân.

   *Kết quả:* product gửi `referral_id` và product reference để mark successful, hoặc cập nhật counter theo integration hiện có.

5. **Kiểm tra điều kiện campaign.**
   BI/MKT/Ops đối chiếu newness, amount, tenor, transaction, retention, campaign window, limit và ngân sách.

   *Kết quả:* danh sách đủ điều kiện và không đủ điều kiện có lý do.

6. **Tính reward và lập hồ sơ.**
   Đơn giá hoặc tier được áp vào số referral đủ điều kiện, sau đó double-check và gửi bộ hồ sơ chi thưởng.

   *Kết quả:* danh sách người nhận và số tiền cần trả.

7. **Chi thưởng và cập nhật kết quả.**
   Accounting/Payment chuyển tiền vào CASA theo từng đợt.

   *Kết quả mong đợi:* có payment reference và trạng thái cuối; cách write-back hiện chưa được mô tả thống nhất.

## Điểm tách theo sản phẩm

| Pattern | Product | Điểm khác biệt |
|---|---|---|
| Ad hoc onboarding | CASA | Referral logic nằm trong onboarding; dùng dummy campaign/counter để hiển thị hoặc đếm |
| Attempt rồi callback | Credit Card, TD | Product validate/register attempt, sau đó báo hoàn tất bằng product event/reference |
| Register rồi mark successful | Cashloan | Product gọi hai hành động đồng bộ, nhưng còn rule first-time borrower và active-loan ở khâu eligibility |

Xương sống giống nhau ở attribution, conversion và payout. Phần khác nhau nằm ở **entry point**, **event authoritative**, **rule dữ liệu** và **thời điểm đủ thưởng**.

## Bộ dữ liệu tối thiểu để trace một case

| Chặng | Cần tìm |
|---|---|
| Campaign | Campaign ID/name, product, start/end, status, limit, T&C version |
| Attribution | Referrer/affiliate, code/link, click/input time, campaign context |
| Attempt | Referral ID, referee identity, created time, validation outcome |
| Product | Product/order reference, conversion event/time, amount/config/status |
| Eligibility | Rule result, reason, retention/query evidence, reviewer |
| Reward | Scheme/tier, amount, cap, budget decision, approval |
| Payment | Beneficiary CASA, payment reference, status, failure/reversal reason |

Thiếu một chặng sẽ làm complaint khó giải thích hoặc tạo nguy cơ double reward.

**Xử lý khi lệch:** chưa tự sửa dữ liệu. Trước hết dùng [trang khoanh vùng tình huống bất thường](./khoanh-vung-tinh-huong-bat-thuong.md) để xác định case đang dừng ở attribution, product, eligibility hay payment.

**Liên quan:** [Nhận diện hệ thống và owner](./nhan-dien-he-thong-va-owner.md) · [Lần theo đối soát và chi thưởng](./lan-theo-doi-soat-va-chi-thuong.md) · [Phân biệt các mốc trạng thái](./phan-biet-cac-moc-trang-thai.md)

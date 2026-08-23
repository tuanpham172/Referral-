# Theo dõi Affiliate B2C từ batch code đến payout thương mại

> Trang này giúp bạn hiểu nhánh Affiliate B2C đang có trong service hiện tại và không trộn commission của Affiliate với voucher của người được giới thiệu.

**Khi dùng:** khi scope hoặc tài liệu nhắc “Referral/Affiliation”, partner, publisher, contributor hoặc batch code.

**Trước khi bắt đầu:** xác định partner và thỏa thuận thương mại áp dụng; nguồn hiện có chưa mô tả đầy đủ affiliate sign-up/contract/tax onboarding.

**Nguồn và giới hạn:** `✅` current B2C campaign/code flow; `🟡` commercial onboarding, legal/tax và payout SLA chưa đủ nguồn. PRD Platform 2026 mới nhất không bao phủ đầy đủ B2C Affiliate.

## Các bước

1. **Tạo campaign B2C.**
   Admin chọn Product Type, Campaign Target B2C, Partner Name, thời gian, limit, amount per approved onboarding và T&C.

   *Kết quả:* campaign có scope thương mại gắn với partner.

2. **Nạp benefit cho referee nếu có.**
   Admin có thể upload voucher pool dùng để tặng người được giới thiệu.

   *Kết quả:* voucher inventory gắn với campaign; đây chưa phải commission của Affiliate.

3. **Sinh batch referral code/link.**
   Admin chọn số lượng code và prefix; hệ thống sinh suffix, link, limit usage và số còn lại.

   *Kết quả:* mỗi code phải trace được campaign, partner và người/channel nhận code.

4. **Export và phân phối batch.**
   Affiliate nhận danh sách, sau đó phân bổ cho contributor/publisher để chia sẻ ra channel.

   *Kết quả:* có mapping từ batch đến đơn vị chịu trách nhiệm traffic.

5. **Ghi nhận referral attempt và product conversion.**
   Referee dùng link/code trong product flow; product xác nhận mốc mở/hoàn tất tương tự backbone C2C.

   *Kết quả:* conversion có campaign, partner, contributor/code và product reference.

6. **Đối soát quality và commercial eligibility.**
   MKT/Ops kiểm tra conversion hợp lệ, duplicate/fraud, usage limit và điều kiện theo hợp đồng.

   *Kết quả:* số approved onboarding dùng để tính compensation.

7. **Thực hiện payout thương mại.**
   Affiliate được trả theo quy trình commercial/manual ngoài phần ghi nhận referral hiện tại.

   *Kết quả cần có:* payout statement/reference; cách thức cụ thể chưa được nguồn mô tả đủ.

## Ba loại giá trị không được gộp

| Loại | Người nhận | Ý nghĩa |
|---|---|---|
| Voucher pool | Referee | Benefit hỗ trợ conversion của người được giới thiệu |
| Amount per approved onboarding | Affiliate/partner | Rule tính compensation theo conversion được duyệt |
| Payout transaction | Affiliate/partner | Chứng từ tiền thực tế đã thanh toán |

Có amount trong campaign không chứng minh Affiliate đã được trả; có voucher issued cũng không chứng minh commission đã được ghi nhận.

## Điểm kiểm soát batch code

- Prefix có phân biệt partner/channel không?
- Code có limit riêng hay dùng chung campaign limit?
- Có map contributor cuối cùng hay chỉ biết Affiliate cấp trên?
- Code leak hoặc được dùng ngoài channel xử lý thế nào?
- Rotation/deactivation có ảnh hưởng attribution đã ghi nhận không?
- Export nào là source of truth khi settlement?

## Phần chưa nên tự suy diễn

Nguồn hiện có chưa đủ để viết quy trình **Affiliate sign-up**, KYC/KYB, ký hợp đồng, tax invoice, rate negotiation hoặc dispute settlement. Đây phải là câu hỏi scope, không phải bước ẩn mặc định của Referral Platform.

<!-- TBD: Xác nhận affiliate onboarding/commercial payout nằm trong hay ngoài platform. OQ-08 -->

**Liên quan:** [Bắt nhịp Referral/Affiliate](./bat-nhip-referral-affiliate.md) · [Đặt AS-IS, BRD và platform vision cạnh nhau](./dat-as-is-brd-vision-canh-nhau.md) · [Chuẩn bị câu hỏi stakeholder](./chuan-bi-cau-hoi-stakeholder.md)

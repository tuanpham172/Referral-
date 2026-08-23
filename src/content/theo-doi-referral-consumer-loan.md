# Theo dõi referral Consumer Loan đến giải ngân

> Trang này giúp bạn hiểu flow Cash Loan hiện tại trước khi đọc năm ưu tiên trong BRD.

**Khi dùng:** walkthrough AS-IS Vay Nhanh hoặc xác nhận mốc “giới thiệu thành công”.

**Trước khi bắt đầu:** dùng đúng campaign window và T&C. Ví dụ công khai “Mời bạn vay, thưởng liền tay” chạy 17/03–31/08/2025; BRD mô tả cùng pattern nghiệp vụ nhưng không phải mọi field đã được chuẩn hóa thành platform rule.

**Nguồn và giới hạn:** `✅` pasted BRD và chương trình công khai; `✅` current integration pattern register + mark successful; `🟡` owner, field contract và write-back payment chưa đầy đủ.

## Luồng Người giới thiệu

1. **Lấy mã giới thiệu.**
   Mã hiện tại là số điện thoại đăng ký Cake; BRD ghi chưa có link riêng cho Vay Nhanh.
2. **Chia sẻ mã cho người cần vay.**
3. **Chờ người được giới thiệu giải ngân.**
4. **Nhận thưởng theo đợt.**
   BRD ghi thời gian từ giới thiệu thành công đến nhận tiền là tối thiểu 10 ngày và tối đa 30 ngày nếu không có lỗi.

## Luồng Người được giới thiệu

1. **Đăng nhập trực tiếp ứng dụng Cake.**
2. **Chọn Vay Nhanh và bắt đầu đăng ký.**
3. **Nhập số điện thoại Người giới thiệu vào ô Mã ưu đãi** tại màn Đăng ký nhu cầu vay.
4. **Hoàn tất hồ sơ, được phê duyệt và giải ngân.**

Ở mốc giải ngân, Product có thể mark referral successful. Tuy nhiên khâu đối soát còn kiểm tra lịch sử vay và trạng thái khoản vay, nên chưa nên coi mốc này là `Paid`.

## Luồng hệ thống và nội bộ

1. **Register referral.**
   Cashloan gửi identity, code/campaign context để Referral Service tạo attempt.
2. **Mark successful khi giải ngân.**
   Product gửi referral/product reference sau khi khoản vay disbursed.
3. **Filter điều kiện theo đợt.**
   Kiểm tra campaign, thời gian giải ngân, code đúng, disbursement, khoản vay còn hiệu lực và lịch sử sản phẩm vay.
4. **Export và double-check.**
   Tính số lượt đủ điều kiện và số tiền hoàn.
5. **Lập hồ sơ chi thưởng.**
   Gửi Admin/đơn vị chi theo quy trình manual.

## Hai mốc “thành công” đang chồng nhau

| Mốc | Ý nghĩa | Rủi ro nếu gọi chung là SUCCESS |
|---|---|---|
| Loan disbursed | Product conversion đã xảy ra | Chưa chắc thỏa first-time borrower/active-loan tại kỳ chốt |
| Eligible at review | Đủ điều kiện đưa vào danh sách thưởng | Chưa chắc đã approved/paid |

BRD ưu tiên 3 muốn gửi notification “giới thiệu thành công” ngay khi giải ngân và thỏa first-time borrower. BRD ưu tiên 4 lại mô tả auto-payout sau khi kiểm tra campaign, attribution, newness và budget. Cần chốt status/wording để khách không hiểu notification đầu tiên là tiền đã được chi.

## Điều kiện hiện tại cần trace

- Người được giới thiệu nhập đúng mã là số điện thoại Người giới thiệu.
- Khoản Vay Nhanh được giải ngân trong thời gian campaign.
- Người được giới thiệu chưa từng ký hợp đồng thành công hoặc sử dụng Vay Nhanh, Ứng Tiền Nhanh và các sản phẩm vay thuộc phạm vi T&C.
- Khoản vay còn hiệu lực tại thời điểm đối soát/chi theo mô tả BRD.
- Tài khoản nhận thưởng CASA của Người giới thiệu đủ điều kiện nhận tiền.

**Liên quan:** [Lần theo đối soát và chi thưởng](./lan-theo-doi-soat-va-chi-thuong.md) · [Đọc năm đề xuất BRD Cash Loan](./doc-nam-de-xuat-brd-cash-loan.md) · [Phân biệt các mốc trạng thái](./phan-biet-cac-moc-trang-thai.md)

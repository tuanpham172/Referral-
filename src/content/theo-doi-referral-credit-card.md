# Theo dõi referral Credit Card qua DOP

> Trang này giúp bạn tách hai nhánh qualification trong cùng một campaign: reward của Người giới thiệu và benefit giao dịch của Người được giới thiệu.

**Khi dùng:** walkthrough Credit Card hoặc kiểm tra vì sao “mở thẻ thành công” nhưng một bên chưa được nhận ưu đãi.

**Trước khi bắt đầu:** xác định campaign/T&C; ví dụ bên dưới là chương trình Freedom 2in1 từ 01/04–30/06/2026.

**Nguồn và giới hạn:** `✅` thể lệ Credit Card Q2/2026; `✅` integration synthesis cho CC/DOP; các amount, budget và SLA là **campaign-specific**.

## Các bước

1. **Mở campaign trong Săn thưởng.**
   Người giới thiệu xem điều kiện và lấy đường dẫn đã được cá nhân hóa.

   *Kết quả:* link mang attribution của Người giới thiệu và campaign Credit Card.

2. **Chia sẻ đúng personalized link.**
   Người được giới thiệu phải bắt đầu và hoàn tất đăng ký qua link hợp lệ. Đăng ký phát sinh ngoài link không được ghi nhận theo campaign này.

   *Kết quả:* DOP/product flow có referral context để validate/register attempt.

3. **Kiểm tra new-to-card.**
   Người được giới thiệu có thể là khách hàng Cake mới hoặc khách hàng hiện hữu, nhưng chưa từng mở thành công bất kỳ thẻ tín dụng Cake nào.

   *Kết quả:* hồ sơ đủ điều kiện đối tượng hoặc bị loại có lý do.

4. **Phê duyệt và mở Freedom 2in1.**
   Hồ sơ phải được phê duyệt và mở thẻ thành công trong thời gian campaign.

   *Kết quả:* product gửi mốc conversion có product reference; referral của Người giới thiệu có thể được tính là một lượt thành công.

5. **Tính reward cho Người giới thiệu.**
   Mỗi lượt giới thiệu thành công có reward cơ bản 200.000 đồng. Hệ thống/đối soát đồng thời cập nhật số lượt để xét milestone.

   *Kết quả:* base reward và milestone progress được tách riêng.

6. **Theo dõi giao dịch đầu tiên của Người được giới thiệu.**
   Để nhận benefit riêng, Người được giới thiệu phải thực hiện giao dịch online hợp lệ đầu tiên từ 500.000 đồng trong vòng 7 ngày từ khi mở thẻ.

   *Kết quả:* benefit bằng 50% giá trị giao dịch, tối đa 200.000 đồng, nếu giao dịch không thuộc nhóm loại trừ.

7. **Chốt danh sách và chi thưởng.**
   VPBank công bố danh sách đủ điều kiện theo từng đợt và chuyển tiền vào tài khoản thanh toán Cake trong vòng 30 ngày từ ngày công bố.

   *Kết quả:* base reward, milestone reward và referee benefit có thể có payment record khác nhau.

## Hai nhánh qualification song song

| Nhánh | Mốc conversion | Rule bổ sung | Người nhận |
|---|---|---|---|
| Referral reward | Thẻ Freedom 2in1 được phê duyệt/mở qua personalized link | New-to-card, campaign window, budget | Người giới thiệu |
| Referee benefit | Thẻ đã mở | Giao dịch online đầu tiên hợp lệ từ 500.000 đồng trong 7 ngày | Người được giới thiệu |

Vì hai nhánh khác nhau, câu “referral thành công” chưa đủ để kết luận cả hai bên đều được trả.

## Rule milestone cần mô hình hóa riêng

| Mốc cao nhất đạt được | Reward milestone |
|---|---:|
| 3 lượt | 200.000 đồng |
| 5 lượt | 500.000 đồng |
| 10 lượt | 2.000.000 đồng |
| 20 lượt | 4.000.000 đồng |

Mỗi Người giới thiệu chỉ nhận **một mức milestone cao nhất**, không cộng dồn các mốc. Khi số người đạt mốc vượt số giải, thể lệ ưu tiên theo thời điểm đạt mốc rồi thời gian tham gia campaign.

## Các điểm dễ tạo complaint

- Người được giới thiệu mở thẻ ngoài personalized link.
- Người được giới thiệu từng có thẻ Cake khác dù hiện đã đóng.
- Giao dịch online phát sinh sau 7 ngày, dưới 500.000 đồng hoặc thuộc MCC/loại giao dịch bị loại.
- Campaign hết ngân sách 178 triệu đồng trước khi hồ sơ được chốt.
- Người giới thiệu tưởng milestone cộng dồn.
- Tài khoản thanh toán Cake đóng/khóa tại thời điểm chi.

**Xử lý khi lệch:** trace riêng attribution, card opening, referee transaction, milestone counter và payment. Không dùng một status duy nhất để đại diện cả năm record.

**Liên quan:** [Xương sống C2C AS-IS](./theo-doi-xuong-song-c2c-as-is.md) · [So sánh rule các sản phẩm](./so-sanh-quy-tac-san-pham.md) · [Khoanh vùng tình huống bất thường](./khoanh-vung-tinh-huong-bat-thuong.md)

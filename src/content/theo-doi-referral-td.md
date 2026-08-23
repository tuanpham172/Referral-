# Theo dõi một referral TD từ đầu đến cuối

> Trang này dùng một happy path duy nhất để bạn thấy toàn bộ chuỗi từ mã giới thiệu đến tiền thưởng.

**Khi dùng:** đọc sau trang tổng quan để có một ví dụ xuyên suốt trước khi học các nhánh phức tạp.

**Phạm vi:** chương trình TD “Rủ rê bạn mới, bỏ túi đến 3 triệu đồng”, áp dụng 01/04–31/05/2026.

**Nguồn và giới hạn:** `✅` thể lệ TD chính thức; đây là **rule của một campaign có thời hạn**, không phải default vĩnh viễn của Referral Platform. Điều 6 của PDF có chỗ đảo nhãn Người giới thiệu/Người được giới thiệu; tutorial dùng định nghĩa nhất quán với phần điều kiện và xét thưởng phía sau.

## Tình huống mẫu

- **Mai** là khách hàng Cake hiện hữu và là Người giới thiệu.
- **Nam** chưa từng mở bất kỳ khoản tiền gửi có kỳ hạn Cake nào, kể cả qua ứng dụng đối tác.
- Mai gửi số điện thoại đã đăng ký Cake cho Nam làm mã giới thiệu.
- Nam mở khoản TD đầu tiên trị giá **500 triệu đồng**, kỳ hạn **6 tháng**, nhập đúng mã và không tất toán trong **30 ngày**.
- Nếu không vướng ngân sách, limit hoặc điều kiện tài khoản, Mai đủ điều kiện nhận **1 triệu đồng**.

## Một đường đi hoàn chỉnh

1. **Mở campaign trong thời gian hiệu lực.**
   Nam bắt đầu luồng mở TD khi chương trình còn hoạt động.

   *Kết quả cần có:* campaign và T&C áp dụng được xác định rõ.

2. **Nhập mã giới thiệu của Mai.**
   Nam nhập số điện thoại Mai dùng đăng ký tài khoản Cake trong quá trình mở TD.

   *Kết quả cần có:* referral attempt liên kết được Nam, Mai, campaign và product TD.

3. **Mở khoản TD hợp lệ.**
   Nam mở khoản đầu tiên, trị giá 500 triệu đồng và tenor từ 6 tháng.

   *Kết quả cần có:* Product Service tạo product reference và báo conversion.

4. **Khóa điều kiện “một lần duy nhất”.**
   Khoản đầu tiên là khoản được xét. Nếu Nam mở thêm TD sau đó, phần tăng thêm không làm reward của Mai tăng.

   *Kết quả cần có:* hệ thống biết referral/product record nào là bản duy nhất được xét.

5. **Chờ đủ 30 ngày.**
   Khoản TD phải không bị tất toán trong vòng 30 ngày kể từ ngày mở thành công.

   *Kết quả cần có:* referral ở trạng thái chờ retention, chưa nên coi là qualified ngay ngày mở.

6. **Đánh giá toàn bộ eligibility.**
   Kiểm tra first-ever TD, mã đúng, campaign window, amount, tenor, retention, self-referral và limit của Mai.

   *Kết quả cần có:* hồ sơ Eligible hoặc Ineligible kèm lý do.

7. **Tính reward và kiểm tra ngân sách.**
   Với 500 triệu đồng, mức thưởng theo campaign là 1 triệu đồng. Mỗi Người giới thiệu tối đa 5 lượt thưởng; tổng ngân sách 600 triệu đồng.

   *Kết quả cần có:* nghĩa vụ thưởng có số tiền, campaign và người nhận cụ thể.

8. **Công bố và chi thưởng.**
   Theo thể lệ, VPBank tổng hợp/công bố danh sách và trả vào tài khoản thanh toán Cake của Mai trong thời hạn quy định; tài khoản phải còn hoạt động.

   *Kết quả cần có:* payment reference và trạng thái Paid, không dừng ở “đủ điều kiện”.

## Timeline để không đọc nhầm trạng thái

| Thời điểm | Điều đã xảy ra | Điều chưa được kết luận |
|---|---|---|
| Nam nhập mã | Attribution đã được ghi nhận | Chưa biết Nam có mở TD thành công |
| TD được mở | Product conversion thành công | Chưa qua retention 30 ngày |
| Đủ 30 ngày | Có thể chạy eligibility cuối | Chưa chắc còn ngân sách/limit |
| Được duyệt thưởng | Có nghĩa vụ trả | Chưa chắc tiền đã vào tài khoản |
| Có payment reference | Đã chi trả | Có thể còn reversal/fraud handling theo quy định |

## Điều tutorial này cố ý chưa đưa vào

- Hai tier cao hơn 1 tỷ và 2 tỷ.
- Trường hợp hết ngân sách hoặc Mai đã đạt 5 lượt.
- Late event, dữ liệu retention thiếu hoặc payment fail.
- Cơ chế Portal/Reward Ledger của platform tương lai.

Các nhánh đó thuộc trang tra cứu và xử lý bất thường, để tutorial giữ đúng một đường dễ nhớ.

**Liên quan:** [So sánh rule các sản phẩm](./so-sanh-quy-tac-san-pham.md) · [Phân biệt các mốc trạng thái](./phan-biet-cac-moc-trang-thai.md) · [Khoanh vùng tình huống bất thường](./khoanh-vung-tinh-huong-bat-thuong.md)

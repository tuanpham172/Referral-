# Đọc năm đề xuất trong BRD Cash Loan

> Trang này giúp bạn chuyển năm priority trong BRD thành năm thay đổi workflow có dependency rõ ràng.

**Khi dùng:** refinement scope, chia phase hoặc xác nhận BRD với MKT/Product/Engineering/Ops.

**Phạm vi:** BRD có tiêu đề “BeF – Affiliate Sign up & Tracking” nhưng phần nội dung mô tả vận hành Referral Cash Loan. Cần xác nhận lại naming/scope chính thức.

**Nguồn và giới hạn:** `✅` pasted BRD; `🔵` dependency/impact là phân tích từ AS-IS; `🟡` acceptance criteria, system boundary, owner và delivery phase chưa được chốt.

## Bức tranh nhu cầu

| Ưu tiên | Pain point AS-IS | Yêu cầu BRD | Workflow thay đổi |
|---|---|---|---|
| 1. Săn thưởng/Mời bạn bè | Chương trình chưa có entry point, hiệu quả thấp | Đưa Cash Loan referral vào khu vực có traffic | Thêm discovery/join/share trước product flow |
| 2. Portal setup | Campaign chạy manual, chưa có link Vay Nhanh riêng | Cho MKT tự cấu hình và có deeplink tùy biến | Chuẩn hóa campaign, rule, link/code và quyền vận hành |
| 3. Tracking/notification | Người giới thiệu không thấy kết quả | Báo khi referral thành công, hiển thị status và số tiền | Tạo status model, customer-safe data và notification trigger |
| 4. Auto-payout | Đối soát/chi thủ công 10–30 ngày | Kiểm tra rule/budget, trả vào CASA và update status | Thêm eligibility engine, budget control, payment và reconciliation |
| 5. Landing page | Thông tin và hành trình chia sẻ chưa tối ưu | Landing theo campaign, contact, reward, status, remind CTA | Thêm content/config, permission/contact consent và progress tracker |

## Ưu tiên 1 — Thêm entry point trong Săn thưởng

Mục tiêu không chỉ là đặt banner. Workflow cần trả lời:

- Ai nhìn thấy campaign và khi nào?
- Có cần join trước khi lấy code/link không?
- CTA dẫn đến landing page hay thẳng Vay Nhanh?
- Campaign hết hạn/hết ngân sách hiển thị thế nào?
- Người giới thiệu hiện chưa đủ điều kiện vay có vẫn được giới thiệu không?

Nếu chỉ thêm entry point mà chưa có tracking, người dùng vẫn không biết referral đã đi đến đâu.

## Ưu tiên 2 — Cho MKT setup trên Portal

BRD muốn setup tương tự CASA/Credit Card và có referral link riêng cho Vay Nhanh. Capability tối thiểu cần chốt:

- Product, target, start/end, status.
- Code/link strategy và destination.
- Eligibility/first-time borrower definition.
- Reward, cap, budget và payout account.
- T&C/content/landing page.
- Role, maker-checker, audit log, editability và activation gate.

<!-- TBD: Xác nhận dùng Portal hiện tại hay campaign model của platform mới. OQ-02 -->

## Ưu tiên 3 — Thông báo và tracking

BRD muốn thông báo ngay khi giải ngân và thỏa first-time borrower. Cần tách ít nhất:

```text
Đã ghi nhận mã
  → Đang đăng ký vay
  → Đã giải ngân
  → Đang kiểm tra điều kiện thưởng
  → Đủ điều kiện / Không đủ điều kiện
  → Đang chi / Đã chi
```

Nếu app hiển thị thẳng “thành công, nhận X đồng” ở mốc giải ngân nhưng phía sau còn active-loan/budget review, wording sẽ tạo cam kết lớn hơn capability thực tế.

## Ưu tiên 4 — Tự động trả thưởng

BRD nêu ba nhóm rule: eligibility, campaign budget và credit vào CASA/update status. Để chạy end-to-end còn cần:

- Idempotency để không trả hai lần.
- Thời điểm reserve/deduct budget.
- Maker-checker hoặc ngưỡng auto-approve.
- Payment failure, retry, unknown result và reconciliation.
- Reversal/clawback khi product bị hủy hoặc phát hiện fraud.
- Manual adjustment có audit.

Các điểm này là gap cần confirm, không phải requirement đã hiện diện đầy đủ trong BRD.

## Ưu tiên 5 — Landing page theo campaign

BRD mong muốn có:

- Code/link của Người giới thiệu.
- Contact integration, ưu tiên người đã có app Cake rồi người chưa có app.
- Reward cho cả hai phía.
- Progress status và CTA nhắc qua social.
- Hướng dẫn nhận quà.

Contact integration kéo theo consent, masking và cách xác định “đã có Cake”. Progress tracker kéo theo source-of-truth và privacy: Người giới thiệu được xem mức chi tiết nào của người được giới thiệu?

## Thứ tự phụ thuộc hợp lý

```text
Campaign model + rule + owner
  → attribution/link contract
  → product event + status model
  → eligibility + budget
  → payment + reconciliation
  → customer tracking/notification
```

Entry point và landing có thể làm trước để tăng visibility, nhưng auto-payout không nên triển khai trước khi event, eligibility, budget và reconciliation có semantics rõ.

**Liên quan:** [Consumer Loan AS-IS](./theo-doi-referral-consumer-loan.md) · [Đặt AS-IS, BRD và platform vision cạnh nhau](./dat-as-is-brd-vision-canh-nhau.md) · [Chuẩn bị câu hỏi stakeholder](./chuan-bi-cau-hoi-stakeholder.md)

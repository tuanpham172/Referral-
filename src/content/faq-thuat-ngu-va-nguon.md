# Tra cứu FAQ, thuật ngữ và nguồn

> Trang này giúp bạn tra nhanh khái niệm, câu trả lời ngắn và provenance của toàn bộ cẩm nang.

**Khi dùng:** khi gặp thuật ngữ trong meeting hoặc cần kiểm tra một nhận định đến từ nguồn nào.

**Phạm vi:** nguồn đã truy cập; SharePoint deck còn chờ quyền nên không được dùng làm fact.

**Nguồn và giới hạn:** cẩm nang là learning artifact `draft`, không thay thế source of truth vận hành hoặc T&C/PRD đã phê duyệt.

## FAQ

**Hệ thống hiện tại có tự trả referral reward không?**

Chưa. Current Service Document nói Referral Service chủ yếu cung cấp dữ liệu; Marketing/Ops/Accounting còn xử lý compensation thủ công.

**Successful referral có nghĩa là đã được trả tiền không?**

Không. Nó có thể chỉ là product đã xác nhận mốc conversion. Eligibility, budget, approval và payment là các mốc khác.

**Referral và Affiliate có dùng chung platform không?**

Current service hỗ trợ cả C2C và B2C. Platform PRD 2026 tập trung Lead/Quest/Enrollment và chưa làm rõ B2C Affiliate commercial flow.

**Mã giới thiệu có luôn là số điện thoại không?**

Không. CASA/TD/CL có pattern số điện thoại; Credit Card campaign Q2/2026 yêu cầu personalized link; B2C Affiliate dùng batch code/link.

**Tại sao không dùng một status `SUCCESS`?**

Vì Product, Ops và Finance dùng “success” cho ba kết luận khác nhau: conversion, đủ điều kiện và đã chi.

**BRD Cash Loan đang yêu cầu gì quan trọng nhất?**

Năm nhóm: entry point Săn thưởng, Portal setup, notification/tracking, auto-payout và landing page theo campaign.

**Referral Platform 2026 đã live chưa?**

Chưa có bằng chứng như vậy. PRD đang **To kickoff**; TD được đề xuất làm pilot và legacy product migrate dần.

**Nguồn nào là source of truth cho payout?**

Chưa có một nguồn chung được xác nhận cho mọi product. Current flow cần đối chiếu Referral, Product/BI, payout list và payment result.

**Đủ điều kiện nhưng hết budget có chắc được trả không?**

Không thể mặc định. Credit Card T&C Q2/2026 cho phép dừng/ưu tiên theo thời gian khi hết ngân sách; target platform còn phải chốt reserve/deduct semantics.

**Vì sao SharePoint deck chưa được dùng?**

Link yêu cầu Microsoft authentication/quyền truy cập. Chỉ sau khi đọc được mới có thể kiểm tra drift với các nguồn hiện tại.

## Thuật ngữ

| Thuật ngữ | Nghĩa nghiệp vụ |
|---|---|
| Affiliate | Đối tác/publisher/contributor tạo acquisition theo cam kết thương mại |
| Attribution | Quy tắc xác định người/nguồn được ghi công cho một conversion |
| Attribution lock | Thời điểm không còn được thay đổi referrer cho case/quest |
| Benefit | Quyền lợi dành cho người được giới thiệu |
| Campaign | Chương trình có product, audience, thời gian, limit, reward và T&C |
| C2C Referral | Khách hàng hiện hữu giới thiệu người khác dựa trên quan hệ cá nhân |
| Conversion | Mốc product đã hoàn tất, như mở account/card/TD hoặc giải ngân |
| DOP | Hệ thống/luồng xử lý product được nhắc trong integration Credit Card |
| Eligibility | Kết luận case thỏa toàn bộ điều kiện để xét reward |
| Event time | Thời điểm sự kiện thực tế xảy ra ở product |
| Idempotency | Cơ chế để request/event lặp không tạo attempt/reward/payment trùng |
| Lead | To-be record về lời mời/quan hệ attribution trước khi enroll quest |
| Last-touch | Nguồn referral confirmed mới nhất dùng để auto-fill trong to-be design |
| Product reference | ID order/product dùng để deduplicate và audit conversion |
| Processing time | Thời điểm platform nhận/xử lý event, có thể khác event time |
| Quest | To-be definition của hành trình/điều kiện sản phẩm và benefit/reward |
| Quest Enrollment | To-be instance một referee tham gia quest, có attribution snapshot |
| Referral Attempt | Lần link/code được ghi nhận trong product flow |
| Referee / NĐGT | Người được giới thiệu |
| Referrer / NGT | Người giới thiệu |
| Reward | Quyền lợi dành cho referrer/affiliate khi case đủ điều kiện |
| Reward Ledger | To-be append-only record cho nghĩa vụ thưởng và trạng thái xử lý |
| Retention | Điều kiện phải duy trì product trong một khoảng thời gian |
| Successful Referral | Current term cho attempt được product xác nhận mốc thành công hiện hành; chưa chắc Paid |

## Danh mục nguồn và trạng thái truy cập

| Nguồn | Dùng cho | Trạng thái |
|---|---|---|
| Confluence — Referral Service Document | Current C2C/B2C, integration pattern, manual compensation | ✅ Đã tổng hợp |
| Confluence — Referral Integration Document | Register attempt, mark successful, product reference | ✅ Đã tổng hợp |
| Confluence — Growth Portal How to use | Campaign/code fields, statuses, export | ✅ Đã tổng hợp |
| Confluence — Referral Revamp UI 0.1 | Entry-point fragmentation và tracker proposal | ✅ Đã tổng hợp |
| Confluence — Referral/Affiliate Findings | Business/pain point/persona snapshot | ✅ Đã tổng hợp |
| Confluence — Cake Referral Schemes till May 2026 | Pattern rule CASA/CC/TD/CL | ✅ Đã tổng hợp |
| Confluence — PRD Referral Platform 2026 | Lead/Quest/Event/Ledger, phases và migration | ✅ Đã tổng hợp; To kickoff |
| Confluence — Referral 2.0 PRD v1.1 | Proposed voucher/referral lifecycle trung gian | ✅ Đã tổng hợp; Proposed |
| Confluence BLI — BRD Affiliate Sign up & Tracking | BRD title/context | ✅ Đã đọc trong quá trình khảo sát |
| Pasted BRD “BeF – Affiliate Sign up & Tracking” | Current CL flow và five priorities | ✅ Đã đọc; nội dung chính là CL referral |
| SharePoint — Affiliate Campaign & Referral Code deck | Hướng dẫn Growth | 🟡 Chưa có quyền/authentication |
| T&C Credit Card Freedom 2in1 Q2/2026 | CC eligibility, reward, budget, payout | ✅ Đã đọc |
| T&C TD 04–05/2026 | TD first-ever, tier, tenor, retention, cap/budget | ✅ Đã đọc; có conflict nhãn vai trò |
| Public “Mời bạn vay, thưởng liền tay” | CL code, disbursement, first-time borrower, reward | ✅ Đã đọc; campaign 2025 |

## Link nguồn chính

- [Referral Service Document](https://cakedigitalbank.atlassian.net/wiki/spaces/PG/pages/1755185243/Referral+Service+Document)
- [Referral Integration Document](https://cakedigitalbank.atlassian.net/wiki/spaces/PG/pages/762249272/Referral+Integration+Document)
- [Growth Portal — How to use](https://cakedigitalbank.atlassian.net/wiki/spaces/PG/pages/276365338/Growth+Portal+How+to+use)
- [Referral/Affiliate Findings](https://cakedigitalbank.atlassian.net/wiki/spaces/PG/pages/1849425946/Referral+Affiliate+findings)
- [Cake Referral Schemes till May 2026](https://cakedigitalbank.atlassian.net/wiki/spaces/PG/pages/1829863437/Cake+Referral+schemes+till+May2026)
- [PRD Referral Platform 2026](https://cakedigitalbank.atlassian.net/wiki/spaces/PG/pages/1831829533/PRD+Referral+platform+2026)
- [BRD Affiliate Sign up & Tracking](https://cakedigitalbank.atlassian.net/wiki/spaces/BLI/pages/1869086727/BRD+-+Affiliate+Sign+up+Tracking+BeF+Referral+Platform)
- [Credit Card Freedom 2in1 campaign](https://cake.vn/uu-dai/cake-uu-dai/nhap-hoi-mo-the-san-thuong-den-4-trieu-dong)
- [Consumer Loan campaign](https://cake.vn/uu-dai/cake-uu-dai/moi-ban-vay-thuong-lien-tay)

## Conflict và điểm chưa xác nhận nổi bật

- TD T&C có đoạn đảo nhãn Referrer/Referee.
- BRD mang tên Affiliate nhưng nội dung chủ yếu là Cash Loan referral.
- Current Service nói payout manual; BRD/PRD đề xuất automation chưa kickoff/hoàn tất design.
- BRD cần Portal self-service; platform foundation có thể defer operator portal.
- Current service hỗ trợ B2C Affiliate; PRD mới không làm rõ migration của B2C.
- Budget được mô tả ở nhiều mốc khác nhau và chưa có reserve semantics thống nhất.
- SharePoint deck chưa đọc nên còn rủi ro drift.

**Liên quan:** [Bắt nhịp trong 10 phút](./bat-nhip-referral-affiliate.md) · [Chuẩn bị câu hỏi stakeholder](./chuan-bi-cau-hoi-stakeholder.md) · [So sánh rule các sản phẩm](./so-sanh-quy-tac-san-pham.md)

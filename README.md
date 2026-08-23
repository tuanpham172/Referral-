# Referral & Affiliate Platform Guide

Website tài liệu nội bộ tổng hợp 17 trang về hệ thống Referral/Affiliate:

- Mental model và system context.
- C2C Referral và B2C Affiliate hiện tại.
- Workflow CASA, Credit Card, Term Deposit và Consumer Loan.
- Đối soát, eligibility, reward và payout.
- Năm đề xuất trong BRD Cash Loan.
- Referral Platform 2026 được đề xuất.
- Tình huống bất thường và bộ câu hỏi xác nhận stakeholder.

Tài liệu tách rõ:

- `✅` fact có nguồn.
- `🔵` phân tích/suy luận được nhiều nguồn hỗ trợ.
- `🟡` đề xuất, conflict hoặc điểm cần xác nhận.

## Chạy local

Yêu cầu: Node.js 18 trở lên. Repo không cần cài dependency.

```bash
npm run dev
```

Mở địa chỉ được in ra terminal, mặc định là:

```text
http://localhost:4173
```

Đổi port khi cần:

```bash
REFERRAL_PORT=5000 npm run dev
```

## Build và kiểm tra

```bash
npm run build
npm run check
```

Build output nằm trong `dist/`. Có thể serve bằng bất kỳ static web server nào.

## Cấu trúc source

```text
src/
  content/                 17 trang Markdown
  assets/                  4 sơ đồ PNG
  content-manifest.json    thứ tự, nhóm và metadata trang
  index.html               app shell
  app.js                   markdown renderer, search, navigation
  styles.css               giao diện responsive
scripts/
  build.mjs                đóng gói static site
  check.mjs                kiểm tra page/link/image/script
  dev-server.mjs           local server bằng Node built-in
```

## Giới hạn

- Đây là learning artifact nội bộ, không thay thế PRD/SDD/SOP hoặc T&C chính thức.
- Referral Platform 2026 được ghi rõ là **To kickoff**, không trình bày như production capability.
- SharePoint deck chưa có quyền truy cập nên chưa được dùng làm fact.

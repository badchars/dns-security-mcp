<p align="center">
  <a href="../README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <a href="README.it.md">Italiano</a> |
  <a href="README.da.md">Dansk</a> |
  <a href="README.ja.md">日本語</a> |
  <a href="README.pl.md">Polski</a> |
  <a href="README.ru.md">Русский</a> |
  <a href="README.bs.md">Bosanski</a> |
  <a href="README.ar.md">العربية</a> |
  <a href="README.no.md">Norsk</a> |
  <a href="README.pt-BR.md">Português (Brasil)</a> |
  <a href="README.th.md">ไทย</a> |
  <a href="README.tr.md">Türkçe</a> |
  <a href="README.uk.md">Українська</a> |
  <a href="README.bn.md">বাংলা</a> |
  <a href="README.el.md">Ελληνικά</a> |
  <strong>Tiếng Việt</strong> |
  <a href="README.hi.md">हिन्दी</a>
</p>

<p align="center">
  <br>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/banner-light.svg">
    <img alt="dns-security-mcp" src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/banner-dark.svg" width="700">
  </picture>
</p>

<h3 align="center">Bộ công cụ bảo mật DNS toàn diện nhất dành cho các tác tử AI.</h3>

<p align="center">
  Xác thực DNSSEC, phát hiện chiếm đoạt tên miền phụ, phân tích đường hầm DNS, phát hiện tên miền giả mạo (typosquatting), kiểm tra bảo mật email, giám sát chứng chỉ minh bạch (Certificate Transparency), kiểm tra danh sách chặn, gia cố hạ tầng &mdash; tất cả hợp nhất trong một máy chủ MCP duy nhất.<br>
  <b>103 công cụ. 13 danh mục. 3 phụ thuộc. 100% cục bộ.</b> Không cần gọi API bên ngoài cho các chức năng cốt lõi.
</p>

<br>

<p align="center">
  <a href="#van-de">Vấn đề</a> &bull;
  <a href="#diem-khac-biet">Điểm khác biệt</a> &bull;
  <a href="#bat-dau-nhanh">Bắt đầu nhanh</a> &bull;
  <a href="#ai-co-the-lam-gi">AI có thể làm gì</a> &bull;
  <a href="#tham-chieu-cong-cu-103-cong-cu">Công cụ (103)</a> &bull;
  <a href="#cau-hinh">Cấu hình</a> &bull;
  <a href="#su-dung-cli">Sử dụng CLI</a> &bull;
  <a href="#kien-truc">Kiến trúc</a> &bull;
  <a href="../CONTRIBUTING.md">Đóng góp</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Giấy phép"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 Công cụ">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 Phụ thuộc">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="Khóa API tùy chọn">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp demo" width="800">
</p>

---

## Vấn đề

DNS là nền tảng của mọi dịch vụ internet, và cũng là bề mặt tấn công bị bỏ qua nhiều nhất. DNSSEC cấu hình sai, bản ghi CNAME treo, thiếu SPF/DKIM/DMARC, đường hầm DNS, tên miền giả mạo (typosquatting), chứng chỉ hết hạn, resolver mở &mdash; các vectơ tấn công hiện diện khắp nơi, nhưng các công cụ để phát hiện chúng lại phân tán trên hàng chục tiện ích chuyên biệt, mỗi cái có cú pháp riêng, định dạng đầu ra riêng và đường cong học tập riêng.

```
Quy trình bảo mật DNS truyền thống:
  kiểm tra bản ghi DNS              ->  dig / nslookup (phân tích thủ công)
  xác thực DNSSEC                   ->  giao diện web dnsviz.net + CLI delv
  kiểm tra bảo mật email            ->  mxtoolbox.com + dmarcian.com (2 giao diện web)
  phát hiện chiếm đoạt tên miền phụ ->  subjack / nuclei + kiểm tra CNAME thủ công
  tìm đường hầm DNS                 ->  Wireshark pcap + script tùy chỉnh
  giám sát chứng chỉ                ->  giao diện web crt.sh + certspotter
  kiểm tra typosquatting             ->  CLI dnstwist + kiểm tra thủ công
  quét danh sách chặn               ->  multirbl.valli.org + tra cứu spamhaus
  kiểm tra hạ tầng                  ->  nhiều công cụ CLI + kiểm tra web
  tạo báo cáo tuân thủ              ->  sao chép-dán mọi thứ vào tài liệu
  ─────────────────────────────────
  Tổng cộng: 8+ công cụ, 5+ giao diện web, hàng giờ tương quan thủ công
```

**dns-security-mcp** cung cấp cho tác tử AI của bạn 103 công cụ trong 13 danh mục thông qua [Model Context Protocol](https://modelcontextprotocol.io). Tác tử thực hiện trinh sát DNS, xác thực chuỗi DNSSEC, kiểm tra xác thực email, phát hiện rủi ro chiếm đoạt, nhận dạng đường hầm, giám sát chứng chỉ, phát hiện typosquatting, kiểm tra danh sách chặn, gia cố hạ tầng và tạo báo cáo tuân thủ &mdash; tất cả trong một cuộc hội thoại duy nhất, tất cả từ các truy vấn DNS cục bộ.

```
Với dns-security-mcp:
  Bạn: "Chạy kiểm tra bảo mật toàn diện cho example.com"

  Tác tử: -> dns_lookup: 14 loại bản ghi đã phân giải, tìm thấy 3 nameserver
           -> dnssec_full_audit: DNSSEC đã ký, chuỗi hợp lệ, RRSIG hết hạn sau 12 ngày
           -> email_full_audit: SPF có mặt (strict), tìm thấy DKIM (3 selector),
              DMARC p=reject — bảo mật email xuất sắc
           -> hijack_subdomain_takeover: Phát hiện 2 CNAME treo (staging, old-api)
           -> ct_unauthorized_detect: Tìm thấy 1 chứng chỉ từ CA không được ủy quyền
           -> bl_domain_score: Điểm rủi ro 15/100 — sạch
           -> infra_ns_diversity: 4 NS trên 3 ASN — đa dạng tốt
           -> report_generate: Đã tạo báo cáo SARIF đầy đủ

           "example.com có tư thế bảo mật DNS và email mạnh.
            Hai phát hiện quan trọng: staging.example.com và old-api.example.com
            có bản ghi CNAME treo trỏ đến các dịch vụ đã ngừng hoạt động —
            rủi ro chiếm đoạt tên miền phụ ngay lập tức. Một chứng chỉ từ CA
            không được ủy quyền (Let's Debug) đã được tìm thấy trong nhật ký CT.
            RRSIG DNSSEC hết hạn sau 12 ngày — lên lịch xoay khóa."
```

---

## Điểm khác biệt

Hầu hết các công cụ DNS chỉ cung cấp cho bạn các bản ghi thô. dns-security-mcp cho phép tác tử AI của bạn **suy luận trên toàn bộ bề mặt tấn công DNS cùng lúc**.

<table>
<thead>
<tr>
<th></th>
<th>Cách tiếp cận truyền thống</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Giao diện</b></td>
<td>8+ công cụ CLI, 5+ giao diện web, phân tích thủ công</td>
<td>MCP &mdash; tác tử AI gọi công cụ qua hội thoại</td>
</tr>
<tr>
<td><b>Phạm vi</b></td>
<td>Từng danh mục một</td>
<td>13 danh mục, 103 công cụ truy vấn song song</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net để trực quan hóa, delv để xác thực</td>
<td>Tác tử xác thực toàn bộ chuỗi tin cậy, kiểm tra DS/DNSKEY/RRSIG/NSEC, kiểm tra thuật toán, phát hiện xoay khóa</td>
</tr>
<tr>
<td><b>Bảo mật email</b></td>
<td>mxtoolbox + dmarcian + kiểm tra thủ công</td>
<td>Tác tử kiểm tra SPF + DKIM (12 selector) + DMARC + BIMI + MTA-STS + DANE + PTR + điểm khả năng giả mạo</td>
</tr>
<tr>
<td><b>Chiếm đoạt</b></td>
<td>subjack cho CNAME, kiểm tra NS/MX thủ công</td>
<td>Tác tử kiểm tra CNAME + NS + MX treo, chuỗi ủy quyền, DNS rebinding, bảo mật nhà đăng ký, tác động BGP</td>
</tr>
<tr>
<td><b>Đường hầm</b></td>
<td>Wireshark + script tùy chỉnh</td>
<td>Tác tử chạy phân tích entropy, kiểm tra độ dài, phát hiện payload TXT, chữ ký công cụ (iodine, dnscat2, Cobalt Strike), phân tích thời gian kênh bí mật</td>
</tr>
<tr>
<td><b>Khóa API</b></td>
<td>Đa dạng, thường bắt buộc</td>
<td>100% cục bộ cốt lõi &mdash; khóa API tùy chọn chỉ để làm giàu dữ liệu</td>
</tr>
<tr>
<td><b>Phụ thuộc</b></td>
<td>Hàng chục công cụ cần cài đặt</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 phụ thuộc, không cần cấu hình</td>
</tr>
<tr>
<td><b>Đầu ra</b></td>
<td>Văn bản thô, tương quan thủ công</td>
<td>Báo cáo JSON, Markdown hoặc SARIF &mdash; AI tự động tương quan các phát hiện</td>
</tr>
</tbody>
</table>

---

## Bắt đầu nhanh

### Tùy chọn 1: npx (không cần cài đặt)

```bash
npx dns-security-mcp
```

Tất cả 103 công cụ hoạt động ngay lập tức. Không cần khóa API cho chức năng cốt lõi &mdash; mọi thứ chạy qua truy vấn DNS cục bộ.

### Tùy chọn 2: bunx (nhanh hơn)

```bash
bunx dns-security-mcp
```

### Tùy chọn 3: Clone

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Kết nối với tác tử AI của bạn

<details open>
<summary><b>Claude Code</b></summary>

```bash
# Với npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# Với bản clone cục bộ
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Thêm vào `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "dns-security": {
      "command": "npx",
      "args": ["-y", "dns-security-mcp"],
      "env": {
        "SECURITYTRAILS_API_KEY": "optional",
        "VIRUSTOTAL_API_KEY": "optional",
        "SAFEBROWSING_API_KEY": "optional",
        "DNS_RESOLVER": "optional"
      }
    }
  }
}
```

</details>

<details>
<summary><b>Cursor / Windsurf / các client MCP khác</b></summary>

Cùng định dạng cấu hình JSON. Trỏ lệnh đến `npx dns-security-mcp` hoặc đường dẫn cài đặt cục bộ của bạn.

</details>

### Bắt đầu truy vấn

```
Bạn: "Kiểm tra xem example.com có vấn đề bảo mật DNS nào không"
```

Vậy là xong. Tác tử chạy trinh sát, xác thực DNSSEC, kiểm tra bảo mật email, quét rủi ro chiếm đoạt, và nhiều hơn nữa &mdash; tự động.

---

## AI có thể làm gì

### Kiểm tra bảo mật toàn diện

```
Bạn: "Chạy kiểm tra bảo mật DNS toàn diện cho target.com"

Tác tử: -> report_full_audit {domain: "target.com"}
         -> "Kiểm tra bảo mật DNS đầy đủ cho target.com:
            NGHIÊM TRỌNG: 2 CNAME treo (rủi ro chiếm đoạt tên miền phụ)
            CAO: DNSSEC chưa bật — dễ bị đầu độc bộ nhớ đệm
            CAO: Chính sách DMARC là 'none' — có thể giả mạo email
            TRUNG BÌNH: MTA-STS chưa cấu hình
            THẤP: 2 máy chủ NS trong cùng mạng con /24
            Điểm: 42/100 — cần cải thiện đáng kể.
            Báo cáo SARIF đầy đủ đã tạo với 8 phát hiện."
```

### Đánh giá giả mạo email

```
Bạn: "Có ai đó có thể giả mạo email từ tên miền bigcorp.com của chúng tôi không?"

Tác tử: -> email_spoofability_score {domain: "bigcorp.com"}
         -> email_check_spf {domain: "bigcorp.com"}
         -> email_check_dmarc {domain: "bigcorp.com"}
         -> email_check_dkim {domain: "bigcorp.com"}
         -> "Điểm khả năng giả mạo: 72/100 (RỦI RO CAO)
            SPF: Có nhưng sử dụng ~all (softfail) thay vì -all
            DKIM: Chỉ tìm thấy 1 selector (google), thiếu các selector khác
            DMARC: Chính sách p=none không có báo cáo rua
            Khuyến nghị: Đổi SPF thành -all, đặt DMARC p=reject,
            thêm DKIM cho tất cả dịch vụ gửi."
```

### Săn tìm chiếm đoạt tên miền phụ

```
Bạn: "Kiểm tra tất cả tên miền phụ của startup.io về rủi ro chiếm đoạt"

Tác tử: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
         -> hijack_dangling_cname {domain: "startup.io"}
         -> hijack_dangling_ns {domain: "startup.io"}
         -> hijack_dangling_mx {domain: "startup.io"}
         -> "Tìm thấy 4 tên miền phụ có rủi ro:
            NGHIÊM TRỌNG: docs.startup.io -> CNAME đến ReadTheDocs (chưa được yêu cầu)
            NGHIÊM TRỌNG: staging.startup.io -> CNAME đến Heroku (ứng dụng đã xóa)
            CAO: old-blog.startup.io -> CNAME đến Ghost.io (hết hạn)
            TRUNG BÌNH: mail2.startup.io -> MX trỏ đến máy chủ đã ngừng hoạt động
            Cả 4 có thể bị kẻ tấn công chiếm đoạt. Cần hành động ngay lập tức."
```

### Phát hiện đường hầm DNS

```
Bạn: "Phân tích các truy vấn DNS này để tìm đường hầm: [danh sách các truy vấn đáng ngờ]"

Tác tử: -> tunnel_full_scan {queries: [...], timestamps: [...]}
         -> "Xác suất đường hầm: 94/100 (RẤT CAO)
            Entropy: trung bình 4.8 bit/ký tự (bình thường là <3.5)
            Độ dài truy vấn: trung bình 180+ ký tự (bình thường là <50)
            Chữ ký công cụ: Khớp với mẫu mã hóa iodine
            Kênh bí mật: Phát hiện beacon với khoảng cách 30 giây
            Payload TXT: Dữ liệu mã hóa Base64 trong phản hồi
            Kết luận: Đường hầm DNS đang hoạt động, có khả năng là C2 dựa trên iodine."
```

### Phát hiện typosquatting

```
Bạn: "Tìm các tên miền typosquatting nhắm vào mybank.com"

Tác tử: -> typo_full_scan {domain: "mybank.com", check_registered: true}
         -> "Đã tạo 847 biến thể typosquat qua 7 kỹ thuật.
            42 đã được đăng ký và đang phân giải:
            - myb4nk.com (homoglyph) -> phân giải đến 185.x.x.x (đáng ngờ)
            - mybank.co (biến thể TLD) -> trang đỗ
            - my-bank.com (combosquat) -> phát hiện trang lừa đảo
            - mybanк.com (IDN/Cyrillic 'к') -> chuyển hướng đến bộ thu thập thông tin đăng nhập
            RỦI RO CAO: 4 tên miền đang phục vụ nội dung lừa đảo.
            Khuyến nghị yêu cầu gỡ bỏ cho mybanк.com và my-bank.com."
```

### Giám sát Certificate Transparency

```
Bạn: "Giám sát chứng chỉ được cấp cho tên miền của chúng tôi trong 7 ngày qua"

Tác tử: -> ct_monitor {domain: "company.com", days: 7}
         -> ct_unauthorized_detect {domain: "company.com"}
         -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
         -> "Hoạt động chứng chỉ cho company.com (7 ngày qua):
            3 chứng chỉ mới được cấp:
            - *.company.com bởi Let's Encrypt (dự kiến)
            - api.company.com bởi DigiCert (dự kiến)
            - company.com bởi GoGetSSL (KHÔNG ĐƯỢC ỦY QUYỀN — không trong CAA)
            Sắp hết hạn: 2 chứng chỉ hết hạn trong vòng 30 ngày.
            Hành động: Điều tra chứng chỉ GoGetSSL — bản ghi CAA của bạn
            chỉ cho phép Let's Encrypt và DigiCert."
```

---

## Tham chiếu công cụ (103 công cụ)

### Tổng quan danh mục

| Danh mục | Công cụ | Mô tả |
|----------|---------|-------|
| :mag: [Trinh sát DNS](#-trinh-sat-dns-12) | 12 | Tra cứu bản ghi, chuyển vùng, dò bộ nhớ đệm, duyệt NSEC, lan truyền, split-horizon |
| :shield: [Xác thực DNSSEC](#-xac-thuc-dnssec-8) | 8 | Chuỗi tin cậy, kiểm tra DS/DNSKEY/RRSIG/NSEC, kiểm tra thuật toán, xoay khóa |
| :email: [Bảo mật email](#-bao-mat-email-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, chấm điểm khả năng giả mạo |
| :warning: [Chiếm đoạt & Tiếp quản](#-chiem-doat--tiep-quan-9) | 9 | CNAME/NS/MX treo, chuỗi ủy quyền, DNS rebinding, bảo mật nhà đăng ký, tác động BGP |
| :hole: [Phát hiện đường hầm DNS](#-phat-hien-duong-ham-dns-7) | 7 | Phân tích entropy, kiểm tra độ dài, payload TXT, chữ ký công cụ, kênh bí mật |
| :lock: [Certificate Transparency](#-certificate-transparency-7) | 7 | Tìm kiếm nhật ký CT, kiểm tra wildcard, phát hiện CA không ủy quyền, giám sát hết hạn |
| :globe_with_meridians: [Tình báo tên miền](#-tinh-bao-ten-mien-10) | 10 | WHOIS/RDAP, tuổi tên miền, lịch sử, phát hiện DGA, danh tiếng, thông tin lưu trữ |
| :dart: [Typosquatting & Bảo vệ thương hiệu](#-typosquatting--bao-ve-thuong-hieu-8) | 8 | Homoglyph, bitsquat, biến thể TLD, combosquat, soundsquat, homograph IDN, lân cận bàn phím |
| :no_entry: [Danh sách chặn & Danh tiếng](#-danh-sach-chan--danh-tieng-6) | 6 | DNSBL/RBL, SURBL, danh sách lừa đảo, danh sách mã độc, phát hiện fast-flux, chấm điểm rủi ro |
| :gear: [Bảo mật hạ tầng](#-bao-mat-ha-tang-9) | 9 | Resolver mở, khuếch đại, giới hạn tốc độ, CVE phần mềm, EDNS, chuyển TCP, DNS cookie |
| :detective: [Quyền riêng tư DNS](#-quyen-rieng-tu-dns-6) | 6 | Kiểm tra DoH, DoT, DoQ, phát hiện rò rỉ ECS, kiểm tra resolver, kiểm tra rò rỉ DNS |
| :biohazard: [DNS thụ động & Tình báo mối đe dọa](#-dns-thu-dong--tinh-bao-moi-de-doa-7) | 7 | DNS thụ động, đồng lưu trữ, IP-sang-tên miền, nguồn cấp mã độc, phát hiện C2, kiểm tra sinkhole |
| :page_facing_up: [Tuân thủ & Báo cáo](#-tuan-thu--bao-cao-5) | 5 | Tuân thủ RFC, chuẩn CIS, kiểm tra toàn diện, báo cáo SARIF/Markdown/JSON, so sánh baseline |

---

<details open>
<summary><h3>:mag: Trinh sát DNS (12)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `dns_lookup` | Phân giải tất cả loại bản ghi DNS cho một tên miền song song |
| `dns_reverse` | Thực hiện tra cứu PTR (DNS ngược) với xác thực Forward Confirmed rDNS (FCrDNS) |
| `dns_zone_transfer` | Thử chuyển vùng AXFR (chuyển toàn bộ vùng) đến nameserver của tên miền qua TCP |
| `dns_subdomain_enum` | Liệt kê tên miền phụ sử dụng tra cứu nhật ký CT (Certificate Transparency) thụ động qua crt.sh |
| `dns_cache_snoop` | Thực hiện dò bộ nhớ đệm DNS bằng cách gửi truy vấn không đệ quy (RD=0) đến nameserver |
| `dns_nsec_walk` | Thử duyệt vùng DNSSEC NSEC để liệt kê tên miền trong vùng đã ký |
| `dns_wildcard_detect` | Phát hiện cấu hình DNS wildcard bằng cách phân giải tên miền phụ ngẫu nhiên không tồn tại |
| `dns_server_fingerprint` | Nhận dạng máy chủ DNS bằng cách truy vấn bản ghi TXT lớp CHAOS (version.bind) |
| `dns_recursive_check` | Kiểm tra xem nameserver có phải là resolver đệ quy mở hay không (RD=1 cho tên miền bên ngoài) |
| `dns_propagation` | Kiểm tra lan truyền DNS bằng cách truy vấn 20+ resolver công cộng phân bố toàn cầu |
| `dns_split_horizon` | Phát hiện DNS split-horizon (split-brain) bằng cách so sánh phản hồi resolver nội bộ và bên ngoài |
| `dns_ttl_analysis` | Phân tích giá trị TTL DNS trên tất cả loại bản ghi cho một tên miền |

</details>

<details>
<summary><h3>:shield: Xác thực DNSSEC (8)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `dnssec_validate` | Xác thực toàn bộ chuỗi tin cậy DNSSEC từ root đến TLD đến tên miền |
| `dnssec_check_ds` | Kiểm tra bản ghi DS (Delegation Signer) cho tên miền |
| `dnssec_check_dnskey` | Liệt kê tất cả bản ghi DNSKEY cho tên miền |
| `dnssec_check_rrsig` | Kiểm tra bản ghi RRSIG (Resource Record Signature) và ngày hết hạn |
| `dnssec_check_nsec` | Kiểm tra bản ghi NSEC/NSEC3 cho tên miền |
| `dnssec_algorithm_audit` | Kiểm kê tất cả thuật toán DNSSEC được sử dụng trong bản ghi DS, DNSKEY và RRSIG |
| `dnssec_key_rollover` | Kiểm tra các chỉ báo xoay khóa DNSSEC |
| `dnssec_full_audit` | Kiểm tra DNSSEC toàn diện: kết hợp tất cả 7 kiểm tra với báo cáo hợp nhất |

</details>

<details>
<summary><h3>:email: Bảo mật email (9)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `email_check_spf` | Kiểm tra bản ghi SPF (Sender Policy Framework) với phân tích cơ chế |
| `email_check_dkim` | Kiểm tra bản ghi DKIM bằng cách dò các selector phổ biến (google, selector1, dkim, v.v.) |
| `email_check_dmarc` | Kiểm tra bản ghi DMARC với phân tích chính sách và cấu hình báo cáo |
| `email_check_bimi` | Kiểm tra bản ghi BIMI (Brand Indicators for Message Identification) |
| `email_check_mta_sts` | Kiểm tra cấu hình MTA-STS (Mail Transfer Agent Strict Transport Security) |
| `email_check_dane` | Kiểm tra bản ghi DANE/TLSA cho các máy chủ MX của tên miền |
| `email_check_ptr` | Kiểm tra PTR và FCrDNS (Forward-Confirmed reverse DNS) cho các máy chủ MX |
| `email_spoofability_score` | Tính điểm khả năng giả mạo email (0-100) dựa trên SPF, DKIM, DMARC |
| `email_full_audit` | Kiểm tra bảo mật email toàn diện trên tất cả giao thức |

</details>

<details>
<summary><h3>:warning: Chiếm đoạt & Tiếp quản (9)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `hijack_dangling_cname` | Phát hiện bản ghi CNAME treo có thể cho phép chiếm đoạt tên miền phụ |
| `hijack_dangling_ns` | Phát hiện bản ghi NS treo có thể cho phép chiếm đoạt toàn bộ tên miền |
| `hijack_dangling_mx` | Phát hiện bản ghi MX treo có thể cho phép chiếm đoạt email |
| `hijack_ns_delegation` | Duyệt chuỗi ủy quyền DNS và xác minh tính nhất quán |
| `hijack_dns_rebinding` | Phát hiện ứng viên DNS rebinding qua thay đổi IP kết hợp TTL thấp |
| `hijack_registrar_security` | Kiểm tra tư thế bảo mật nhà đăng ký tên miền qua RDAP |
| `hijack_change_monitor` | Giám sát thay đổi bản ghi DNS bằng cách so sánh với baseline đã lưu |
| `hijack_subdomain_takeover` | Quét chiếm đoạt tên miền phụ toàn diện sử dụng nhật ký CT và phân giải CNAME |
| `hijack_bgp_impact` | Đánh giá tác động cấp BGP của chiếm đoạt tên miền qua tra cứu ASN Team Cymru |

</details>

<details>
<summary><h3>:hole: Phát hiện đường hầm DNS (7)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `tunnel_entropy_analysis` | Tính entropy Shannon cho mỗi nhãn tên miền phụ để phát hiện đường hầm |
| `tunnel_query_length` | Đo độ dài nhãn tên miền phụ và tổng truy vấn để phát hiện bất thường |
| `tunnel_txt_payload` | Phát hiện payload mã hóa trong bản ghi TXT: base64, hex, dấu hiệu nhị phân |
| `tunnel_record_anomaly` | Phân tích truy vấn để tìm mẫu lạm dụng loại bản ghi được sử dụng trong đường hầm |
| `tunnel_tool_signatures` | Khớp mẫu với các công cụ đã biết: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Phát hiện kênh bí mật qua phân tích thời gian beacon và phân tích mẫu nhãn |
| `tunnel_full_scan` | Kết hợp tất cả 6 kiểm tra đường hầm với điểm xác suất tổng thể (0-100) |

</details>

<details>
<summary><h3>:lock: Certificate Transparency (7)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `ct_search` | Tìm kiếm nhật ký CT qua crt.sh cho chứng chỉ được cấp cho tên miền |
| `ct_wildcard_audit` | Kiểm tra nhật ký CT cho chứng chỉ wildcard |
| `ct_unauthorized_detect` | Phát hiện chứng chỉ không được ủy quyền bằng cách đối chiếu nhật ký CT với bản ghi CAA |
| `ct_monitor` | Giám sát nhật ký CT cho chứng chỉ được cấp gần đây trong N ngày |
| `ct_check_caa` | Kiểm tra bản ghi DNS CAA (Certification Authority Authorization) |
| `ct_cert_inventory` | Xây dựng kho chứng chỉ đầy đủ từ nhật ký CT |
| `ct_expiry_monitor` | Tìm chứng chỉ hết hạn trong vòng N ngày |

</details>

<details>
<summary><h3>:globe_with_meridians: Tình báo tên miền (10)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `domain_whois` | Truy vấn RDAP để lấy thông tin WHOIS tên miền |
| `domain_age` | Xác định tuổi tên miền qua ngày tạo RDAP |
| `domain_history` | Truy xuất lịch sử sự kiện tên miền từ RDAP |
| `domain_expiry_risk` | Đánh giá rủi ro hết hạn tên miền qua RDAP |
| `domain_parked_detect` | Phát hiện xem tên miền có phải trang đỗ/rao bán hay không |
| `domain_dga_detect` | Phân tích tên miền để tìm đặc điểm DGA (Domain Generation Algorithm) |
| `domain_newly_registered` | Tìm kiếm nhật ký CT cho chứng chỉ được cấp gần đây để phát hiện tên miền mới |
| `domain_reputation` | Kiểm tra danh tiếng tên miền đa nguồn |
| `domain_hosting_info` | Lấy chi tiết hạ tầng lưu trữ cho tên miền |
| `domain_related` | Tìm tên miền liên quan qua NS, MX, IP chung và đồng xuất hiện CT |

</details>

<details>
<summary><h3>:dart: Typosquatting & Bảo vệ thương hiệu (8)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `typo_homoglyph` | Tạo biến thể tên miền giống nhau về mặt thị giác (o/0, l/1, rn/m, ký tự Cyrillic giống) |
| `typo_bitsquat` | Tạo tất cả biến thể lật một bit cho mỗi ký tự trong tên miền |
| `typo_tld_variation` | Kiểm tra các nhầm lẫn TLD phổ biến (.com/.co/.cm/.om/.net, v.v.) |
| `typo_combosquat` | Tạo tổ hợp thương hiệu+từ khóa (login-, secure-, my-, -app, v.v.) |
| `typo_soundsquat` | Tạo biến thể phát âm tương tự sử dụng thay thế âm thanh |
| `typo_idn_homograph` | Tạo biến thể homograph IDN sử dụng ký tự Cyrillic, Hy Lạp, Armenia |
| `typo_keyboard_proximity` | Tạo lỗi đánh máy lân cận bàn phím QWERTY: phím liền kề, bỏ sót, lặp, hoán đổi |
| `typo_full_scan` | Kết hợp tất cả 7 kỹ thuật typosquatting với kiểm tra đăng ký tùy chọn |

</details>

<details>
<summary><h3>:no_entry: Danh sách chặn & Danh tiếng (6)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `bl_check_dnsbl` | Kiểm tra một IP trên nhiều danh sách chặn dựa trên DNS (DNSBL/RBL) |
| `bl_check_surbl` | Kiểm tra tên miền trên danh sách chặn dựa trên tên miền (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Kiểm tra tên miền để tìm chỉ báo lừa đảo qua danh sách chặn và tuổi tên miền |
| `bl_check_malware` | Kiểm tra tên miền trên danh sách chặn mã độc chuyên biệt (abuse.ch, v.v.) |
| `bl_fast_flux_detect` | Phát hiện hành vi DNS fast-flux qua nhiều phân giải có đo thời gian |
| `bl_domain_score` | Điểm rủi ro tên miền tổng hợp (0-100) từ DNSBL, tuổi, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Bảo mật hạ tầng (9)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `infra_open_resolver` | Kiểm tra xem nameserver có phải resolver mở chấp nhận truy vấn đệ quy bên ngoài |
| `infra_amplification` | Đo hệ số khuếch đại DNS của nameserver |
| `infra_rate_limiting` | Kiểm tra giới hạn tốc độ phản hồi (RRL) trên nameserver |
| `infra_software_cve` | Nhận dạng phần mềm máy chủ DNS qua CHAOS version.bind |
| `infra_edns_compliance` | Kiểm tra tuân thủ EDNS0 của nameserver |
| `infra_tcp_fallback` | Kiểm tra hỗ trợ chuyển TCP cho phản hồi lớn |
| `infra_dns_cookie` | Kiểm tra hỗ trợ DNS Cookie (RFC 7873) |
| `infra_axfr_protection` | Kiểm tra bảo vệ chuyển vùng (AXFR) |
| `infra_ns_diversity` | Phân tích đa dạng nameserver (số lượng, phân bố ASN, mạng con /24) |

</details>

<details>
<summary><h3>:detective: Quyền riêng tư DNS (6)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `privacy_doh_test` | Kiểm tra kết nối và phản hồi điểm cuối DNS-over-HTTPS (DoH) |
| `privacy_dot_test` | Kiểm tra kết nối và bảo mật điểm cuối DNS-over-TLS (DoT) |
| `privacy_doq_test` | Kiểm tra hỗ trợ DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | Kiểm tra rò rỉ EDNS Client Subnet (ECS) trên resolver |
| `privacy_resolver_audit` | Kiểm tra quyền riêng tư toàn diện của resolver DNS |
| `privacy_leak_test` | Kiểm tra rò rỉ DNS: xác định resolver nào hệ thống của bạn thực sự sử dụng |

</details>

<details>
<summary><h3>:biohazard: DNS thụ động & Tình báo mối đe dọa (7)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `threat_passive_dns` | Truy vấn dữ liệu DNS thụ động cho tên miền |
| `threat_cohosting` | Phân tích đồng lưu trữ tên miền qua DNS ngược và nhật ký CT |
| `threat_ip_to_domains` | Phân giải IP thành tất cả tên miền đã biết qua bản ghi PTR và tìm kiếm nhật ký CT |
| `threat_malicious_feed` | Kiểm tra tên miền trên các nguồn tình báo mối đe dọa miễn phí (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Phân tích tên miền để tìm chỉ báo C2: điểm DGA, fast-flux, TTL thấp, DNSBL |
| `threat_actor_infra` | Bản đồ hạ tầng tên miền: NS, MX, IP, ASN (Team Cymru), nhà đăng ký (RDAP) |
| `threat_sinkhole_check` | Kiểm tra xem tên miền có phân giải đến các nhà vận hành sinkhole đã biết (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Tuân thủ & Báo cáo (5)</h3></summary>

| Công cụ | Mô tả |
|---------|-------|
| `report_rfc_compliance` | Kiểm tra tuân thủ RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | Kiểm tra theo chuẩn CIS DNS Benchmark: DNSSEC, xác thực email, đa dạng NS, chuyển vùng, ẩn phiên bản |
| `report_full_audit` | Kiểm tra toàn diện trên tất cả danh mục với đánh giá mức độ nghiêm trọng |
| `report_generate` | Kiểm tra đầy đủ với đầu ra định dạng JSON, Markdown hoặc SARIF |
| `report_compare` | So sánh kiểm tra hiện tại với baseline trước đó để phát hiện sai lệch |

</details>

---

## Cấu hình

### Biến môi trường

Tất cả biến môi trường đều **tùy chọn**. Chức năng cốt lõi (103 công cụ) hoạt động hoàn toàn qua truy vấn DNS cục bộ mà không cần gọi API bên ngoài.

```bash
# Tùy chọn: Resolver DNS tùy chỉnh (mặc định: resolver hệ thống)
export DNS_RESOLVER=8.8.8.8

# Tùy chọn: API SecurityTrails cho dữ liệu DNS thụ động phong phú
export SECURITYTRAILS_API_KEY=your-key

# Tùy chọn: API VirusTotal cho làm giàu danh tiếng tên miền
export VIRUSTOTAL_API_KEY=your-key

# Tùy chọn: API Google Safe Browsing cho kiểm tra URL lừa đảo/mã độc
export SAFEBROWSING_API_KEY=your-key
```

| Biến | Bắt buộc | Chức năng |
|------|----------|-----------|
| `DNS_RESOLVER` | Không | Ghi đè resolver DNS hệ thống cho tất cả truy vấn |
| `SECURITYTRAILS_API_KEY` | Không | Dữ liệu DNS thụ động và tình báo tên miền phong phú |
| `VIRUSTOTAL_API_KEY` | Không | Chấm điểm danh tiếng tên miền qua VirusTotal |
| `SAFEBROWSING_API_KEY` | Không | Kiểm tra Google Safe Browsing cho tên miền lừa đảo/mã độc |

**Không cần khóa API nào**, tất cả 103 công cụ đều hoạt động sử dụng truy vấn DNS cục bộ, resolver DNS công cộng, RDAP, crt.sh (Certificate Transparency) và danh sách chặn dựa trên DNS. Khóa API chỉ thêm làm giàu tùy chọn từ dịch vụ tình báo mối đe dọa bên thứ ba.

---

## Sử dụng CLI

```bash
# Hiển thị trợ giúp
npx dns-security-mcp --help

# Liệt kê tất cả 103 công cụ với mô tả
npx dns-security-mcp --list

# Chạy bất kỳ công cụ nào trực tiếp từ dòng lệnh
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Sử dụng Bun (khởi động nhanh hơn)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Với resolver DNS tùy chỉnh
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Kiến trúc

```
src/
  index.ts                # Điểm vào CLI (--help, --list, --tool, máy chủ stdio)
  protocol/
    mcp-server.ts         # Thiết lập máy chủ MCP (transport stdio)
    tools.ts              # Registry công cụ — tất cả 103 công cụ được tập hợp tại đây
  types/
    index.ts              # Kiểu dùng chung (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Client truy vấn DNS dùng chung (UDP/TCP, dns-packet)
    rate-limiter.ts       # Bộ giới hạn tốc độ theo provider
    cache.ts              # Cache TTL cho phản hồi DNS
  dns/                    # Công cụ trinh sát DNS (12)
  dnssec/                 # Công cụ xác thực DNSSEC (8)
  email/                  # Công cụ bảo mật email (9)
  hijack/                 # Công cụ chiếm đoạt & tiếp quản (9)
  tunnel/                 # Công cụ phát hiện đường hầm DNS (7)
  ct/                     # Công cụ Certificate Transparency (7)
  domain/                 # Công cụ tình báo tên miền (10)
  typo/                   # Công cụ typosquatting & bảo vệ thương hiệu (8)
  blocklist/              # Công cụ danh sách chặn & danh tiếng (6)
  infra/                  # Công cụ bảo mật hạ tầng (9)
  privacy/                # Công cụ quyền riêng tư DNS (6)
  threat/                 # Công cụ DNS thụ động & tình báo mối đe dọa (7)
  report/                 # Công cụ tuân thủ & báo cáo (5)
  data/                   # Dữ liệu tĩnh (selector DKIM, danh sách DNSBL, chữ ký công cụ)
```

**Quyết định thiết kế:**

- **3 phụ thuộc, không gì khác** &mdash; `@modelcontextprotocol/sdk` cho giao thức MCP, `zod` cho xác thực đầu vào, `dns-packet` cho tạo gói DNS thô. Không có cây phụ thuộc phình to. Không có module native. Không có binding C.
- **100% cục bộ cốt lõi** &mdash; Mọi công cụ hoạt động qua truy vấn DNS trực tiếp sử dụng socket `dgram` (UDP) và `net` (TCP) với `dns-packet` cho mã hóa/giải mã định dạng wire. Không cần gọi API bên ngoài cho bất kỳ chức năng cốt lõi nào.
- **13 provider, 1 máy chủ** &mdash; Mỗi danh mục bảo mật là một module độc lập. Tác tử AI chọn công cụ nào sử dụng dựa trên bối cảnh điều tra.
- **Truy cập DNS thô** &mdash; Khác với các công cụ xây dựng trên `dns.resolve()`, dns-security-mcp tạo các gói DNS thô. Điều này cho phép truy vấn bản ghi DNSSEC (DS, DNSKEY, RRSIG, NSEC), truy vấn lớp CHAOS (version.bind), truy vấn không đệ quy (dò bộ nhớ đệm), thử AXFR (chuyển vùng) và tùy chọn EDNS &mdash; không điều nào có thể thực hiện với module DNS tích hợp sẵn của Node.
- **Cache TTL** &mdash; Phản hồi DNS được cache theo giá trị TTL bản ghi. Truy vấn nhật ký CT được cache 15 phút. Phản hồi RDAP được cache 10 phút. Ngăn truy vấn dư thừa trong quy trình đa công cụ.
- **Suy giảm duyên dáng** &mdash; Thiếu khóa API không bao giờ làm crash máy chủ. Công cụ làm giàu tùy chọn trả về thông báo rõ ràng: "Đặt SECURITYTRAILS_API_KEY để có dữ liệu DNS thụ động phong phú."
- **Nhiều định dạng đầu ra** &mdash; Báo cáo có thể tạo dưới dạng JSON (đọc bằng máy), Markdown (đọc bằng người) hoặc SARIF (tích hợp IDE/CI).

---

## Một phần của Bộ bảo mật MCP

| Dự án | Lĩnh vực | Công cụ |
|--------|----------|---------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Kiểm tra bảo mật dựa trên trình duyệt | 39 công cụ |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Bảo mật đám mây (AWS/Azure/GCP) | 38 công cụ |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | Tư thế bảo mật GitHub | 39 công cụ |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Tình báo lỗ hổng | 23 công cụ |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT & trinh sát | 37 công cụ |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Dark web & tình báo mối đe dọa | 66 công cụ |
| **dns-security-mcp** | **Tình báo bảo mật DNS** | **103 công cụ** |

---

## Đóng góp

Chúng tôi hoan nghênh đóng góp. Xem [CONTRIBUTING.md](../CONTRIBUTING.md) để biết hướng dẫn.

---

<p align="center">
<b>Chỉ dành cho kiểm tra và đánh giá bảo mật được ủy quyền.</b><br>
Luôn đảm bảo bạn có sự cho phép phù hợp trước khi thực hiện kiểm tra bảo mật DNS trên bất kỳ mục tiêu nào.
</p>

<p align="center">
  <a href="../LICENSE">Giấy phép MIT</a> &bull; Xây dựng bởi <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

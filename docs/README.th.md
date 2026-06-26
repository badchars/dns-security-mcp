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
  <strong>ไทย</strong> |
  <a href="README.tr.md">Türkçe</a> |
  <a href="README.uk.md">Українська</a> |
  <a href="README.bn.md">বাংলা</a> |
  <a href="README.el.md">Ελληνικά</a> |
  <a href="README.vi.md">Tiếng Việt</a> |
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

<h3 align="center">ชุดเครื่องมือรักษาความปลอดภัย DNS ที่ครอบคลุมที่สุดสำหรับ AI เอเจนต์</h3>

<p align="center">
  การตรวจสอบ DNSSEC, การตรวจจับ subdomain takeover, การวิเคราะห์ DNS tunneling, typosquatting, การตรวจสอบความปลอดภัยอีเมล, การเฝ้าระวัง Certificate Transparency, การตรวจสอบ blocklist, การเสริมความแข็งแกร่งของโครงสร้างพื้นฐาน &mdash; รวมเป็นหนึ่งเดียวในเซิร์ฟเวอร์ MCP เดียว<br>
  <b>103 เครื่องมือ 13 หมวดหมู่ 3 dependencies ทำงานแบบ local 100%</b> ไม่จำเป็นต้องเรียก API ภายนอกสำหรับฟังก์ชันหลัก
</p>

<br>

<p align="center">
  <a href="#ปัญหา">ปัญหา</a> &bull;
  <a href="#แตกต่างอย่างไร">แตกต่างอย่างไร</a> &bull;
  <a href="#เริ่มต้นอย่างรวดเร็ว">เริ่มต้นอย่างรวดเร็ว</a> &bull;
  <a href="#ai-ทำอะไรได้บ้าง">AI ทำอะไรได้บ้าง</a> &bull;
  <a href="#รายการเครื่องมือ-103-เครื่องมือ">เครื่องมือ (103)</a> &bull;
  <a href="#การกำหนดค่า">การกำหนดค่า</a> &bull;
  <a href="#การใช้งาน-cli">การใช้งาน CLI</a> &bull;
  <a href="#สถาปัตยกรรม">สถาปัตยกรรม</a> &bull;
  <a href="CONTRIBUTING.md">การมีส่วนร่วม</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 Tools">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 Dependencies">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API Keys Optional">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp demo" width="800">
</p>

---

## ปัญหา

DNS เป็นรากฐานของบริการอินเทอร์เน็ตทุกอย่าง และเป็นพื้นผิวการโจมตีที่ถูกมองข้ามมากที่สุด DNSSEC ที่กำหนดค่าผิดพลาด, CNAME records ที่ค้างอยู่, SPF/DKIM/DMARC ที่ขาดหาย, DNS tunneling, โดเมน typosquatting, ใบรับรองที่กำลังจะหมดอายุ, open resolvers &mdash; เวกเตอร์การโจมตีอยู่ทุกหนแห่ง แต่เครื่องมือสำหรับตรวจจับนั้นกระจัดกระจายอยู่ในยูทิลิตี้เฉพาะทางหลายสิบตัว แต่ละตัวมีไวยากรณ์ รูปแบบผลลัพธ์ และเส้นโค้งการเรียนรู้ของตัวเอง

```
เวิร์กโฟลว์ความปลอดภัย DNS แบบดั้งเดิม:
  ตรวจสอบ DNS records             ->  dig / nslookup (แยกวิเคราะห์ด้วยตนเอง)
  ตรวจสอบ DNSSEC                  ->  dnsviz.net web UI + delv CLI
  ตรวจสอบความปลอดภัยอีเมล        ->  mxtoolbox.com + dmarcian.com (2 web UIs)
  ตรวจจับ subdomain takeover      ->  subjack / nuclei + ตรวจสอบ CNAME ด้วยตนเอง
  ค้นหา DNS tunneling             ->  Wireshark pcap + สคริปต์ที่เขียนเอง
  เฝ้าระวังใบรับรอง               ->  crt.sh web UI + certspotter
  ตรวจสอบ typosquatting            ->  dnstwist CLI + ตรวจสอบด้วยตนเอง
  สแกน blocklists                 ->  multirbl.valli.org + spamhaus lookup
  ทดสอบโครงสร้างพื้นฐาน           ->  CLI tools หลายตัว + web checkers
  สร้างรายงานการปฏิบัติตาม        ->  คัดลอก-วางทุกอย่างลงเอกสาร
  ─────────────────────────────────
  รวม: 8+ เครื่องมือ, 5+ web UIs, ใช้เวลาหลายชั่วโมงในการเชื่อมโยงข้อมูลด้วยตนเอง
```

**dns-security-mcp** มอบเครื่องมือ 103 ตัวใน 13 หมวดหมู่ให้กับ AI เอเจนต์ของคุณผ่าน [Model Context Protocol](https://modelcontextprotocol.io) เอเจนต์จะทำการสำรวจ DNS, ตรวจสอบเชน DNSSEC, ตรวจสอบการยืนยันตัวตนอีเมล, ตรวจจับความเสี่ยงจากการถูกแย่งชิง, ระบุ tunneling, เฝ้าระวังใบรับรอง, จับ typosquatting, ตรวจสอบ blocklists, เสริมความแข็งแกร่งของโครงสร้างพื้นฐาน และสร้างรายงานการปฏิบัติตาม &mdash; ทั้งหมดในการสนทนาเดียว ทั้งหมดจากการ query DNS แบบ local

```
เมื่อใช้ dns-security-mcp:
  คุณ: "ทำการตรวจสอบความปลอดภัยเต็มรูปแบบของ example.com"

  เอเจนต์: -> dns_lookup: แก้ไขได้ 14 ประเภท record พบ 3 nameservers
           -> dnssec_full_audit: DNSSEC ถูกเซ็น, เชนถูกต้อง, RRSIG หมดอายุใน 12 วัน
           -> email_full_audit: มี SPF (เข้มงวด), พบ DKIM (3 selectors),
              DMARC p=reject — ความปลอดภัยอีเมลยอดเยี่ยม
           -> hijack_subdomain_takeover: ตรวจพบ CNAME ค้าง 2 รายการ (staging, old-api)
           -> ct_unauthorized_detect: พบใบรับรอง 1 ฉบับจาก CA ที่ไม่ได้รับอนุญาต
           -> bl_domain_score: คะแนนความเสี่ยง 15/100 — สะอาด
           -> infra_ns_diversity: มี 4 NS ใน 3 ASNs — ความหลากหลายดี
           -> report_generate: สร้างรายงาน SARIF ฉบับเต็มแล้ว

           "example.com มีสถานะความปลอดภัย DNS และอีเมลที่แข็งแกร่ง
            พบปัญหาร้ายแรง 2 ประการ: staging.example.com และ old-api.example.com
            มี CNAME records ค้างที่ชี้ไปยังบริการที่ปลดระวางแล้ว —
            มีความเสี่ยงจาก subdomain takeover ทันที พบใบรับรอง 1 ฉบับจาก
            CA ที่ไม่ได้รับอนุญาต (Let's Debug) ใน CT logs DNSSEC RRSIG
            หมดอายุใน 12 วัน — กำหนดการหมุนเวียนคีย์"
```

---

## แตกต่างอย่างไร

เครื่องมือ DNS ส่วนใหญ่ให้ records ดิบๆ กับคุณ dns-security-mcp มอบความสามารถให้ AI เอเจนต์ของคุณในการ**วิเคราะห์พื้นผิวการโจมตี DNS ทั้งหมดพร้อมกัน**

<table>
<thead>
<tr>
<th></th>
<th>วิธีดั้งเดิม</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>อินเทอร์เฟซ</b></td>
<td>CLI tools 8+ ตัว, web UIs 5+ ตัว, แยกวิเคราะห์ด้วยตนเอง</td>
<td>MCP &mdash; AI เอเจนต์เรียกใช้เครื่องมือแบบสนทนา</td>
</tr>
<tr>
<td><b>ความครอบคลุม</b></td>
<td>ทีละหมวดหมู่</td>
<td>13 หมวดหมู่, 103 เครื่องมือ query แบบขนาน</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net สำหรับแสดงภาพ, delv สำหรับตรวจสอบ</td>
<td>เอเจนต์ตรวจสอบเชนความเชื่อถือทั้งหมด ตรวจ DS/DNSKEY/RRSIG/NSEC ตรวจสอบอัลกอริทึม ตรวจจับการหมุนเวียนคีย์</td>
</tr>
<tr>
<td><b>ความปลอดภัยอีเมล</b></td>
<td>mxtoolbox + dmarcian + ตรวจสอบด้วยตนเอง</td>
<td>เอเจนต์ตรวจสอบ SPF + DKIM (12 selectors) + DMARC + BIMI + MTA-STS + DANE + PTR + คะแนนการปลอมแปลง</td>
</tr>
<tr>
<td><b>การแย่งชิง</b></td>
<td>subjack สำหรับ CNAMEs, ตรวจสอบ NS/MX ด้วยตนเอง</td>
<td>เอเจนต์ตรวจสอบ CNAME + NS + MX ค้าง, เชนการมอบหมาย, DNS rebinding, ความปลอดภัยผู้ให้บริการจดทะเบียน, ผลกระทบ BGP</td>
</tr>
<tr>
<td><b>Tunneling</b></td>
<td>Wireshark + สคริปต์ที่เขียนเอง</td>
<td>เอเจนต์ทำการวิเคราะห์ entropy, ตรวจสอบความยาว, ตรวจจับ TXT payload, ลายเซ็นของเครื่องมือ (iodine, dnscat2, Cobalt Strike), วิเคราะห์เวลา covert channel</td>
</tr>
<tr>
<td><b>API keys</b></td>
<td>หลากหลาย มักจำเป็น</td>
<td>ทำงานแบบ local 100% &mdash; API keys เป็นตัวเลือกเสริมเท่านั้น</td>
</tr>
<tr>
<td><b>Dependencies</b></td>
<td>เครื่องมือหลายสิบตัวที่ต้องติดตั้ง</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 dependencies, ไม่ต้องตั้งค่า</td>
</tr>
<tr>
<td><b>ผลลัพธ์</b></td>
<td>ข้อความดิบ, เชื่อมโยงข้อมูลด้วยตนเอง</td>
<td>รายงาน JSON, Markdown หรือ SARIF &mdash; AI เชื่อมโยงผลการค้นพบโดยอัตโนมัติ</td>
</tr>
</tbody>
</table>

---

## เริ่มต้นอย่างรวดเร็ว

### ตัวเลือกที่ 1: npx (ไม่ต้องติดตั้ง)

```bash
npx dns-security-mcp
```

เครื่องมือทั้ง 103 ตัวใช้งานได้ทันที ไม่จำเป็นต้องใช้ API keys สำหรับฟังก์ชันหลัก &mdash; ทุกอย่างทำงานผ่าน local DNS queries

### ตัวเลือกที่ 2: bunx (เร็วกว่า)

```bash
bunx dns-security-mcp
```

### ตัวเลือกที่ 3: Clone

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### เชื่อมต่อกับ AI เอเจนต์ของคุณ

<details open>
<summary><b>Claude Code</b></summary>

```bash
# ใช้ npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# ใช้ local clone
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

เพิ่มใน `~/Library/Application Support/Claude/claude_desktop_config.json`:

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
<summary><b>Cursor / Windsurf / MCP clients อื่นๆ</b></summary>

ใช้รูปแบบการกำหนดค่า JSON เดียวกัน ชี้คำสั่งไปที่ `npx dns-security-mcp` หรือพาธการติดตั้งแบบ local ของคุณ

</details>

### เริ่ม query

```
คุณ: "ตรวจสอบว่า example.com มีปัญหาความปลอดภัย DNS หรือไม่"
```

แค่นั้นเอง เอเจนต์จะทำการสำรวจ ตรวจสอบ DNSSEC ตรวจสอบความปลอดภัยอีเมล สแกนความเสี่ยงจากการถูกแย่งชิง และอื่นๆ &mdash; โดยอัตโนมัติ

---

## AI ทำอะไรได้บ้าง

### การตรวจสอบความปลอดภัยเต็มรูปแบบ

```
คุณ: "ทำการตรวจสอบความปลอดภัย DNS อย่างครอบคลุมสำหรับ target.com"

เอเจนต์: -> report_full_audit {domain: "target.com"}
         -> "การตรวจสอบความปลอดภัย DNS ฉบับเต็มสำหรับ target.com:
            วิกฤต: CNAME ค้าง 2 รายการ (เสี่ยงต่อ subdomain takeover)
            สูง: ไม่ได้เปิดใช้ DNSSEC — เสี่ยงต่อ cache poisoning
            สูง: นโยบาย DMARC เป็น 'none' — สามารถปลอมแปลงอีเมลได้
            ปานกลาง: ไม่ได้กำหนดค่า MTA-STS
            ต่ำ: NS servers 2 ตัวอยู่ใน /24 subnet เดียวกัน
            คะแนน: 42/100 — ต้องปรับปรุงอย่างมาก
            สร้างรายงาน SARIF ฉบับเต็มพร้อมผลการค้นพบ 8 รายการ"
```

### การประเมินการปลอมแปลงอีเมล

```
คุณ: "มีคนสามารถปลอมแปลงอีเมลจากโดเมน bigcorp.com ของเราได้ไหม?"

เอเจนต์: -> email_spoofability_score {domain: "bigcorp.com"}
         -> email_check_spf {domain: "bigcorp.com"}
         -> email_check_dmarc {domain: "bigcorp.com"}
         -> email_check_dkim {domain: "bigcorp.com"}
         -> "คะแนนการปลอมแปลง: 72/100 (ความเสี่ยงสูง)
            SPF: มีอยู่แต่ใช้ ~all (softfail) แทนที่จะเป็น -all
            DKIM: พบเพียง 1 selector (google) ขาด selectors อื่น
            DMARC: นโยบายเป็น p=none ไม่มีการรายงาน rua
            คำแนะนำ: เปลี่ยน SPF เป็น -all ตั้ง DMARC p=reject
            เพิ่ม DKIM สำหรับบริการส่งทั้งหมด"
```

### การค้นหา Subdomain Takeover

```
คุณ: "ตรวจสอบ subdomains ทั้งหมดของ startup.io สำหรับความเสี่ยง takeover"

เอเจนต์: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
         -> hijack_dangling_cname {domain: "startup.io"}
         -> hijack_dangling_ns {domain: "startup.io"}
         -> hijack_dangling_mx {domain: "startup.io"}
         -> "พบ subdomains 4 ตัวที่มีความเสี่ยง:
            วิกฤต: docs.startup.io -> CNAME ไปยัง ReadTheDocs (ไม่ได้จดทะเบียน)
            วิกฤต: staging.startup.io -> CNAME ไปยัง Heroku (แอปถูกลบแล้ว)
            สูง: old-blog.startup.io -> CNAME ไปยัง Ghost.io (หมดอายุแล้ว)
            ปานกลาง: mail2.startup.io -> MX ชี้ไปยังเซิร์ฟเวอร์ที่ปลดระวางแล้ว
            ทั้ง 4 สามารถถูกยึดโดยผู้โจมตี ต้องดำเนินการทันที"
```

### การตรวจจับ DNS Tunneling

```
คุณ: "วิเคราะห์ DNS queries เหล่านี้สำหรับ tunneling: [รายการ queries ที่น่าสงสัย]"

เอเจนต์: -> tunnel_full_scan {queries: [...], timestamps: [...]}
         -> "ความน่าจะเป็นของ tunneling: 94/100 (สูงมาก)
            Entropy: เฉลี่ย 4.8 บิต/อักขระ (ปกติ <3.5)
            ความยาว query: เฉลี่ย 180+ อักขระ (ปกติ <50)
            ลายเซ็นเครื่องมือ: ตรงกับรูปแบบการเข้ารหัส iodine
            Covert channel: ตรวจพบ beaconing ทุก 30 วินาที
            TXT payloads: ข้อมูลที่เข้ารหัส Base64 ใน responses
            ผลวิเคราะห์: DNS tunnel ที่ทำงานอยู่ น่าจะเป็น iodine-based C2"
```

### การตรวจจับ Typosquatting

```
คุณ: "ค้นหาโดเมน typosquatting ที่มุ่งเป้า mybank.com"

เอเจนต์: -> typo_full_scan {domain: "mybank.com", check_registered: true}
         -> "สร้างตัวแปร typosquat 847 รูปแบบจาก 7 เทคนิค
            42 รายการถูกจดทะเบียนและ resolve ได้:
            - myb4nk.com (homoglyph) -> resolve ไปที่ 185.x.x.x (น่าสงสัย)
            - mybank.co (TLD variation) -> หน้า parked
            - my-bank.com (combosquat) -> ตรวจพบหน้า phishing
            - mybanк.com (IDN/Cyrillic 'к') -> redirect ไปยังตัวเก็บข้อมูลรับรอง
            ความเสี่ยงสูง: 4 โดเมนกำลังให้บริการเนื้อหา phishing อยู่
            แนะนำให้ส่งคำร้อง takedown สำหรับ mybanк.com และ my-bank.com"
```

### การเฝ้าระวัง Certificate Transparency

```
คุณ: "เฝ้าระวังใบรับรองที่ออกสำหรับโดเมนของเราใน 7 วันที่ผ่านมา"

เอเจนต์: -> ct_monitor {domain: "company.com", days: 7}
         -> ct_unauthorized_detect {domain: "company.com"}
         -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
         -> "กิจกรรมใบรับรองสำหรับ company.com (7 วันที่ผ่านมา):
            ออกใบรับรองใหม่ 3 ฉบับ:
            - *.company.com โดย Let's Encrypt (ตามที่คาดไว้)
            - api.company.com โดย DigiCert (ตามที่คาดไว้)
            - company.com โดย GoGetSSL (ไม่ได้รับอนุญาต — ไม่อยู่ใน CAA)
            กำลังจะหมดอายุ: ใบรับรอง 2 ฉบับหมดอายุภายใน 30 วัน
            การดำเนินการ: ตรวจสอบใบรับรอง GoGetSSL — CAA
            record ของคุณอนุญาตเฉพาะ Let's Encrypt และ DigiCert"
```

---

## รายการเครื่องมือ (103 เครื่องมือ)

### ภาพรวมหมวดหมู่

| หมวดหมู่ | เครื่องมือ | คำอธิบาย |
|----------|-----------|----------|
| :mag: [การสำรวจ DNS](#-การสำรวจ-dns-12) | 12 | ค้นหา record, zone transfer, cache snooping, NSEC walking, propagation, split-horizon |
| :shield: [การตรวจสอบ DNSSEC](#-การตรวจสอบ-dnssec-8) | 8 | เชนความเชื่อถือ, ตรวจ DS/DNSKEY/RRSIG/NSEC, ตรวจสอบอัลกอริทึม, การหมุนเวียนคีย์ |
| :email: [ความปลอดภัยอีเมล](#-ความปลอดภัยอีเมล-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, คะแนนการปลอมแปลง |
| :warning: [การแย่งชิงและ Takeover](#-การแย่งชิงและ-takeover-9) | 9 | CNAME/NS/MX ค้าง, เชนการมอบหมาย, DNS rebinding, ความปลอดภัยผู้จดทะเบียน, ผลกระทบ BGP |
| :hole: [การตรวจจับ DNS Tunneling](#-การตรวจจับ-dns-tunneling-7) | 7 | วิเคราะห์ entropy, ตรวจความยาว, TXT payloads, ลายเซ็นเครื่องมือ, covert channels |
| :lock: [Certificate Transparency](#-certificate-transparency-7) | 7 | ค้นหา CT log, ตรวจสอบ wildcard, ตรวจจับ CA ไม่ได้รับอนุญาต, เฝ้าระวังการหมดอายุ |
| :globe_with_meridians: [ข่าวกรองโดเมน](#-ข่าวกรองโดเมน-10) | 10 | WHOIS/RDAP, อายุโดเมน, ประวัติ, ตรวจจับ DGA, ชื่อเสียง, ข้อมูลโฮสติ้ง |
| :dart: [Typosquatting และการปกป้องแบรนด์](#-typosquatting-และการปกป้องแบรนด์-8) | 8 | Homoglyph, bitsquat, TLD variation, combosquat, soundsquat, IDN homograph, keyboard proximity |
| :no_entry: [Blocklist และชื่อเสียง](#-blocklist-และชื่อเสียง-6) | 6 | DNSBL/RBL, SURBL, รายการ phishing, รายการ malware, ตรวจจับ fast-flux, คะแนนความเสี่ยง |
| :gear: [ความปลอดภัยโครงสร้างพื้นฐาน](#-ความปลอดภัยโครงสร้างพื้นฐาน-9) | 9 | Open resolver, amplification, rate limiting, CVE ซอฟต์แวร์, EDNS, TCP fallback, DNS cookies |
| :detective: [ความเป็นส่วนตัว DNS](#-ความเป็นส่วนตัว-dns-6) | 6 | ทดสอบ DoH, DoT, DoQ, ตรวจจับ ECS leak, ตรวจสอบ resolver, ทดสอบ DNS leak |
| :biohazard: [Passive DNS และข่าวกรองภัยคุกคาม](#-passive-dns-และข่าวกรองภัยคุกคาม-7) | 7 | Passive DNS, co-hosting, IP-to-domains, ฟีด malicious, ตรวจจับ C2, ตรวจสอบ sinkhole |
| :page_facing_up: [การปฏิบัติตามและการรายงาน](#-การปฏิบัติตามและการรายงาน-5) | 5 | ตรวจสอบ RFC, CIS benchmarks, ตรวจสอบเต็มรูปแบบ, รายงาน SARIF/Markdown/JSON, เปรียบเทียบ baseline |

---

<details open>
<summary><h3>:mag: การสำรวจ DNS (12)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `dns_lookup` | แก้ไข DNS record ทุกประเภทสำหรับโดเมนแบบขนาน |
| `dns_reverse` | ทำ PTR (reverse DNS) lookup พร้อมการตรวจสอบ Forward Confirmed rDNS (FCrDNS) |
| `dns_zone_transfer` | พยายาม AXFR (full zone transfer) กับ nameserver ของโดเมนผ่าน TCP |
| `dns_subdomain_enum` | ค้นหา subdomains โดยใช้การค้นหา CT (Certificate Transparency) log แบบ passive ผ่าน crt.sh |
| `dns_cache_snoop` | ทำ DNS cache snooping โดยส่ง non-recursive query (RD=0) ไปยัง nameserver |
| `dns_nsec_walk` | พยายาม DNSSEC NSEC zone walking เพื่อค้นหาชื่อโดเมนใน signed zone |
| `dns_wildcard_detect` | ตรวจจับการกำหนดค่า wildcard DNS โดย resolve subdomains สุ่มที่ไม่มีอยู่จริง |
| `dns_server_fingerprint` | ตรวจจับลายนิ้วมือ DNS server โดย query CHAOS class TXT records (version.bind) |
| `dns_recursive_check` | ทดสอบว่า nameserver เป็น open recursive resolver หรือไม่ (RD=1 สำหรับโดเมนภายนอก) |
| `dns_propagation` | ตรวจสอบ DNS propagation โดย query public resolvers ที่กระจายทั่วโลก 20+ ตัว |
| `dns_split_horizon` | ตรวจจับ split-horizon (split-brain) DNS โดยเปรียบเทียบ responses ของ resolver ภายในกับภายนอก |
| `dns_ttl_analysis` | วิเคราะห์ค่า DNS TTL สำหรับ record ทุกประเภทของโดเมน |

</details>

<details>
<summary><h3>:shield: การตรวจสอบ DNSSEC (8)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `dnssec_validate` | การตรวจสอบเชนความเชื่อถือ DNSSEC เต็มรูปแบบจาก root ไปยัง TLD ไปยังโดเมน |
| `dnssec_check_ds` | ตรวจสอบ DS (Delegation Signer) records สำหรับโดเมน |
| `dnssec_check_dnskey` | แสดง DNSKEY records ทั้งหมดสำหรับโดเมน |
| `dnssec_check_rrsig` | ตรวจสอบ RRSIG (Resource Record Signature) records และการหมดอายุ |
| `dnssec_check_nsec` | ตรวจสอบ NSEC/NSEC3 records สำหรับโดเมน |
| `dnssec_algorithm_audit` | สำรวจอัลกอริทึม DNSSEC ทั้งหมดที่ใช้ใน DS, DNSKEY และ RRSIG records |
| `dnssec_key_rollover` | ตรวจสอบตัวบ่งชี้การหมุนเวียนคีย์ DNSSEC |
| `dnssec_full_audit` | การตรวจสอบ DNSSEC แบบครอบคลุม: 7 การตรวจสอบรวมกันพร้อมรายงานรวม |

</details>

<details>
<summary><h3>:email: ความปลอดภัยอีเมล (9)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `email_check_spf` | ตรวจสอบ SPF (Sender Policy Framework) record พร้อมวิเคราะห์กลไก |
| `email_check_dkim` | ตรวจสอบ DKIM records โดยสำรวจ selectors ทั่วไป (google, selector1, dkim เป็นต้น) |
| `email_check_dmarc` | ตรวจสอบ DMARC record พร้อมวิเคราะห์นโยบายและการกำหนดค่าการรายงาน |
| `email_check_bimi` | ตรวจสอบ BIMI (Brand Indicators for Message Identification) record |
| `email_check_mta_sts` | ตรวจสอบการกำหนดค่า MTA-STS (Mail Transfer Agent Strict Transport Security) |
| `email_check_dane` | ตรวจสอบ DANE/TLSA records สำหรับ MX hosts ของโดเมน |
| `email_check_ptr` | ตรวจสอบ PTR และ FCrDNS (Forward-Confirmed reverse DNS) สำหรับ MX hosts |
| `email_spoofability_score` | คำนวณคะแนนการปลอมแปลงอีเมล (0-100) จาก SPF, DKIM, DMARC |
| `email_full_audit` | การตรวจสอบความปลอดภัยอีเมลอย่างครอบคลุมครบทุกโปรโตคอล |

</details>

<details>
<summary><h3>:warning: การแย่งชิงและ Takeover (9)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `hijack_dangling_cname` | ตรวจจับ CNAME records ค้างที่อาจทำให้เกิด subdomain takeover |
| `hijack_dangling_ns` | ตรวจจับ NS records ค้างที่อาจทำให้เกิด full domain takeover |
| `hijack_dangling_mx` | ตรวจจับ MX records ค้างที่อาจทำให้เกิดการแย่งชิงอีเมล |
| `hijack_ns_delegation` | ตรวจสอบเชนการมอบหมาย DNS และยืนยันความสอดคล้อง |
| `hijack_dns_rebinding` | ตรวจจับตัวเลือก DNS rebinding ผ่านการเปลี่ยน IP ร่วมกับ TTL ต่ำ |
| `hijack_registrar_security` | ตรวจสอบสถานะความปลอดภัยของผู้จดทะเบียนโดเมนผ่าน RDAP |
| `hijack_change_monitor` | เฝ้าระวังการเปลี่ยนแปลง DNS record โดยเปรียบเทียบกับ baseline ที่จัดเก็บไว้ |
| `hijack_subdomain_takeover` | สแกน subdomain takeover เต็มรูปแบบโดยใช้ CT logs และ CNAME resolution |
| `hijack_bgp_impact` | ประเมินผลกระทบระดับ BGP ของการแย่งชิงโดเมนผ่าน Team Cymru ASN lookup |

</details>

<details>
<summary><h3>:hole: การตรวจจับ DNS Tunneling (7)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `tunnel_entropy_analysis` | คำนวณ Shannon entropy ต่อ subdomain label เพื่อตรวจจับ tunneling |
| `tunnel_query_length` | วัดความยาว subdomain label และ query ทั้งหมดเพื่อตรวจจับความผิดปกติ |
| `tunnel_txt_payload` | ตรวจจับ payloads ที่เข้ารหัสใน TXT records: base64, hex, binary markers |
| `tunnel_record_anomaly` | วิเคราะห์ queries สำหรับรูปแบบการใช้ record type ในทางที่ผิดที่ใช้ใน tunneling |
| `tunnel_tool_signatures` | จับคู่รูปแบบกับเครื่องมือที่รู้จัก: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | ตรวจจับ covert channels ผ่านการวิเคราะห์เวลา beaconing และรูปแบบ label |
| `tunnel_full_scan` | 6 การตรวจสอบ tunnel รวมกันพร้อมคะแนนความน่าจะเป็นรวม (0-100) |

</details>

<details>
<summary><h3>:lock: Certificate Transparency (7)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `ct_search` | ค้นหา CT logs ผ่าน crt.sh สำหรับใบรับรองที่ออกให้โดเมน |
| `ct_wildcard_audit` | ตรวจสอบ CT logs สำหรับใบรับรอง wildcard |
| `ct_unauthorized_detect` | ตรวจจับใบรับรองที่ไม่ได้รับอนุญาตโดยเปรียบเทียบ CT logs กับ CAA records |
| `ct_monitor` | เฝ้าระวัง CT logs สำหรับใบรับรองที่ออกเมื่อไม่นานนี้ภายใน N วัน |
| `ct_check_caa` | ตรวจสอบ CAA (Certification Authority Authorization) DNS records |
| `ct_cert_inventory` | สร้างรายการใบรับรองเต็มรูปแบบจาก CT logs |
| `ct_expiry_monitor` | ค้นหาใบรับรองที่หมดอายุภายใน N วัน |

</details>

<details>
<summary><h3>:globe_with_meridians: ข่าวกรองโดเมน (10)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `domain_whois` | สอบถาม RDAP สำหรับข้อมูล WHOIS ของโดเมน |
| `domain_age` | ระบุอายุโดเมนผ่านวันที่สร้าง RDAP |
| `domain_history` | ดึงประวัติเหตุการณ์โดเมนจาก RDAP |
| `domain_expiry_risk` | ประเมินความเสี่ยงการหมดอายุโดเมนผ่าน RDAP |
| `domain_parked_detect` | ตรวจจับว่าโดเมนเป็นหน้า parked/ขายหรือไม่ |
| `domain_dga_detect` | วิเคราะห์โดเมนสำหรับลักษณะ DGA (Domain Generation Algorithm) |
| `domain_newly_registered` | ค้นหา CT logs สำหรับใบรับรองที่ออกเมื่อเร็วๆ นี้เพื่อค้นหาโดเมนใหม่ |
| `domain_reputation` | ตรวจสอบชื่อเสียงโดเมนจากหลายแหล่ง |
| `domain_hosting_info` | รับรายละเอียดโครงสร้างพื้นฐานโฮสติ้งของโดเมน |
| `domain_related` | ค้นหาโดเมนที่เกี่ยวข้องผ่าน NS, MX, IP ที่ใช้ร่วมกัน และ CT co-occurrence |

</details>

<details>
<summary><h3>:dart: Typosquatting และการปกป้องแบรนด์ (8)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `typo_homoglyph` | สร้างตัวแปรโดเมนที่มีลักษณะคล้ายกัน (o/0, l/1, rn/m, Cyrillic lookalikes) |
| `typo_bitsquat` | สร้างตัวแปร single-bit-flip ทั้งหมดของแต่ละอักขระในโดเมน |
| `typo_tld_variation` | ทดสอบ TLD ที่สับสนกันบ่อย (.com/.co/.cm/.om/.net เป็นต้น) |
| `typo_combosquat` | สร้างการรวม brand+keyword (login-, secure-, my-, -app เป็นต้น) |
| `typo_soundsquat` | สร้างตัวแปรที่ออกเสียงคล้ายกันโดยใช้การแทนที่เสียง |
| `typo_idn_homograph` | สร้างตัวแปร IDN homograph โดยใช้อักขระ Cyrillic, Greek, Armenian |
| `typo_keyboard_proximity` | สร้าง typos จากตำแหน่งคีย์บอร์ด QWERTY ใกล้เคียง: คีย์ข้างเคียง, ตัดออก, พิมพ์ซ้ำ, สลับ |
| `typo_full_scan` | 7 เทคนิค typosquatting รวมกันพร้อมตัวเลือกตรวจสอบการจดทะเบียน |

</details>

<details>
<summary><h3>:no_entry: Blocklist และชื่อเสียง (6)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `bl_check_dnsbl` | ตรวจสอบ IP กับ DNS-based blocklists หลายตัว (DNSBL/RBL) |
| `bl_check_surbl` | ตรวจสอบโดเมนกับ domain-based blocklists (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | ตรวจสอบโดเมนสำหรับตัวบ่งชี้ phishing ผ่าน blocklists และอายุโดเมน |
| `bl_check_malware` | ตรวจสอบโดเมนกับ blocklists เฉพาะ malware (abuse.ch เป็นต้น) |
| `bl_fast_flux_detect` | ตรวจจับพฤติกรรม fast-flux DNS ผ่านการ resolve หลายครั้งแบบจับเวลา |
| `bl_domain_score` | คะแนนความเสี่ยงโดเมนรวม (0-100) จาก DNSBL, อายุ, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: ความปลอดภัยโครงสร้างพื้นฐาน (9)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `infra_open_resolver` | ทดสอบว่า nameserver เป็น open resolver ที่รับ external recursive queries หรือไม่ |
| `infra_amplification` | วัดค่า DNS amplification factor ของ nameserver |
| `infra_rate_limiting` | ทดสอบ Response Rate Limiting (RRL) บน nameserver |
| `infra_software_cve` | ตรวจจับลายนิ้วมือซอฟต์แวร์ DNS server ผ่าน CHAOS version.bind |
| `infra_edns_compliance` | ทดสอบความสอดคล้อง EDNS0 ของ nameserver |
| `infra_tcp_fallback` | ทดสอบการรองรับ TCP fallback สำหรับ responses ขนาดใหญ่ |
| `infra_dns_cookie` | ทดสอบการรองรับ DNS Cookie (RFC 7873) |
| `infra_axfr_protection` | ทดสอบการป้องกัน zone transfer (AXFR) |
| `infra_ns_diversity` | วิเคราะห์ความหลากหลายของ nameserver (จำนวน, การกระจาย ASN, /24 subnets) |

</details>

<details>
<summary><h3>:detective: ความเป็นส่วนตัว DNS (6)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `privacy_doh_test` | ทดสอบการเชื่อมต่อและ response ของ DNS-over-HTTPS (DoH) endpoint |
| `privacy_dot_test` | ทดสอบการเชื่อมต่อและความปลอดภัยของ DNS-over-TLS (DoT) endpoint |
| `privacy_doq_test` | ทดสอบการรองรับ DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | ทดสอบ EDNS Client Subnet (ECS) leak บน resolver |
| `privacy_resolver_audit` | การตรวจสอบความเป็นส่วนตัวอย่างครอบคลุมของ DNS resolver |
| `privacy_leak_test` | ทดสอบ DNS leak: ระบุว่าระบบของคุณใช้ resolver(s) ตัวใดจริงๆ |

</details>

<details>
<summary><h3>:biohazard: Passive DNS และข่าวกรองภัยคุกคาม (7)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `threat_passive_dns` | สอบถามข้อมูล passive DNS สำหรับโดเมน |
| `threat_cohosting` | วิเคราะห์ co-hosting ของโดเมนผ่าน reverse DNS และ CT logs |
| `threat_ip_to_domains` | แปลง IP เป็นโดเมนที่รู้จักทั้งหมดผ่าน PTR records และการค้นหา CT log |
| `threat_malicious_feed` | ตรวจสอบโดเมนกับฟีดข่าวกรองภัยคุกคามฟรี (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | วิเคราะห์โดเมนสำหรับตัวบ่งชี้ C2: คะแนน DGA, fast-flux, TTL ต่ำ, DNSBL |
| `threat_actor_infra` | แมปโครงสร้างพื้นฐานโดเมน: NS, MX, IP, ASN (Team Cymru), ผู้จดทะเบียน (RDAP) |
| `threat_sinkhole_check` | ตรวจสอบว่าโดเมน resolve ไปยัง sinkhole operators ที่รู้จักหรือไม่ (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: การปฏิบัติตามและการรายงาน (5)</h3></summary>

| เครื่องมือ | คำอธิบาย |
|-----------|----------|
| `report_rfc_compliance` | ทดสอบการปฏิบัติตาม RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | การตรวจสอบแบบ CIS DNS Benchmark: DNSSEC, email auth, ความหลากหลาย NS, zone transfer, ซ่อนเวอร์ชัน |
| `report_full_audit` | การตรวจสอบอย่างครอบคลุมครบทุกหมวดหมู่พร้อมระดับความรุนแรง |
| `report_generate` | การตรวจสอบเต็มรูปแบบพร้อมผลลัพธ์ในรูปแบบ JSON, Markdown หรือ SARIF |
| `report_compare` | เปรียบเทียบการตรวจสอบปัจจุบันกับ baseline ก่อนหน้าเพื่อตรวจจับการเปลี่ยนแปลง |

</details>

---

## การกำหนดค่า

### ตัวแปรสภาพแวดล้อม

ตัวแปรสภาพแวดล้อมทั้งหมดเป็น**ตัวเลือก** ฟังก์ชันหลัก (103 เครื่องมือ) ทำงานทั้งหมดผ่าน local DNS queries โดยไม่มีการเรียก API ภายนอก

```bash
# ตัวเลือก: DNS resolver ที่กำหนดเอง (ค่าเริ่มต้น: system resolver)
export DNS_RESOLVER=8.8.8.8

# ตัวเลือก: SecurityTrails API สำหรับข้อมูล passive DNS ที่เพิ่มคุณค่า
export SECURITYTRAILS_API_KEY=your-key

# ตัวเลือก: VirusTotal API สำหรับการเพิ่มคุณค่าชื่อเสียงโดเมน
export VIRUSTOTAL_API_KEY=your-key

# ตัวเลือก: Google Safe Browsing API สำหรับตรวจสอบ URL phishing/malware
export SAFEBROWSING_API_KEY=your-key
```

| ตัวแปร | จำเป็น | สิ่งที่เปิดใช้ |
|--------|--------|---------------|
| `DNS_RESOLVER` | ไม่ | แทนที่ system DNS resolver สำหรับ queries ทั้งหมด |
| `SECURITYTRAILS_API_KEY` | ไม่ | ข้อมูล passive DNS และข่าวกรองโดเมนที่เพิ่มคุณค่า |
| `VIRUSTOTAL_API_KEY` | ไม่ | คะแนนชื่อเสียงโดเมนผ่าน VirusTotal |
| `SAFEBROWSING_API_KEY` | ไม่ | การตรวจสอบ Google Safe Browsing สำหรับโดเมน phishing/malware |

**โดยไม่ต้องใช้ API keys ใดๆ** เครื่องมือทั้ง 103 ตัวทำงานโดยใช้ local DNS queries, public DNS resolvers, RDAP, crt.sh (Certificate Transparency) และ DNS-based blocklists API keys เป็นเพียงตัวเลือกเสริมจากบริการข่าวกรองภัยคุกคามของบุคคลที่สาม

---

## การใช้งาน CLI

```bash
# แสดงความช่วยเหลือ
npx dns-security-mcp --help

# แสดงรายการเครื่องมือทั้ง 103 ตัวพร้อมคำอธิบาย
npx dns-security-mcp --list

# เรียกใช้เครื่องมือใดก็ได้โดยตรงจาก command line
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# ใช้ Bun (เริ่มต้นเร็วกว่า)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# ใช้ DNS resolver ที่กำหนดเอง
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## สถาปัตยกรรม

```
src/
  index.ts                # จุดเริ่มต้น CLI (--help, --list, --tool, stdio server)
  protocol/
    mcp-server.ts         # การตั้งค่า MCP server (stdio transport)
    tools.ts              # ทะเบียนเครื่องมือ — เครื่องมือทั้ง 103 ตัวรวมที่นี่
  types/
    index.ts              # ประเภทที่ใช้ร่วมกัน (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # DNS query client ที่ใช้ร่วมกัน (UDP/TCP, dns-packet)
    rate-limiter.ts       # Rate limiter ต่อ provider
    cache.ts              # TTL cache สำหรับ DNS responses
  dns/                    # เครื่องมือสำรวจ DNS (12)
  dnssec/                 # เครื่องมือตรวจสอบ DNSSEC (8)
  email/                  # เครื่องมือความปลอดภัยอีเมล (9)
  hijack/                 # เครื่องมือการแย่งชิงและ Takeover (9)
  tunnel/                 # เครื่องมือตรวจจับ DNS Tunneling (7)
  ct/                     # เครื่องมือ Certificate Transparency (7)
  domain/                 # เครื่องมือข่าวกรองโดเมน (10)
  typo/                   # เครื่องมือ Typosquatting และการปกป้องแบรนด์ (8)
  blocklist/              # เครื่องมือ Blocklist และชื่อเสียง (6)
  infra/                  # เครื่องมือความปลอดภัยโครงสร้างพื้นฐาน (9)
  privacy/                # เครื่องมือความเป็นส่วนตัว DNS (6)
  threat/                 # เครื่องมือ Passive DNS และข่าวกรองภัยคุกคาม (7)
  report/                 # เครื่องมือการปฏิบัติตามและการรายงาน (5)
  data/                   # ข้อมูลคงที่ (DKIM selectors, รายการ DNSBL, ลายเซ็นเครื่องมือ)
```

**การตัดสินใจออกแบบ:**

- **3 dependencies ไม่มีอื่น** &mdash; `@modelcontextprotocol/sdk` สำหรับโปรโตคอล MCP, `zod` สำหรับการตรวจสอบข้อมูลนำเข้า, `dns-packet` สำหรับการสร้าง raw DNS packet ไม่มี dependency tree ที่บวม ไม่มี native modules ไม่มี C bindings
- **ทำงานแบบ local 100%** &mdash; เครื่องมือทุกตัวทำงานผ่าน DNS queries ตรงโดยใช้ `dgram` (UDP) และ `net` (TCP) sockets กับ `dns-packet` สำหรับการเข้ารหัส/ถอดรหัส wire-format ไม่จำเป็นต้องเรียก API ภายนอกสำหรับฟังก์ชันหลักใดๆ
- **13 providers, 1 server** &mdash; แต่ละหมวดหมู่ความปลอดภัยเป็นโมดูลอิสระ AI เอเจนต์เลือกว่าจะใช้เครื่องมือใดตามบริบทการสืบสวน
- **Raw DNS access** &mdash; ไม่เหมือนเครื่องมือที่สร้างบน `dns.resolve()` dns-security-mcp สร้าง raw DNS packets ทำให้สามารถ query DNSSEC records (DS, DNSKEY, RRSIG, NSEC), CHAOS class queries (version.bind), non-recursive queries (cache snooping), AXFR attempts (zone transfer) และ EDNS options &mdash; ซึ่งไม่สามารถทำได้ด้วย DNS module ในตัวของ Node
- **TTL caching** &mdash; DNS responses ถูก cache ตามค่า TTL ของ record CT log queries ถูก cache 15 นาที RDAP responses ถูก cache 10 นาที ป้องกัน queries ซ้ำซ้อนระหว่างเวิร์กโฟลว์หลายเครื่องมือ
- **Graceful degradation** &mdash; API keys ที่หายไปจะไม่ทำให้เซิร์ฟเวอร์ล่ม เครื่องมือเสริมจะแสดงข้อความชัดเจน: "Set SECURITYTRAILS_API_KEY for enriched passive DNS data."
- **หลายรูปแบบผลลัพธ์** &mdash; รายงานสามารถสร้างเป็น JSON (เครื่องอ่านได้), Markdown (มนุษย์อ่านได้) หรือ SARIF (รวม IDE/CI)

---

## ส่วนหนึ่งของ MCP Security Suite

| โปรเจกต์ | ขอบเขต | เครื่องมือ |
|----------|--------|-----------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | การทดสอบความปลอดภัยบนเบราว์เซอร์ | 39 เครื่องมือ |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | ความปลอดภัยคลาวด์ (AWS/Azure/GCP) | 38 เครื่องมือ |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | สถานะความปลอดภัย GitHub | 39 เครื่องมือ |
| [cve-mcp](https://github.com/badchars/cve-mcp) | ข่าวกรองช่องโหว่ | 23 เครื่องมือ |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT และการสำรวจ | 37 เครื่องมือ |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Dark web และข่าวกรองภัยคุกคาม | 66 เครื่องมือ |
| **dns-security-mcp** | **ข่าวกรองความปลอดภัย DNS** | **103 เครื่องมือ** |

---

## การมีส่วนร่วม

ยินดีรับการมีส่วนร่วม ดู [CONTRIBUTING.md](CONTRIBUTING.md) สำหรับแนวทาง

---

<p align="center">
<b>สำหรับการทดสอบและประเมินความปลอดภัยที่ได้รับอนุญาตเท่านั้น</b><br>
โปรดตรวจสอบให้แน่ใจเสมอว่าคุณได้รับอนุญาตอย่างถูกต้องก่อนทำการทดสอบความปลอดภัย DNS บนเป้าหมายใดๆ
</p>

<p align="center">
  <a href="LICENSE">MIT License</a> &bull; สร้างโดย <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

<p align="center">
  <a href="../README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <strong>繁體中文</strong> |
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

<h3 align="center">最全面的 AI 代理 DNS 安全工具包。</h3>

<p align="center">
  DNSSEC 驗證、子網域接管偵測、DNS 隧道分析、域名仿冒、電子郵件安全稽核、憑證透明度監控、封鎖名單檢查、基礎設施強化 &mdash; 統一整合於單一 MCP 伺服器。<br>
  <b>103 項工具。13 個類別。3 個依賴項。100% 本機運行。</b> 核心功能無需任何外部 API 呼叫。
</p>

<br>

<p align="center">
  <a href="#問題所在">問題所在</a> &bull;
  <a href="#有何不同">有何不同</a> &bull;
  <a href="#快速開始">快速開始</a> &bull;
  <a href="#ai-能做什麼">AI 能做什麼</a> &bull;
  <a href="#工具參考103-項工具">工具 (103)</a> &bull;
  <a href="#設定">設定</a> &bull;
  <a href="#cli-使用方式">CLI 使用方式</a> &bull;
  <a href="#架構">架構</a> &bull;
  <a href="../CONTRIBUTING.md">貢獻</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="授權"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 項工具">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 個依賴項">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API 金鑰可選">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp 示範" width="800">
</p>

---

## 問題所在

DNS 是所有網路服務的基礎，也是最容易被忽視的攻擊面。DNSSEC 設定錯誤、懸空 CNAME 記錄、缺少 SPF/DKIM/DMARC、DNS 隧道、域名仿冒、即將過期的憑證、開放解析器 &mdash; 攻擊向量無處不在，但偵測這些問題的工具分散在數十種專用工具中，每種都有自己的語法、輸出格式和學習曲線。

```
傳統 DNS 安全工作流程：
  檢查 DNS 記錄                ->  dig / nslookup（手動解析）
  驗證 DNSSEC                  ->  dnsviz.net 網頁介面 + delv CLI
  稽核電子郵件安全              ->  mxtoolbox.com + dmarcian.com（2 個網頁介面）
  偵測子網域接管                ->  subjack / nuclei + 手動 CNAME 審查
  發現 DNS 隧道                ->  Wireshark pcap + 自訂腳本
  監控憑證                     ->  crt.sh 網頁介面 + certspotter
  檢查域名仿冒                  ->  dnstwist CLI + 手動審查
  掃描封鎖名單                  ->  multirbl.valli.org + spamhaus 查詢
  測試基礎設施                  ->  多個 CLI 工具 + 網頁檢查器
  產生合規報告                  ->  將所有內容複製貼上到文件中
  ─────────────────────────────────
  總計：8+ 工具、5+ 網頁介面、數小時的手動關聯分析
```

**dns-security-mcp** 透過 [Model Context Protocol](https://modelcontextprotocol.io) 為您的 AI 代理提供跨越 13 個類別的 103 項工具。代理執行 DNS 偵察、驗證 DNSSEC 信任鏈、稽核電子郵件認證、偵測劫持風險、識別隧道行為、監控憑證、捕捉域名仿冒、檢查封鎖名單、強化基礎設施，並產生合規報告 &mdash; 全部在單一對話中完成，全部來自本機 DNS 查詢。

```
使用 dns-security-mcp：
  您："對 example.com 執行完整安全稽核"

  代理：-> dns_lookup：解析了 14 種記錄類型，找到 3 個名稱伺服器
        -> dnssec_full_audit：DNSSEC 已簽署，信任鏈有效，RRSIG 將在 12 天後過期
        -> email_full_audit：SPF 存在（嚴格模式），找到 DKIM（3 個選擇器），
           DMARC p=reject — 優秀的電子郵件安全
        -> hijack_subdomain_takeover：偵測到 2 個懸空 CNAME（staging、old-api）
        -> ct_unauthorized_detect：發現 1 個來自未授權 CA 的憑證
        -> bl_domain_score：風險分數 15/100 — 安全
        -> infra_ns_diversity：4 個 NS 分佈在 3 個 ASN — 良好的多樣性
        -> report_generate：已產生完整 SARIF 報告

        「example.com 具有強大的 DNS 和電子郵件安全態勢。
         兩項重要發現：staging.example.com 和 old-api.example.com
         存在指向已停用服務的懸空 CNAME 記錄 —
         面臨立即的子網域接管風險。在 CT 日誌中發現一個來自非
         授權 CA（Let's Debug）的憑證。DNSSEC RRSIG
         將在 12 天後過期 — 請安排金鑰輪換。」
```

---

## 有何不同

大多數 DNS 工具只提供原始記錄。dns-security-mcp 讓您的 AI 代理能夠**同時推理整個 DNS 攻擊面**。

<table>
<thead>
<tr>
<th></th>
<th>傳統方法</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>介面</b></td>
<td>8+ CLI 工具、5+ 網頁介面、手動解析</td>
<td>MCP &mdash; AI 代理以對話方式呼叫工具</td>
</tr>
<tr>
<td><b>涵蓋範圍</b></td>
<td>一次一個類別</td>
<td>13 個類別、103 項工具並行查詢</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net 用於視覺化、delv 用於驗證</td>
<td>代理驗證完整信任鏈，檢查 DS/DNSKEY/RRSIG/NSEC，稽核演算法，偵測金鑰輪換</td>
</tr>
<tr>
<td><b>電子郵件安全</b></td>
<td>mxtoolbox + dmarcian + 手動檢查</td>
<td>代理檢查 SPF + DKIM（12 個選擇器）+ DMARC + BIMI + MTA-STS + DANE + PTR + 偽造評分</td>
</tr>
<tr>
<td><b>劫持</b></td>
<td>subjack 用於 CNAME、手動 NS/MX 審查</td>
<td>代理檢查懸空 CNAME + NS + MX、委派鏈、DNS 重新繫結、註冊商安全、BGP 影響</td>
</tr>
<tr>
<td><b>隧道</b></td>
<td>Wireshark + 自訂腳本</td>
<td>代理執行熵分析、長度檢查、TXT 酬載偵測、工具特徵比對（iodine、dnscat2、Cobalt Strike）、隱蔽通道時序分析</td>
</tr>
<tr>
<td><b>API 金鑰</b></td>
<td>各式各樣，通常必須</td>
<td>100% 本機核心 &mdash; API 金鑰僅用於選擇性資料豐富化</td>
</tr>
<tr>
<td><b>依賴項</b></td>
<td>需要安裝數十種工具</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 個依賴項，零設定</td>
</tr>
<tr>
<td><b>輸出</b></td>
<td>原始文字、手動關聯</td>
<td>JSON、Markdown 或 SARIF 報告 &mdash; AI 自動關聯發現結果</td>
</tr>
</tbody>
</table>

---

## 快速開始

### 選項 1：npx（無需安裝）

```bash
npx dns-security-mcp
```

所有 103 項工具立即可用。核心功能無需 API 金鑰 &mdash; 一切透過本機 DNS 查詢執行。

### 選項 2：bunx（更快）

```bash
bunx dns-security-mcp
```

### 選項 3：複製原始碼

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### 連接至您的 AI 代理

<details open>
<summary><b>Claude Code</b></summary>

```bash
# 使用 npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# 使用本機原始碼
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

新增至 `~/Library/Application Support/Claude/claude_desktop_config.json`：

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
<summary><b>Cursor / Windsurf / 其他 MCP 客戶端</b></summary>

相同的 JSON 設定格式。將命令指向 `npx dns-security-mcp` 或您的本機安裝路徑。

</details>

### 開始查詢

```
您："檢查 example.com 是否有任何 DNS 安全問題"
```

就是這麼簡單。代理會自動執行偵察、驗證 DNSSEC、檢查電子郵件安全、掃描劫持風險等等。

---

## AI 能做什麼

### 完整安全稽核

```
您："對 target.com 執行全面的 DNS 安全稽核"

代理：-> report_full_audit {domain: "target.com"}
      -> "target.com 的完整 DNS 安全稽核：
         嚴重：2 個懸空 CNAME（子網域接管風險）
         高風險：未啟用 DNSSEC — 易受快取污染攻擊
         高風險：DMARC 策略為 'none' — 可能遭到電子郵件偽造
         中等：未設定 MTA-STS
         低風險：2 個 NS 伺服器位於相同 /24 子網段
         評分：42/100 — 需要重大改善。
         已產生包含 8 項發現的完整 SARIF 報告。"
```

### 電子郵件偽造評估

```
您："有人能偽造我們網域 bigcorp.com 的電子郵件嗎？"

代理：-> email_spoofability_score {domain: "bigcorp.com"}
      -> email_check_spf {domain: "bigcorp.com"}
      -> email_check_dmarc {domain: "bigcorp.com"}
      -> email_check_dkim {domain: "bigcorp.com"}
      -> "偽造評分：72/100（高風險）
         SPF：存在但使用 ~all（軟失敗）而非 -all
         DKIM：僅找到 1 個選擇器（google），缺少其他
         DMARC：策略為 p=none 且未設定 rua 報告
         建議：將 SPF 改為 -all、設定 DMARC p=reject、
         為所有傳送服務新增 DKIM。"
```

### 子網域接管搜尋

```
您："檢查 startup.io 的所有子網域是否有接管風險"

代理：-> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
      -> hijack_dangling_cname {domain: "startup.io"}
      -> hijack_dangling_ns {domain: "startup.io"}
      -> hijack_dangling_mx {domain: "startup.io"}
      -> "發現 4 個有風險的子網域：
         嚴重：docs.startup.io -> CNAME 指向 ReadTheDocs（未認領）
         嚴重：staging.startup.io -> CNAME 指向 Heroku（應用程式已刪除）
         高風險：old-blog.startup.io -> CNAME 指向 Ghost.io（已過期）
         中等：mail2.startup.io -> MX 指向已停用的伺服器
         這 4 個都可被攻擊者認領。需要立即採取行動。"
```

### DNS 隧道偵測

```
您："分析這些 DNS 查詢是否存在隧道行為：[可疑查詢列表]"

代理：-> tunnel_full_scan {queries: [...], timestamps: [...]}
      -> "隧道概率：94/100（極高）
         熵值：平均每字元 4.8 位元（正常值 < 3.5）
         查詢長度：平均 180+ 字元（正常值 < 50）
         工具特徵：符合 iodine 編碼模式
         隱蔽通道：偵測到每 30 秒的信標行為
         TXT 酬載：回應中包含 Base64 編碼資料
         判定：活躍的 DNS 隧道，可能為基於 iodine 的 C2。"
```

### 域名仿冒偵測

```
您："尋找針對 mybank.com 的域名仿冒"

代理：-> typo_full_scan {domain: "mybank.com", check_registered: true}
      -> "使用 7 種技術產生了 847 個仿冒變體。
         42 個已註冊並可解析：
         - myb4nk.com（同形異義字）-> 解析至 185.x.x.x（可疑）
         - mybank.co（TLD 變體）-> 停放頁面
         - my-bank.com（組合仿冒）-> 偵測到釣魚頁面
         - mybanк.com（IDN/西里爾字母 'к'）-> 重新導向至憑證竊取頁面
         高風險：4 個網域正在提供釣魚內容。
         建議對 mybanк.com 和 my-bank.com 提出下架請求。"
```

### 憑證透明度監控

```
您："監控過去 7 天內為我們網域簽發的憑證"

代理：-> ct_monitor {domain: "company.com", days: 7}
      -> ct_unauthorized_detect {domain: "company.com"}
      -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
      -> "company.com 的憑證活動（過去 7 天）：
         簽發了 3 個新憑證：
         - *.company.com 由 Let's Encrypt 簽發（預期中）
         - api.company.com 由 DigiCert 簽發（預期中）
         - company.com 由 GoGetSSL 簽發（未授權 — 不在 CAA 中）
         即將過期：2 個憑證將在 30 天內過期。
         行動：調查 GoGetSSL 憑證 — 您的 CAA
         記錄僅允許 Let's Encrypt 和 DigiCert。"
```

---

## 工具參考（103 項工具）

### 類別總覽

| 類別 | 工具數 | 說明 |
|------|--------|------|
| :mag: [DNS 偵察](#-dns-偵察12) | 12 | 記錄查詢、區域傳輸、快取窺探、NSEC 遍歷、傳播、分裂視域 |
| :shield: [DNSSEC 驗證](#-dnssec-驗證8) | 8 | 信任鏈、DS/DNSKEY/RRSIG/NSEC 檢查、演算法稽核、金鑰輪換 |
| :email: [電子郵件安全](#-電子郵件安全9) | 9 | SPF、DKIM、DMARC、BIMI、MTA-STS、DANE、PTR、偽造評分 |
| :warning: [劫持與接管](#-劫持與接管9) | 9 | 懸空 CNAME/NS/MX、委派鏈、DNS 重新繫結、註冊商安全、BGP 影響 |
| :hole: [DNS 隧道偵測](#-dns-隧道偵測7) | 7 | 熵分析、長度檢查、TXT 酬載、工具特徵、隱蔽通道 |
| :lock: [憑證透明度](#-憑證透明度7) | 7 | CT 日誌搜尋、萬用字元稽核、未授權 CA 偵測、到期監控 |
| :globe_with_meridians: [網域情報](#-網域情報10) | 10 | WHOIS/RDAP、網域年齡、歷史記錄、DGA 偵測、信譽、託管資訊 |
| :dart: [域名仿冒與品牌保護](#-域名仿冒與品牌保護8) | 8 | 同形異義字、位元翻轉、TLD 變體、組合仿冒、語音仿冒、IDN 同形攻擊、鍵盤鄰近 |
| :no_entry: [封鎖名單與信譽](#-封鎖名單與信譽6) | 6 | DNSBL/RBL、SURBL、釣魚名單、惡意軟體名單、快速變換偵測、風險評分 |
| :gear: [基礎設施安全](#-基礎設施安全9) | 9 | 開放解析器、放大攻擊、速率限制、軟體 CVE、EDNS、TCP 回退、DNS Cookie |
| :detective: [DNS 隱私](#-dns-隱私6) | 6 | DoH、DoT、DoQ 測試、ECS 洩漏偵測、解析器稽核、DNS 洩漏測試 |
| :biohazard: [被動 DNS 與威脅情報](#-被動-dns-與威脅情報7) | 7 | 被動 DNS、共同託管、IP 對應網域、惡意來源、C2 偵測、沉洞檢查 |
| :page_facing_up: [合規與報告](#-合規與報告5) | 5 | RFC 合規、CIS 基準、完整稽核、SARIF/Markdown/JSON 報告、基線比較 |

---

<details open>
<summary><h3>:mag: DNS 偵察（12）</h3></summary>

| 工具 | 說明 |
|------|------|
| `dns_lookup` | 並行解析網域的所有 DNS 記錄類型 |
| `dns_reverse` | 執行 PTR（反向 DNS）查詢，包含正向確認反向 DNS（FCrDNS）驗證 |
| `dns_zone_transfer` | 嘗試透過 TCP 對網域名稱伺服器進行 AXFR（完整區域傳輸） |
| `dns_subdomain_enum` | 使用被動 CT（憑證透明度）日誌透過 crt.sh 列舉子網域 |
| `dns_cache_snoop` | 透過向名稱伺服器發送非遞迴查詢（RD=0）執行 DNS 快取窺探 |
| `dns_nsec_walk` | 嘗試 DNSSEC NSEC 區域遍歷以列舉已簽署區域中的網域名稱 |
| `dns_wildcard_detect` | 透過解析隨機不存在的子網域偵測萬用字元 DNS 設定 |
| `dns_server_fingerprint` | 透過查詢 CHAOS 類別 TXT 記錄（version.bind）識別 DNS 伺服器 |
| `dns_recursive_check` | 測試名稱伺服器是否為開放遞迴解析器（對外部網域 RD=1） |
| `dns_propagation` | 透過查詢 20+ 個全球分佈的公共解析器檢查 DNS 傳播狀況 |
| `dns_split_horizon` | 透過比較內部與外部解析器回應偵測分裂視域（split-brain）DNS |
| `dns_ttl_analysis` | 分析網域所有記錄類型的 DNS TTL 值 |

</details>

<details>
<summary><h3>:shield: DNSSEC 驗證（8）</h3></summary>

| 工具 | 說明 |
|------|------|
| `dnssec_validate` | 從根到 TLD 到網域的完整 DNSSEC 信任鏈驗證 |
| `dnssec_check_ds` | 檢查網域的 DS（委派簽署者）記錄 |
| `dnssec_check_dnskey` | 列出網域的所有 DNSKEY 記錄 |
| `dnssec_check_rrsig` | 檢查 RRSIG（資源記錄簽章）記錄及到期時間 |
| `dnssec_check_nsec` | 檢查網域的 NSEC/NSEC3 記錄 |
| `dnssec_algorithm_audit` | 盤點 DS、DNSKEY 和 RRSIG 記錄中使用的所有 DNSSEC 演算法 |
| `dnssec_key_rollover` | 檢查 DNSSEC 金鑰輪換指標 |
| `dnssec_full_audit` | 全面 DNSSEC 稽核：合併所有 7 項檢查的統一報告 |

</details>

<details>
<summary><h3>:email: 電子郵件安全（9）</h3></summary>

| 工具 | 說明 |
|------|------|
| `email_check_spf` | 檢查 SPF（寄件者策略框架）記錄並分析機制 |
| `email_check_dkim` | 透過探測常見選擇器（google、selector1、dkim 等）檢查 DKIM 記錄 |
| `email_check_dmarc` | 檢查 DMARC 記錄並分析策略及報告設定 |
| `email_check_bimi` | 檢查 BIMI（訊息識別品牌指標）記錄 |
| `email_check_mta_sts` | 檢查 MTA-STS（郵件傳輸代理嚴格傳輸安全）設定 |
| `email_check_dane` | 檢查網域 MX 主機的 DANE/TLSA 記錄 |
| `email_check_ptr` | 檢查 MX 主機的 PTR 和 FCrDNS（正向確認反向 DNS） |
| `email_spoofability_score` | 根據 SPF、DKIM、DMARC 計算電子郵件偽造評分（0-100） |
| `email_full_audit` | 跨所有協定的全面電子郵件安全稽核 |

</details>

<details>
<summary><h3>:warning: 劫持與接管（9）</h3></summary>

| 工具 | 說明 |
|------|------|
| `hijack_dangling_cname` | 偵測可能允許子網域接管的懸空 CNAME 記錄 |
| `hijack_dangling_ns` | 偵測可能允許完整網域接管的懸空 NS 記錄 |
| `hijack_dangling_mx` | 偵測可能允許電子郵件劫持的懸空 MX 記錄 |
| `hijack_ns_delegation` | 遍歷 DNS 委派鏈並驗證一致性 |
| `hijack_dns_rebinding` | 透過 IP 變更結合低 TTL 偵測 DNS 重新繫結候選項 |
| `hijack_registrar_security` | 透過 RDAP 檢查網域註冊商安全態勢 |
| `hijack_change_monitor` | 透過與儲存的基線比較監控 DNS 記錄變更 |
| `hijack_subdomain_takeover` | 使用 CT 日誌和 CNAME 解析的完整子網域接管掃描 |
| `hijack_bgp_impact` | 透過 Team Cymru ASN 查詢評估網域劫持的 BGP 層級影響 |

</details>

<details>
<summary><h3>:hole: DNS 隧道偵測（7）</h3></summary>

| 工具 | 說明 |
|------|------|
| `tunnel_entropy_analysis` | 計算每個子網域標籤的夏農熵以偵測隧道行為 |
| `tunnel_query_length` | 測量子網域標籤和總查詢長度以進行異常偵測 |
| `tunnel_txt_payload` | 偵測 TXT 記錄中的編碼酬載：base64、十六進位、二進位標記 |
| `tunnel_record_anomaly` | 分析隧道中使用的記錄類型濫用模式 |
| `tunnel_tool_signatures` | 比對已知工具的模式：iodine、dns2tcp、dnscat2、Cobalt Strike、Sliver C2、DNSStager |
| `tunnel_covert_channel` | 透過信標時序分析和標籤模式分析偵測隱蔽通道 |
| `tunnel_full_scan` | 合併所有 6 項隧道檢查的整體概率分數（0-100） |

</details>

<details>
<summary><h3>:lock: 憑證透明度（7）</h3></summary>

| 工具 | 說明 |
|------|------|
| `ct_search` | 透過 crt.sh 搜尋 CT 日誌中為網域簽發的憑證 |
| `ct_wildcard_audit` | 稽核 CT 日誌中的萬用字元憑證 |
| `ct_unauthorized_detect` | 透過交叉比對 CT 日誌與 CAA 記錄偵測未授權憑證 |
| `ct_monitor` | 監控 CT 日誌中 N 天內最近簽發的憑證 |
| `ct_check_caa` | 檢查 CAA（憑證授權機構授權）DNS 記錄 |
| `ct_cert_inventory` | 從 CT 日誌建立完整的憑證清單 |
| `ct_expiry_monitor` | 尋找 N 天內即將到期的憑證 |

</details>

<details>
<summary><h3>:globe_with_meridians: 網域情報（10）</h3></summary>

| 工具 | 說明 |
|------|------|
| `domain_whois` | 透過 RDAP 查詢網域 WHOIS 資訊 |
| `domain_age` | 透過 RDAP 建立日期判斷網域年齡 |
| `domain_history` | 從 RDAP 擷取網域事件歷史 |
| `domain_expiry_risk` | 透過 RDAP 評估網域到期風險 |
| `domain_parked_detect` | 偵測網域是否為停放/出售頁面 |
| `domain_dga_detect` | 分析網域的 DGA（網域生成演算法）特徵 |
| `domain_newly_registered` | 搜尋 CT 日誌中最近簽發的憑證以發現新網域 |
| `domain_reputation` | 多來源網域信譽檢查 |
| `domain_hosting_info` | 取得網域的託管基礎設施詳情 |
| `domain_related` | 透過共享 NS、MX、IP 和 CT 共現關係尋找相關網域 |

</details>

<details>
<summary><h3>:dart: 域名仿冒與品牌保護（8）</h3></summary>

| 工具 | 說明 |
|------|------|
| `typo_homoglyph` | 產生視覺相似的網域變體（o/0、l/1、rn/m、西里爾字母相似字） |
| `typo_bitsquat` | 產生網域中每個字元的所有單一位元翻轉變體 |
| `typo_tld_variation` | 測試常見 TLD 混淆（.com/.co/.cm/.om/.net 等） |
| `typo_combosquat` | 產生品牌+關鍵字組合（login-、secure-、my-、-app 等） |
| `typo_soundsquat` | 使用語音替換產生發音相似的變體 |
| `typo_idn_homograph` | 使用西里爾字母、希臘字母、亞美尼亞字母產生 IDN 同形攻擊變體 |
| `typo_keyboard_proximity` | 產生 QWERTY 鍵盤鄰近錯誤：相鄰鍵、遺漏、重複、交換 |
| `typo_full_scan` | 合併所有 7 種域名仿冒技術的掃描，含可選的註冊狀態檢查 |

</details>

<details>
<summary><h3>:no_entry: 封鎖名單與信譽（6）</h3></summary>

| 工具 | 說明 |
|------|------|
| `bl_check_dnsbl` | 對照多個基於 DNS 的封鎖名單（DNSBL/RBL）檢查 IP |
| `bl_check_surbl` | 對照基於網域的封鎖名單（SURBL、Spamhaus DBL、URIBL）檢查網域 |
| `bl_check_phishing` | 透過封鎖名單和網域年齡檢查網域的釣魚指標 |
| `bl_check_malware` | 對照惡意軟體專用封鎖名單（abuse.ch 等）檢查網域 |
| `bl_fast_flux_detect` | 透過多次計時解析偵測快速變換 DNS 行為 |
| `bl_domain_score` | 來自 DNSBL、年齡、DNSSEC、SPF/DMARC 的彙總網域風險分數（0-100） |

</details>

<details>
<summary><h3>:gear: 基礎設施安全（9）</h3></summary>

| 工具 | 說明 |
|------|------|
| `infra_open_resolver` | 測試名稱伺服器是否為接受外部遞迴查詢的開放解析器 |
| `infra_amplification` | 測量名稱伺服器的 DNS 放大因子 |
| `infra_rate_limiting` | 測試名稱伺服器的回應速率限制（RRL） |
| `infra_software_cve` | 透過 CHAOS version.bind 識別 DNS 伺服器軟體 |
| `infra_edns_compliance` | 測試名稱伺服器的 EDNS0 合規性 |
| `infra_tcp_fallback` | 測試大型回應的 TCP 回退支援 |
| `infra_dns_cookie` | 測試 DNS Cookie 支援（RFC 7873） |
| `infra_axfr_protection` | 測試區域傳輸（AXFR）保護 |
| `infra_ns_diversity` | 分析名稱伺服器多樣性（數量、ASN 分佈、/24 子網段） |

</details>

<details>
<summary><h3>:detective: DNS 隱私（6）</h3></summary>

| 工具 | 說明 |
|------|------|
| `privacy_doh_test` | 測試 DNS-over-HTTPS（DoH）端點連線及回應 |
| `privacy_dot_test` | 測試 DNS-over-TLS（DoT）端點連線及安全性 |
| `privacy_doq_test` | 測試 DNS-over-QUIC（DoQ）支援 |
| `privacy_ecs_leak` | 測試解析器上的 EDNS Client Subnet（ECS）洩漏 |
| `privacy_resolver_audit` | DNS 解析器的全面隱私稽核 |
| `privacy_leak_test` | DNS 洩漏測試：判斷系統實際使用的解析器 |

</details>

<details>
<summary><h3>:biohazard: 被動 DNS 與威脅情報（7）</h3></summary>

| 工具 | 說明 |
|------|------|
| `threat_passive_dns` | 查詢網域的被動 DNS 資料 |
| `threat_cohosting` | 透過反向 DNS 和 CT 日誌分析網域共同託管情況 |
| `threat_ip_to_domains` | 透過 PTR 記錄和 CT 日誌搜尋將 IP 解析至所有已知網域 |
| `threat_malicious_feed` | 對照免費威脅情報來源（Spamhaus、SURBL、URLhaus）檢查網域 |
| `threat_c2_detect` | 分析網域的 C2 指標：DGA 分數、快速變換、低 TTL、DNSBL |
| `threat_actor_infra` | 映射網域基礎設施：NS、MX、IP、ASN（Team Cymru）、註冊商（RDAP） |
| `threat_sinkhole_check` | 檢查網域是否解析至已知的沉洞營運商（Microsoft、Shadowserver、abuse.ch） |

</details>

<details>
<summary><h3>:page_facing_up: 合規與報告（5）</h3></summary>

| 工具 | 說明 |
|------|------|
| `report_rfc_compliance` | 測試 RFC 1035、4034、6891、7208、7489 合規性 |
| `report_best_practice` | CIS DNS 基準風格的檢查：DNSSEC、電子郵件認證、NS 多樣性、區域傳輸、版本隱藏 |
| `report_full_audit` | 跨所有類別的全面稽核，含嚴重性評級 |
| `report_generate` | 以 JSON、Markdown 或 SARIF 格式輸出的完整稽核 |
| `report_compare` | 將目前稽核與先前基線比較以偵測偏差 |

</details>

---

## 設定

### 環境變數

所有環境變數均為**可選**。核心功能（103 項工具）完全透過本機 DNS 查詢運作，無需任何外部 API 呼叫。

```bash
# 可選：自訂 DNS 解析器（預設：系統解析器）
export DNS_RESOLVER=8.8.8.8

# 可選：SecurityTrails API 用於豐富化被動 DNS 資料
export SECURITYTRAILS_API_KEY=your-key

# 可選：VirusTotal API 用於網域信譽豐富化
export VIRUSTOTAL_API_KEY=your-key

# 可選：Google Safe Browsing API 用於釣魚/惡意軟體 URL 檢查
export SAFEBROWSING_API_KEY=your-key
```

| 變數 | 必要 | 功能 |
|------|------|------|
| `DNS_RESOLVER` | 否 | 覆寫所有查詢的系統 DNS 解析器 |
| `SECURITYTRAILS_API_KEY` | 否 | 豐富化的被動 DNS 和網域情報資料 |
| `VIRUSTOTAL_API_KEY` | 否 | 透過 VirusTotal 進行網域信譽評分 |
| `SAFEBROWSING_API_KEY` | 否 | 針對釣魚/惡意軟體網域的 Google Safe Browsing 檢查 |

**未設定任何 API 金鑰時**，所有 103 項工具仍可使用本機 DNS 查詢、公共 DNS 解析器、RDAP、crt.sh（憑證透明度）和基於 DNS 的封鎖名單正常運作。API 金鑰僅從第三方威脅情報服務新增可選的豐富化資料。

---

## CLI 使用方式

```bash
# 顯示說明
npx dns-security-mcp --help

# 列出所有 103 項工具及說明
npx dns-security-mcp --list

# 從命令列直接執行任何工具
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# 使用 Bun（更快啟動）
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# 使用自訂 DNS 解析器
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## 架構

```
src/
  index.ts                # CLI 進入點（--help、--list、--tool、stdio 伺服器）
  protocol/
    mcp-server.ts         # MCP 伺服器設定（stdio 傳輸）
    tools.ts              # 工具註冊表 — 所有 103 項工具在此組裝
  types/
    index.ts              # 共享類型（ToolDef、ToolContext、ToolResult）
  utils/
    dns-client.ts         # 共享 DNS 查詢客戶端（UDP/TCP、dns-packet）
    rate-limiter.ts       # 每個提供者的速率限制器
    cache.ts              # DNS 回應的 TTL 快取
  dns/                    # DNS 偵察工具（12）
  dnssec/                 # DNSSEC 驗證工具（8）
  email/                  # 電子郵件安全工具（9）
  hijack/                 # 劫持與接管工具（9）
  tunnel/                 # DNS 隧道偵測工具（7）
  ct/                     # 憑證透明度工具（7）
  domain/                 # 網域情報工具（10）
  typo/                   # 域名仿冒與品牌保護工具（8）
  blocklist/              # 封鎖名單與信譽工具（6）
  infra/                  # 基礎設施安全工具（9）
  privacy/                # DNS 隱私工具（6）
  threat/                 # 被動 DNS 與威脅情報工具（7）
  report/                 # 合規與報告工具（5）
  data/                   # 靜態資料（DKIM 選擇器、DNSBL 清單、工具特徵）
```

**設計決策：**

- **3 個依賴項，僅此而已** &mdash; `@modelcontextprotocol/sdk` 用於 MCP 協定、`zod` 用於輸入驗證、`dns-packet` 用於原始 DNS 封包建構。無臃腫的依賴樹。無原生模組。無 C 繫結。
- **100% 本機核心** &mdash; 每項工具均透過 `dgram`（UDP）和 `net`（TCP）通訊端搭配 `dns-packet` 進行線路格式編碼/解碼的直接 DNS 查詢運作。核心功能無需任何外部 API 呼叫。
- **13 個提供者、1 個伺服器** &mdash; 每個安全類別都是獨立模組。AI 代理根據調查脈絡選擇使用哪些工具。
- **原始 DNS 存取** &mdash; 與基於 `dns.resolve()` 建構的工具不同，dns-security-mcp 建構原始 DNS 封包。這使得 DNSSEC 記錄查詢（DS、DNSKEY、RRSIG、NSEC）、CHAOS 類別查詢（version.bind）、非遞迴查詢（快取窺探）、AXFR 嘗試（區域傳輸）和 EDNS 選項成為可能 &mdash; 這些都是 Node 內建 DNS 模組無法實現的。
- **TTL 快取** &mdash; DNS 回應根據記錄 TTL 值進行快取。CT 日誌查詢快取 15 分鐘。RDAP 回應快取 10 分鐘。防止多工具工作流程中的冗餘查詢。
- **優雅降級** &mdash; 缺少 API 金鑰永遠不會導致伺服器崩潰。可選的豐富化工具會回傳清晰的訊息：「設定 SECURITYTRAILS_API_KEY 以取得豐富化的被動 DNS 資料。」
- **多種輸出格式** &mdash; 報告可產生為 JSON（機器可讀）、Markdown（人類可讀）或 SARIF（IDE/CI 整合）格式。

---

## MCP 安全套件的一部分

| 專案 | 領域 | 工具數 |
|------|------|--------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | 基於瀏覽器的安全測試 | 39 項工具 |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | 雲端安全（AWS/Azure/GCP） | 38 項工具 |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | GitHub 安全態勢 | 39 項工具 |
| [cve-mcp](https://github.com/badchars/cve-mcp) | 漏洞情報 | 23 項工具 |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT 與偵察 | 37 項工具 |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | 暗網與威脅情報 | 66 項工具 |
| **dns-security-mcp** | **DNS 安全情報** | **103 項工具** |

---

## 貢獻

歡迎貢獻。請參閱 [CONTRIBUTING.md](../CONTRIBUTING.md) 了解指南。

---

<p align="center">
<b>僅限授權的安全測試與評估使用。</b><br>
在對任何目標執行 DNS 安全測試之前，請務必確保您已獲得適當授權。
</p>

<p align="center">
  <a href="../LICENSE">MIT 授權</a> &bull; 由 <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> 建構 &bull; TypeScript + Bun
</p>

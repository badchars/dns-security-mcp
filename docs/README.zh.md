<p align="center">
  <a href="../README.md">English</a> |
  <strong>简体中文</strong> |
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

<h3 align="center">面向 AI 代理的最全面 DNS 安全工具集。</h3>

<p align="center">
  DNSSEC 验证、子域名接管检测、DNS 隧道分析、域名抢注检测、电子邮件安全审计、证书透明度监控、黑名单检查、基础设施加固 &mdash; 统一集成在单一 MCP 服务器中。<br>
  <b>103 个工具。13 个类别。3 个依赖。100% 本地运行。</b>核心功能无需任何外部 API 调用。
</p>

<br>

<p align="center">
  <a href="#问题所在">问题所在</a> &bull;
  <a href="#差异化优势">差异化优势</a> &bull;
  <a href="#快速开始">快速开始</a> &bull;
  <a href="#ai-能做什么">AI 能做什么</a> &bull;
  <a href="#工具参考103-个工具">工具 (103)</a> &bull;
  <a href="#配置">配置</a> &bull;
  <a href="#命令行用法">命令行用法</a> &bull;
  <a href="#架构">架构</a> &bull;
  <a href="../CONTRIBUTING.md">贡献指南</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 Tools">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 Dependencies">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API Keys Optional">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp 演示" width="800">
</p>

---

## 问题所在

DNS 是每项互联网服务的基础，也是最容易被忽视的攻击面。DNSSEC 配置错误、悬挂 CNAME 记录、缺失 SPF/DKIM/DMARC、DNS 隧道、域名抢注、证书过期、开放解析器 &mdash; 攻击向量无处不在，但检测这些问题的工具分散在数十个专用工具中，每个工具都有自己的语法、自己的输出格式和自己的学习曲线。

```
传统 DNS 安全工作流：
  检查 DNS 记录                ->  dig / nslookup（手动解析输出）
  验证 DNSSEC                  ->  dnsviz.net 网页 UI + delv CLI
  审计电子邮件安全              ->  mxtoolbox.com + dmarcian.com（2 个网页 UI）
  检测子域名接管                ->  subjack / nuclei + 手动 CNAME 审查
  发现 DNS 隧道                ->  Wireshark 抓包 + 自定义脚本
  监控证书                     ->  crt.sh 网页 UI + certspotter
  检查域名抢注                 ->  dnstwist CLI + 手动审查
  扫描黑名单                   ->  multirbl.valli.org + spamhaus 查询
  测试基础设施                 ->  多个 CLI 工具 + 网页检查器
  生成合规报告                 ->  将所有内容复制粘贴到文档中
  ─────────────────────────────────
  合计：8+ 个工具，5+ 个网页 UI，数小时的手动关联分析
```

**dns-security-mcp** 通过 [Model Context Protocol](https://modelcontextprotocol.io) 为您的 AI 代理提供 13 个类别的 103 个工具。代理可以执行 DNS 侦察、验证 DNSSEC 链、审计电子邮件认证、检测劫持风险、识别隧道、监控证书、发现域名抢注、检查黑名单、加固基础设施并生成合规报告 &mdash; 全部在一次对话中完成，全部通过本地 DNS 查询实现。

```
使用 dns-security-mcp：
  您："对 example.com 运行完整的安全审计"

  代理：-> dns_lookup：解析了 14 种记录类型，发现 3 个域名服务器
        -> dnssec_full_audit：DNSSEC 已签名，信任链有效，RRSIG 12 天后过期
        -> email_full_audit：SPF 存在（严格模式），已发现 DKIM（3 个选择器），
           DMARC p=reject — 电子邮件安全性极佳
        -> hijack_subdomain_takeover：检测到 2 条悬挂 CNAME（staging、old-api）
        -> ct_unauthorized_detect：发现 1 个来自未授权 CA 的证书
        -> bl_domain_score：风险评分 15/100 — 安全
        -> infra_ns_diversity：4 个 NS 分布在 3 个 ASN — 多样性良好
        -> report_generate：已生成完整 SARIF 报告

        "example.com 的 DNS 和电子邮件安全态势良好。
         两个关键发现：staging.example.com 和 old-api.example.com
         存在悬挂 CNAME 记录，指向已停用的服务 —
         存在即时子域名接管风险。在 CT 日志中发现一个来自非
         授权 CA（Let's Debug）的证书。DNSSEC RRSIG
         12 天后过期 — 请安排密钥轮换。"
```

---

## 差异化优势

大多数 DNS 工具只提供原始记录。dns-security-mcp 赋予您的 AI 代理**同时对整个 DNS 攻击面进行推理**的能力。

<table>
<thead>
<tr>
<th></th>
<th>传统方式</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>接口</b></td>
<td>8+ 个 CLI 工具，5+ 个网页 UI，手动解析</td>
<td>MCP &mdash; AI 代理通过对话方式调用工具</td>
</tr>
<tr>
<td><b>覆盖范围</b></td>
<td>一次一个类别</td>
<td>13 个类别，103 个工具并行查询</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net 用于可视化，delv 用于验证</td>
<td>代理验证完整信任链，检查 DS/DNSKEY/RRSIG/NSEC，审计算法，检测密钥轮换</td>
</tr>
<tr>
<td><b>电子邮件安全</b></td>
<td>mxtoolbox + dmarcian + 手动检查</td>
<td>代理检查 SPF + DKIM（12 个选择器）+ DMARC + BIMI + MTA-STS + DANE + PTR + 伪造可能性评分</td>
</tr>
<tr>
<td><b>劫持</b></td>
<td>subjack 检查 CNAME，手动审查 NS/MX</td>
<td>代理检查悬挂 CNAME + NS + MX、委派链、DNS 重绑定、注册商安全、BGP 影响</td>
</tr>
<tr>
<td><b>隧道检测</b></td>
<td>Wireshark + 自定义脚本</td>
<td>代理运行熵值分析、长度检查、TXT 载荷检测、工具签名识别（iodine、dnscat2、Cobalt Strike）、隐蔽通道时序分析</td>
</tr>
<tr>
<td><b>API 密钥</b></td>
<td>各种各样，通常必需</td>
<td>100% 本地核心 &mdash; API 密钥仅用于可选增强</td>
</tr>
<tr>
<td><b>依赖</b></td>
<td>需要安装数十个工具</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 个依赖，零配置</td>
</tr>
<tr>
<td><b>输出</b></td>
<td>原始文本，手动关联</td>
<td>JSON、Markdown 或 SARIF 报告 &mdash; AI 自动关联分析结果</td>
</tr>
</tbody>
</table>

---

## 快速开始

### 方式 1：npx（无需安装）

```bash
npx dns-security-mcp
```

全部 103 个工具立即可用。核心功能无需 API 密钥 &mdash; 所有操作通过本地 DNS 查询完成。

### 方式 2：bunx（更快）

```bash
bunx dns-security-mcp
```

### 方式 3：克隆仓库

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### 连接到您的 AI 代理

<details open>
<summary><b>Claude Code</b></summary>

```bash
# 使用 npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# 使用本地克隆
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

添加到 `~/Library/Application Support/Claude/claude_desktop_config.json`：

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
<summary><b>Cursor / Windsurf / 其他 MCP 客户端</b></summary>

相同的 JSON 配置格式。将 command 指向 `npx dns-security-mcp` 或您的本地安装路径。

</details>

### 开始查询

```
您："检查 example.com 是否存在 DNS 安全问题"
```

就是这么简单。代理会自动执行侦察、验证 DNSSEC、检查电子邮件安全、扫描劫持风险等。

---

## AI 能做什么

### 完整安全审计

```
您："对 target.com 运行全面的 DNS 安全审计"

代理：-> report_full_audit {domain: "target.com"}
      -> "target.com 的完整 DNS 安全审计：
         严重：2 条悬挂 CNAME（子域名接管风险）
         高危：未启用 DNSSEC — 易受缓存投毒攻击
         高危：DMARC 策略为 'none' — 可能被邮件伪造
         中危：未配置 MTA-STS
         低危：2 个 NS 服务器在同一 /24 子网
         评分：42/100 — 需要显著改进。
         已生成包含 8 项发现的完整 SARIF 报告。"
```

### 电子邮件伪造评估

```
您："有人能伪造我们域名 bigcorp.com 的邮件吗？"

代理：-> email_spoofability_score {domain: "bigcorp.com"}
      -> email_check_spf {domain: "bigcorp.com"}
      -> email_check_dmarc {domain: "bigcorp.com"}
      -> email_check_dkim {domain: "bigcorp.com"}
      -> "伪造可能性评分：72/100（高风险）
         SPF：存在但使用 ~all（软失败）而非 -all
         DKIM：仅发现 1 个选择器（google），缺少其他选择器
         DMARC：策略为 p=none 且未配置 rua 报告
         建议：将 SPF 改为 -all，设置 DMARC p=reject，
         为所有发送服务添加 DKIM。"
```

### 子域名接管排查

```
您："检查 startup.io 的所有子域名是否存在接管风险"

代理：-> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
      -> hijack_dangling_cname {domain: "startup.io"}
      -> hijack_dangling_ns {domain: "startup.io"}
      -> hijack_dangling_mx {domain: "startup.io"}
      -> "发现 4 个存在风险的子域名：
         严重：docs.startup.io -> CNAME 指向 ReadTheDocs（未认领）
         严重：staging.startup.io -> CNAME 指向 Heroku（应用已删除）
         高危：old-blog.startup.io -> CNAME 指向 Ghost.io（已过期）
         中危：mail2.startup.io -> MX 指向已停用的服务器
         以上 4 个均可被攻击者认领。需要立即采取行动。"
```

### DNS 隧道检测

```
您："分析这些 DNS 查询是否存在隧道行为：[可疑查询列表]"

代理：-> tunnel_full_scan {queries: [...], timestamps: [...]}
      -> "隧道概率：94/100（极高）
         熵值：平均 4.8 比特/字符（正常值 <3.5）
         查询长度：平均 180+ 字符（正常值 <50）
         工具签名：匹配 iodine 编码模式
         隐蔽通道：检测到 30 秒间隔的信标行为
         TXT 载荷：响应中包含 Base64 编码数据
         判定：活跃的 DNS 隧道，可能是基于 iodine 的 C2。"
```

### 域名抢注检测

```
您："查找针对 mybank.com 的域名抢注"

代理：-> typo_full_scan {domain: "mybank.com", check_registered: true}
      -> "使用 7 种技术生成了 847 个抢注变体。
         其中 42 个已注册且可解析：
         - myb4nk.com（同形字）-> 解析到 185.x.x.x（可疑）
         - mybank.co（TLD 变体）-> 停放页面
         - my-bank.com（组合抢注）-> 检测到钓鱼页面
         - mybanк.com（IDN/西里尔字母 'к'）-> 重定向到凭据收集页面
         高风险：4 个域名正在提供钓鱼内容。
         建议对 mybanк.com 和 my-bank.com 提交下架请求。"
```

### 证书透明度监控

```
您："监控过去 7 天为我们域名签发的证书"

代理：-> ct_monitor {domain: "company.com", days: 7}
      -> ct_unauthorized_detect {domain: "company.com"}
      -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
      -> "company.com 的证书活动（过去 7 天）：
         签发了 3 个新证书：
         - *.company.com 由 Let's Encrypt 签发（预期内）
         - api.company.com 由 DigiCert 签发（预期内）
         - company.com 由 GoGetSSL 签发（未授权 — 不在 CAA 记录中）
         即将过期：2 个证书将在 30 天内过期。
         操作：调查 GoGetSSL 证书 — 您的 CAA
         记录仅允许 Let's Encrypt 和 DigiCert。"
```

---

## 工具参考（103 个工具）

### 类别概览

| 类别 | 工具数 | 描述 |
|------|--------|------|
| :mag: [DNS 侦察](#-dns-侦察12) | 12 | 记录查询、区域传送、缓存探测、NSEC 遍历、传播检查、分裂水平 DNS |
| :shield: [DNSSEC 验证](#-dnssec-验证8) | 8 | 信任链验证、DS/DNSKEY/RRSIG/NSEC 检查、算法审计、密钥轮换 |
| :email: [电子邮件安全](#-电子邮件安全9) | 9 | SPF、DKIM、DMARC、BIMI、MTA-STS、DANE、PTR、伪造可能性评分 |
| :warning: [劫持与接管](#-劫持与接管9) | 9 | 悬挂 CNAME/NS/MX、委派链、DNS 重绑定、注册商安全、BGP 影响 |
| :hole: [DNS 隧道检测](#-dns-隧道检测7) | 7 | 熵值分析、长度检查、TXT 载荷、工具签名、隐蔽通道 |
| :lock: [证书透明度](#-证书透明度7) | 7 | CT 日志搜索、通配符审计、未授权 CA 检测、过期监控 |
| :globe_with_meridians: [域名情报](#-域名情报10) | 10 | WHOIS/RDAP、域名年龄、历史记录、DGA 检测、信誉、托管信息 |
| :dart: [域名抢注与品牌保护](#-域名抢注与品牌保护8) | 8 | 同形字、位翻转、TLD 变体、组合抢注、谐音抢注、IDN 同形攻击、键盘邻近 |
| :no_entry: [黑名单与信誉](#-黑名单与信誉6) | 6 | DNSBL/RBL、SURBL、钓鱼列表、恶意软件列表、快速流量检测、风险评分 |
| :gear: [基础设施安全](#-基础设施安全9) | 9 | 开放解析器、放大攻击、速率限制、软件 CVE、EDNS、TCP 回退、DNS Cookie |
| :detective: [DNS 隐私](#-dns-隐私6) | 6 | DoH、DoT、DoQ 测试、ECS 泄露检测、解析器审计、DNS 泄露测试 |
| :biohazard: [被动 DNS 与威胁情报](#-被动-dns-与威胁情报7) | 7 | 被动 DNS、共托管、IP 到域名、恶意源、C2 检测、沉洞检查 |
| :page_facing_up: [合规与报告](#-合规与报告5) | 5 | RFC 合规、CIS 基准、完整审计、SARIF/Markdown/JSON 报告、基线比较 |

---

<details open>
<summary><h3>:mag: DNS 侦察（12）</h3></summary>

| 工具 | 描述 |
|------|------|
| `dns_lookup` | 并行解析域名的所有 DNS 记录类型 |
| `dns_reverse` | 执行 PTR（反向 DNS）查询并进行前向确认反向 DNS（FCrDNS）验证 |
| `dns_zone_transfer` | 通过 TCP 对域名的名称服务器尝试 AXFR（完整区域传送） |
| `dns_subdomain_enum` | 使用被动 CT（证书透明度）日志通过 crt.sh 查询枚举子域名 |
| `dns_cache_snoop` | 向名称服务器发送非递归查询（RD=0）进行 DNS 缓存探测 |
| `dns_nsec_walk` | 尝试 DNSSEC NSEC 区域遍历以枚举签名区域中的域名 |
| `dns_wildcard_detect` | 通过解析随机不存在的子域名检测通配符 DNS 配置 |
| `dns_server_fingerprint` | 通过查询 CHAOS 类 TXT 记录（version.bind）对 DNS 服务器进行指纹识别 |
| `dns_recursive_check` | 测试名称服务器是否为开放递归解析器（对外部域名使用 RD=1） |
| `dns_propagation` | 通过查询 20 多个全球分布的公共解析器检查 DNS 传播状态 |
| `dns_split_horizon` | 通过比较内部与外部解析器的响应检测分裂水平（split-brain）DNS |
| `dns_ttl_analysis` | 分析域名所有记录类型的 DNS TTL 值 |

</details>

<details>
<summary><h3>:shield: DNSSEC 验证（8）</h3></summary>

| 工具 | 描述 |
|------|------|
| `dnssec_validate` | 从根到 TLD 到域名的完整 DNSSEC 信任链验证 |
| `dnssec_check_ds` | 检查域名的 DS（委派签名者）记录 |
| `dnssec_check_dnskey` | 列出域名的所有 DNSKEY 记录 |
| `dnssec_check_rrsig` | 检查 RRSIG（资源记录签名）记录及其过期时间 |
| `dnssec_check_nsec` | 检查域名的 NSEC/NSEC3 记录 |
| `dnssec_algorithm_audit` | 盘点 DS、DNSKEY 和 RRSIG 记录中使用的所有 DNSSEC 算法 |
| `dnssec_key_rollover` | 检查 DNSSEC 密钥轮换指标 |
| `dnssec_full_audit` | 全面的 DNSSEC 审计：7 项检查合并为统一报告 |

</details>

<details>
<summary><h3>:email: 电子邮件安全（9）</h3></summary>

| 工具 | 描述 |
|------|------|
| `email_check_spf` | 检查 SPF（发送方策略框架）记录并进行机制分析 |
| `email_check_dkim` | 通过探测常见选择器（google、selector1、dkim 等）检查 DKIM 记录 |
| `email_check_dmarc` | 检查 DMARC 记录并进行策略分析和报告配置审查 |
| `email_check_bimi` | 检查 BIMI（邮件品牌标识）记录 |
| `email_check_mta_sts` | 检查 MTA-STS（邮件传输代理严格传输安全）配置 |
| `email_check_dane` | 检查域名 MX 主机的 DANE/TLSA 记录 |
| `email_check_ptr` | 检查 MX 主机的 PTR 和 FCrDNS（前向确认反向 DNS） |
| `email_spoofability_score` | 基于 SPF、DKIM、DMARC 计算电子邮件伪造可能性评分（0-100） |
| `email_full_audit` | 跨所有协议的全面电子邮件安全审计 |

</details>

<details>
<summary><h3>:warning: 劫持与接管（9）</h3></summary>

| 工具 | 描述 |
|------|------|
| `hijack_dangling_cname` | 检测可能导致子域名接管的悬挂 CNAME 记录 |
| `hijack_dangling_ns` | 检测可能导致完整域名接管的悬挂 NS 记录 |
| `hijack_dangling_mx` | 检测可能导致电子邮件劫持的悬挂 MX 记录 |
| `hijack_ns_delegation` | 遍历 DNS 委派链并验证一致性 |
| `hijack_dns_rebinding` | 通过低 TTL 结合 IP 变化检测 DNS 重绑定候选项 |
| `hijack_registrar_security` | 通过 RDAP 检查域名注册商安全态势 |
| `hijack_change_monitor` | 通过与存储的基线比较来监控 DNS 记录变更 |
| `hijack_subdomain_takeover` | 使用 CT 日志和 CNAME 解析进行完整的子域名接管扫描 |
| `hijack_bgp_impact` | 通过 Team Cymru ASN 查询评估域名劫持的 BGP 层面影响 |

</details>

<details>
<summary><h3>:hole: DNS 隧道检测（7）</h3></summary>

| 工具 | 描述 |
|------|------|
| `tunnel_entropy_analysis` | 计算每个子域名标签的香农熵以检测隧道行为 |
| `tunnel_query_length` | 测量子域名标签和总查询长度以进行异常检测 |
| `tunnel_txt_payload` | 检测 TXT 记录中的编码载荷：base64、十六进制、二进制标记 |
| `tunnel_record_anomaly` | 分析查询中用于隧道的记录类型滥用模式 |
| `tunnel_tool_signatures` | 与已知工具的模式进行匹配：iodine、dns2tcp、dnscat2、Cobalt Strike、Sliver C2、DNSStager |
| `tunnel_covert_channel` | 通过信标时序分析和标签模式分析检测隐蔽通道 |
| `tunnel_full_scan` | 6 项隧道检查合并，附带总体概率评分（0-100） |

</details>

<details>
<summary><h3>:lock: 证书透明度（7）</h3></summary>

| 工具 | 描述 |
|------|------|
| `ct_search` | 通过 crt.sh 搜索 CT 日志中为域名签发的证书 |
| `ct_wildcard_audit` | 审计 CT 日志中的通配符证书 |
| `ct_unauthorized_detect` | 通过将 CT 日志与 CAA 记录交叉引用来检测未授权证书 |
| `ct_monitor` | 监控 CT 日志中 N 天内新签发的证书 |
| `ct_check_caa` | 检查 CAA（证书颁发机构授权）DNS 记录 |
| `ct_cert_inventory` | 从 CT 日志构建完整的证书清单 |
| `ct_expiry_monitor` | 查找 N 天内即将过期的证书 |

</details>

<details>
<summary><h3>:globe_with_meridians: 域名情报（10）</h3></summary>

| 工具 | 描述 |
|------|------|
| `domain_whois` | 通过 RDAP 查询域名 WHOIS 信息 |
| `domain_age` | 通过 RDAP 创建日期确定域名年龄 |
| `domain_history` | 从 RDAP 检索域名事件历史 |
| `domain_expiry_risk` | 通过 RDAP 评估域名过期风险 |
| `domain_parked_detect` | 检测域名是否为停放/出售页面 |
| `domain_dga_detect` | 分析域名的 DGA（域名生成算法）特征 |
| `domain_newly_registered` | 搜索 CT 日志中近期签发的证书以发现新域名 |
| `domain_reputation` | 多源域名信誉检查 |
| `domain_hosting_info` | 获取域名的托管基础设施详情 |
| `domain_related` | 通过共享的 NS、MX、IP 和 CT 共现关系查找关联域名 |

</details>

<details>
<summary><h3>:dart: 域名抢注与品牌保护（8）</h3></summary>

| 工具 | 描述 |
|------|------|
| `typo_homoglyph` | 生成视觉相似的域名变体（o/0、l/1、rn/m、西里尔字母相似字符） |
| `typo_bitsquat` | 生成域名中每个字符的所有单比特翻转变体 |
| `typo_tld_variation` | 测试常见的 TLD 混淆（.com/.co/.cm/.om/.net 等） |
| `typo_combosquat` | 生成品牌+关键词组合（login-、secure-、my-、-app 等） |
| `typo_soundsquat` | 使用语音替换生成发音相似的变体 |
| `typo_idn_homograph` | 使用西里尔字母、希腊字母、亚美尼亚字母生成 IDN 同形攻击变体 |
| `typo_keyboard_proximity` | 生成 QWERTY 键盘邻近键位错误：相邻键、遗漏、重复、交换 |
| `typo_full_scan` | 7 种域名抢注技术合并，可选注册状态检查 |

</details>

<details>
<summary><h3>:no_entry: 黑名单与信誉（6）</h3></summary>

| 工具 | 描述 |
|------|------|
| `bl_check_dnsbl` | 检查 IP 是否在多个基于 DNS 的黑名单中（DNSBL/RBL） |
| `bl_check_surbl` | 检查域名是否在基于域名的黑名单中（SURBL、Spamhaus DBL、URIBL） |
| `bl_check_phishing` | 通过黑名单和域名年龄检查域名的钓鱼指标 |
| `bl_check_malware` | 检查域名是否在恶意软件专用黑名单中（abuse.ch 等） |
| `bl_fast_flux_detect` | 通过多次定时解析检测快速流量 DNS 行为 |
| `bl_domain_score` | 综合域名风险评分（0-100），基于 DNSBL、年龄、DNSSEC、SPF/DMARC |

</details>

<details>
<summary><h3>:gear: 基础设施安全（9）</h3></summary>

| 工具 | 描述 |
|------|------|
| `infra_open_resolver` | 测试名称服务器是否为接受外部递归查询的开放解析器 |
| `infra_amplification` | 测量名称服务器的 DNS 放大因子 |
| `infra_rate_limiting` | 测试名称服务器的响应速率限制（RRL） |
| `infra_software_cve` | 通过 CHAOS version.bind 对 DNS 服务器软件进行指纹识别 |
| `infra_edns_compliance` | 测试名称服务器的 EDNS0 合规性 |
| `infra_tcp_fallback` | 测试大响应的 TCP 回退支持 |
| `infra_dns_cookie` | 测试 DNS Cookie 支持（RFC 7873） |
| `infra_axfr_protection` | 测试区域传送（AXFR）保护 |
| `infra_ns_diversity` | 分析名称服务器多样性（数量、ASN 分布、/24 子网） |

</details>

<details>
<summary><h3>:detective: DNS 隐私（6）</h3></summary>

| 工具 | 描述 |
|------|------|
| `privacy_doh_test` | 测试 DNS-over-HTTPS（DoH）端点的连通性和响应 |
| `privacy_dot_test` | 测试 DNS-over-TLS（DoT）端点的连通性和安全性 |
| `privacy_doq_test` | 测试 DNS-over-QUIC（DoQ）支持 |
| `privacy_ecs_leak` | 测试解析器上的 EDNS 客户端子网（ECS）泄露 |
| `privacy_resolver_audit` | DNS 解析器的全面隐私审计 |
| `privacy_leak_test` | DNS 泄露测试：确定系统实际使用的解析器 |

</details>

<details>
<summary><h3>:biohazard: 被动 DNS 与威胁情报（7）</h3></summary>

| 工具 | 描述 |
|------|------|
| `threat_passive_dns` | 查询域名的被动 DNS 数据 |
| `threat_cohosting` | 通过反向 DNS 和 CT 日志分析域名共托管情况 |
| `threat_ip_to_domains` | 通过 PTR 记录和 CT 日志搜索将 IP 解析到所有已知域名 |
| `threat_malicious_feed` | 检查域名是否在免费威胁情报源中（Spamhaus、SURBL、URLhaus） |
| `threat_c2_detect` | 分析域名的 C2 指标：DGA 评分、快速流量、低 TTL、DNSBL |
| `threat_actor_infra` | 映射域名基础设施：NS、MX、IP、ASN（Team Cymru）、注册商（RDAP） |
| `threat_sinkhole_check` | 检查域名是否解析到已知的沉洞运营商（Microsoft、Shadowserver、abuse.ch） |

</details>

<details>
<summary><h3>:page_facing_up: 合规与报告（5）</h3></summary>

| 工具 | 描述 |
|------|------|
| `report_rfc_compliance` | 测试 RFC 1035、4034、6891、7208、7489 合规性 |
| `report_best_practice` | CIS DNS 基准风格检查：DNSSEC、电子邮件认证、NS 多样性、区域传送、版本隐藏 |
| `report_full_audit` | 跨所有类别的全面审计，附带严重性评级 |
| `report_generate` | 完整审计，输出 JSON、Markdown 或 SARIF 格式 |
| `report_compare` | 将当前审计与之前的基线比较以检测偏差 |

</details>

---

## 配置

### 环境变量

所有环境变量均为**可选**。核心功能（103 个工具）完全通过本地 DNS 查询运行，无需任何外部 API 调用。

```bash
# 可选：自定义 DNS 解析器（默认：系统解析器）
export DNS_RESOLVER=8.8.8.8

# 可选：SecurityTrails API，用于增强的被动 DNS 数据
export SECURITYTRAILS_API_KEY=your-key

# 可选：VirusTotal API，用于域名信誉增强
export VIRUSTOTAL_API_KEY=your-key

# 可选：Google Safe Browsing API，用于钓鱼/恶意软件 URL 检查
export SAFEBROWSING_API_KEY=your-key
```

| 变量 | 是否必需 | 启用功能 |
|------|----------|----------|
| `DNS_RESOLVER` | 否 | 覆盖系统 DNS 解析器用于所有查询 |
| `SECURITYTRAILS_API_KEY` | 否 | 增强的被动 DNS 和域名情报数据 |
| `VIRUSTOTAL_API_KEY` | 否 | 通过 VirusTotal 的域名信誉评分 |
| `SAFEBROWSING_API_KEY` | 否 | 通过 Google Safe Browsing 检查钓鱼/恶意软件域名 |

**无需任何 API 密钥**，全部 103 个工具均可使用本地 DNS 查询、公共 DNS 解析器、RDAP、crt.sh（证书透明度）和基于 DNS 的黑名单正常运行。API 密钥仅从第三方威胁情报服务添加可选增强数据。

---

## 命令行用法

```bash
# 显示帮助
npx dns-security-mcp --help

# 列出全部 103 个工具及其描述
npx dns-security-mcp --list

# 直接从命令行运行任意工具
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# 使用 Bun（启动更快）
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# 使用自定义 DNS 解析器
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## 架构

```
src/
  index.ts                # CLI 入口（--help、--list、--tool、stdio 服务器）
  protocol/
    mcp-server.ts         # MCP 服务器设置（stdio 传输）
    tools.ts              # 工具注册表 — 全部 103 个工具在此组装
  types/
    index.ts              # 共享类型（ToolDef、ToolContext、ToolResult）
  utils/
    dns-client.ts         # 共享 DNS 查询客户端（UDP/TCP，dns-packet）
    rate-limiter.ts       # 按提供者的速率限制器
    cache.ts              # DNS 响应的 TTL 缓存
  dns/                    # DNS 侦察工具（12）
  dnssec/                 # DNSSEC 验证工具（8）
  email/                  # 电子邮件安全工具（9）
  hijack/                 # 劫持与接管工具（9）
  tunnel/                 # DNS 隧道检测工具（7）
  ct/                     # 证书透明度工具（7）
  domain/                 # 域名情报工具（10）
  typo/                   # 域名抢注与品牌保护工具（8）
  blocklist/              # 黑名单与信誉工具（6）
  infra/                  # 基础设施安全工具（9）
  privacy/                # DNS 隐私工具（6）
  threat/                 # 被动 DNS 与威胁情报工具（7）
  report/                 # 合规与报告工具（5）
  data/                   # 静态数据（DKIM 选择器、DNSBL 列表、工具签名）
```

**设计决策：**

- **3 个依赖，仅此而已** &mdash; `@modelcontextprotocol/sdk` 用于 MCP 协议，`zod` 用于输入验证，`dns-packet` 用于原始 DNS 数据包构造。没有臃肿的依赖树。没有原生模块。没有 C 绑定。
- **100% 本地核心** &mdash; 每个工具都通过 `dgram`（UDP）和 `net`（TCP）套接字直接进行 DNS 查询，使用 `dns-packet` 进行线格式编解码。任何核心功能都不需要外部 API 调用。
- **13 个提供者，1 个服务器** &mdash; 每个安全类别都是独立模块。AI 代理根据调查上下文选择使用哪些工具。
- **原始 DNS 访问** &mdash; 与基于 `dns.resolve()` 构建的工具不同，dns-security-mcp 构造原始 DNS 数据包。这使得 DNSSEC 记录查询（DS、DNSKEY、RRSIG、NSEC）、CHAOS 类查询（version.bind）、非递归查询（缓存探测）、AXFR 尝试（区域传送）和 EDNS 选项成为可能 &mdash; 这些都无法通过 Node 内置的 DNS 模块实现。
- **TTL 缓存** &mdash; DNS 响应根据记录 TTL 值进行缓存。CT 日志查询缓存 15 分钟。RDAP 响应缓存 10 分钟。防止多工具工作流中的冗余查询。
- **优雅降级** &mdash; 缺少 API 密钥永远不会导致服务器崩溃。可选增强工具返回清晰的提示信息："设置 SECURITYTRAILS_API_KEY 以获取增强的被动 DNS 数据。"
- **多种输出格式** &mdash; 报告可生成为 JSON（机器可读）、Markdown（人类可读）或 SARIF（IDE/CI 集成）格式。

---

## MCP 安全套件

| 项目 | 领域 | 工具数 |
|------|------|--------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | 基于浏览器的安全测试 | 39 个工具 |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | 云安全（AWS/Azure/GCP） | 38 个工具 |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | GitHub 安全态势 | 39 个工具 |
| [cve-mcp](https://github.com/badchars/cve-mcp) | 漏洞情报 | 23 个工具 |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT 与侦察 | 37 个工具 |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | 暗网与威胁情报 | 66 个工具 |
| **dns-security-mcp** | **DNS 安全情报** | **103 个工具** |

---

## 贡献

欢迎贡献。请参阅 [CONTRIBUTING.md](../CONTRIBUTING.md) 了解指南。

---

<p align="center">
<b>仅供授权安全测试和评估使用。</b><br>
在对任何目标执行 DNS 安全测试之前，请始终确保您已获得适当授权。
</p>

<p align="center">
  <a href="../LICENSE">MIT 许可证</a> &bull; 由 <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> 构建 &bull; TypeScript + Bun
</p>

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
  <strong>বাংলা</strong> |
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

<h3 align="center">AI এজেন্টদের জন্য সবচেয়ে ব্যাপক DNS নিরাপত্তা টুলকিট।</h3>

<p align="center">
  DNSSEC যাচাইকরণ, সাবডোমেইন টেকওভার শনাক্তকরণ, DNS টানেলিং বিশ্লেষণ, টাইপোস্কোয়াটিং, ইমেইল নিরাপত্তা অডিট, সার্টিফিকেট স্বচ্ছতা মনিটরিং, ব্লকলিস্ট পরীক্ষা, অবকাঠামো শক্তিশালীকরণ &mdash; সব একটি মাত্র MCP সার্ভারে একীভূত।<br>
  <b>১০৩টি টুল। ১৩টি বিভাগ। ৩টি ডিপেন্ডেন্সি। ১০০% লোকাল।</b> মূল কার্যকারিতার জন্য কোনো বাহ্যিক API কলের প্রয়োজন নেই।
</p>

<br>

<p align="center">
  <a href="#সমস্যা">সমস্যা</a> &bull;
  <a href="#এটি-কীভাবে-আলাদা">এটি কীভাবে আলাদা</a> &bull;
  <a href="#দ্রুত-শুরু">দ্রুত শুরু</a> &bull;
  <a href="#ai-কী-কী-করতে-পারে">AI কী কী করতে পারে</a> &bull;
  <a href="#টুল-রেফারেন্স-১০৩টি-টুল">টুল (১০৩)</a> &bull;
  <a href="#কনফিগারেশন">কনফিগারেশন</a> &bull;
  <a href="#cli-ব্যবহার">CLI ব্যবহার</a> &bull;
  <a href="#আর্কিটেকচার">আর্কিটেকচার</a> &bull;
  <a href="CONTRIBUTING.md">অবদান</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="লাইসেন্স"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="১০৩টি টুল">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="৩টি ডিপেন্ডেন্সি">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API কী ঐচ্ছিক">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp ডেমো" width="800">
</p>

---

## সমস্যা

DNS হলো প্রতিটি ইন্টারনেট পরিষেবার ভিত্তি, এবং এটি সবচেয়ে উপেক্ষিত আক্রমণ পৃষ্ঠ। ভুলভাবে কনফিগার করা DNSSEC, ঝুলন্ত CNAME রেকর্ড, অনুপস্থিত SPF/DKIM/DMARC, DNS টানেলিং, টাইপোস্কোয়াটিং ডোমেইন, মেয়াদ উত্তীর্ণ হতে যাওয়া সার্টিফিকেট, ওপেন রিজলভার &mdash; আক্রমণ ভেক্টর সর্বত্র, কিন্তু সেগুলো শনাক্ত করার টুলগুলো ডজনখানেক বিশেষায়িত ইউটিলিটিতে ছড়িয়ে আছে, প্রতিটির নিজস্ব সিনট্যাক্স, নিজস্ব আউটপুট ফরম্যাট এবং নিজস্ব শেখার বক্ররেখা।

```
ঐতিহ্যগত DNS নিরাপত্তা কার্যপ্রবাহ:
  DNS রেকর্ড পরীক্ষা                ->  dig / nslookup (ম্যানুয়াল পার্সিং)
  DNSSEC যাচাইকরণ                  ->  dnsviz.net ওয়েব UI + delv CLI
  ইমেইল নিরাপত্তা অডিট             ->  mxtoolbox.com + dmarcian.com (২টি ওয়েব UI)
  সাবডোমেইন টেকওভার শনাক্তকরণ      ->  subjack / nuclei + ম্যানুয়াল CNAME পর্যালোচনা
  DNS টানেলিং খুঁজে বের করা         ->  Wireshark pcap + কাস্টম স্ক্রিপ্ট
  সার্টিফিকেট মনিটরিং              ->  crt.sh ওয়েব UI + certspotter
  টাইপোস্কোয়াটিং পরীক্ষা           ->  dnstwist CLI + ম্যানুয়াল পর্যালোচনা
  ব্লকলিস্ট স্ক্যান                 ->  multirbl.valli.org + spamhaus লুকআপ
  অবকাঠামো পরীক্ষা                 ->  একাধিক CLI টুল + ওয়েব চেকার
  কমপ্লায়েন্স রিপোর্ট তৈরি         ->  সব কিছু কপি-পেস্ট করে একটি ডকুমেন্টে
  ─────────────────────────────────
  মোট: ৮+ টুল, ৫+ ওয়েব UI, ঘণ্টার পর ঘণ্টা ম্যানুয়াল সম্পর্কযুক্তকরণ
```

**dns-security-mcp** আপনার AI এজেন্টকে [Model Context Protocol](https://modelcontextprotocol.io)-এর মাধ্যমে ১৩টি বিভাগে ১০৩টি টুল প্রদান করে। এজেন্ট DNS রিকনেসান্স করে, DNSSEC চেইন যাচাই করে, ইমেইল প্রমাণীকরণ অডিট করে, হাইজ্যাকিং ঝুঁকি শনাক্ত করে, টানেলিং চিহ্নিত করে, সার্টিফিকেট মনিটর করে, টাইপোস্কোয়াটিং ধরে, ব্লকলিস্ট পরীক্ষা করে, অবকাঠামো শক্তিশালী করে এবং কমপ্লায়েন্স রিপোর্ট তৈরি করে &mdash; সব একটি কথোপকথনে, সব লোকাল DNS কোয়েরি থেকে।

```
dns-security-mcp-এর সাথে:
  আপনি: "example.com-এ একটি সম্পূর্ণ নিরাপত্তা অডিট চালাও"

  এজেন্ট: -> dns_lookup: ১৪টি রেকর্ড টাইপ রিজলভ হয়েছে, ৩টি নেমসার্ভার পাওয়া গেছে
           -> dnssec_full_audit: DNSSEC সাইনড, চেইন বৈধ, RRSIG ১২ দিনে মেয়াদ শেষ হবে
           -> email_full_audit: SPF উপস্থিত (কঠোর), DKIM পাওয়া গেছে (৩টি সিলেক্টর),
              DMARC p=reject — চমৎকার ইমেইল নিরাপত্তা
           -> hijack_subdomain_takeover: ২টি ঝুলন্ত CNAME শনাক্ত হয়েছে (staging, old-api)
           -> ct_unauthorized_detect: অননুমোদিত CA থেকে ১টি সার্টিফিকেট পাওয়া গেছে
           -> bl_domain_score: ঝুঁকির স্কোর ১৫/১০০ — পরিষ্কার
           -> infra_ns_diversity: ৪টি NS ৩টি ASN জুড়ে — ভালো বৈচিত্র্য
           -> report_generate: সম্পূর্ণ SARIF রিপোর্ট তৈরি হয়েছে

           "example.com-এর শক্তিশালী DNS এবং ইমেইল নিরাপত্তা অবস্থান রয়েছে।
            দুটি গুরুতর আবিষ্কার: staging.example.com এবং old-api.example.com-এ
            ঝুলন্ত CNAME রেকর্ড রয়েছে যা বিলুপ্ত পরিষেবাগুলোর দিকে নির্দেশ করছে —
            তাৎক্ষণিক সাবডোমেইন টেকওভার ঝুঁকি। CT লগে একটি অ-অনুমোদিত
            CA (Let's Debug) থেকে একটি সার্টিফিকেট পাওয়া গেছে। DNSSEC RRSIG
            ১২ দিনে মেয়াদ শেষ হবে — কী রোটেশন নির্ধারণ করুন।"
```

---

## এটি কীভাবে আলাদা

বেশিরভাগ DNS টুল আপনাকে কাঁচা রেকর্ড দেয়। dns-security-mcp আপনার AI এজেন্টকে **সম্পূর্ণ DNS আক্রমণ পৃষ্ঠ জুড়ে একসাথে যুক্তি করার** ক্ষমতা দেয়।

<table>
<thead>
<tr>
<th></th>
<th>ঐতিহ্যগত পদ্ধতি</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>ইন্টারফেস</b></td>
<td>৮+ CLI টুল, ৫+ ওয়েব UI, ম্যানুয়াল পার্সিং</td>
<td>MCP &mdash; AI এজেন্ট কথোপকথনে টুল কল করে</td>
</tr>
<tr>
<td><b>কভারেজ</b></td>
<td>একবারে একটি বিভাগ</td>
<td>১৩টি বিভাগ, ১০৩টি টুল সমান্তরালে কোয়েরি করা হয়</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net ভিজুয়ালাইজেশনের জন্য, delv যাচাইকরণের জন্য</td>
<td>এজেন্ট সম্পূর্ণ ট্রাস্ট চেইন যাচাই করে, DS/DNSKEY/RRSIG/NSEC পরীক্ষা করে, অ্যালগরিদম অডিট করে, কী রোলওভার শনাক্ত করে</td>
</tr>
<tr>
<td><b>ইমেইল নিরাপত্তা</b></td>
<td>mxtoolbox + dmarcian + ম্যানুয়াল পরীক্ষা</td>
<td>এজেন্ট SPF + DKIM (১২টি সিলেক্টর) + DMARC + BIMI + MTA-STS + DANE + PTR + স্পুফযোগ্যতা স্কোর পরীক্ষা করে</td>
</tr>
<tr>
<td><b>হাইজ্যাকিং</b></td>
<td>subjack CNAME-এর জন্য, ম্যানুয়াল NS/MX পর্যালোচনা</td>
<td>এজেন্ট ঝুলন্ত CNAME + NS + MX, ডেলিগেশন চেইন, DNS রিবাইন্ডিং, রেজিস্ট্রার নিরাপত্তা, BGP প্রভাব পরীক্ষা করে</td>
</tr>
<tr>
<td><b>টানেলিং</b></td>
<td>Wireshark + কাস্টম স্ক্রিপ্ট</td>
<td>এজেন্ট এনট্রপি বিশ্লেষণ, দৈর্ঘ্য পরীক্ষা, TXT পেলোড শনাক্তকরণ, টুল স্বাক্ষর (iodine, dnscat2, Cobalt Strike), গোপন চ্যানেল টাইমিং বিশ্লেষণ চালায়</td>
</tr>
<tr>
<td><b>API কী</b></td>
<td>বিভিন্ন, প্রায়ই আবশ্যক</td>
<td>১০০% লোকাল কোর &mdash; API কী শুধুমাত্র সমৃদ্ধকরণের জন্য ঐচ্ছিক</td>
</tr>
<tr>
<td><b>ডিপেন্ডেন্সি</b></td>
<td>ইনস্টল করতে ডজনখানেক টুল</td>
<td><code>npx dns-security-mcp</code> &mdash; ৩টি ডিপেন্ডেন্সি, শূন্য কনফিগ</td>
</tr>
<tr>
<td><b>আউটপুট</b></td>
<td>কাঁচা টেক্সট, ম্যানুয়াল সম্পর্কযুক্তকরণ</td>
<td>JSON, Markdown, বা SARIF রিপোর্ট &mdash; AI স্বয়ংক্রিয়ভাবে আবিষ্কারগুলো সম্পর্কযুক্ত করে</td>
</tr>
</tbody>
</table>

---

## দ্রুত শুরু

### বিকল্প ১: npx (ইনস্টল ছাড়া)

```bash
npx dns-security-mcp
```

সমস্ত ১০৩টি টুল তাৎক্ষণিকভাবে কাজ করে। মূল কার্যকারিতার জন্য কোনো API কী প্রয়োজন নেই &mdash; সবকিছু লোকাল DNS কোয়েরির মাধ্যমে চলে।

### বিকল্প ২: bunx (দ্রুততর)

```bash
bunx dns-security-mcp
```

### বিকল্প ৩: ক্লোন

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### আপনার AI এজেন্টের সাথে সংযোগ করুন

<details open>
<summary><b>Claude Code</b></summary>

```bash
# npx-এর সাথে
claude mcp add dns-security-mcp -- npx dns-security-mcp

# লোকাল ক্লোনের সাথে
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

`~/Library/Application Support/Claude/claude_desktop_config.json`-এ যোগ করুন:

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
<summary><b>Cursor / Windsurf / অন্যান্য MCP ক্লায়েন্ট</b></summary>

একই JSON কনফিগ ফরম্যাট। কমান্ডটি `npx dns-security-mcp` বা আপনার লোকাল ইনস্টলেশন পাথের দিকে নির্দেশ করুন।

</details>

### কোয়েরি শুরু করুন

```
আপনি: "example.com-এ কোনো DNS নিরাপত্তা সমস্যা আছে কিনা পরীক্ষা করো"
```

এটুকুই। এজেন্ট রিকনেসান্স চালায়, DNSSEC যাচাই করে, ইমেইল নিরাপত্তা পরীক্ষা করে, হাইজ্যাকিং ঝুঁকি স্ক্যান করে এবং আরও অনেক কিছু &mdash; স্বয়ংক্রিয়ভাবে।

---

## AI কী কী করতে পারে

### সম্পূর্ণ নিরাপত্তা অডিট

```
আপনি: "target.com-এ একটি ব্যাপক DNS নিরাপত্তা অডিট চালাও"

এজেন্ট: -> report_full_audit {domain: "target.com"}
         -> "target.com-এর সম্পূর্ণ DNS নিরাপত্তা অডিট:
            গুরুতর: ২টি ঝুলন্ত CNAME (সাবডোমেইন টেকওভার ঝুঁকি)
            উচ্চ: DNSSEC সক্রিয় নেই — ক্যাশ পয়জনিং-এ ঝুঁকিপূর্ণ
            উচ্চ: DMARC পলিসি 'none' — ইমেইল স্পুফিং সম্ভব
            মাঝারি: MTA-STS কনফিগার করা নেই
            নিম্ন: ২টি NS সার্ভার একই /24 সাবনেটে
            স্কোর: ৪২/১০০ — উল্লেখযোগ্য উন্নতি প্রয়োজন।
            ৮টি আবিষ্কারসহ সম্পূর্ণ SARIF রিপোর্ট তৈরি হয়েছে।"
```

### ইমেইল স্পুফিং মূল্যায়ন

```
আপনি: "কেউ কি আমাদের ডোমেইন bigcorp.com থেকে ইমেইল স্পুফ করতে পারে?"

এজেন্ট: -> email_spoofability_score {domain: "bigcorp.com"}
         -> email_check_spf {domain: "bigcorp.com"}
         -> email_check_dmarc {domain: "bigcorp.com"}
         -> email_check_dkim {domain: "bigcorp.com"}
         -> "স্পুফযোগ্যতা স্কোর: ৭২/১০০ (উচ্চ ঝুঁকি)
            SPF: উপস্থিত কিন্তু -all-এর পরিবর্তে ~all (softfail) ব্যবহার করে
            DKIM: শুধুমাত্র ১টি সিলেক্টর পাওয়া গেছে (google), বাকিগুলো অনুপস্থিত
            DMARC: পলিসি p=none, কোনো rua রিপোর্টিং নেই
            সুপারিশ: SPF-কে -all-এ পরিবর্তন করুন, DMARC p=reject সেট করুন,
            সমস্ত প্রেরণকারী পরিষেবার জন্য DKIM যোগ করুন।"
```

### সাবডোমেইন টেকওভার অনুসন্ধান

```
আপনি: "startup.io-এর সমস্ত সাবডোমেইনে টেকওভার ঝুঁকি পরীক্ষা করো"

এজেন্ট: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
         -> hijack_dangling_cname {domain: "startup.io"}
         -> hijack_dangling_ns {domain: "startup.io"}
         -> hijack_dangling_mx {domain: "startup.io"}
         -> "৪টি সাবডোমেইনে ঝুঁকি পাওয়া গেছে:
            গুরুতর: docs.startup.io -> ReadTheDocs-এ CNAME (দাবি করা হয়নি)
            গুরুতর: staging.startup.io -> Heroku-তে CNAME (অ্যাপ মুছে ফেলা হয়েছে)
            উচ্চ: old-blog.startup.io -> Ghost.io-তে CNAME (মেয়াদ শেষ)
            মাঝারি: mail2.startup.io -> MX বিলুপ্ত সার্ভারের দিকে নির্দেশ করছে
            সবগুলো ৪টি আক্রমণকারী দ্বারা দাবি করা যেতে পারে। তাৎক্ষণিক পদক্ষেপ প্রয়োজন।"
```

### DNS টানেলিং শনাক্তকরণ

```
আপনি: "এই DNS কোয়েরিগুলো টানেলিং-এর জন্য বিশ্লেষণ করো: [সন্দেহজনক কোয়েরির তালিকা]"

এজেন্ট: -> tunnel_full_scan {queries: [...], timestamps: [...]}
         -> "টানেলিং সম্ভাবনা: ৯৪/১০০ (অত্যন্ত উচ্চ)
            এনট্রপি: গড় ৪.৮ বিট/অক্ষর (স্বাভাবিক হলো <৩.৫)
            কোয়েরি দৈর্ঘ্য: গড় ১৮০+ অক্ষর (স্বাভাবিক হলো <৫০)
            টুল স্বাক্ষর: iodine এনকোডিং প্যাটার্নের সাথে মিলেছে
            গোপন চ্যানেল: ৩০ সেকেন্ডের ব্যবধানে বীকনিং শনাক্ত হয়েছে
            TXT পেলোড: প্রতিক্রিয়ায় Base64-এনকোডেড ডেটা
            রায়: সক্রিয় DNS টানেল, সম্ভবত iodine-ভিত্তিক C2।"
```

### টাইপোস্কোয়াটিং শনাক্তকরণ

```
আপনি: "mybank.com-কে লক্ষ্য করে টাইপোস্কোয়াটিং ডোমেইন খুঁজে বের করো"

এজেন্ট: -> typo_full_scan {domain: "mybank.com", check_registered: true}
         -> "৭টি কৌশলে ৮৪৭টি টাইপোস্কোয়াট ভ্যারিয়েন্ট তৈরি হয়েছে।
            ৪২টি নিবন্ধিত এবং রিজলভ হচ্ছে:
            - myb4nk.com (হোমোগ্লিফ) -> 185.x.x.x-এ রিজলভ হচ্ছে (সন্দেহজনক)
            - mybank.co (TLD ভ্যারিয়েশন) -> পার্কড পেজ
            - my-bank.com (কম্বোস্কোয়াট) -> ফিশিং পেজ শনাক্ত হয়েছে
            - mybanк.com (IDN/সিরিলিক 'к') -> ক্রেডেনশিয়াল হারভেস্টারে রিডাইরেক্ট
            উচ্চ ঝুঁকি: ৪টি ডোমেইন সক্রিয়ভাবে ফিশিং কন্টেন্ট পরিবেশন করছে।
            mybanк.com এবং my-bank.com-এর জন্য টেকডাউন অনুরোধ সুপারিশ করা হচ্ছে।"
```

### সার্টিফিকেট স্বচ্ছতা মনিটরিং

```
আপনি: "গত ৭ দিনে আমাদের ডোমেইনের জন্য ইস্যু করা সার্টিফিকেট মনিটর করো"

এজেন্ট: -> ct_monitor {domain: "company.com", days: 7}
         -> ct_unauthorized_detect {domain: "company.com"}
         -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
         -> "company.com-এর সার্টিফিকেট কার্যকলাপ (গত ৭ দিন):
            ৩টি নতুন সার্টিফিকেট ইস্যু হয়েছে:
            - *.company.com Let's Encrypt দ্বারা (প্রত্যাশিত)
            - api.company.com DigiCert দ্বারা (প্রত্যাশিত)
            - company.com GoGetSSL দ্বারা (অননুমোদিত — CAA-তে নেই)
            শীঘ্রই মেয়াদ শেষ: ২টি সার্টিফিকেট ৩০ দিনের মধ্যে মেয়াদ শেষ হবে।
            পদক্ষেপ: GoGetSSL সার্টিফিকেটটি তদন্ত করুন — আপনার CAA
            রেকর্ড শুধুমাত্র Let's Encrypt এবং DigiCert অনুমোদন করে।"
```

---

## টুল রেফারেন্স (১০৩টি টুল)

### বিভাগ সংক্ষিপ্তসার

| বিভাগ | টুল | বিবরণ |
|-------|------|-------|
| :mag: [DNS রিকনেসান্স](#-dns-রিকনেসান্স-১২) | ১২ | রেকর্ড লুকআপ, জোন ট্রান্সফার, ক্যাশ স্নুপিং, NSEC ওয়াকিং, প্রোপাগেশন, স্প্লিট-হরাইজন |
| :shield: [DNSSEC যাচাইকরণ](#-dnssec-যাচাইকরণ-৮) | ৮ | ট্রাস্ট চেইন, DS/DNSKEY/RRSIG/NSEC পরীক্ষা, অ্যালগরিদম অডিট, কী রোলওভার |
| :email: [ইমেইল নিরাপত্তা](#-ইমেইল-নিরাপত্তা-৯) | ৯ | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, স্পুফযোগ্যতা স্কোরিং |
| :warning: [হাইজ্যাকিং ও টেকওভার](#-হাইজ্যাকিং-ও-টেকওভার-৯) | ৯ | ঝুলন্ত CNAME/NS/MX, ডেলিগেশন চেইন, DNS রিবাইন্ডিং, রেজিস্ট্রার নিরাপত্তা, BGP প্রভাব |
| :hole: [DNS টানেলিং শনাক্তকরণ](#-dns-টানেলিং-শনাক্তকরণ-৭) | ৭ | এনট্রপি বিশ্লেষণ, দৈর্ঘ্য পরীক্ষা, TXT পেলোড, টুল স্বাক্ষর, গোপন চ্যানেল |
| :lock: [সার্টিফিকেট স্বচ্ছতা](#-সার্টিফিকেট-স্বচ্ছতা-৭) | ৭ | CT লগ অনুসন্ধান, ওয়াইল্ডকার্ড অডিট, অননুমোদিত CA শনাক্তকরণ, মেয়াদ মনিটরিং |
| :globe_with_meridians: [ডোমেইন ইন্টেলিজেন্স](#-ডোমেইন-ইন্টেলিজেন্স-১০) | ১০ | WHOIS/RDAP, ডোমেইন বয়স, ইতিহাস, DGA শনাক্তকরণ, খ্যাতি, হোস্টিং তথ্য |
| :dart: [টাইপোস্কোয়াটিং ও ব্র্যান্ড সুরক্ষা](#-টাইপোস্কোয়াটিং-ও-ব্র্যান্ড-সুরক্ষা-৮) | ৮ | হোমোগ্লিফ, বিটস্কোয়াট, TLD ভ্যারিয়েশন, কম্বোস্কোয়াট, সাউন্ডস্কোয়াট, IDN হোমোগ্রাফ, কীবোর্ড প্রক্সিমিটি |
| :no_entry: [ব্লকলিস্ট ও খ্যাতি](#-ব্লকলিস্ট-ও-খ্যাতি-৬) | ৬ | DNSBL/RBL, SURBL, ফিশিং তালিকা, ম্যালওয়্যার তালিকা, ফাস্ট-ফ্লাক্স শনাক্তকরণ, ঝুঁকি স্কোরিং |
| :gear: [অবকাঠামো নিরাপত্তা](#-অবকাঠামো-নিরাপত্তা-৯) | ৯ | ওপেন রিজলভার, অ্যাম্প্লিফিকেশন, রেট লিমিটিং, সফটওয়্যার CVE, EDNS, TCP ফলব্যাক, DNS কুকি |
| :detective: [DNS গোপনীয়তা](#-dns-গোপনীয়তা-৬) | ৬ | DoH, DoT, DoQ পরীক্ষা, ECS লিক শনাক্তকরণ, রিজলভার অডিট, DNS লিক টেস্ট |
| :biohazard: [প্যাসিভ DNS ও থ্রেট ইন্টেল](#-প্যাসিভ-dns-ও-থ্রেট-ইন্টেল-৭) | ৭ | প্যাসিভ DNS, কো-হোস্টিং, IP-থেকে-ডোমেইন, ক্ষতিকারক ফিড, C2 শনাক্তকরণ, সিঙ্কহোল পরীক্ষা |
| :page_facing_up: [কমপ্লায়েন্স ও রিপোর্টিং](#-কমপ্লায়েন্স-ও-রিপোর্টিং-৫) | ৫ | RFC কমপ্লায়েন্স, CIS বেঞ্চমার্ক, সম্পূর্ণ অডিট, SARIF/Markdown/JSON রিপোর্ট, বেসলাইন তুলনা |

---

<details open>
<summary><h3>:mag: DNS রিকনেসান্স (১২)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `dns_lookup` | একটি ডোমেইনের সমস্ত DNS রেকর্ড টাইপ সমান্তরালে রিজলভ করুন |
| `dns_reverse` | Forward Confirmed rDNS (FCrDNS) যাচাইকরণসহ PTR (রিভার্স DNS) লুকআপ সম্পাদন করুন |
| `dns_zone_transfer` | TCP-র মাধ্যমে একটি ডোমেইনের নেমসার্ভারের বিরুদ্ধে AXFR (সম্পূর্ণ জোন ট্রান্সফার) প্রচেষ্টা করুন |
| `dns_subdomain_enum` | crt.sh-এর মাধ্যমে প্যাসিভ CT (সার্টিফিকেট স্বচ্ছতা) লগ লুকআপ ব্যবহার করে সাবডোমেইন গণনা করুন |
| `dns_cache_snoop` | একটি নেমসার্ভারে নন-রিকার্সিভ কোয়েরি (RD=0) পাঠিয়ে DNS ক্যাশ স্নুপিং সম্পাদন করুন |
| `dns_nsec_walk` | একটি স্বাক্ষরিত জোনে ডোমেইন নাম গণনা করতে DNSSEC NSEC জোন ওয়াকিং প্রচেষ্টা করুন |
| `dns_wildcard_detect` | র‍্যান্ডম অস্তিত্বহীন সাবডোমেইন রিজলভ করে ওয়াইল্ডকার্ড DNS কনফিগারেশন শনাক্ত করুন |
| `dns_server_fingerprint` | CHAOS ক্লাস TXT রেকর্ড (version.bind) কোয়েরি করে DNS সার্ভার ফিঙ্গারপ্রিন্ট করুন |
| `dns_recursive_check` | একটি নেমসার্ভার ওপেন রিকার্সিভ রিজলভার কিনা পরীক্ষা করুন (বাহ্যিক ডোমেইনের জন্য RD=1) |
| `dns_propagation` | ২০+ বিশ্বব্যাপী বিতরিত পাবলিক রিজলভারে কোয়েরি করে DNS প্রোপাগেশন পরীক্ষা করুন |
| `dns_split_horizon` | অভ্যন্তরীণ বনাম বাহ্যিক রিজলভারের প্রতিক্রিয়া তুলনা করে স্প্লিট-হরাইজন (স্প্লিট-ব্রেইন) DNS শনাক্ত করুন |
| `dns_ttl_analysis` | একটি ডোমেইনের সমস্ত রেকর্ড টাইপ জুড়ে DNS TTL মান বিশ্লেষণ করুন |

</details>

<details>
<summary><h3>:shield: DNSSEC যাচাইকরণ (৮)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `dnssec_validate` | রুট থেকে TLD থেকে ডোমেইন পর্যন্ত সম্পূর্ণ DNSSEC ট্রাস্ট চেইন যাচাইকরণ |
| `dnssec_check_ds` | একটি ডোমেইনের DS (Delegation Signer) রেকর্ড পরীক্ষা করুন |
| `dnssec_check_dnskey` | একটি ডোমেইনের সমস্ত DNSKEY রেকর্ড তালিকাভুক্ত করুন |
| `dnssec_check_rrsig` | RRSIG (Resource Record Signature) রেকর্ড এবং মেয়াদ পরীক্ষা করুন |
| `dnssec_check_nsec` | একটি ডোমেইনের NSEC/NSEC3 রেকর্ড পরীক্ষা করুন |
| `dnssec_algorithm_audit` | DS, DNSKEY, এবং RRSIG রেকর্ডে ব্যবহৃত সমস্ত DNSSEC অ্যালগরিদমের তালিকা তৈরি করুন |
| `dnssec_key_rollover` | DNSSEC কী রোলওভার সূচক পরীক্ষা করুন |
| `dnssec_full_audit` | ব্যাপক DNSSEC অডিট: একীভূত রিপোর্টসহ সমস্ত ৭টি পরীক্ষা একত্রিত |

</details>

<details>
<summary><h3>:email: ইমেইল নিরাপত্তা (৯)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `email_check_spf` | মেকানিজম বিশ্লেষণসহ SPF (Sender Policy Framework) রেকর্ড পরীক্ষা করুন |
| `email_check_dkim` | সাধারণ সিলেক্টর (google, selector1, dkim ইত্যাদি) প্রোব করে DKIM রেকর্ড পরীক্ষা করুন |
| `email_check_dmarc` | পলিসি বিশ্লেষণ এবং রিপোর্টিং কনফিগারেশনসহ DMARC রেকর্ড পরীক্ষা করুন |
| `email_check_bimi` | BIMI (Brand Indicators for Message Identification) রেকর্ড পরীক্ষা করুন |
| `email_check_mta_sts` | MTA-STS (Mail Transfer Agent Strict Transport Security) কনফিগারেশন পরীক্ষা করুন |
| `email_check_dane` | একটি ডোমেইনের MX হোস্টের জন্য DANE/TLSA রেকর্ড পরীক্ষা করুন |
| `email_check_ptr` | MX হোস্টের জন্য PTR এবং FCrDNS (Forward-Confirmed reverse DNS) পরীক্ষা করুন |
| `email_spoofability_score` | SPF, DKIM, DMARC-এর ভিত্তিতে ইমেইল স্পুফযোগ্যতা স্কোর (০-১০০) গণনা করুন |
| `email_full_audit` | সমস্ত প্রোটোকল জুড়ে ব্যাপক ইমেইল নিরাপত্তা অডিট |

</details>

<details>
<summary><h3>:warning: হাইজ্যাকিং ও টেকওভার (৯)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `hijack_dangling_cname` | সাবডোমেইন টেকওভার অনুমোদন করতে পারে এমন ঝুলন্ত CNAME রেকর্ড শনাক্ত করুন |
| `hijack_dangling_ns` | সম্পূর্ণ ডোমেইন টেকওভার অনুমোদন করতে পারে এমন ঝুলন্ত NS রেকর্ড শনাক্ত করুন |
| `hijack_dangling_mx` | ইমেইল হাইজ্যাকিং অনুমোদন করতে পারে এমন ঝুলন্ত MX রেকর্ড শনাক্ত করুন |
| `hijack_ns_delegation` | DNS ডেলিগেশন চেইন ধরে হেঁটে সামঞ্জস্যতা যাচাই করুন |
| `hijack_dns_rebinding` | নিম্ন TTL-সহ IP পরিবর্তনের মাধ্যমে DNS রিবাইন্ডিং প্রার্থী শনাক্ত করুন |
| `hijack_registrar_security` | RDAP-এর মাধ্যমে ডোমেইন রেজিস্ট্রারের নিরাপত্তা অবস্থান পরীক্ষা করুন |
| `hijack_change_monitor` | সংরক্ষিত বেসলাইনের বিপরীতে তুলনা করে DNS রেকর্ড পরিবর্তন মনিটর করুন |
| `hijack_subdomain_takeover` | CT লগ এবং CNAME রেজলিউশন ব্যবহার করে সম্পূর্ণ সাবডোমেইন টেকওভার স্ক্যান |
| `hijack_bgp_impact` | Team Cymru ASN লুকআপের মাধ্যমে ডোমেইন হাইজ্যাকিং-এর BGP-স্তরের প্রভাব মূল্যায়ন করুন |

</details>

<details>
<summary><h3>:hole: DNS টানেলিং শনাক্তকরণ (৭)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `tunnel_entropy_analysis` | টানেলিং শনাক্ত করতে প্রতিটি সাবডোমেইন লেবেলের শ্যানন এনট্রপি গণনা করুন |
| `tunnel_query_length` | অসঙ্গতি শনাক্তকরণের জন্য সাবডোমেইন লেবেল এবং মোট কোয়েরি দৈর্ঘ্য পরিমাপ করুন |
| `tunnel_txt_payload` | TXT রেকর্ডে এনকোডেড পেলোড শনাক্ত করুন: base64, hex, বাইনারি মার্কার |
| `tunnel_record_anomaly` | টানেলিং-এ ব্যবহৃত রেকর্ড টাইপ অপব্যবহারের প্যাটার্নের জন্য কোয়েরি বিশ্লেষণ করুন |
| `tunnel_tool_signatures` | পরিচিত টুলগুলোর বিরুদ্ধে প্যাটার্ন মেলান: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | বীকনিং টাইমিং বিশ্লেষণ এবং লেবেল প্যাটার্ন বিশ্লেষণের মাধ্যমে গোপন চ্যানেল শনাক্ত করুন |
| `tunnel_full_scan` | সামগ্রিক সম্ভাবনা স্কোর (০-১০০) সহ সমস্ত ৬টি টানেল পরীক্ষা একত্রিত |

</details>

<details>
<summary><h3>:lock: সার্টিফিকেট স্বচ্ছতা (৭)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `ct_search` | একটি ডোমেইনের জন্য ইস্যু করা সার্টিফিকেটের জন্য crt.sh-এর মাধ্যমে CT লগ অনুসন্ধান করুন |
| `ct_wildcard_audit` | ওয়াইল্ডকার্ড সার্টিফিকেটের জন্য CT লগ অডিট করুন |
| `ct_unauthorized_detect` | CAA রেকর্ডের সাথে CT লগ ক্রস-রেফারেন্স করে অননুমোদিত সার্টিফিকেট শনাক্ত করুন |
| `ct_monitor` | N দিনের মধ্যে সম্প্রতি ইস্যু করা সার্টিফিকেটের জন্য CT লগ মনিটর করুন |
| `ct_check_caa` | CAA (Certification Authority Authorization) DNS রেকর্ড পরীক্ষা করুন |
| `ct_cert_inventory` | CT লগ থেকে একটি সম্পূর্ণ সার্টিফিকেট ইনভেন্টরি তৈরি করুন |
| `ct_expiry_monitor` | N দিনের মধ্যে মেয়াদ শেষ হওয়া সার্টিফিকেট খুঁজুন |

</details>

<details>
<summary><h3>:globe_with_meridians: ডোমেইন ইন্টেলিজেন্স (১০)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `domain_whois` | ডোমেইন WHOIS তথ্যের জন্য RDAP কোয়েরি করুন |
| `domain_age` | RDAP সৃষ্টির তারিখের মাধ্যমে ডোমেইন বয়স নির্ধারণ করুন |
| `domain_history` | RDAP থেকে ডোমেইন ইভেন্ট ইতিহাস পুনরুদ্ধার করুন |
| `domain_expiry_risk` | RDAP-এর মাধ্যমে ডোমেইন মেয়াদ শেষের ঝুঁকি মূল্যায়ন করুন |
| `domain_parked_detect` | একটি ডোমেইন পার্কড/বিক্রয়ের জন্য পেজ কিনা শনাক্ত করুন |
| `domain_dga_detect` | DGA (Domain Generation Algorithm) বৈশিষ্ট্যের জন্য ডোমেইন বিশ্লেষণ করুন |
| `domain_newly_registered` | নতুন ডোমেইন আবিষ্কার করতে সম্প্রতি ইস্যু করা সার্টিফিকেটের জন্য CT লগ অনুসন্ধান করুন |
| `domain_reputation` | বহু-উৎস ডোমেইন খ্যাতি পরীক্ষা |
| `domain_hosting_info` | একটি ডোমেইনের হোস্টিং অবকাঠামোর বিবরণ পান |
| `domain_related` | শেয়ারকৃত NS, MX, IP, এবং CT সহ-উপস্থিতির মাধ্যমে সম্পর্কিত ডোমেইন খুঁজুন |

</details>

<details>
<summary><h3>:dart: টাইপোস্কোয়াটিং ও ব্র্যান্ড সুরক্ষা (৮)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `typo_homoglyph` | দৃশ্যত অনুরূপ ডোমেইন ভ্যারিয়েন্ট তৈরি করুন (o/0, l/1, rn/m, সিরিলিক সদৃশ) |
| `typo_bitsquat` | ডোমেইনের প্রতিটি অক্ষরের সমস্ত একক-বিট-ফ্লিপ ভ্যারিয়েন্ট তৈরি করুন |
| `typo_tld_variation` | সাধারণ TLD বিভ্রান্তি পরীক্ষা করুন (.com/.co/.cm/.om/.net, ইত্যাদি) |
| `typo_combosquat` | ব্র্যান্ড+কীওয়ার্ড সংমিশ্রণ তৈরি করুন (login-, secure-, my-, -app, ইত্যাদি) |
| `typo_soundsquat` | ধ্বনিগত প্রতিস্থাপন ব্যবহার করে ধ্বনিগতভাবে অনুরূপ ভ্যারিয়েন্ট তৈরি করুন |
| `typo_idn_homograph` | সিরিলিক, গ্রিক, আর্মেনিয়ান অক্ষর ব্যবহার করে IDN হোমোগ্রাফ ভ্যারিয়েন্ট তৈরি করুন |
| `typo_keyboard_proximity` | QWERTY কীবোর্ড প্রক্সিমিটি টাইপো তৈরি করুন: পাশের কী, বাদ পড়া, দ্বিগুণ, বিনিময় |
| `typo_full_scan` | ঐচ্ছিক নিবন্ধন পরীক্ষাসহ সমস্ত ৭টি টাইপোস্কোয়াটিং কৌশল একত্রিত |

</details>

<details>
<summary><h3>:no_entry: ব্লকলিস্ট ও খ্যাতি (৬)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `bl_check_dnsbl` | একাধিক DNS-ভিত্তিক ব্লকলিস্টের (DNSBL/RBL) বিরুদ্ধে একটি IP পরীক্ষা করুন |
| `bl_check_surbl` | ডোমেইন-ভিত্তিক ব্লকলিস্টের (SURBL, Spamhaus DBL, URIBL) বিরুদ্ধে একটি ডোমেইন পরীক্ষা করুন |
| `bl_check_phishing` | ব্লকলিস্ট এবং ডোমেইন বয়সের মাধ্যমে ফিশিং সূচকের জন্য ডোমেইন পরীক্ষা করুন |
| `bl_check_malware` | ম্যালওয়্যার-নির্দিষ্ট ব্লকলিস্টের (abuse.ch, ইত্যাদি) বিরুদ্ধে ডোমেইন পরীক্ষা করুন |
| `bl_fast_flux_detect` | একাধিক সময়ভিত্তিক রেজলিউশনের মাধ্যমে ফাস্ট-ফ্লাক্স DNS আচরণ শনাক্ত করুন |
| `bl_domain_score` | DNSBL, বয়স, DNSSEC, SPF/DMARC থেকে সমষ্টিগত ডোমেইন ঝুঁকি স্কোর (০-১০০) |

</details>

<details>
<summary><h3>:gear: অবকাঠামো নিরাপত্তা (৯)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `infra_open_resolver` | একটি নেমসার্ভার বাহ্যিক রিকার্সিভ কোয়েরি গ্রহণকারী ওপেন রিজলভার কিনা পরীক্ষা করুন |
| `infra_amplification` | একটি নেমসার্ভারের DNS অ্যাম্প্লিফিকেশন ফ্যাক্টর পরিমাপ করুন |
| `infra_rate_limiting` | একটি নেমসার্ভারে Response Rate Limiting (RRL) পরীক্ষা করুন |
| `infra_software_cve` | CHAOS version.bind-এর মাধ্যমে DNS সার্ভার সফটওয়্যার ফিঙ্গারপ্রিন্ট করুন |
| `infra_edns_compliance` | একটি নেমসার্ভারের EDNS0 কমপ্লায়েন্স পরীক্ষা করুন |
| `infra_tcp_fallback` | বড় প্রতিক্রিয়ার জন্য TCP ফলব্যাক সমর্থন পরীক্ষা করুন |
| `infra_dns_cookie` | DNS Cookie সমর্থন (RFC 7873) পরীক্ষা করুন |
| `infra_axfr_protection` | জোন ট্রান্সফার (AXFR) সুরক্ষা পরীক্ষা করুন |
| `infra_ns_diversity` | নেমসার্ভার বৈচিত্র্য বিশ্লেষণ করুন (সংখ্যা, ASN বিতরণ, /24 সাবনেট) |

</details>

<details>
<summary><h3>:detective: DNS গোপনীয়তা (৬)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `privacy_doh_test` | DNS-over-HTTPS (DoH) এন্ডপয়েন্ট সংযোগ এবং প্রতিক্রিয়া পরীক্ষা করুন |
| `privacy_dot_test` | DNS-over-TLS (DoT) এন্ডপয়েন্ট সংযোগ এবং নিরাপত্তা পরীক্ষা করুন |
| `privacy_doq_test` | DNS-over-QUIC (DoQ) সমর্থন পরীক্ষা করুন |
| `privacy_ecs_leak` | একটি রিজলভারে EDNS Client Subnet (ECS) লিক পরীক্ষা করুন |
| `privacy_resolver_audit` | একটি DNS রিজলভারের ব্যাপক গোপনীয়তা অডিট |
| `privacy_leak_test` | DNS লিক টেস্ট: আপনার সিস্টেম আসলে কোন রিজলভার(গুলো) ব্যবহার করে তা নির্ধারণ করুন |

</details>

<details>
<summary><h3>:biohazard: প্যাসিভ DNS ও থ্রেট ইন্টেল (৭)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `threat_passive_dns` | একটি ডোমেইনের জন্য প্যাসিভ DNS ডেটা কোয়েরি করুন |
| `threat_cohosting` | রিভার্স DNS এবং CT লগের মাধ্যমে ডোমেইন কো-হোস্টিং বিশ্লেষণ করুন |
| `threat_ip_to_domains` | PTR রেকর্ড এবং CT লগ অনুসন্ধানের মাধ্যমে IP থেকে সমস্ত পরিচিত ডোমেইনে রিজলভ করুন |
| `threat_malicious_feed` | বিনামূল্যের থ্রেট ইন্টেলিজেন্স ফিডের (Spamhaus, SURBL, URLhaus) বিরুদ্ধে ডোমেইন পরীক্ষা করুন |
| `threat_c2_detect` | C2 সূচকের জন্য ডোমেইন বিশ্লেষণ করুন: DGA স্কোর, ফাস্ট-ফ্লাক্স, নিম্ন TTL, DNSBL |
| `threat_actor_infra` | ডোমেইন অবকাঠামো ম্যাপ করুন: NS, MX, IP, ASN (Team Cymru), রেজিস্ট্রার (RDAP) |
| `threat_sinkhole_check` | একটি ডোমেইন পরিচিত সিঙ্কহোল অপারেটরদের (Microsoft, Shadowserver, abuse.ch) দিকে রিজলভ হয় কিনা পরীক্ষা করুন |

</details>

<details>
<summary><h3>:page_facing_up: কমপ্লায়েন্স ও রিপোর্টিং (৫)</h3></summary>

| টুল | বিবরণ |
|------|-------|
| `report_rfc_compliance` | RFC 1035, 4034, 6891, 7208, 7489 কমপ্লায়েন্স পরীক্ষা করুন |
| `report_best_practice` | CIS DNS বেঞ্চমার্ক-ধরণের পরীক্ষা: DNSSEC, ইমেইল প্রমাণীকরণ, NS বৈচিত্র্য, জোন ট্রান্সফার, সংস্করণ লুকানো |
| `report_full_audit` | তীব্রতা রেটিংসহ সমস্ত বিভাগ জুড়ে ব্যাপক অডিট |
| `report_generate` | JSON, Markdown, বা SARIF ফরম্যাটে আউটপুটসহ সম্পূর্ণ অডিট |
| `report_compare` | ড্রিফট শনাক্ত করতে পূর্ববর্তী বেসলাইনের বিরুদ্ধে বর্তমান অডিট তুলনা করুন |

</details>

---

## কনফিগারেশন

### এনভায়রনমেন্ট ভেরিয়েবল

সমস্ত এনভায়রনমেন্ট ভেরিয়েবল **ঐচ্ছিক**। মূল কার্যকারিতা (১০৩টি টুল) শূন্য বাহ্যিক API কলসহ সম্পূর্ণরূপে লোকাল DNS কোয়েরির মাধ্যমে কাজ করে।

```bash
# ঐচ্ছিক: কাস্টম DNS রিজলভার (ডিফল্ট: সিস্টেম রিজলভার)
export DNS_RESOLVER=8.8.8.8

# ঐচ্ছিক: সমৃদ্ধ প্যাসিভ DNS ডেটার জন্য SecurityTrails API
export SECURITYTRAILS_API_KEY=your-key

# ঐচ্ছিক: ডোমেইন খ্যাতি সমৃদ্ধকরণের জন্য VirusTotal API
export VIRUSTOTAL_API_KEY=your-key

# ঐচ্ছিক: ফিশিং/ম্যালওয়্যার URL পরীক্ষার জন্য Google Safe Browsing API
export SAFEBROWSING_API_KEY=your-key
```

| ভেরিয়েবল | আবশ্যক | এটি কী সক্রিয় করে |
|-----------|--------|-------------------|
| `DNS_RESOLVER` | না | সমস্ত কোয়েরির জন্য সিস্টেম DNS রিজলভার ওভাররাইড করুন |
| `SECURITYTRAILS_API_KEY` | না | সমৃদ্ধ প্যাসিভ DNS এবং ডোমেইন ইন্টেলিজেন্স ডেটা |
| `VIRUSTOTAL_API_KEY` | না | VirusTotal-এর মাধ্যমে ডোমেইন খ্যাতি স্কোরিং |
| `SAFEBROWSING_API_KEY` | না | ফিশিং/ম্যালওয়্যার ডোমেইনের জন্য Google Safe Browsing পরীক্ষা |

**কোনো API কী ছাড়াই**, সমস্ত ১০৩টি টুল লোকাল DNS কোয়েরি, পাবলিক DNS রিজলভার, RDAP, crt.sh (সার্টিফিকেট স্বচ্ছতা), এবং DNS-ভিত্তিক ব্লকলিস্ট ব্যবহার করে কাজ করে। API কী শুধুমাত্র তৃতীয়-পক্ষ থ্রেট ইন্টেলিজেন্স পরিষেবা থেকে ঐচ্ছিক সমৃদ্ধকরণ যোগ করে।

---

## CLI ব্যবহার

```bash
# সাহায্য দেখান
npx dns-security-mcp --help

# বিবরণসহ সমস্ত ১০৩টি টুলের তালিকা
npx dns-security-mcp --list

# কমান্ড লাইন থেকে সরাসরি যেকোনো টুল চালান
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Bun ব্যবহার করে (দ্রুততর স্টার্টআপ)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# কাস্টম DNS রিজলভারসহ
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## আর্কিটেকচার

```
src/
  index.ts                # CLI এন্ট্রিপয়েন্ট (--help, --list, --tool, stdio সার্ভার)
  protocol/
    mcp-server.ts         # MCP সার্ভার সেটআপ (stdio ট্রান্সপোর্ট)
    tools.ts              # টুল রেজিস্ট্রি — সমস্ত ১০৩টি টুল এখানে একত্রিত
  types/
    index.ts              # শেয়ারকৃত টাইপ (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # শেয়ারকৃত DNS কোয়েরি ক্লায়েন্ট (UDP/TCP, dns-packet)
    rate-limiter.ts       # প্রতি-প্রোভাইডার রেট লিমিটার
    cache.ts              # DNS প্রতিক্রিয়ার জন্য TTL ক্যাশ
  dns/                    # DNS রিকনেসান্স টুল (১২)
  dnssec/                 # DNSSEC যাচাইকরণ টুল (৮)
  email/                  # ইমেইল নিরাপত্তা টুল (৯)
  hijack/                 # হাইজ্যাকিং ও টেকওভার টুল (৯)
  tunnel/                 # DNS টানেলিং শনাক্তকরণ টুল (৭)
  ct/                     # সার্টিফিকেট স্বচ্ছতা টুল (৭)
  domain/                 # ডোমেইন ইন্টেলিজেন্স টুল (১০)
  typo/                   # টাইপোস্কোয়াটিং ও ব্র্যান্ড সুরক্ষা টুল (৮)
  blocklist/              # ব্লকলিস্ট ও খ্যাতি টুল (৬)
  infra/                  # অবকাঠামো নিরাপত্তা টুল (৯)
  privacy/                # DNS গোপনীয়তা টুল (৬)
  threat/                 # প্যাসিভ DNS ও থ্রেট ইন্টেল টুল (৭)
  report/                 # কমপ্লায়েন্স ও রিপোর্টিং টুল (৫)
  data/                   # স্ট্যাটিক ডেটা (DKIM সিলেক্টর, DNSBL তালিকা, টুল স্বাক্ষর)
```

**ডিজাইন সিদ্ধান্ত:**

- **৩টি ডিপেন্ডেন্সি, আর কিছু নয়** &mdash; MCP প্রোটোকলের জন্য `@modelcontextprotocol/sdk`, ইনপুট যাচাইকরণের জন্য `zod`, কাঁচা DNS প্যাকেট তৈরির জন্য `dns-packet`। কোনো ফোলা ডিপেন্ডেন্সি ট্রি নেই। কোনো নেটিভ মডিউল নেই। কোনো C বাইন্ডিং নেই।
- **১০০% লোকাল কোর** &mdash; প্রতিটি টুল `dgram` (UDP) এবং `net` (TCP) সকেটসহ `dns-packet` ব্যবহার করে সরাসরি DNS কোয়েরির মাধ্যমে কাজ করে ওয়্যার-ফরম্যাট এনকোডিং/ডিকোডিং-এর জন্য। কোনো মূল কার্যকারিতার জন্য বাহ্যিক API কলের প্রয়োজন নেই।
- **১৩টি প্রোভাইডার, ১টি সার্ভার** &mdash; প্রতিটি নিরাপত্তা বিভাগ একটি স্বাধীন মডিউল। AI এজেন্ট তদন্তের প্রেক্ষাপটের ভিত্তিতে কোন টুল ব্যবহার করবে তা বেছে নেয়।
- **কাঁচা DNS অ্যাক্সেস** &mdash; `dns.resolve()`-এর উপর নির্মিত টুলগুলোর বিপরীতে, dns-security-mcp কাঁচা DNS প্যাকেট তৈরি করে। এটি DNSSEC রেকর্ড কোয়েরি (DS, DNSKEY, RRSIG, NSEC), CHAOS ক্লাস কোয়েরি (version.bind), নন-রিকার্সিভ কোয়েরি (ক্যাশ স্নুপিং), AXFR প্রচেষ্টা (জোন ট্রান্সফার), এবং EDNS অপশন সক্ষম করে &mdash; এগুলোর কোনোটিই Node-এর বিল্ট-ইন DNS মডিউল দিয়ে সম্ভব নয়।
- **TTL ক্যাশিং** &mdash; DNS প্রতিক্রিয়াগুলো রেকর্ড TTL মান মেনে ক্যাশ করা হয়। CT লগ কোয়েরি ১৫ মিনিটের জন্য ক্যাশ করা হয়। RDAP প্রতিক্রিয়া ১০ মিনিটের জন্য ক্যাশ করা হয়। মাল্টি-টুল কার্যপ্রবাহের সময় অপ্রয়োজনীয় কোয়েরি প্রতিরোধ করে।
- **সুন্দরভাবে অবনমন** &mdash; অনুপস্থিত API কী কখনো সার্ভার ক্র্যাশ করে না। ঐচ্ছিক সমৃদ্ধকরণ টুলগুলো স্পষ্ট বার্তা দেয়: "সমৃদ্ধ প্যাসিভ DNS ডেটার জন্য SECURITYTRAILS_API_KEY সেট করুন।"
- **একাধিক আউটপুট ফরম্যাট** &mdash; রিপোর্ট JSON (মেশিন-পাঠযোগ্য), Markdown (মানব-পাঠযোগ্য), বা SARIF (IDE/CI ইন্টিগ্রেশন) হিসেবে তৈরি করা যায়।

---

## MCP নিরাপত্তা স্যুটের অংশ

| প্রকল্প | ডোমেইন | টুল |
|---------|--------|------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | ব্রাউজার-ভিত্তিক নিরাপত্তা পরীক্ষা | ৩৯টি টুল |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | ক্লাউড নিরাপত্তা (AWS/Azure/GCP) | ৩৮টি টুল |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | GitHub নিরাপত্তা অবস্থান | ৩৯টি টুল |
| [cve-mcp](https://github.com/badchars/cve-mcp) | দুর্বলতা ইন্টেলিজেন্স | ২৩টি টুল |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT ও রিকনেসান্স | ৩৭টি টুল |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | ডার্ক ওয়েব ও থ্রেট ইন্টেলিজেন্স | ৬৬টি টুল |
| **dns-security-mcp** | **DNS নিরাপত্তা ইন্টেলিজেন্স** | **১০৩টি টুল** |

---

## অবদান

অবদান স্বাগত। নির্দেশিকার জন্য [CONTRIBUTING.md](CONTRIBUTING.md) দেখুন।

---

<p align="center">
<b>শুধুমাত্র অনুমোদিত নিরাপত্তা পরীক্ষা ও মূল্যায়নের জন্য।</b><br>
যেকোনো লক্ষ্যে DNS নিরাপত্তা পরীক্ষা করার আগে সর্বদা নিশ্চিত করুন যে আপনার যথাযথ অনুমোদন রয়েছে।
</p>

<p align="center">
  <a href="LICENSE">MIT লাইসেন্স</a> &bull; <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> দ্বারা নির্মিত &bull; TypeScript + Bun
</p>

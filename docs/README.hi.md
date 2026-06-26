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
  <a href="README.vi.md">Tiếng Việt</a> |
  <strong>हिन्दी</strong>
</p>

<p align="center">
  <br>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/banner-light.svg">
    <img alt="dns-security-mcp" src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/banner-dark.svg" width="700">
  </picture>
</p>

<h3 align="center">AI एजेंटों के लिए सबसे व्यापक DNS सुरक्षा टूलकिट।</h3>

<p align="center">
  DNSSEC सत्यापन, सबडोमेन टेकओवर पहचान, DNS टनलिंग विश्लेषण, टाइपोस्क्वाटिंग, ईमेल सुरक्षा ऑडिट, सर्टिफिकेट ट्रांसपेरेंसी मॉनिटरिंग, ब्लॉकलिस्ट जांच, इंफ्रास्ट्रक्चर हार्डनिंग &mdash; सब कुछ एक ही MCP सर्वर में एकीकृत।<br>
  <b>103 टूल। 13 श्रेणियां। 3 डिपेंडेंसी। 100% लोकल।</b> कोर कार्यक्षमता के लिए किसी बाहरी API कॉल की आवश्यकता नहीं।
</p>

<br>

<p align="center">
  <a href="#समस्या">समस्या</a> &bull;
  <a href="#यह-कैसे-अलग-है">यह कैसे अलग है</a> &bull;
  <a href="#त्वरित-शुरुआत">त्वरित शुरुआत</a> &bull;
  <a href="#ai-क्या-कर-सकता-है">AI क्या कर सकता है</a> &bull;
  <a href="#टूल-संदर्भ-103-टूल">टूल (103)</a> &bull;
  <a href="#कॉन्फ़िगरेशन">कॉन्फ़िगरेशन</a> &bull;
  <a href="#cli-उपयोग">CLI उपयोग</a> &bull;
  <a href="#आर्किटेक्चर">आर्किटेक्चर</a> &bull;
  <a href="../CONTRIBUTING.md">योगदान</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="लाइसेंस"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 टूल">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 डिपेंडेंसी">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API कुंजियां वैकल्पिक">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp डेमो" width="800">
</p>

---

## समस्या

DNS हर इंटरनेट सेवा की नींव है, और यह सबसे अनदेखा हमले का क्षेत्र है। गलत कॉन्फ़िगर किया गया DNSSEC, लटकते CNAME रिकॉर्ड, गायब SPF/DKIM/DMARC, DNS टनलिंग, टाइपोस्क्वाटिंग डोमेन, समाप्त होने वाले सर्टिफिकेट, ओपन रिज़ॉल्वर &mdash; हमले के वेक्टर हर जगह हैं, लेकिन उन्हें पहचानने के टूल दर्जनों विशेष उपयोगिताओं में बिखरे हुए हैं, जिनमें से प्रत्येक का अपना सिंटैक्स, अपना आउटपुट फॉर्मेट और अपना सीखने का वक्र है।

```
पारंपरिक DNS सुरक्षा कार्यप्रवाह:
  DNS रिकॉर्ड जांचें              ->  dig / nslookup (मैनुअल पार्सिंग)
  DNSSEC सत्यापित करें              ->  dnsviz.net वेब UI + delv CLI
  ईमेल सुरक्षा ऑडिट करें          ->  mxtoolbox.com + dmarcian.com (2 वेब UI)
  सबडोमेन टेकओवर पहचानें          ->  subjack / nuclei + मैनुअल CNAME समीक्षा
  DNS टनलिंग खोजें                ->  Wireshark pcap + कस्टम स्क्रिप्ट
  सर्टिफिकेट मॉनिटर करें          ->  crt.sh वेब UI + certspotter
  टाइपोस्क्वाटिंग जांचें          ->  dnstwist CLI + मैनुअल समीक्षा
  ब्लॉकलिस्ट स्कैन करें           ->  multirbl.valli.org + spamhaus लुकअप
  इंफ्रास्ट्रक्चर परीक्षण करें    ->  कई CLI टूल + वेब चेकर
  अनुपालन रिपोर्ट बनाएं           ->  सब कुछ कॉपी-पेस्ट करके डॉक में डालें
  ─────────────────────────────────
  कुल: 8+ टूल, 5+ वेब UI, घंटों की मैनुअल सहसंबंध कार्य
```

**dns-security-mcp** आपके AI एजेंट को [Model Context Protocol](https://modelcontextprotocol.io) के माध्यम से 13 श्रेणियों में 103 टूल प्रदान करता है। एजेंट DNS टोही करता है, DNSSEC श्रृंखलाओं को सत्यापित करता है, ईमेल प्रमाणीकरण का ऑडिट करता है, हाइजैकिंग जोखिमों का पता लगाता है, टनलिंग की पहचान करता है, सर्टिफिकेट की निगरानी करता है, टाइपोस्क्वाटिंग पकड़ता है, ब्लॉकलिस्ट जांचता है, इंफ्रास्ट्रक्चर को मजबूत करता है, और अनुपालन रिपोर्ट तैयार करता है &mdash; सब कुछ एक ही बातचीत में, सब कुछ लोकल DNS क्वेरी से।

```
dns-security-mcp के साथ:
  आप: "example.com पर पूर्ण सुरक्षा ऑडिट चलाएं"

  एजेंट: -> dns_lookup: 14 रिकॉर्ड प्रकार रिज़ॉल्व किए, 3 नेमसर्वर मिले
         -> dnssec_full_audit: DNSSEC हस्ताक्षरित, श्रृंखला वैध, RRSIG 12 दिनों में समाप्त
         -> email_full_audit: SPF मौजूद (सख्त), DKIM मिला (3 सेलेक्टर),
            DMARC p=reject — उत्कृष्ट ईमेल सुरक्षा
         -> hijack_subdomain_takeover: 2 लटकते CNAME पाए गए (staging, old-api)
         -> ct_unauthorized_detect: 1 अनधिकृत CA से सर्टिफिकेट मिला
         -> bl_domain_score: जोखिम स्कोर 15/100 — साफ
         -> infra_ns_diversity: 4 NS 3 ASN में — अच्छी विविधता
         -> report_generate: पूर्ण SARIF रिपोर्ट तैयार

         "example.com की DNS और ईमेल सुरक्षा स्थिति मजबूत है।
          दो गंभीर निष्कर्ष: staging.example.com और old-api.example.com
          में लटकते CNAME रिकॉर्ड हैं जो बंद की गई सेवाओं की ओर इशारा करते हैं —
          तत्काल सबडोमेन टेकओवर जोखिम। CT लॉग में एक गैर-
          अधिकृत CA (Let's Debug) से सर्टिफिकेट मिला। DNSSEC RRSIG
          12 दिनों में समाप्त होता है — कुंजी रोटेशन शेड्यूल करें।"
```

---

## यह कैसे अलग है

अधिकांश DNS टूल आपको कच्चे रिकॉर्ड देते हैं। dns-security-mcp आपके AI एजेंट को **पूरे DNS हमले की सतह पर एक साथ तर्क** करने की क्षमता देता है।

<table>
<thead>
<tr>
<th></th>
<th>पारंपरिक दृष्टिकोण</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>इंटरफेस</b></td>
<td>8+ CLI टूल, 5+ वेब UI, मैनुअल पार्सिंग</td>
<td>MCP &mdash; AI एजेंट बातचीत में टूल कॉल करता है</td>
</tr>
<tr>
<td><b>कवरेज</b></td>
<td>एक बार में एक श्रेणी</td>
<td>13 श्रेणियां, 103 टूल समानांतर में क्वेरी किए जाते हैं</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>विज़ुअलाइज़ेशन के लिए dnsviz.net, सत्यापन के लिए delv</td>
<td>एजेंट पूरी ट्रस्ट श्रृंखला को सत्यापित करता है, DS/DNSKEY/RRSIG/NSEC जांचता है, एल्गोरिदम का ऑडिट करता है, कुंजी रोलओवर का पता लगाता है</td>
</tr>
<tr>
<td><b>ईमेल सुरक्षा</b></td>
<td>mxtoolbox + dmarcian + मैनुअल जांच</td>
<td>एजेंट SPF + DKIM (12 सेलेक्टर) + DMARC + BIMI + MTA-STS + DANE + PTR + स्पूफ़ेबिलिटी स्कोर जांचता है</td>
</tr>
<tr>
<td><b>हाइजैकिंग</b></td>
<td>CNAME के लिए subjack, मैनुअल NS/MX समीक्षा</td>
<td>एजेंट लटकते CNAME + NS + MX, डेलिगेशन चेन, DNS रिबाइंडिंग, रजिस्ट्रार सुरक्षा, BGP प्रभाव जांचता है</td>
</tr>
<tr>
<td><b>टनलिंग</b></td>
<td>Wireshark + कस्टम स्क्रिप्ट</td>
<td>एजेंट एन्ट्रॉपी विश्लेषण, लंबाई जांच, TXT पेलोड पहचान, टूल सिग्नेचर (iodine, dnscat2, Cobalt Strike), कोवर्ट चैनल टाइमिंग विश्लेषण चलाता है</td>
</tr>
<tr>
<td><b>API कुंजियां</b></td>
<td>विभिन्न, अक्सर आवश्यक</td>
<td>100% लोकल कोर &mdash; API कुंजियां केवल संवर्धन के लिए वैकल्पिक</td>
</tr>
<tr>
<td><b>डिपेंडेंसी</b></td>
<td>दर्जनों टूल इंस्टॉल करने होते हैं</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 डिपेंडेंसी, शून्य कॉन्फ़िगरेशन</td>
</tr>
<tr>
<td><b>आउटपुट</b></td>
<td>कच्चा टेक्स्ट, मैनुअल सहसंबंध</td>
<td>JSON, Markdown, या SARIF रिपोर्ट &mdash; AI स्वचालित रूप से निष्कर्षों को सहसंबंधित करता है</td>
</tr>
</tbody>
</table>

---

## त्वरित शुरुआत

### विकल्प 1: npx (बिना इंस्टॉल किए)

```bash
npx dns-security-mcp
```

सभी 103 टूल तुरंत काम करते हैं। कोर कार्यक्षमता के लिए किसी API कुंजी की आवश्यकता नहीं &mdash; सब कुछ लोकल DNS क्वेरी के माध्यम से चलता है।

### विकल्प 2: bunx (तेज़)

```bash
bunx dns-security-mcp
```

### विकल्प 3: क्लोन

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### अपने AI एजेंट से कनेक्ट करें

<details open>
<summary><b>Claude Code</b></summary>

```bash
# npx के साथ
claude mcp add dns-security-mcp -- npx dns-security-mcp

# लोकल क्लोन के साथ
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

`~/Library/Application Support/Claude/claude_desktop_config.json` में जोड़ें:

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
<summary><b>Cursor / Windsurf / अन्य MCP क्लाइंट</b></summary>

वही JSON कॉन्फ़िग फॉर्मेट। कमांड को `npx dns-security-mcp` या अपने लोकल इंस्टॉलेशन पथ पर इंगित करें।

</details>

### क्वेरी करना शुरू करें

```
आप: "जांचें कि example.com में कोई DNS सुरक्षा समस्या है या नहीं"
```

बस इतना ही। एजेंट स्वचालित रूप से टोही चलाता है, DNSSEC को सत्यापित करता है, ईमेल सुरक्षा जांचता है, हाइजैकिंग जोखिमों की स्कैनिंग करता है, और बहुत कुछ करता है।

---

## AI क्या कर सकता है

### पूर्ण सुरक्षा ऑडिट

```
आप: "target.com पर व्यापक DNS सुरक्षा ऑडिट चलाएं"

एजेंट: -> report_full_audit {domain: "target.com"}
       -> "target.com के लिए पूर्ण DNS सुरक्षा ऑडिट:
          गंभीर: 2 लटकते CNAME (सबडोमेन टेकओवर जोखिम)
          उच्च: DNSSEC सक्षम नहीं — कैश पॉइज़निंग के लिए असुरक्षित
          उच्च: DMARC नीति 'none' है — ईमेल स्पूफ़िंग संभव
          मध्यम: MTA-STS कॉन्फ़िगर नहीं
          निम्न: 2 NS सर्वर एक ही /24 सबनेट में
          स्कोर: 42/100 — महत्वपूर्ण सुधार आवश्यक।
          8 निष्कर्षों के साथ पूर्ण SARIF रिपोर्ट तैयार।"
```

### ईमेल स्पूफ़िंग मूल्यांकन

```
आप: "क्या कोई हमारे डोमेन bigcorp.com से ईमेल स्पूफ़ कर सकता है?"

एजेंट: -> email_spoofability_score {domain: "bigcorp.com"}
       -> email_check_spf {domain: "bigcorp.com"}
       -> email_check_dmarc {domain: "bigcorp.com"}
       -> email_check_dkim {domain: "bigcorp.com"}
       -> "स्पूफ़ेबिलिटी स्कोर: 72/100 (उच्च जोखिम)
          SPF: मौजूद लेकिन -all की बजाय ~all (softfail) उपयोग करता है
          DKIM: केवल 1 सेलेक्टर मिला (google), अन्य गायब
          DMARC: नीति p=none है, कोई rua रिपोर्टिंग नहीं
          सिफारिश: SPF को -all में बदलें, DMARC p=reject सेट करें,
          सभी भेजने वाली सेवाओं के लिए DKIM जोड़ें।"
```

### सबडोमेन टेकओवर खोज

```
आप: "startup.io के सभी सबडोमेन की टेकओवर जोखिम के लिए जांच करें"

एजेंट: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
       -> hijack_dangling_cname {domain: "startup.io"}
       -> hijack_dangling_ns {domain: "startup.io"}
       -> hijack_dangling_mx {domain: "startup.io"}
       -> "4 सबडोमेन जोखिम में मिले:
          गंभीर: docs.startup.io -> ReadTheDocs की ओर CNAME (अनक्लेम्ड)
          गंभीर: staging.startup.io -> Heroku की ओर CNAME (ऐप डिलीट)
          उच्च: old-blog.startup.io -> Ghost.io की ओर CNAME (समाप्त)
          मध्यम: mail2.startup.io -> MX बंद सर्वर की ओर इंगित
          चारों को हमलावर द्वारा क्लेम किया जा सकता है। तत्काल कार्रवाई आवश्यक।"
```

### DNS टनलिंग पहचान

```
आप: "इन DNS क्वेरी का टनलिंग के लिए विश्लेषण करें: [संदिग्ध क्वेरी की सूची]"

एजेंट: -> tunnel_full_scan {queries: [...], timestamps: [...]}
       -> "टनलिंग संभावना: 94/100 (बहुत उच्च)
          एन्ट्रॉपी: 4.8 बिट/अक्षर औसत (सामान्य <3.5 है)
          क्वेरी लंबाई: 180+ अक्षर औसत (सामान्य <50 है)
          टूल सिग्नेचर: iodine एन्कोडिंग पैटर्न से मेल
          कोवर्ट चैनल: 30 सेकंड के अंतराल पर बीकनिंग पाई गई
          TXT पेलोड: प्रतिक्रियाओं में Base64-एन्कोडेड डेटा
          निर्णय: सक्रिय DNS टनल, संभवतः iodine-आधारित C2।"
```

### टाइपोस्क्वाटिंग पहचान

```
आप: "mybank.com को लक्षित करने वाले टाइपोस्क्वाटिंग डोमेन खोजें"

एजेंट: -> typo_full_scan {domain: "mybank.com", check_registered: true}
       -> "7 तकनीकों में 847 टाइपोस्क्वाट वेरिएंट तैयार किए।
          42 पंजीकृत और रिज़ॉल्व हो रहे हैं:
          - myb4nk.com (होमोग्लिफ़) -> 185.x.x.x पर रिज़ॉल्व (संदिग्ध)
          - mybank.co (TLD वेरिएशन) -> पार्क्ड पेज
          - my-bank.com (कॉम्बोस्क्वाट) -> फ़िशिंग पेज पाया गया
          - mybank.com (IDN/सिरिलिक 'к') -> क्रेडेंशियल हार्वेस्टर पर रीडायरेक्ट
          उच्च जोखिम: 4 डोमेन सक्रिय रूप से फ़िशिंग सामग्री परोस रहे हैं।
          mybank.com और my-bank.com के लिए टेकडाउन अनुरोध की सिफारिश।"
```

### सर्टिफिकेट ट्रांसपेरेंसी मॉनिटरिंग

```
आप: "पिछले 7 दिनों में हमारे डोमेन के लिए जारी सर्टिफिकेट की निगरानी करें"

एजेंट: -> ct_monitor {domain: "company.com", days: 7}
       -> ct_unauthorized_detect {domain: "company.com"}
       -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
       -> "company.com के लिए सर्टिफिकेट गतिविधि (पिछले 7 दिन):
          3 नए सर्टिफिकेट जारी:
          - *.company.com Let's Encrypt द्वारा (अपेक्षित)
          - api.company.com DigiCert द्वारा (अपेक्षित)
          - company.com GoGetSSL द्वारा (अनधिकृत — CAA में नहीं)
          जल्द समाप्त: 2 सर्टिफिकेट 30 दिनों में समाप्त।
          कार्रवाई: GoGetSSL सर्टिफिकेट की जांच करें — आपका CAA
          रिकॉर्ड केवल Let's Encrypt और DigiCert की अनुमति देता है।"
```

---

## टूल संदर्भ (103 टूल)

### श्रेणी अवलोकन

| श्रेणी | टूल | विवरण |
|--------|------|--------|
| :mag: [DNS टोही](#-dns-टोही-12) | 12 | रिकॉर्ड लुकअप, ज़ोन ट्रांसफर, कैश स्नूपिंग, NSEC वॉकिंग, प्रचार, स्प्लिट-होराइज़न |
| :shield: [DNSSEC सत्यापन](#-dnssec-सत्यापन-8) | 8 | ट्रस्ट श्रृंखला, DS/DNSKEY/RRSIG/NSEC जांच, एल्गोरिदम ऑडिट, कुंजी रोलओवर |
| :email: [ईमेल सुरक्षा](#-ईमेल-सुरक्षा-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, स्पूफ़ेबिलिटी स्कोरिंग |
| :warning: [हाइजैकिंग और टेकओवर](#-हाइजैकिंग-और-टेकओवर-9) | 9 | लटकते CNAME/NS/MX, डेलिगेशन चेन, DNS रिबाइंडिंग, रजिस्ट्रार सुरक्षा, BGP प्रभाव |
| :hole: [DNS टनलिंग पहचान](#-dns-टनलिंग-पहचान-7) | 7 | एन्ट्रॉपी विश्लेषण, लंबाई जांच, TXT पेलोड, टूल सिग्नेचर, कोवर्ट चैनल |
| :lock: [सर्टिफिकेट ट्रांसपेरेंसी](#-सर्टिफिकेट-ट्रांसपेरेंसी-7) | 7 | CT लॉग खोज, वाइल्डकार्ड ऑडिट, अनधिकृत CA पहचान, समाप्ति मॉनिटरिंग |
| :globe_with_meridians: [डोमेन इंटेलिजेंस](#-डोमेन-इंटेलिजेंस-10) | 10 | WHOIS/RDAP, डोमेन आयु, इतिहास, DGA पहचान, प्रतिष्ठा, होस्टिंग जानकारी |
| :dart: [टाइपोस्क्वाटिंग और ब्रांड सुरक्षा](#-टाइपोस्क्वाटिंग-और-ब्रांड-सुरक्षा-8) | 8 | होमोग्लिफ़, बिटस्क्वाट, TLD वेरिएशन, कॉम्बोस्क्वाट, साउंडस्क्वाट, IDN होमोग्राफ, कीबोर्ड प्रॉक्सिमिटी |
| :no_entry: [ब्लॉकलिस्ट और प्रतिष्ठा](#-ब्लॉकलिस्ट-और-प्रतिष्ठा-6) | 6 | DNSBL/RBL, SURBL, फ़िशिंग सूची, मैलवेयर सूची, फास्ट-फ्लक्स पहचान, जोखिम स्कोरिंग |
| :gear: [इंफ्रास्ट्रक्चर सुरक्षा](#-इंफ्रास्ट्रक्चर-सुरक्षा-9) | 9 | ओपन रिज़ॉल्वर, एम्पलीफिकेशन, रेट लिमिटिंग, सॉफ्टवेयर CVE, EDNS, TCP फ़ॉलबैक, DNS कुकीज़ |
| :detective: [DNS गोपनीयता](#-dns-गोपनीयता-6) | 6 | DoH, DoT, DoQ परीक्षण, ECS लीक पहचान, रिज़ॉल्वर ऑडिट, DNS लीक परीक्षण |
| :biohazard: [पैसिव DNS और थ्रेट इंटेल](#-पैसिव-dns-और-थ्रेट-इंटेल-7) | 7 | पैसिव DNS, को-होस्टिंग, IP-से-डोमेन, दुर्भावनापूर्ण फ़ीड, C2 पहचान, सिंकहोल जांच |
| :page_facing_up: [अनुपालन और रिपोर्टिंग](#-अनुपालन-और-रिपोर्टिंग-5) | 5 | RFC अनुपालन, CIS बेंचमार्क, पूर्ण ऑडिट, SARIF/Markdown/JSON रिपोर्ट, बेसलाइन तुलना |

---

<details open>
<summary><h3>:mag: DNS टोही (12)</h3></summary>

| टूल | विवरण |
|------|--------|
| `dns_lookup` | एक डोमेन के लिए सभी DNS रिकॉर्ड प्रकारों को समानांतर में रिज़ॉल्व करें |
| `dns_reverse` | Forward Confirmed rDNS (FCrDNS) सत्यापन के साथ PTR (रिवर्स DNS) लुकअप करें |
| `dns_zone_transfer` | TCP के माध्यम से डोमेन के नेमसर्वर पर AXFR (पूर्ण ज़ोन ट्रांसफर) का प्रयास करें |
| `dns_subdomain_enum` | crt.sh के माध्यम से पैसिव CT (सर्टिफिकेट ट्रांसपेरेंसी) लॉग लुकअप का उपयोग करके सबडोमेन की गणना करें |
| `dns_cache_snoop` | नेमसर्वर को नॉन-रिकर्सिव क्वेरी (RD=0) भेजकर DNS कैश स्नूपिंग करें |
| `dns_nsec_walk` | हस्ताक्षरित ज़ोन में डोमेन नामों की गणना के लिए DNSSEC NSEC ज़ोन वॉकिंग का प्रयास करें |
| `dns_wildcard_detect` | यादृच्छिक गैर-मौजूद सबडोमेन को रिज़ॉल्व करके वाइल्डकार्ड DNS कॉन्फ़िगरेशन का पता लगाएं |
| `dns_server_fingerprint` | CHAOS क्लास TXT रिकॉर्ड (version.bind) क्वेरी करके DNS सर्वर की फिंगरप्रिंटिंग करें |
| `dns_recursive_check` | परीक्षण करें कि नेमसर्वर ओपन रिकर्सिव रिज़ॉल्वर है या नहीं (बाहरी डोमेन के लिए RD=1) |
| `dns_propagation` | 20+ वैश्विक रूप से वितरित सार्वजनिक रिज़ॉल्वर पर क्वेरी करके DNS प्रचार जांचें |
| `dns_split_horizon` | आंतरिक बनाम बाहरी रिज़ॉल्वर प्रतिक्रियाओं की तुलना करके स्प्लिट-होराइज़न (स्प्लिट-ब्रेन) DNS का पता लगाएं |
| `dns_ttl_analysis` | एक डोमेन के सभी रिकॉर्ड प्रकारों में DNS TTL मानों का विश्लेषण करें |

</details>

<details>
<summary><h3>:shield: DNSSEC सत्यापन (8)</h3></summary>

| टूल | विवरण |
|------|--------|
| `dnssec_validate` | रूट से TLD से डोमेन तक पूर्ण DNSSEC ट्रस्ट श्रृंखला सत्यापन |
| `dnssec_check_ds` | डोमेन के लिए DS (Delegation Signer) रिकॉर्ड जांचें |
| `dnssec_check_dnskey` | डोमेन के सभी DNSKEY रिकॉर्ड सूचीबद्ध करें |
| `dnssec_check_rrsig` | RRSIG (Resource Record Signature) रिकॉर्ड और समाप्ति जांचें |
| `dnssec_check_nsec` | डोमेन के लिए NSEC/NSEC3 रिकॉर्ड जांचें |
| `dnssec_algorithm_audit` | DS, DNSKEY, और RRSIG रिकॉर्ड में उपयोग किए गए सभी DNSSEC एल्गोरिदम की सूची बनाएं |
| `dnssec_key_rollover` | DNSSEC कुंजी रोलओवर संकेतकों की जांच करें |
| `dnssec_full_audit` | व्यापक DNSSEC ऑडिट: सभी 7 जांचें एकीकृत रिपोर्ट के साथ संयुक्त |

</details>

<details>
<summary><h3>:email: ईमेल सुरक्षा (9)</h3></summary>

| टूल | विवरण |
|------|--------|
| `email_check_spf` | मैकेनिज्म विश्लेषण के साथ SPF (Sender Policy Framework) रिकॉर्ड जांचें |
| `email_check_dkim` | सामान्य सेलेक्टर (google, selector1, dkim, आदि) की जांच करके DKIM रिकॉर्ड जांचें |
| `email_check_dmarc` | नीति विश्लेषण और रिपोर्टिंग कॉन्फ़िगरेशन के साथ DMARC रिकॉर्ड जांचें |
| `email_check_bimi` | BIMI (Brand Indicators for Message Identification) रिकॉर्ड जांचें |
| `email_check_mta_sts` | MTA-STS (Mail Transfer Agent Strict Transport Security) कॉन्फ़िगरेशन जांचें |
| `email_check_dane` | डोमेन के MX होस्ट के लिए DANE/TLSA रिकॉर्ड जांचें |
| `email_check_ptr` | MX होस्ट के लिए PTR और FCrDNS (Forward-Confirmed reverse DNS) जांचें |
| `email_spoofability_score` | SPF, DKIM, DMARC के आधार पर ईमेल स्पूफ़ेबिलिटी स्कोर (0-100) की गणना करें |
| `email_full_audit` | सभी प्रोटोकॉल में व्यापक ईमेल सुरक्षा ऑडिट |

</details>

<details>
<summary><h3>:warning: हाइजैकिंग और टेकओवर (9)</h3></summary>

| टूल | विवरण |
|------|--------|
| `hijack_dangling_cname` | लटकते CNAME रिकॉर्ड का पता लगाएं जो सबडोमेन टेकओवर की अनुमति दे सकते हैं |
| `hijack_dangling_ns` | लटकते NS रिकॉर्ड का पता लगाएं जो पूर्ण डोमेन टेकओवर की अनुमति दे सकते हैं |
| `hijack_dangling_mx` | लटकते MX रिकॉर्ड का पता लगाएं जो ईमेल हाइजैकिंग की अनुमति दे सकते हैं |
| `hijack_ns_delegation` | DNS डेलिगेशन श्रृंखला का पालन करें और स्थिरता सत्यापित करें |
| `hijack_dns_rebinding` | कम TTL के साथ IP परिवर्तनों के माध्यम से DNS रिबाइंडिंग उम्मीदवारों का पता लगाएं |
| `hijack_registrar_security` | RDAP के माध्यम से डोमेन रजिस्ट्रार सुरक्षा स्थिति जांचें |
| `hijack_change_monitor` | संग्रहीत बेसलाइन से तुलना करके DNS रिकॉर्ड परिवर्तनों की निगरानी करें |
| `hijack_subdomain_takeover` | CT लॉग और CNAME रिज़ॉल्यूशन का उपयोग करके पूर्ण सबडोमेन टेकओवर स्कैन |
| `hijack_bgp_impact` | Team Cymru ASN लुकअप के माध्यम से डोमेन हाइजैकिंग के BGP-स्तरीय प्रभाव का मूल्यांकन करें |

</details>

<details>
<summary><h3>:hole: DNS टनलिंग पहचान (7)</h3></summary>

| टूल | विवरण |
|------|--------|
| `tunnel_entropy_analysis` | टनलिंग का पता लगाने के लिए प्रति सबडोमेन लेबल शैनन एन्ट्रॉपी की गणना करें |
| `tunnel_query_length` | विसंगति पहचान के लिए सबडोमेन लेबल और कुल क्वेरी लंबाई मापें |
| `tunnel_txt_payload` | TXT रिकॉर्ड में एन्कोडेड पेलोड का पता लगाएं: base64, hex, बाइनरी मार्कर |
| `tunnel_record_anomaly` | टनलिंग में उपयोग किए जाने वाले रिकॉर्ड प्रकार दुरुपयोग पैटर्न के लिए क्वेरी का विश्लेषण करें |
| `tunnel_tool_signatures` | ज्ञात टूल के विरुद्ध पैटर्न मिलाएं: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | बीकनिंग टाइमिंग विश्लेषण और लेबल पैटर्न विश्लेषण के माध्यम से कोवर्ट चैनल का पता लगाएं |
| `tunnel_full_scan` | सभी 6 टनल जांचें समग्र संभावना स्कोर (0-100) के साथ संयुक्त |

</details>

<details>
<summary><h3>:lock: सर्टिफिकेट ट्रांसपेरेंसी (7)</h3></summary>

| टूल | विवरण |
|------|--------|
| `ct_search` | डोमेन के लिए जारी सर्टिफिकेट के लिए crt.sh के माध्यम से CT लॉग खोजें |
| `ct_wildcard_audit` | वाइल्डकार्ड सर्टिफिकेट के लिए CT लॉग का ऑडिट करें |
| `ct_unauthorized_detect` | CT लॉग को CAA रिकॉर्ड के साथ क्रॉस-रेफरेंस करके अनधिकृत सर्टिफिकेट का पता लगाएं |
| `ct_monitor` | N दिनों के भीतर हाल ही में जारी सर्टिफिकेट के लिए CT लॉग की निगरानी करें |
| `ct_check_caa` | CAA (Certification Authority Authorization) DNS रिकॉर्ड जांचें |
| `ct_cert_inventory` | CT लॉग से पूर्ण सर्टिफिकेट इन्वेंटरी बनाएं |
| `ct_expiry_monitor` | N दिनों में समाप्त होने वाले सर्टिफिकेट खोजें |

</details>

<details>
<summary><h3>:globe_with_meridians: डोमेन इंटेलिजेंस (10)</h3></summary>

| टूल | विवरण |
|------|--------|
| `domain_whois` | डोमेन WHOIS जानकारी के लिए RDAP क्वेरी करें |
| `domain_age` | RDAP निर्माण तिथि के माध्यम से डोमेन आयु निर्धारित करें |
| `domain_history` | RDAP से डोमेन इवेंट इतिहास प्राप्त करें |
| `domain_expiry_risk` | RDAP के माध्यम से डोमेन समाप्ति जोखिम का मूल्यांकन करें |
| `domain_parked_detect` | पता लगाएं कि डोमेन पार्क्ड/बिक्री के लिए पेज है या नहीं |
| `domain_dga_detect` | DGA (Domain Generation Algorithm) विशेषताओं के लिए डोमेन का विश्लेषण करें |
| `domain_newly_registered` | नए डोमेन खोजने के लिए हाल ही में जारी सर्टिफिकेट के लिए CT लॉग खोजें |
| `domain_reputation` | बहु-स्रोत डोमेन प्रतिष्ठा जांच |
| `domain_hosting_info` | डोमेन के लिए होस्टिंग इंफ्रास्ट्रक्चर विवरण प्राप्त करें |
| `domain_related` | साझा NS, MX, IP, और CT को-ऑकरेंस के माध्यम से संबंधित डोमेन खोजें |

</details>

<details>
<summary><h3>:dart: टाइपोस्क्वाटिंग और ब्रांड सुरक्षा (8)</h3></summary>

| टूल | विवरण |
|------|--------|
| `typo_homoglyph` | दृश्य रूप से समान डोमेन वेरिएंट तैयार करें (o/0, l/1, rn/m, सिरिलिक लुकअलाइक) |
| `typo_bitsquat` | डोमेन में प्रत्येक अक्षर के सभी सिंगल-बिट-फ्लिप वेरिएंट तैयार करें |
| `typo_tld_variation` | सामान्य TLD भ्रम का परीक्षण करें (.com/.co/.cm/.om/.net, आदि) |
| `typo_combosquat` | ब्रांड+कीवर्ड संयोजन तैयार करें (login-, secure-, my-, -app, आदि) |
| `typo_soundsquat` | ध्वनि प्रतिस्थापन का उपयोग करके ध्वनि रूप से समान वेरिएंट तैयार करें |
| `typo_idn_homograph` | सिरिलिक, ग्रीक, आर्मेनियाई अक्षरों का उपयोग करके IDN होमोग्राफ वेरिएंट तैयार करें |
| `typo_keyboard_proximity` | QWERTY कीबोर्ड प्रॉक्सिमिटी टाइपो तैयार करें: आसन्न कुंजियां, चूक, दोहराव, अदला-बदली |
| `typo_full_scan` | वैकल्पिक पंजीकरण जांच के साथ सभी 7 टाइपोस्क्वाटिंग तकनीकें संयुक्त |

</details>

<details>
<summary><h3>:no_entry: ब्लॉकलिस्ट और प्रतिष्ठा (6)</h3></summary>

| टूल | विवरण |
|------|--------|
| `bl_check_dnsbl` | कई DNS-आधारित ब्लॉकलिस्ट (DNSBL/RBL) के विरुद्ध IP जांचें |
| `bl_check_surbl` | डोमेन-आधारित ब्लॉकलिस्ट (SURBL, Spamhaus DBL, URIBL) के विरुद्ध डोमेन जांचें |
| `bl_check_phishing` | ब्लॉकलिस्ट और डोमेन आयु के माध्यम से फ़िशिंग संकेतकों के लिए डोमेन जांचें |
| `bl_check_malware` | मैलवेयर-विशिष्ट ब्लॉकलिस्ट (abuse.ch, आदि) के विरुद्ध डोमेन जांचें |
| `bl_fast_flux_detect` | कई समयबद्ध रिज़ॉल्यूशन के माध्यम से फास्ट-फ्लक्स DNS व्यवहार का पता लगाएं |
| `bl_domain_score` | DNSBL, आयु, DNSSEC, SPF/DMARC से एकत्रित डोमेन जोखिम स्कोर (0-100) |

</details>

<details>
<summary><h3>:gear: इंफ्रास्ट्रक्चर सुरक्षा (9)</h3></summary>

| टूल | विवरण |
|------|--------|
| `infra_open_resolver` | परीक्षण करें कि नेमसर्वर बाहरी रिकर्सिव क्वेरी स्वीकार करने वाला ओपन रिज़ॉल्वर है या नहीं |
| `infra_amplification` | नेमसर्वर के DNS एम्पलीफिकेशन फैक्टर को मापें |
| `infra_rate_limiting` | नेमसर्वर पर Response Rate Limiting (RRL) का परीक्षण करें |
| `infra_software_cve` | CHAOS version.bind के माध्यम से DNS सर्वर सॉफ्टवेयर की फिंगरप्रिंटिंग करें |
| `infra_edns_compliance` | नेमसर्वर की EDNS0 अनुपालन का परीक्षण करें |
| `infra_tcp_fallback` | बड़ी प्रतिक्रियाओं के लिए TCP फ़ॉलबैक समर्थन का परीक्षण करें |
| `infra_dns_cookie` | DNS Cookie समर्थन (RFC 7873) का परीक्षण करें |
| `infra_axfr_protection` | ज़ोन ट्रांसफर (AXFR) सुरक्षा का परीक्षण करें |
| `infra_ns_diversity` | नेमसर्वर विविधता का विश्लेषण करें (गणना, ASN वितरण, /24 सबनेट) |

</details>

<details>
<summary><h3>:detective: DNS गोपनीयता (6)</h3></summary>

| टूल | विवरण |
|------|--------|
| `privacy_doh_test` | DNS-over-HTTPS (DoH) एंडपॉइंट कनेक्टिविटी और प्रतिक्रिया का परीक्षण करें |
| `privacy_dot_test` | DNS-over-TLS (DoT) एंडपॉइंट कनेक्टिविटी और सुरक्षा का परीक्षण करें |
| `privacy_doq_test` | DNS-over-QUIC (DoQ) समर्थन का परीक्षण करें |
| `privacy_ecs_leak` | रिज़ॉल्वर पर EDNS Client Subnet (ECS) लीक का परीक्षण करें |
| `privacy_resolver_audit` | DNS रिज़ॉल्वर का व्यापक गोपनीयता ऑडिट |
| `privacy_leak_test` | DNS लीक परीक्षण: निर्धारित करें कि आपका सिस्टम वास्तव में कौन सा रिज़ॉल्वर उपयोग करता है |

</details>

<details>
<summary><h3>:biohazard: पैसिव DNS और थ्रेट इंटेल (7)</h3></summary>

| टूल | विवरण |
|------|--------|
| `threat_passive_dns` | डोमेन के लिए पैसिव DNS डेटा क्वेरी करें |
| `threat_cohosting` | रिवर्स DNS और CT लॉग के माध्यम से डोमेन को-होस्टिंग का विश्लेषण करें |
| `threat_ip_to_domains` | PTR रिकॉर्ड और CT लॉग खोज के माध्यम से IP को सभी ज्ञात डोमेन में रिज़ॉल्व करें |
| `threat_malicious_feed` | मुफ्त थ्रेट इंटेलिजेंस फ़ीड (Spamhaus, SURBL, URLhaus) के विरुद्ध डोमेन जांचें |
| `threat_c2_detect` | C2 संकेतकों के लिए डोमेन का विश्लेषण करें: DGA स्कोर, फास्ट-फ्लक्स, कम TTL, DNSBL |
| `threat_actor_infra` | डोमेन इंफ्रास्ट्रक्चर मैप करें: NS, MX, IP, ASN (Team Cymru), रजिस्ट्रार (RDAP) |
| `threat_sinkhole_check` | जांचें कि डोमेन ज्ञात सिंकहोल ऑपरेटरों (Microsoft, Shadowserver, abuse.ch) पर रिज़ॉल्व होता है या नहीं |

</details>

<details>
<summary><h3>:page_facing_up: अनुपालन और रिपोर्टिंग (5)</h3></summary>

| टूल | विवरण |
|------|--------|
| `report_rfc_compliance` | RFC 1035, 4034, 6891, 7208, 7489 के अनुपालन का परीक्षण करें |
| `report_best_practice` | CIS DNS बेंचमार्क-शैली जांच: DNSSEC, ईमेल प्रमाणीकरण, NS विविधता, ज़ोन ट्रांसफर, वर्शन छुपाना |
| `report_full_audit` | गंभीरता रेटिंग के साथ सभी श्रेणियों में व्यापक ऑडिट |
| `report_generate` | JSON, Markdown, या SARIF फॉर्मेट में आउटपुट के साथ पूर्ण ऑडिट |
| `report_compare` | बदलाव का पता लगाने के लिए वर्तमान ऑडिट की पिछली बेसलाइन से तुलना करें |

</details>

---

## कॉन्फ़िगरेशन

### एनवायरनमेंट वेरिएबल

सभी एनवायरनमेंट वेरिएबल **वैकल्पिक** हैं। कोर कार्यक्षमता (103 टूल) पूरी तरह से शून्य बाहरी API कॉल के साथ लोकल DNS क्वेरी के माध्यम से काम करती है।

```bash
# वैकल्पिक: कस्टम DNS रिज़ॉल्वर (डिफ़ॉल्ट: सिस्टम रिज़ॉल्वर)
export DNS_RESOLVER=8.8.8.8

# वैकल्पिक: समृद्ध पैसिव DNS डेटा के लिए SecurityTrails API
export SECURITYTRAILS_API_KEY=your-key

# वैकल्पिक: डोमेन प्रतिष्ठा संवर्धन के लिए VirusTotal API
export VIRUSTOTAL_API_KEY=your-key

# वैकल्पिक: फ़िशिंग/मैलवेयर URL जांच के लिए Google Safe Browsing API
export SAFEBROWSING_API_KEY=your-key
```

| वेरिएबल | आवश्यक | यह क्या सक्षम करता है |
|----------|---------|----------------------|
| `DNS_RESOLVER` | नहीं | सभी क्वेरी के लिए सिस्टम DNS रिज़ॉल्वर को ओवरराइड करें |
| `SECURITYTRAILS_API_KEY` | नहीं | समृद्ध पैसिव DNS और डोमेन इंटेलिजेंस डेटा |
| `VIRUSTOTAL_API_KEY` | नहीं | VirusTotal के माध्यम से डोमेन प्रतिष्ठा स्कोरिंग |
| `SAFEBROWSING_API_KEY` | नहीं | फ़िशिंग/मैलवेयर डोमेन के लिए Google Safe Browsing जांच |

**बिना किसी API कुंजी के**, सभी 103 टूल लोकल DNS क्वेरी, सार्वजनिक DNS रिज़ॉल्वर, RDAP, crt.sh (सर्टिफिकेट ट्रांसपेरेंसी), और DNS-आधारित ब्लॉकलिस्ट का उपयोग करके काम करते हैं। API कुंजियां केवल तृतीय-पक्ष थ्रेट इंटेलिजेंस सेवाओं से वैकल्पिक संवर्धन जोड़ती हैं।

---

## CLI उपयोग

```bash
# सहायता दिखाएं
npx dns-security-mcp --help

# विवरण के साथ सभी 103 टूल सूचीबद्ध करें
npx dns-security-mcp --list

# कमांड लाइन से सीधे कोई भी टूल चलाएं
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Bun का उपयोग करना (तेज़ स्टार्टअप)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# कस्टम DNS रिज़ॉल्वर के साथ
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## आर्किटेक्चर

```
src/
  index.ts                # CLI एंट्रीपॉइंट (--help, --list, --tool, stdio सर्वर)
  protocol/
    mcp-server.ts         # MCP सर्वर सेटअप (stdio ट्रांसपोर्ट)
    tools.ts              # टूल रजिस्ट्री — सभी 103 टूल यहां एसेंबल किए गए
  types/
    index.ts              # साझा प्रकार (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # साझा DNS क्वेरी क्लाइंट (UDP/TCP, dns-packet)
    rate-limiter.ts       # प्रति-प्रोवाइडर रेट लिमिटर
    cache.ts              # DNS प्रतिक्रियाओं के लिए TTL कैश
  dns/                    # DNS टोही टूल (12)
  dnssec/                 # DNSSEC सत्यापन टूल (8)
  email/                  # ईमेल सुरक्षा टूल (9)
  hijack/                 # हाइजैकिंग और टेकओवर टूल (9)
  tunnel/                 # DNS टनलिंग पहचान टूल (7)
  ct/                     # सर्टिफिकेट ट्रांसपेरेंसी टूल (7)
  domain/                 # डोमेन इंटेलिजेंस टूल (10)
  typo/                   # टाइपोस्क्वाटिंग और ब्रांड सुरक्षा टूल (8)
  blocklist/              # ब्लॉकलिस्ट और प्रतिष्ठा टूल (6)
  infra/                  # इंफ्रास्ट्रक्चर सुरक्षा टूल (9)
  privacy/                # DNS गोपनीयता टूल (6)
  threat/                 # पैसिव DNS और थ्रेट इंटेल टूल (7)
  report/                 # अनुपालन और रिपोर्टिंग टूल (5)
  data/                   # स्थिर डेटा (DKIM सेलेक्टर, DNSBL सूचियां, टूल सिग्नेचर)
```

**डिज़ाइन निर्णय:**

- **3 डिपेंडेंसी, और कुछ नहीं** &mdash; MCP प्रोटोकॉल के लिए `@modelcontextprotocol/sdk`, इनपुट सत्यापन के लिए `zod`, कच्चे DNS पैकेट निर्माण के लिए `dns-packet`। कोई फूला हुआ डिपेंडेंसी ट्री नहीं। कोई नेटिव मॉड्यूल नहीं। कोई C बाइंडिंग नहीं।
- **100% लोकल कोर** &mdash; हर टूल `dgram` (UDP) और `net` (TCP) सॉकेट का उपयोग करके सीधी DNS क्वेरी के माध्यम से काम करता है, वायर-फॉर्मेट एन्कोडिंग/डिकोडिंग के लिए `dns-packet` के साथ। किसी भी कोर कार्यक्षमता के लिए बाहरी API कॉल की आवश्यकता नहीं।
- **13 प्रोवाइडर, 1 सर्वर** &mdash; प्रत्येक सुरक्षा श्रेणी एक स्वतंत्र मॉड्यूल है। AI एजेंट जांच संदर्भ के आधार पर चुनता है कि कौन से टूल उपयोग करने हैं।
- **रॉ DNS एक्सेस** &mdash; `dns.resolve()` पर बने टूल के विपरीत, dns-security-mcp कच्चे DNS पैकेट बनाता है। यह DNSSEC रिकॉर्ड क्वेरी (DS, DNSKEY, RRSIG, NSEC), CHAOS क्लास क्वेरी (version.bind), नॉन-रिकर्सिव क्वेरी (कैश स्नूपिंग), AXFR प्रयास (ज़ोन ट्रांसफर), और EDNS विकल्पों को सक्षम करता है &mdash; इनमें से कोई भी Node के बिल्ट-इन DNS मॉड्यूल से संभव नहीं है।
- **TTL कैशिंग** &mdash; DNS प्रतिक्रियाएं रिकॉर्ड TTL मानों का सम्मान करते हुए कैश की जाती हैं। CT लॉग क्वेरी 15 मिनट के लिए कैश। RDAP प्रतिक्रियाएं 10 मिनट के लिए कैश। मल्टी-टूल वर्कफ्लो के दौरान अनावश्यक क्वेरी को रोकता है।
- **सुंदर गिरावट** &mdash; गायब API कुंजियां कभी सर्वर क्रैश नहीं करतीं। वैकल्पिक संवर्धन टूल स्पष्ट संदेश लौटाते हैं: "समृद्ध पैसिव DNS डेटा के लिए SECURITYTRAILS_API_KEY सेट करें।"
- **कई आउटपुट फॉर्मेट** &mdash; रिपोर्ट JSON (मशीन-पठनीय), Markdown (मानव-पठनीय), या SARIF (IDE/CI एकीकरण) के रूप में तैयार की जा सकती हैं।

---

## MCP सुरक्षा सूट का हिस्सा

| प्रोजेक्ट | डोमेन | टूल |
|-----------|--------|------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | ब्राउज़र-आधारित सुरक्षा परीक्षण | 39 टूल |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | क्लाउड सुरक्षा (AWS/Azure/GCP) | 38 टूल |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | GitHub सुरक्षा स्थिति | 39 टूल |
| [cve-mcp](https://github.com/badchars/cve-mcp) | भेद्यता इंटेलिजेंस | 23 टूल |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT और टोही | 37 टूल |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | डार्क वेब और थ्रेट इंटेलिजेंस | 66 टूल |
| **dns-security-mcp** | **DNS सुरक्षा इंटेलिजेंस** | **103 टूल** |

---

## योगदान

योगदान का स्वागत है। दिशानिर्देशों के लिए [CONTRIBUTING.md](../CONTRIBUTING.md) देखें।

---

<p align="center">
<b>केवल अधिकृत सुरक्षा परीक्षण और मूल्यांकन के लिए।</b><br>
किसी भी लक्ष्य पर DNS सुरक्षा परीक्षण करने से पहले हमेशा सुनिश्चित करें कि आपके पास उचित प्राधिकरण है।
</p>

<p align="center">
  <a href="../LICENSE">MIT लाइसेंस</a> &bull; <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> द्वारा निर्मित &bull; TypeScript + Bun
</p>

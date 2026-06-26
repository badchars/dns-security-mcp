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
  <strong>العربية</strong> |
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

<h3 align="center">مجموعة أدوات أمان DNS الأكثر شمولاً لوكلاء الذكاء الاصطناعي.</h3>

<p align="center">
  التحقق من DNSSEC، اكتشاف الاستيلاء على النطاقات الفرعية، تحليل أنفاق DNS، رصد التلاعب بأسماء النطاقات، تدقيق أمان البريد الإلكتروني، مراقبة شفافية الشهادات، فحص قوائم الحظر، تعزيز البنية التحتية &mdash; كل ذلك موحّد في خادم MCP واحد.<br>
  <b>103 أداة. 13 فئة. 3 تبعيات. محلي 100%.</b> لا حاجة لاستدعاءات API خارجية للوظائف الأساسية.
</p>

<br>

<p align="center">
  <a href="#المشكلة">المشكلة</a> &bull;
  <a href="#ما-الذي-يميّزه">ما الذي يميّزه</a> &bull;
  <a href="#البدء-السريع">البدء السريع</a> &bull;
  <a href="#ما-يمكن-للذكاء-الاصطناعي-فعله">ما يمكن للذكاء الاصطناعي فعله</a> &bull;
  <a href="#مرجع-الأدوات-103-أداة">الأدوات (103)</a> &bull;
  <a href="#الإعدادات">الإعدادات</a> &bull;
  <a href="#استخدام-سطر-الأوامر">سطر الأوامر</a> &bull;
  <a href="#البنية-المعمارية">البنية المعمارية</a> &bull;
  <a href="../CONTRIBUTING.md">المساهمة</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="الرخصة"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 أداة">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 تبعيات">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="مفاتيح API اختيارية">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="عرض توضيحي لـ dns-security-mcp" width="800">
</p>

---

## المشكلة

يُعدّ DNS الأساس الذي تقوم عليه كل خدمة على الإنترنت، وهو أكثر سطح هجوم يتم تجاهله. إعدادات DNSSEC الخاطئة، سجلات CNAME المعلّقة، غياب SPF/DKIM/DMARC، أنفاق DNS، نطاقات التلاعب بالأسماء، الشهادات المنتهية، المحلّلات المفتوحة &mdash; نواقل الهجوم في كل مكان، لكن أدوات اكتشافها مبعثرة عبر عشرات الأدوات المتخصصة، كل منها بصياغتها الخاصة، وتنسيق مخرجاتها الخاص، ومنحنى تعلّمها الخاص.

```
سير العمل التقليدي لأمان DNS:
  فحص سجلات DNS                   ->  dig / nslookup (تحليل يدوي)
  التحقق من DNSSEC                ->  واجهة ويب dnsviz.net + أداة delv
  تدقيق أمان البريد الإلكتروني   ->  mxtoolbox.com + dmarcian.com (واجهتا ويب)
  اكتشاف الاستيلاء على النطاقات  ->  subjack / nuclei + مراجعة CNAME يدوية
  اكتشاف أنفاق DNS               ->  التقاط حزم Wireshark + سكربتات مخصصة
  مراقبة الشهادات                 ->  واجهة ويب crt.sh + certspotter
  فحص التلاعب بالأسماء            ->  أداة dnstwist + مراجعة يدوية
  فحص قوائم الحظر                 ->  multirbl.valli.org + بحث spamhaus
  اختبار البنية التحتية           ->  أدوات سطر أوامر متعددة + فاحصات ويب
  إنشاء تقرير الامتثال            ->  نسخ ولصق كل شيء في مستند
  ─────────────────────────────────
  المجموع: أكثر من 8 أدوات، أكثر من 5 واجهات ويب، ساعات من الربط اليدوي
```

**dns-security-mcp** يمنح وكيل الذكاء الاصطناعي الخاص بك 103 أداة عبر 13 فئة من خلال [بروتوكول سياق النموذج](https://modelcontextprotocol.io). يقوم الوكيل باستطلاع DNS، والتحقق من سلاسل DNSSEC، وتدقيق مصادقة البريد الإلكتروني، واكتشاف مخاطر الاختطاف، وتحديد الأنفاق، ومراقبة الشهادات، واكتشاف التلاعب بالأسماء، وفحص قوائم الحظر، وتعزيز البنية التحتية، وإنشاء تقارير الامتثال &mdash; كل ذلك في محادثة واحدة، وكل ذلك من استعلامات DNS محلية.

```
مع dns-security-mcp:
  أنت: "أجرِ تدقيقاً أمنياً شاملاً على example.com"

  الوكيل: -> dns_lookup: تم حل 14 نوع سجل، تم العثور على 3 خوادم أسماء
           -> dnssec_full_audit: DNSSEC مُوقَّع، السلسلة صالحة، RRSIG تنتهي خلال 12 يوماً
           -> email_full_audit: SPF موجود (صارم)، DKIM موجود (3 محددات)،
              DMARC p=reject — أمان بريد إلكتروني ممتاز
           -> hijack_subdomain_takeover: تم اكتشاف سجلَّي CNAME معلّقَين (staging، old-api)
           -> ct_unauthorized_detect: تم العثور على شهادة واحدة من جهة إصدار غير مصرّح بها
           -> bl_domain_score: درجة المخاطرة 15/100 — نظيف
           -> infra_ns_diversity: 4 خوادم أسماء عبر 3 أرقام ASN — تنوّع جيد
           -> report_generate: تم إنشاء تقرير SARIF كامل

           "يتمتع example.com بوضع أمني قوي لـ DNS والبريد الإلكتروني.
            نتيجتان حرجتان: staging.example.com و old-api.example.com
            لديهما سجلات CNAME معلّقة تشير إلى خدمات تم إيقافها —
            خطر استيلاء فوري على النطاقات الفرعية. تم العثور على شهادة واحدة
            من جهة إصدار غير مصرّح بها (Let's Debug) في سجلات CT.
            تنتهي صلاحية RRSIG لـ DNSSEC خلال 12 يوماً — قم بجدولة تدوير المفاتيح."
```

---

## ما الذي يميّزه

معظم أدوات DNS تعطيك سجلات خام. dns-security-mcp يمنح وكيل الذكاء الاصطناعي القدرة على **الاستدلال عبر سطح هجوم DNS بالكامل في آنٍ واحد**.

<table>
<thead>
<tr>
<th></th>
<th>النهج التقليدي</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>الواجهة</b></td>
<td>أكثر من 8 أدوات سطر أوامر، أكثر من 5 واجهات ويب، تحليل يدوي</td>
<td>MCP &mdash; وكيل الذكاء الاصطناعي يستدعي الأدوات بشكل محادثي</td>
</tr>
<tr>
<td><b>التغطية</b></td>
<td>فئة واحدة في كل مرة</td>
<td>13 فئة، 103 أداة يتم استعلامها بالتوازي</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net للتصور، delv للتحقق</td>
<td>الوكيل يتحقق من سلسلة الثقة الكاملة، يفحص DS/DNSKEY/RRSIG/NSEC، يدقق الخوارزميات، يكتشف تدوير المفاتيح</td>
</tr>
<tr>
<td><b>أمان البريد الإلكتروني</b></td>
<td>mxtoolbox + dmarcian + فحوصات يدوية</td>
<td>الوكيل يفحص SPF + DKIM (12 محدد) + DMARC + BIMI + MTA-STS + DANE + PTR + درجة قابلية الانتحال</td>
</tr>
<tr>
<td><b>الاختطاف</b></td>
<td>subjack لسجلات CNAME، مراجعة يدوية لـ NS/MX</td>
<td>الوكيل يفحص CNAME + NS + MX المعلّقة، سلسلة التفويض، إعادة ربط DNS، أمان المسجّل، تأثير BGP</td>
</tr>
<tr>
<td><b>الأنفاق</b></td>
<td>Wireshark + سكربتات مخصصة</td>
<td>الوكيل يجري تحليل الإنتروبيا، فحص الأطوال، اكتشاف حمولات TXT، توقيعات الأدوات (iodine، dnscat2، Cobalt Strike)، تحليل توقيت القنوات السرية</td>
</tr>
<tr>
<td><b>مفاتيح API</b></td>
<td>متنوعة، غالباً مطلوبة</td>
<td>نواة محلية 100% &mdash; مفاتيح API اختيارية للإثراء فقط</td>
</tr>
<tr>
<td><b>التبعيات</b></td>
<td>عشرات الأدوات للتثبيت</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 تبعيات، بدون إعداد</td>
</tr>
<tr>
<td><b>المخرجات</b></td>
<td>نص خام، ربط يدوي</td>
<td>تقارير بتنسيق JSON أو Markdown أو SARIF &mdash; الذكاء الاصطناعي يربط النتائج تلقائياً</td>
</tr>
</tbody>
</table>

---

## البدء السريع

### الخيار 1: npx (بدون تثبيت)

```bash
npx dns-security-mcp
```

جميع الأدوات الـ 103 تعمل فوراً. لا حاجة لمفاتيح API للوظائف الأساسية &mdash; كل شيء يعمل عبر استعلامات DNS محلية.

### الخيار 2: bunx (أسرع)

```bash
bunx dns-security-mcp
```

### الخيار 3: استنساخ المستودع

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### الاتصال بوكيل الذكاء الاصطناعي

<details open>
<summary><b>Claude Code</b></summary>

```bash
# باستخدام npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# باستخدام نسخة محلية
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

أضف إلى `~/Library/Application Support/Claude/claude_desktop_config.json`:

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
<summary><b>Cursor / Windsurf / عملاء MCP الآخرون</b></summary>

نفس تنسيق إعدادات JSON. وجّه الأمر إلى `npx dns-security-mcp` أو مسار التثبيت المحلي.

</details>

### ابدأ الاستعلام

```
أنت: "تحقق مما إذا كان example.com يعاني من أي مشاكل أمنية في DNS"
```

هذا كل شيء. يقوم الوكيل بإجراء الاستطلاع، والتحقق من DNSSEC، وفحص أمان البريد الإلكتروني، والبحث عن مخاطر الاختطاف، والمزيد &mdash; تلقائياً.

---

## ما يمكن للذكاء الاصطناعي فعله

### تدقيق أمني شامل

```
أنت: "أجرِ تدقيقاً أمنياً شاملاً لـ DNS على target.com"

الوكيل: -> report_full_audit {domain: "target.com"}
         -> "تدقيق أمان DNS الشامل لـ target.com:
            حرج: سجلَّا CNAME معلّقان (خطر استيلاء على النطاقات الفرعية)
            عالي: DNSSEC غير مفعّل — عرضة لتسميم ذاكرة التخزين المؤقت
            عالي: سياسة DMARC هي 'none' — انتحال البريد الإلكتروني ممكن
            متوسط: MTA-STS غير مُهيّأ
            منخفض: خادمَا أسماء في نفس الشبكة الفرعية /24
            الدرجة: 42/100 — تحسينات كبيرة مطلوبة.
            تم إنشاء تقرير SARIF كامل يحتوي على 8 نتائج."
```

### تقييم انتحال البريد الإلكتروني

```
أنت: "هل يمكن لأحد انتحال رسائل بريد إلكتروني من نطاقنا bigcorp.com؟"

الوكيل: -> email_spoofability_score {domain: "bigcorp.com"}
         -> email_check_spf {domain: "bigcorp.com"}
         -> email_check_dmarc {domain: "bigcorp.com"}
         -> email_check_dkim {domain: "bigcorp.com"}
         -> "درجة قابلية الانتحال: 72/100 (مخاطرة عالية)
            SPF: موجود لكن يستخدم ~all (فشل ناعم) بدلاً من -all
            DKIM: محدد واحد فقط تم العثور عليه (google)، والباقي مفقود
            DMARC: السياسة p=none بدون تقارير rua
            التوصية: غيّر SPF إلى -all، اضبط DMARC على p=reject،
            أضف DKIM لجميع خدمات الإرسال."
```

### البحث عن استيلاء النطاقات الفرعية

```
أنت: "افحص جميع النطاقات الفرعية لـ startup.io لمخاطر الاستيلاء"

الوكيل: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
         -> hijack_dangling_cname {domain: "startup.io"}
         -> hijack_dangling_ns {domain: "startup.io"}
         -> hijack_dangling_mx {domain: "startup.io"}
         -> "تم العثور على 4 نطاقات فرعية معرّضة للخطر:
            حرج: docs.startup.io -> CNAME إلى ReadTheDocs (غير مُطالب به)
            حرج: staging.startup.io -> CNAME إلى Heroku (التطبيق محذوف)
            عالي: old-blog.startup.io -> CNAME إلى Ghost.io (منتهي الصلاحية)
            متوسط: mail2.startup.io -> MX يشير إلى خادم تم إيقافه
            جميعها الأربعة يمكن أن يطالب بها مهاجم. إجراء فوري مطلوب."
```

### اكتشاف أنفاق DNS

```
أنت: "حلّل استعلامات DNS هذه بحثاً عن أنفاق: [قائمة استعلامات مشبوهة]"

الوكيل: -> tunnel_full_scan {queries: [...], timestamps: [...]}
         -> "احتمالية وجود نفق: 94/100 (عالية جداً)
            الإنتروبيا: 4.8 بت/حرف في المتوسط (الطبيعي أقل من 3.5)
            طول الاستعلام: أكثر من 180 حرفاً في المتوسط (الطبيعي أقل من 50)
            توقيع الأداة: يتطابق مع نمط ترميز iodine
            قناة سرية: تم اكتشاف إشارات منتظمة كل 30 ثانية
            حمولات TXT: بيانات مشفرة بـ Base64 في الاستجابات
            الحكم: نفق DNS نشط، على الأرجح C2 قائم على iodine."
```

### اكتشاف التلاعب بأسماء النطاقات

```
أنت: "اعثر على نطاقات التلاعب بالأسماء التي تستهدف mybank.com"

الوكيل: -> typo_full_scan {domain: "mybank.com", check_registered: true}
         -> "تم إنشاء 847 متغيراً للتلاعب بالأسماء عبر 7 تقنيات.
            42 منها مسجّلة وتعمل:
            - myb4nk.com (حروف متشابهة) -> يحل إلى 185.x.x.x (مشبوه)
            - mybank.co (تغيير TLD) -> صفحة مُعلّقة
            - my-bank.com (دمج كلمات) -> تم اكتشاف صفحة تصيد
            - mybanк.com (IDN/حرف سيريلي 'к') -> إعادة توجيه إلى حاصد بيانات اعتماد
            مخاطرة عالية: 4 نطاقات تقدم محتوى تصيد نشط.
            يُوصى بطلبات إزالة لـ mybanк.com و my-bank.com."
```

### مراقبة شفافية الشهادات

```
أنت: "راقب الشهادات الصادرة لنطاقنا خلال الأيام السبعة الماضية"

الوكيل: -> ct_monitor {domain: "company.com", days: 7}
         -> ct_unauthorized_detect {domain: "company.com"}
         -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
         -> "نشاط الشهادات لـ company.com (آخر 7 أيام):
            3 شهادات جديدة صادرة:
            - *.company.com من Let's Encrypt (متوقع)
            - api.company.com من DigiCert (متوقع)
            - company.com من GoGetSSL (غير مصرّح — ليس في سجل CAA)
            تنتهي قريباً: شهادتان تنتهيان خلال 30 يوماً.
            إجراء: تحقق من شهادة GoGetSSL — سجل CAA الخاص بك
            يسمح فقط بـ Let's Encrypt و DigiCert."
```

---

## مرجع الأدوات (103 أداة)

### نظرة عامة على الفئات

| الفئة | الأدوات | الوصف |
|-------|---------|-------|
| :mag: [استطلاع DNS](#-استطلاع-dns-12) | 12 | بحث السجلات، نقل المنطقة، التجسس على ذاكرة التخزين المؤقت، مسح NSEC، الانتشار، الأفق المنقسم |
| :shield: [التحقق من DNSSEC](#-التحقق-من-dnssec-8) | 8 | سلسلة الثقة، فحوصات DS/DNSKEY/RRSIG/NSEC، تدقيق الخوارزميات، تدوير المفاتيح |
| :email: [أمان البريد الإلكتروني](#-أمان-البريد-الإلكتروني-9) | 9 | SPF، DKIM، DMARC، BIMI، MTA-STS، DANE، PTR، تقييم قابلية الانتحال |
| :warning: [الاختطاف والاستيلاء](#-الاختطاف-والاستيلاء-9) | 9 | CNAME/NS/MX المعلّقة، سلسلة التفويض، إعادة ربط DNS، أمان المسجّل، تأثير BGP |
| :hole: [اكتشاف أنفاق DNS](#-اكتشاف-أنفاق-dns-7) | 7 | تحليل الإنتروبيا، فحص الأطوال، حمولات TXT، توقيعات الأدوات، القنوات السرية |
| :lock: [شفافية الشهادات](#-شفافية-الشهادات-7) | 7 | بحث سجلات CT، تدقيق الشهادات الشاملة، اكتشاف جهات الإصدار غير المصرّح بها، مراقبة انتهاء الصلاحية |
| :globe_with_meridians: [استخبارات النطاقات](#-استخبارات-النطاقات-10) | 10 | WHOIS/RDAP، عمر النطاق، السجل التاريخي، اكتشاف DGA، السمعة، معلومات الاستضافة |
| :dart: [التلاعب بالأسماء وحماية العلامة التجارية](#-التلاعب-بالأسماء-وحماية-العلامة-التجارية-8) | 8 | حروف متشابهة، انقلاب البت، تغيير TLD، دمج الكلمات، تشابه صوتي، تماثل IDN، قرب لوحة المفاتيح |
| :no_entry: [قوائم الحظر والسمعة](#-قوائم-الحظر-والسمعة-6) | 6 | DNSBL/RBL، SURBL، قوائم التصيد، قوائم البرمجيات الخبيثة، اكتشاف fast-flux، تقييم المخاطر |
| :gear: [أمان البنية التحتية](#-أمان-البنية-التحتية-9) | 9 | المحلّل المفتوح، التضخيم، تقييد المعدل، ثغرات البرمجيات، EDNS، الرجوع إلى TCP، ملفات تعريف DNS |
| :detective: [خصوصية DNS](#-خصوصية-dns-6) | 6 | اختبار DoH، DoT، DoQ، اكتشاف تسريب ECS، تدقيق المحلّل، اختبار تسريب DNS |
| :biohazard: [DNS السلبي واستخبارات التهديدات](#-dns-السلبي-واستخبارات-التهديدات-7) | 7 | DNS سلبي، الاستضافة المشتركة، عنوان IP إلى نطاقات، خلاصات خبيثة، اكتشاف C2، فحص الثقب الأسود |
| :page_facing_up: [الامتثال والتقارير](#-الامتثال-والتقارير-5) | 5 | امتثال RFC، معايير CIS، تدقيق شامل، تقارير SARIF/Markdown/JSON، مقارنة خط الأساس |

---

<details open>
<summary><h3>:mag: استطلاع DNS (12)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `dns_lookup` | حل جميع أنواع سجلات DNS لنطاق بالتوازي |
| `dns_reverse` | إجراء بحث PTR (DNS عكسي) مع التحقق من rDNS المؤكّد أمامياً (FCrDNS) |
| `dns_zone_transfer` | محاولة نقل منطقة AXFR (نقل كامل) ضد خادم أسماء النطاق عبر TCP |
| `dns_subdomain_enum` | تعداد النطاقات الفرعية باستخدام بحث سجلات CT (شفافية الشهادات) السلبي عبر crt.sh |
| `dns_cache_snoop` | التجسس على ذاكرة التخزين المؤقت لـ DNS بإرسال استعلام غير تكراري (RD=0) إلى خادم أسماء |
| `dns_nsec_walk` | محاولة مسح منطقة DNSSEC NSEC لتعداد أسماء النطاقات في منطقة موقّعة |
| `dns_wildcard_detect` | اكتشاف إعدادات DNS الشاملة (wildcard) بحل نطاقات فرعية عشوائية غير موجودة |
| `dns_server_fingerprint` | بصمة خادم DNS عبر استعلام سجلات TXT من فئة CHAOS (version.bind) |
| `dns_recursive_check` | اختبار ما إذا كان خادم الأسماء محلّلاً تكرارياً مفتوحاً (RD=1 لنطاق خارجي) |
| `dns_propagation` | فحص انتشار DNS بالاستعلام من أكثر من 20 محلّلاً عاماً موزّعاً عالمياً |
| `dns_split_horizon` | اكتشاف DNS ذي الأفق المنقسم بمقارنة استجابات المحلّلات الداخلية والخارجية |
| `dns_ttl_analysis` | تحليل قيم TTL لـ DNS عبر جميع أنواع السجلات لنطاق |

</details>

<details>
<summary><h3>:shield: التحقق من DNSSEC (8)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `dnssec_validate` | التحقق الكامل من سلسلة ثقة DNSSEC من الجذر إلى TLD إلى النطاق |
| `dnssec_check_ds` | فحص سجلات DS (موقّع التفويض) لنطاق |
| `dnssec_check_dnskey` | سرد جميع سجلات DNSKEY لنطاق |
| `dnssec_check_rrsig` | فحص سجلات RRSIG (توقيع سجل المورد) وانتهاء صلاحيتها |
| `dnssec_check_nsec` | فحص سجلات NSEC/NSEC3 لنطاق |
| `dnssec_algorithm_audit` | جرد جميع خوارزميات DNSSEC المستخدمة في سجلات DS و DNSKEY و RRSIG |
| `dnssec_key_rollover` | فحص مؤشرات تدوير مفاتيح DNSSEC |
| `dnssec_full_audit` | تدقيق DNSSEC شامل: جميع الفحوصات السبعة مجتمعة مع تقرير موحّد |

</details>

<details>
<summary><h3>:email: أمان البريد الإلكتروني (9)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `email_check_spf` | فحص سجل SPF (إطار سياسة المرسل) مع تحليل الآليات |
| `email_check_dkim` | فحص سجلات DKIM باستقصاء المحددات الشائعة (google، selector1، dkim، إلخ) |
| `email_check_dmarc` | فحص سجل DMARC مع تحليل السياسة وإعدادات التقارير |
| `email_check_bimi` | فحص سجل BIMI (مؤشرات العلامة التجارية لتعريف الرسائل) |
| `email_check_mta_sts` | فحص إعدادات MTA-STS (أمان النقل الصارم لوكيل نقل البريد) |
| `email_check_dane` | فحص سجلات DANE/TLSA لمضيفي MX الخاصة بالنطاق |
| `email_check_ptr` | فحص PTR و FCrDNS (DNS العكسي المؤكّد أمامياً) لمضيفي MX |
| `email_spoofability_score` | حساب درجة قابلية انتحال البريد الإلكتروني (0-100) بناءً على SPF و DKIM و DMARC |
| `email_full_audit` | تدقيق شامل لأمان البريد الإلكتروني عبر جميع البروتوكولات |

</details>

<details>
<summary><h3>:warning: الاختطاف والاستيلاء (9)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `hijack_dangling_cname` | اكتشاف سجلات CNAME المعلّقة التي قد تسمح بالاستيلاء على النطاقات الفرعية |
| `hijack_dangling_ns` | اكتشاف سجلات NS المعلّقة التي قد تسمح بالاستيلاء الكامل على النطاق |
| `hijack_dangling_mx` | اكتشاف سجلات MX المعلّقة التي قد تسمح باختطاف البريد الإلكتروني |
| `hijack_ns_delegation` | تتبّع سلسلة تفويض DNS والتحقق من الاتساق |
| `hijack_dns_rebinding` | اكتشاف مرشحي إعادة ربط DNS عبر تغييرات IP المقترنة بـ TTL منخفض |
| `hijack_registrar_security` | فحص وضع أمان مسجّل النطاق عبر RDAP |
| `hijack_change_monitor` | مراقبة تغييرات سجلات DNS بالمقارنة مع خط أساس مخزّن |
| `hijack_subdomain_takeover` | فحص شامل للاستيلاء على النطاقات الفرعية باستخدام سجلات CT وحل CNAME |
| `hijack_bgp_impact` | تقييم تأثير BGP لاختطاف النطاق عبر بحث ASN من Team Cymru |

</details>

<details>
<summary><h3>:hole: اكتشاف أنفاق DNS (7)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `tunnel_entropy_analysis` | حساب إنتروبيا Shannon لكل تسمية نطاق فرعي لاكتشاف الأنفاق |
| `tunnel_query_length` | قياس أطوال تسميات النطاقات الفرعية والاستعلامات الإجمالية لاكتشاف الشذوذ |
| `tunnel_txt_payload` | اكتشاف الحمولات المشفرة في سجلات TXT: base64، hex، علامات ثنائية |
| `tunnel_record_anomaly` | تحليل الاستعلامات لأنماط إساءة استخدام أنواع السجلات المستخدمة في الأنفاق |
| `tunnel_tool_signatures` | مطابقة الأنماط مع أدوات معروفة: iodine، dns2tcp، dnscat2، Cobalt Strike، Sliver C2، DNSStager |
| `tunnel_covert_channel` | اكتشاف القنوات السرية من خلال تحليل توقيت الإشارات وأنماط التسميات |
| `tunnel_full_scan` | جميع فحوصات الأنفاق الستة مجتمعة مع درجة احتمالية إجمالية (0-100) |

</details>

<details>
<summary><h3>:lock: شفافية الشهادات (7)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `ct_search` | البحث في سجلات CT عبر crt.sh عن الشهادات الصادرة لنطاق |
| `ct_wildcard_audit` | تدقيق سجلات CT بحثاً عن شهادات شاملة (wildcard) |
| `ct_unauthorized_detect` | اكتشاف الشهادات غير المصرّح بها بمقاطعة سجلات CT مع سجلات CAA |
| `ct_monitor` | مراقبة سجلات CT للشهادات الصادرة حديثاً خلال N يوم |
| `ct_check_caa` | فحص سجلات CAA (تفويض جهة إصدار الشهادات) في DNS |
| `ct_cert_inventory` | بناء جرد شامل للشهادات من سجلات CT |
| `ct_expiry_monitor` | العثور على الشهادات التي تنتهي خلال N يوم |

</details>

<details>
<summary><h3>:globe_with_meridians: استخبارات النطاقات (10)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `domain_whois` | استعلام RDAP للحصول على معلومات WHOIS للنطاق |
| `domain_age` | تحديد عمر النطاق عبر تاريخ إنشاء RDAP |
| `domain_history` | استرجاع سجل أحداث النطاق من RDAP |
| `domain_expiry_risk` | تقييم مخاطر انتهاء صلاحية النطاق عبر RDAP |
| `domain_parked_detect` | اكتشاف ما إذا كان النطاق صفحة مُعلّقة/معروضة للبيع |
| `domain_dga_detect` | تحليل النطاقات لخصائص DGA (خوارزمية توليد النطاقات) |
| `domain_newly_registered` | البحث في سجلات CT عن الشهادات الصادرة حديثاً لاكتشاف النطاقات الجديدة |
| `domain_reputation` | فحص سمعة النطاق من مصادر متعددة |
| `domain_hosting_info` | الحصول على تفاصيل البنية التحتية للاستضافة لنطاق |
| `domain_related` | العثور على نطاقات ذات صلة من خلال NS و MX و IP المشتركة وتزامن CT |

</details>

<details>
<summary><h3>:dart: التلاعب بالأسماء وحماية العلامة التجارية (8)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `typo_homoglyph` | إنشاء متغيرات نطاق متشابهة بصرياً (o/0، l/1، rn/m، حروف سيريلية متشابهة) |
| `typo_bitsquat` | إنشاء جميع متغيرات انقلاب البت المفرد لكل حرف في النطاق |
| `typo_tld_variation` | اختبار الخلط الشائع في TLD (.com/.co/.cm/.om/.net، إلخ) |
| `typo_combosquat` | إنشاء توليفات علامة تجارية + كلمة مفتاحية (login-، secure-، my-، -app، إلخ) |
| `typo_soundsquat` | إنشاء متغيرات صوتية متشابهة باستخدام استبدالات صوتية |
| `typo_idn_homograph` | إنشاء متغيرات تماثل IDN باستخدام حروف سيريلية ويونانية وأرمنية |
| `typo_keyboard_proximity` | إنشاء أخطاء قرب لوحة مفاتيح QWERTY: مفاتيح مجاورة، حذف، تكرار، تبديل |
| `typo_full_scan` | جميع تقنيات التلاعب بالأسماء السبعة مجتمعة مع فحص اختياري للتسجيل |

</details>

<details>
<summary><h3>:no_entry: قوائم الحظر والسمعة (6)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `bl_check_dnsbl` | فحص عنوان IP ضد قوائم حظر DNS المتعددة (DNSBL/RBL) |
| `bl_check_surbl` | فحص نطاق ضد قوائم الحظر القائمة على النطاقات (SURBL، Spamhaus DBL، URIBL) |
| `bl_check_phishing` | فحص نطاق بحثاً عن مؤشرات التصيد عبر قوائم الحظر وعمر النطاق |
| `bl_check_malware` | فحص نطاق ضد قوائم حظر البرمجيات الخبيثة (abuse.ch، إلخ) |
| `bl_fast_flux_detect` | اكتشاف سلوك DNS السريع التبديل (fast-flux) عبر عمليات حل متعددة موقّتة |
| `bl_domain_score` | درجة مخاطر النطاق المجمّعة (0-100) من DNSBL والعمر و DNSSEC و SPF/DMARC |

</details>

<details>
<summary><h3>:gear: أمان البنية التحتية (9)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `infra_open_resolver` | اختبار ما إذا كان خادم الأسماء محلّلاً مفتوحاً يقبل استعلامات تكرارية خارجية |
| `infra_amplification` | قياس عامل تضخيم DNS لخادم أسماء |
| `infra_rate_limiting` | اختبار تقييد معدل الاستجابة (RRL) على خادم أسماء |
| `infra_software_cve` | بصمة برمجيات خادم DNS عبر CHAOS version.bind |
| `infra_edns_compliance` | اختبار امتثال EDNS0 لخادم أسماء |
| `infra_tcp_fallback` | اختبار دعم الرجوع إلى TCP للاستجابات الكبيرة |
| `infra_dns_cookie` | اختبار دعم ملفات تعريف DNS (RFC 7873) |
| `infra_axfr_protection` | اختبار حماية نقل المنطقة (AXFR) |
| `infra_ns_diversity` | تحليل تنوّع خوادم الأسماء (العدد، توزيع ASN، الشبكات الفرعية /24) |

</details>

<details>
<summary><h3>:detective: خصوصية DNS (6)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `privacy_doh_test` | اختبار اتصال نقطة نهاية DNS-over-HTTPS (DoH) واستجابتها |
| `privacy_dot_test` | اختبار اتصال نقطة نهاية DNS-over-TLS (DoT) وأمانها |
| `privacy_doq_test` | اختبار دعم DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | اختبار تسريب EDNS Client Subnet (ECS) على محلّل |
| `privacy_resolver_audit` | تدقيق شامل لخصوصية محلّل DNS |
| `privacy_leak_test` | اختبار تسريب DNS: تحديد المحلّل(ات) الذي يستخدمه نظامك فعلياً |

</details>

<details>
<summary><h3>:biohazard: DNS السلبي واستخبارات التهديدات (7)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `threat_passive_dns` | استعلام بيانات DNS السلبي لنطاق |
| `threat_cohosting` | تحليل الاستضافة المشتركة للنطاق عبر DNS العكسي وسجلات CT |
| `threat_ip_to_domains` | حل عنوان IP إلى جميع النطاقات المعروفة عبر سجلات PTR وبحث سجلات CT |
| `threat_malicious_feed` | فحص النطاق ضد خلاصات استخبارات التهديدات المجانية (Spamhaus، SURBL، URLhaus) |
| `threat_c2_detect` | تحليل النطاقات لمؤشرات C2: درجة DGA، fast-flux، TTL منخفض، DNSBL |
| `threat_actor_infra` | رسم خريطة البنية التحتية للنطاق: NS، MX، IP، ASN (Team Cymru)، المسجّل (RDAP) |
| `threat_sinkhole_check` | فحص ما إذا كان النطاق يحل إلى مشغّلي ثقب أسود معروفين (Microsoft، Shadowserver، abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: الامتثال والتقارير (5)</h3></summary>

| الأداة | الوصف |
|--------|-------|
| `report_rfc_compliance` | اختبار الامتثال لـ RFC 1035، 4034، 6891، 7208، 7489 |
| `report_best_practice` | فحوصات معيار CIS DNS: DNSSEC، مصادقة البريد، تنوّع NS، نقل المنطقة، إخفاء الإصدار |
| `report_full_audit` | تدقيق شامل عبر جميع الفئات مع تصنيفات الخطورة |
| `report_generate` | تدقيق كامل مع مخرجات بتنسيق JSON أو Markdown أو SARIF |
| `report_compare` | مقارنة التدقيق الحالي مع خط أساس سابق لاكتشاف الانحراف |

</details>

---

## الإعدادات

### متغيرات البيئة

جميع متغيرات البيئة **اختيارية**. الوظائف الأساسية (103 أداة) تعمل بالكامل عبر استعلامات DNS محلية بدون أي استدعاءات API خارجية.

```bash
# اختياري: محلّل DNS مخصص (الافتراضي: محلّل النظام)
export DNS_RESOLVER=8.8.8.8

# اختياري: واجهة SecurityTrails API لبيانات DNS السلبي المُثرية
export SECURITYTRAILS_API_KEY=your-key

# اختياري: واجهة VirusTotal API لإثراء سمعة النطاق
export VIRUSTOTAL_API_KEY=your-key

# اختياري: واجهة Google Safe Browsing API لفحص روابط التصيد/البرمجيات الخبيثة
export SAFEBROWSING_API_KEY=your-key
```

| المتغير | مطلوب | ما يُفعّله |
|---------|-------|-----------|
| `DNS_RESOLVER` | لا | تجاوز محلّل DNS الخاص بالنظام لجميع الاستعلامات |
| `SECURITYTRAILS_API_KEY` | لا | بيانات DNS السلبي واستخبارات النطاقات المُثرية |
| `VIRUSTOTAL_API_KEY` | لا | تقييم سمعة النطاق عبر VirusTotal |
| `SAFEBROWSING_API_KEY` | لا | فحوصات Google Safe Browsing لنطاقات التصيد/البرمجيات الخبيثة |

**بدون أي مفاتيح API**، تعمل جميع الأدوات الـ 103 باستخدام استعلامات DNS محلية، ومحلّلات DNS عامة، و RDAP، و crt.sh (شفافية الشهادات)، وقوائم الحظر القائمة على DNS. مفاتيح API تضيف فقط إثراءً اختيارياً من خدمات استخبارات التهديدات الخارجية.

---

## استخدام سطر الأوامر

```bash
# عرض المساعدة
npx dns-security-mcp --help

# سرد جميع الأدوات الـ 103 مع أوصافها
npx dns-security-mcp --list

# تشغيل أي أداة مباشرة من سطر الأوامر
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# باستخدام Bun (بدء تشغيل أسرع)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# مع محلّل DNS مخصص
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## البنية المعمارية

```
src/
  index.ts                # نقطة دخول سطر الأوامر (--help، --list، --tool، خادم stdio)
  protocol/
    mcp-server.ts         # إعداد خادم MCP (نقل stdio)
    tools.ts              # سجل الأدوات — جميع الأدوات الـ 103 مُجمّعة هنا
  types/
    index.ts              # أنواع مشتركة (ToolDef، ToolContext، ToolResult)
  utils/
    dns-client.ts         # عميل استعلامات DNS مشترك (UDP/TCP، dns-packet)
    rate-limiter.ts       # مُقيّد معدل لكل مزوّد
    cache.ts              # ذاكرة تخزين مؤقت بـ TTL لاستجابات DNS
  dns/                    # أدوات استطلاع DNS (12)
  dnssec/                 # أدوات التحقق من DNSSEC (8)
  email/                  # أدوات أمان البريد الإلكتروني (9)
  hijack/                 # أدوات الاختطاف والاستيلاء (9)
  tunnel/                 # أدوات اكتشاف أنفاق DNS (7)
  ct/                     # أدوات شفافية الشهادات (7)
  domain/                 # أدوات استخبارات النطاقات (10)
  typo/                   # أدوات التلاعب بالأسماء وحماية العلامة التجارية (8)
  blocklist/              # أدوات قوائم الحظر والسمعة (6)
  infra/                  # أدوات أمان البنية التحتية (9)
  privacy/                # أدوات خصوصية DNS (6)
  threat/                 # أدوات DNS السلبي واستخبارات التهديدات (7)
  report/                 # أدوات الامتثال والتقارير (5)
  data/                   # بيانات ثابتة (محددات DKIM، قوائم DNSBL، توقيعات الأدوات)
```

**قرارات التصميم:**

- **3 تبعيات فقط** &mdash; `@modelcontextprotocol/sdk` لبروتوكول MCP، و `zod` للتحقق من المدخلات، و `dns-packet` لصياغة حزم DNS الخام. لا شجرة تبعيات منتفخة. لا وحدات أصلية. لا ربط C.
- **نواة محلية 100%** &mdash; كل أداة تعمل عبر استعلامات DNS مباشرة باستخدام مقابس `dgram` (UDP) و `net` (TCP) مع `dns-packet` لترميز/فك ترميز تنسيق السلك. لا حاجة لاستدعاءات API خارجية لأي وظيفة أساسية.
- **13 مزوّداً، خادم واحد** &mdash; كل فئة أمنية هي وحدة مستقلة. وكيل الذكاء الاصطناعي يختار الأدوات المناسبة بناءً على سياق التحقيق.
- **وصول خام لـ DNS** &mdash; على عكس الأدوات المبنية على `dns.resolve()`، يصوغ dns-security-mcp حزم DNS خاماً. هذا يُمكّن من استعلامات سجلات DNSSEC (DS، DNSKEY، RRSIG، NSEC)، واستعلامات فئة CHAOS (version.bind)، والاستعلامات غير التكرارية (التجسس على ذاكرة التخزين المؤقت)، ومحاولات AXFR (نقل المنطقة)، وخيارات EDNS &mdash; لا شيء من هذا ممكن مع وحدة DNS المدمجة في Node.
- **التخزين المؤقت بـ TTL** &mdash; تُخزّن استجابات DNS مؤقتاً وفقاً لقيم TTL الخاصة بالسجلات. تُخزّن استعلامات سجلات CT مؤقتاً لمدة 15 دقيقة. تُخزّن استجابات RDAP مؤقتاً لمدة 10 دقائق. يمنع الاستعلامات المتكررة أثناء سير عمل الأدوات المتعددة.
- **التدهور الرشيق** &mdash; مفاتيح API المفقودة لا تُعطّل الخادم أبداً. أدوات الإثراء الاختيارية تُرجع رسائل واضحة: "اضبط SECURITYTRAILS_API_KEY للحصول على بيانات DNS السلبي المُثرية."
- **تنسيقات مخرجات متعددة** &mdash; يمكن إنشاء التقارير بتنسيق JSON (قابل للقراءة آلياً)، أو Markdown (قابل للقراءة بشرياً)، أو SARIF (تكامل IDE/CI).

---

## جزء من مجموعة MCP الأمنية

| المشروع | المجال | الأدوات |
|---------|--------|---------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | اختبار الأمان عبر المتصفح | 39 أداة |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | أمان السحابة (AWS/Azure/GCP) | 38 أداة |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | وضع أمان GitHub | 39 أداة |
| [cve-mcp](https://github.com/badchars/cve-mcp) | استخبارات الثغرات | 23 أداة |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | الاستخبارات مفتوحة المصدر والاستطلاع | 37 أداة |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | الويب المظلم واستخبارات التهديدات | 66 أداة |
| **dns-security-mcp** | **استخبارات أمان DNS** | **103 أداة** |

---

## المساهمة

المساهمات مرحّب بها. راجع [CONTRIBUTING.md](../CONTRIBUTING.md) للإرشادات.

---

<p align="center">
<b>للاختبار والتقييم الأمني المصرّح به فقط.</b><br>
تأكد دائماً من حصولك على التصريح المناسب قبل إجراء اختبار أمان DNS على أي هدف.
</p>

<p align="center">
  <a href="../LICENSE">رخصة MIT</a> &bull; بُني بواسطة <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

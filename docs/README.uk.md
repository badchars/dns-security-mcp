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
  <strong>Українська</strong> |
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

<h3 align="center">Найповніший набір інструментів DNS-безпеки для AI-агентів.</h3>

<p align="center">
  Валідація DNSSEC, виявлення захоплення піддоменів, аналіз DNS-тунелювання, тайпосквотинг, аудит безпеки електронної пошти, моніторинг прозорості сертифікатів, перевірка блок-листів, зміцнення інфраструктури &mdash; об'єднані в єдиний MCP-сервер.<br>
  <b>103 інструменти. 13 категорій. 3 залежності. 100% локально.</b> Для основної функціональності зовнішні API-виклики не потрібні.
</p>

<br>

<p align="center">
  <a href="#проблема">Проблема</a> &bull;
  <a href="#чим-це-відрізняється">Чим це відрізняється</a> &bull;
  <a href="#швидкий-старт">Швидкий старт</a> &bull;
  <a href="#що-може-ai">Що може AI</a> &bull;
  <a href="#довідник-інструментів-103-інструменти">Інструменти (103)</a> &bull;
  <a href="#налаштування">Налаштування</a> &bull;
  <a href="#використання-cli">Використання CLI</a> &bull;
  <a href="#архітектура">Архітектура</a> &bull;
  <a href="../CONTRIBUTING.md">Внесок</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Ліцензія"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 інструменти">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 залежності">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API-ключі необов'язкові">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp демо" width="800">
</p>

---

## Проблема

DNS є основою кожного інтернет-сервісу і водночас найбільш недооціненою поверхнею атаки. Неправильно налаштований DNSSEC, висячі CNAME-записи, відсутність SPF/DKIM/DMARC, DNS-тунелювання, тайпосквотинг-домени, сертифікати з терміном дії, що спливає, відкриті резолвери &mdash; вектори атак повсюди, але інструменти для їх виявлення розпорошені між десятками спеціалізованих утиліт, кожна з власним синтаксисом, форматом виводу та кривою навчання.

```
Традиційний робочий процес DNS-безпеки:
  перевірка DNS-записів             ->  dig / nslookup (ручний розбір)
  валідація DNSSEC                  ->  dnsviz.net веб-інтерфейс + delv CLI
  аудит безпеки пошти               ->  mxtoolbox.com + dmarcian.com (2 веб-інтерфейси)
  виявлення захоплення піддоменів   ->  subjack / nuclei + ручний перегляд CNAME
  пошук DNS-тунелювання             ->  Wireshark pcap + власні скрипти
  моніторинг сертифікатів           ->  crt.sh веб-інтерфейс + certspotter
  перевірка тайпосквотингу          ->  dnstwist CLI + ручний перегляд
  сканування блок-листів            ->  multirbl.valli.org + spamhaus lookup
  тестування інфраструктури         ->  декілька CLI-інструментів + веб-перевірки
  генерація звіту відповідності     ->  копіювання всього вручну в документ
  ─────────────────────────────────
  Разом: 8+ інструментів, 5+ веб-інтерфейсів, години ручної кореляції
```

**dns-security-mcp** надає вашому AI-агенту 103 інструменти у 13 категоріях через [Model Context Protocol](https://modelcontextprotocol.io). Агент виконує DNS-розвідку, валідує ланцюжки DNSSEC, перевіряє автентифікацію електронної пошти, виявляє ризики перехоплення, ідентифікує тунелювання, моніторить сертифікати, знаходить тайпосквотинг, перевіряє блок-листи, зміцнює інфраструктуру та генерує звіти відповідності &mdash; все в одній розмові, все через локальні DNS-запити.

```
З dns-security-mcp:
  Ви: "Проведи повний аудит безпеки example.com"

  Агент: -> dns_lookup: розв'язано 14 типів записів, знайдено 3 сервери імен
         -> dnssec_full_audit: DNSSEC підписано, ланцюжок валідний, RRSIG закінчується через 12 днів
         -> email_full_audit: SPF присутній (суворий), DKIM знайдено (3 селектори),
            DMARC p=reject — відмінна безпека пошти
         -> hijack_subdomain_takeover: виявлено 2 висячих CNAME (staging, old-api)
         -> ct_unauthorized_detect: знайдено 1 сертифікат від неавторизованого CA
         -> bl_domain_score: оцінка ризику 15/100 — чисто
         -> infra_ns_diversity: 4 NS у 3 ASN — хороша різноманітність
         -> report_generate: повний звіт SARIF згенеровано

         "example.com має сильну позицію безпеки DNS та пошти.
          Два критичні знахідки: staging.example.com та old-api.example.com
          мають висячі CNAME-записи, що вказують на виведені з експлуатації сервіси —
          негайний ризик захоплення піддоменів. Один сертифікат від
          неавторизованого CA (Let's Debug) знайдено в CT-логах. DNSSEC RRSIG
          закінчується через 12 днів — заплануйте ротацію ключів."
```

---

## Чим це відрізняється

Більшість DNS-інструментів видають необроблені записи. dns-security-mcp надає вашому AI-агенту здатність **аналізувати всю поверхню DNS-атак одночасно**.

<table>
<thead>
<tr>
<th></th>
<th>Традиційний підхід</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Інтерфейс</b></td>
<td>8+ CLI-інструментів, 5+ веб-інтерфейсів, ручний розбір</td>
<td>MCP &mdash; AI-агент викликає інструменти у розмові</td>
</tr>
<tr>
<td><b>Покриття</b></td>
<td>Одна категорія за раз</td>
<td>13 категорій, 103 інструменти запитуються паралельно</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net для візуалізації, delv для валідації</td>
<td>Агент валідує повний ланцюжок довіри, перевіряє DS/DNSKEY/RRSIG/NSEC, аудить алгоритми, виявляє ротацію ключів</td>
</tr>
<tr>
<td><b>Безпека пошти</b></td>
<td>mxtoolbox + dmarcian + ручні перевірки</td>
<td>Агент перевіряє SPF + DKIM (12 селекторів) + DMARC + BIMI + MTA-STS + DANE + PTR + оцінку можливості підробки</td>
</tr>
<tr>
<td><b>Перехоплення</b></td>
<td>subjack для CNAME, ручний перегляд NS/MX</td>
<td>Агент перевіряє висячі CNAME + NS + MX, ланцюжок делегування, DNS rebinding, безпеку реєстратора, вплив BGP</td>
</tr>
<tr>
<td><b>Тунелювання</b></td>
<td>Wireshark + власні скрипти</td>
<td>Агент виконує аналіз ентропії, перевірку довжини, виявлення TXT-навантаження, сигнатури інструментів (iodine, dnscat2, Cobalt Strike), аналіз таймінгу прихованих каналів</td>
</tr>
<tr>
<td><b>API-ключі</b></td>
<td>Різні, часто обов'язкові</td>
<td>100% локальне ядро &mdash; API-ключі необов'язкові лише для збагачення</td>
</tr>
<tr>
<td><b>Залежності</b></td>
<td>Десятки інструментів для встановлення</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 залежності, нуль конфігурації</td>
</tr>
<tr>
<td><b>Вивід</b></td>
<td>Необроблений текст, ручна кореляція</td>
<td>Звіти у форматі JSON, Markdown або SARIF &mdash; AI автоматично корелює знахідки</td>
</tr>
</tbody>
</table>

---

## Швидкий старт

### Варіант 1: npx (без встановлення)

```bash
npx dns-security-mcp
```

Усі 103 інструменти працюють одразу. API-ключі не потрібні для основної функціональності &mdash; все працює через локальні DNS-запити.

### Варіант 2: bunx (швидше)

```bash
bunx dns-security-mcp
```

### Варіант 3: Клонування

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Підключення до AI-агента

<details open>
<summary><b>Claude Code</b></summary>

```bash
# З npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# З локальним клоном
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Додайте до `~/Library/Application Support/Claude/claude_desktop_config.json`:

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
<summary><b>Cursor / Windsurf / інші MCP-клієнти</b></summary>

Той самий формат JSON-конфігурації. Вкажіть команду `npx dns-security-mcp` або шлях до вашої локальної інсталяції.

</details>

### Починайте запити

```
Ви: "Перевір, чи є у example.com проблеми з DNS-безпекою"
```

Ось і все. Агент виконує розвідку, валідує DNSSEC, перевіряє безпеку пошти, сканує на ризики перехоплення та багато іншого &mdash; автоматично.

---

## Що може AI

### Повний аудит безпеки

```
Ви: "Проведи всебічний аудит DNS-безпеки target.com"

Агент: -> report_full_audit {domain: "target.com"}
       -> "Повний аудит DNS-безпеки для target.com:
          КРИТИЧНО: 2 висячих CNAME (ризик захоплення піддоменів)
          ВИСОКИЙ: DNSSEC не увімкнено — вразливість до отруєння кешу
          ВИСОКИЙ: Політика DMARC 'none' — можлива підробка пошти
          СЕРЕДНІЙ: MTA-STS не налаштовано
          НИЗЬКИЙ: 2 NS-сервери в одній підмережі /24
          Оцінка: 42/100 — потрібні значні покращення.
          Згенеровано повний SARIF-звіт з 8 знахідками."
```

### Оцінка можливості підробки пошти

```
Ви: "Чи може хтось підробляти листи від нашого домену bigcorp.com?"

Агент: -> email_spoofability_score {domain: "bigcorp.com"}
       -> email_check_spf {domain: "bigcorp.com"}
       -> email_check_dmarc {domain: "bigcorp.com"}
       -> email_check_dkim {domain: "bigcorp.com"}
       -> "Оцінка можливості підробки: 72/100 (ВИСОКИЙ РИЗИК)
          SPF: Присутній, але використовує ~all (softfail) замість -all
          DKIM: Знайдено лише 1 селектор (google), інші відсутні
          DMARC: Політика p=none без звітності rua
          Рекомендація: Змініть SPF на -all, встановіть DMARC p=reject,
          додайте DKIM для всіх сервісів відправки."
```

### Пошук захоплення піддоменів

```
Ви: "Перевір усі піддомени startup.io на ризик захоплення"

Агент: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
       -> hijack_dangling_cname {domain: "startup.io"}
       -> hijack_dangling_ns {domain: "startup.io"}
       -> hijack_dangling_mx {domain: "startup.io"}
       -> "Знайдено 4 піддомени під загрозою:
          КРИТИЧНО: docs.startup.io -> CNAME на ReadTheDocs (не зайнято)
          КРИТИЧНО: staging.startup.io -> CNAME на Heroku (додаток видалено)
          ВИСОКИЙ: old-blog.startup.io -> CNAME на Ghost.io (термін закінчився)
          СЕРЕДНІЙ: mail2.startup.io -> MX вказує на виведений з експлуатації сервер
          Усі 4 можуть бути захоплені зловмисником. Потрібні негайні дії."
```

### Виявлення DNS-тунелювання

```
Ви: "Проаналізуй ці DNS-запити на тунелювання: [список підозрілих запитів]"

Агент: -> tunnel_full_scan {queries: [...], timestamps: [...]}
       -> "Ймовірність тунелювання: 94/100 (ДУЖЕ ВИСОКО)
          Ентропія: в середньому 4.8 біт/символ (нормально <3.5)
          Довжина запиту: в середньому 180+ символів (нормально <50)
          Сигнатура інструменту: Збіг з патерном кодування iodine
          Прихований канал: Виявлено маячок з інтервалом 30 секунд
          TXT-навантаження: дані в Base64 у відповідях
          Вердикт: Активний DNS-тунель, ймовірно C2 на базі iodine."
```

### Виявлення тайпосквотингу

```
Ви: "Знайди тайпосквотинг-домени, спрямовані на mybank.com"

Агент: -> typo_full_scan {domain: "mybank.com", check_registered: true}
       -> "Згенеровано 847 тайпосквотинг-варіантів за 7 техніками.
          42 зареєстровані та резолвляться:
          - myb4nk.com (гомогліф) -> резолвиться на 185.x.x.x (підозрілий)
          - mybank.co (варіація TLD) -> паркінгова сторінка
          - my-bank.com (комбосквот) -> виявлено фішингову сторінку
          - mybanк.com (IDN/кирилиця 'к') -> перенаправлення на збирач облікових даних
          ВИСОКИЙ РИЗИК: 4 домени активно розповсюджують фішинговий вміст.
          Рекомендовано запити на видалення для mybanк.com та my-bank.com."
```

### Моніторинг прозорості сертифікатів

```
Ви: "Відстеж сертифікати, видані для нашого домену за останні 7 днів"

Агент: -> ct_monitor {domain: "company.com", days: 7}
       -> ct_unauthorized_detect {domain: "company.com"}
       -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
       -> "Активність сертифікатів для company.com (останні 7 днів):
          Видано 3 нових сертифікати:
          - *.company.com від Let's Encrypt (очікувано)
          - api.company.com від DigiCert (очікувано)
          - company.com від GoGetSSL (НЕАВТОРИЗОВАНИЙ — не в CAA)
          Спливає термін: 2 сертифікати спливають протягом 30 днів.
          Дія: Розслідуйте сертифікат GoGetSSL — ваш CAA-запис
          дозволяє лише Let's Encrypt та DigiCert."
```

---

## Довідник інструментів (103 інструменти)

### Огляд категорій

| Категорія | Інструменти | Опис |
|-----------|-------------|------|
| :mag: [DNS-розвідка](#-dns-розвідка-12) | 12 | Пошук записів, трансфер зони, сноупінг кешу, обхід NSEC, поширення, розділений горизонт |
| :shield: [Валідація DNSSEC](#-валідація-dnssec-8) | 8 | Ланцюжок довіри, перевірки DS/DNSKEY/RRSIG/NSEC, аудит алгоритмів, ротація ключів |
| :email: [Безпека електронної пошти](#-безпека-електронної-пошти-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, оцінка можливості підробки |
| :warning: [Перехоплення та захоплення](#-перехоплення-та-захоплення-9) | 9 | Висячі CNAME/NS/MX, ланцюжок делегування, DNS rebinding, безпека реєстратора, вплив BGP |
| :hole: [Виявлення DNS-тунелювання](#-виявлення-dns-тунелювання-7) | 7 | Аналіз ентропії, перевірка довжини, TXT-навантаження, сигнатури інструментів, приховані канали |
| :lock: [Прозорість сертифікатів](#-прозорість-сертифікатів-7) | 7 | Пошук у CT-логах, аудит wildcard, виявлення неавторизованих CA, моніторинг закінчення терміну |
| :globe_with_meridians: [Розвідка доменів](#-розвідка-доменів-10) | 10 | WHOIS/RDAP, вік домену, історія, виявлення DGA, репутація, інформація про хостинг |
| :dart: [Тайпосквотинг та захист бренду](#-тайпосквотинг-та-захист-бренду-8) | 8 | Гомогліф, бітсквот, варіація TLD, комбосквот, саундсквот, IDN-гомограф, клавіатурна близькість |
| :no_entry: [Блок-листи та репутація](#-блок-листи-та-репутація-6) | 6 | DNSBL/RBL, SURBL, фішинг-листи, малвер-листи, виявлення fast-flux, оцінка ризику |
| :gear: [Безпека інфраструктури](#-безпека-інфраструктури-9) | 9 | Відкритий резолвер, ампліфікація, обмеження швидкості, CVE програмного забезпечення, EDNS, TCP fallback, DNS cookies |
| :detective: [Приватність DNS](#-приватність-dns-6) | 6 | DoH, DoT, DoQ тестування, виявлення витоку ECS, аудит резолвера, тест на витоки DNS |
| :biohazard: [Пасивний DNS та розвідка загроз](#-пасивний-dns-та-розвідка-загроз-7) | 7 | Пасивний DNS, спільний хостинг, IP-до-доменів, фіди зловмисних даних, виявлення C2, перевірка sinkhole |
| :page_facing_up: [Відповідність та звітність](#-відповідність-та-звітність-5) | 5 | Відповідність RFC, бенчмарки CIS, повний аудит, звіти SARIF/Markdown/JSON, порівняння базових значень |

---

<details open>
<summary><h3>:mag: DNS-розвідка (12)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `dns_lookup` | Паралельне розв'язання всіх типів DNS-записів для домену |
| `dns_reverse` | Виконання PTR (зворотного DNS) пошуку з валідацією Forward Confirmed rDNS (FCrDNS) |
| `dns_zone_transfer` | Спроба AXFR (повного трансферу зони) до сервера імен домену через TCP |
| `dns_subdomain_enum` | Перелічення піддоменів за допомогою пасивних пошуків у CT (Certificate Transparency) логах через crt.sh |
| `dns_cache_snoop` | Виконання DNS-сноупінгу кешу шляхом відправки нерекурсивного запиту (RD=0) до сервера імен |
| `dns_nsec_walk` | Спроба обходу зони DNSSEC NSEC для перелічення доменних імен у підписаній зоні |
| `dns_wildcard_detect` | Виявлення wildcard DNS-конфігурацій шляхом розв'язання випадкових неіснуючих піддоменів |
| `dns_server_fingerprint` | Зняття відбитка DNS-сервера через запит TXT-записів класу CHAOS (version.bind) |
| `dns_recursive_check` | Перевірка, чи є сервер імен відкритим рекурсивним резолвером (RD=1 для зовнішнього домену) |
| `dns_propagation` | Перевірка поширення DNS шляхом запитів до 20+ глобально розподілених публічних резолверів |
| `dns_split_horizon` | Виявлення розділеного горизонту (split-brain) DNS шляхом порівняння відповідей внутрішнього та зовнішнього резолверів |
| `dns_ttl_analysis` | Аналіз значень DNS TTL для всіх типів записів домену |

</details>

<details>
<summary><h3>:shield: Валідація DNSSEC (8)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `dnssec_validate` | Повна валідація ланцюжка довіри DNSSEC від кореня до TLD до домену |
| `dnssec_check_ds` | Перевірка DS (Delegation Signer) записів для домену |
| `dnssec_check_dnskey` | Список усіх DNSKEY-записів для домену |
| `dnssec_check_rrsig` | Перевірка RRSIG (Resource Record Signature) записів та терміну дії |
| `dnssec_check_nsec` | Перевірка NSEC/NSEC3 записів для домену |
| `dnssec_algorithm_audit` | Інвентаризація всіх алгоритмів DNSSEC, використаних у DS, DNSKEY та RRSIG записах |
| `dnssec_key_rollover` | Перевірка індикаторів ротації ключів DNSSEC |
| `dnssec_full_audit` | Комплексний аудит DNSSEC: усі 7 перевірок об'єднані в єдиний звіт |

</details>

<details>
<summary><h3>:email: Безпека електронної пошти (9)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `email_check_spf` | Перевірка SPF (Sender Policy Framework) запису з аналізом механізмів |
| `email_check_dkim` | Перевірка DKIM-записів шляхом зондування поширених селекторів (google, selector1, dkim тощо) |
| `email_check_dmarc` | Перевірка DMARC-запису з аналізом політики та конфігурацією звітності |
| `email_check_bimi` | Перевірка BIMI (Brand Indicators for Message Identification) запису |
| `email_check_mta_sts` | Перевірка конфігурації MTA-STS (Mail Transfer Agent Strict Transport Security) |
| `email_check_dane` | Перевірка DANE/TLSA записів для MX-хостів домену |
| `email_check_ptr` | Перевірка PTR та FCrDNS (Forward-Confirmed reverse DNS) для MX-хостів |
| `email_spoofability_score` | Розрахунок оцінки можливості підробки пошти (0-100) на основі SPF, DKIM, DMARC |
| `email_full_audit` | Комплексний аудит безпеки електронної пошти за всіма протоколами |

</details>

<details>
<summary><h3>:warning: Перехоплення та захоплення (9)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `hijack_dangling_cname` | Виявлення висячих CNAME-записів, що можуть дозволити захоплення піддоменів |
| `hijack_dangling_ns` | Виявлення висячих NS-записів, що можуть дозволити повне захоплення домену |
| `hijack_dangling_mx` | Виявлення висячих MX-записів, що можуть дозволити перехоплення пошти |
| `hijack_ns_delegation` | Обхід ланцюжка делегування DNS та перевірка послідовності |
| `hijack_dns_rebinding` | Виявлення кандидатів на DNS rebinding через зміни IP у поєднанні з низьким TTL |
| `hijack_registrar_security` | Перевірка стану безпеки реєстратора домену через RDAP |
| `hijack_change_monitor` | Моніторинг змін DNS-записів шляхом порівняння зі збереженим базовим значенням |
| `hijack_subdomain_takeover` | Повне сканування на захоплення піддоменів за допомогою CT-логів та розв'язання CNAME |
| `hijack_bgp_impact` | Оцінка впливу перехоплення домену на рівні BGP через Team Cymru ASN lookup |

</details>

<details>
<summary><h3>:hole: Виявлення DNS-тунелювання (7)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `tunnel_entropy_analysis` | Розрахунок ентропії Шеннона на мітку піддомену для виявлення тунелювання |
| `tunnel_query_length` | Вимірювання довжини мітки піддомену та загальної довжини запиту для виявлення аномалій |
| `tunnel_txt_payload` | Виявлення закодованого навантаження у TXT-записах: маркери base64, hex, binary |
| `tunnel_record_anomaly` | Аналіз запитів на патерни зловживання типами записів, що використовуються у тунелюванні |
| `tunnel_tool_signatures` | Зіставлення патернів з відомими інструментами: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Виявлення прихованих каналів через аналіз таймінгу маячків та аналіз патернів міток |
| `tunnel_full_scan` | Усі 6 перевірок тунелювання об'єднані з загальною оцінкою ймовірності (0-100) |

</details>

<details>
<summary><h3>:lock: Прозорість сертифікатів (7)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `ct_search` | Пошук у CT-логах через crt.sh для сертифікатів, виданих домену |
| `ct_wildcard_audit` | Аудит CT-логів на wildcard-сертифікати |
| `ct_unauthorized_detect` | Виявлення неавторизованих сертифікатів шляхом перехресного порівняння CT-логів з CAA-записами |
| `ct_monitor` | Моніторинг CT-логів на нещодавно видані сертифікати протягом N днів |
| `ct_check_caa` | Перевірка CAA (Certification Authority Authorization) DNS-записів |
| `ct_cert_inventory` | Побудова повного інвентарю сертифікатів з CT-логів |
| `ct_expiry_monitor` | Пошук сертифікатів, термін дії яких спливає протягом N днів |

</details>

<details>
<summary><h3>:globe_with_meridians: Розвідка доменів (10)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `domain_whois` | Запит RDAP для отримання WHOIS-інформації про домен |
| `domain_age` | Визначення віку домену через дату створення в RDAP |
| `domain_history` | Отримання історії подій домену з RDAP |
| `domain_expiry_risk` | Оцінка ризику закінчення терміну дії домену через RDAP |
| `domain_parked_detect` | Виявлення, чи є домен паркінговою/продажною сторінкою |
| `domain_dga_detect` | Аналіз доменів на характеристики DGA (Domain Generation Algorithm) |
| `domain_newly_registered` | Пошук нещодавно виданих сертифікатів у CT-логах для виявлення нових доменів |
| `domain_reputation` | Мультиджерельна перевірка репутації домену |
| `domain_hosting_info` | Отримання деталей інфраструктури хостингу для домену |
| `domain_related` | Пошук пов'язаних доменів через спільні NS, MX, IP та спільну присутність у CT |

</details>

<details>
<summary><h3>:dart: Тайпосквотинг та захист бренду (8)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `typo_homoglyph` | Генерація візуально схожих варіантів домену (o/0, l/1, rn/m, кирилиця) |
| `typo_bitsquat` | Генерація всіх одно-бітових варіантів для кожного символу домену |
| `typo_tld_variation` | Тестування поширених плутанин TLD (.com/.co/.cm/.om/.net тощо) |
| `typo_combosquat` | Генерація комбінацій бренд+ключове слово (login-, secure-, my-, -app тощо) |
| `typo_soundsquat` | Генерація фонетично схожих варіантів за допомогою звукових підстановок |
| `typo_idn_homograph` | Генерація IDN-гомографічних варіантів з використанням кириличних, грецьких, вірменських символів |
| `typo_keyboard_proximity` | Генерація помилок клавіатурної близькості QWERTY: сусідні клавіші, пропуски, подвоєння, перестановки |
| `typo_full_scan` | Усі 7 технік тайпосквотингу об'єднані з опціональною перевіркою реєстрації |

</details>

<details>
<summary><h3>:no_entry: Блок-листи та репутація (6)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `bl_check_dnsbl` | Перевірка IP проти декількох DNS-блок-листів (DNSBL/RBL) |
| `bl_check_surbl` | Перевірка домену проти доменних блок-листів (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Перевірка домену на фішингові індикатори через блок-листи та вік домену |
| `bl_check_malware` | Перевірка домену проти блок-листів зловмисного ПЗ (abuse.ch тощо) |
| `bl_fast_flux_detect` | Виявлення fast-flux DNS-поведінки через декілька тимчасових розв'язань |
| `bl_domain_score` | Агрегована оцінка ризику домену (0-100) з DNSBL, віку, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Безпека інфраструктури (9)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `infra_open_resolver` | Перевірка, чи є сервер імен відкритим резолвером, що приймає зовнішні рекурсивні запити |
| `infra_amplification` | Вимірювання коефіцієнта DNS-ампліфікації сервера імен |
| `infra_rate_limiting` | Тестування Response Rate Limiting (RRL) на сервері імен |
| `infra_software_cve` | Зняття відбитка ПЗ DNS-сервера через CHAOS version.bind |
| `infra_edns_compliance` | Тестування відповідності EDNS0 сервера імен |
| `infra_tcp_fallback` | Тестування підтримки TCP fallback для великих відповідей |
| `infra_dns_cookie` | Тестування підтримки DNS Cookie (RFC 7873) |
| `infra_axfr_protection` | Тестування захисту від трансферу зони (AXFR) |
| `infra_ns_diversity` | Аналіз різноманітності серверів імен (кількість, розподіл ASN, підмережі /24) |

</details>

<details>
<summary><h3>:detective: Приватність DNS (6)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `privacy_doh_test` | Тестування підключення та відповіді DNS-over-HTTPS (DoH) ендпоінту |
| `privacy_dot_test` | Тестування підключення та безпеки DNS-over-TLS (DoT) ендпоінту |
| `privacy_doq_test` | Тестування підтримки DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | Тестування витоку EDNS Client Subnet (ECS) на резолвері |
| `privacy_resolver_audit` | Комплексний аудит приватності DNS-резолвера |
| `privacy_leak_test` | Тест на витоки DNS: визначення, які резолвери ваша система фактично використовує |

</details>

<details>
<summary><h3>:biohazard: Пасивний DNS та розвідка загроз (7)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `threat_passive_dns` | Запит пасивних DNS-даних для домену |
| `threat_cohosting` | Аналіз спільного хостингу домену через зворотний DNS та CT-логи |
| `threat_ip_to_domains` | Розв'язання IP до всіх відомих доменів через PTR-записи та пошук у CT-логах |
| `threat_malicious_feed` | Перевірка домену проти безкоштовних фідів розвідки загроз (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Аналіз доменів на індикатори C2: оцінка DGA, fast-flux, низький TTL, DNSBL |
| `threat_actor_infra` | Картування інфраструктури домену: NS, MX, IP, ASN (Team Cymru), реєстратор (RDAP) |
| `threat_sinkhole_check` | Перевірка, чи домен резолвиться на відомих операторів sinkhole (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Відповідність та звітність (5)</h3></summary>

| Інструмент | Опис |
|------------|------|
| `report_rfc_compliance` | Тестування відповідності RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | Перевірки у стилі CIS DNS Benchmark: DNSSEC, автентифікація пошти, різноманітність NS, трансфер зони, приховання версії |
| `report_full_audit` | Комплексний аудит за всіма категоріями з рейтингами серйозності |
| `report_generate` | Повний аудит з виводом у форматі JSON, Markdown або SARIF |
| `report_compare` | Порівняння поточного аудиту з попереднім базовим значенням для виявлення відхилень |

</details>

---

## Налаштування

### Змінні середовища

Усі змінні середовища є **необов'язковими**. Основна функціональність (103 інструменти) працює повністю через локальні DNS-запити без жодних зовнішніх API-викликів.

```bash
# Необов'язково: Власний DNS-резолвер (за замовчуванням: системний резолвер)
export DNS_RESOLVER=8.8.8.8

# Необов'язково: SecurityTrails API для збагачених пасивних DNS-даних
export SECURITYTRAILS_API_KEY=your-key

# Необов'язково: VirusTotal API для збагачення репутації домену
export VIRUSTOTAL_API_KEY=your-key

# Необов'язково: Google Safe Browsing API для перевірки фішингових/зловмисних URL
export SAFEBROWSING_API_KEY=your-key
```

| Змінна | Обов'язкова | Що вмикає |
|--------|-------------|-----------|
| `DNS_RESOLVER` | Ні | Заміна системного DNS-резолвера для всіх запитів |
| `SECURITYTRAILS_API_KEY` | Ні | Збагачені пасивні DNS-дані та розвідка доменів |
| `VIRUSTOTAL_API_KEY` | Ні | Оцінка репутації домену через VirusTotal |
| `SAFEBROWSING_API_KEY` | Ні | Перевірки Google Safe Browsing для фішингових/зловмисних доменів |

**Без будь-яких API-ключів** усі 103 інструменти функціонують за допомогою локальних DNS-запитів, публічних DNS-резолверів, RDAP, crt.sh (Certificate Transparency) та DNS-блок-листів. API-ключі лише додають необов'язкове збагачення від сторонніх сервісів розвідки загроз.

---

## Використання CLI

```bash
# Показати довідку
npx dns-security-mcp --help

# Список усіх 103 інструментів з описами
npx dns-security-mcp --list

# Запуск будь-якого інструменту безпосередньо з командного рядка
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Використання Bun (швидший запуск)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# З власним DNS-резолвером
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Архітектура

```
src/
  index.ts                # Точка входу CLI (--help, --list, --tool, stdio-сервер)
  protocol/
    mcp-server.ts         # Налаштування MCP-сервера (stdio-транспорт)
    tools.ts              # Реєстр інструментів — усі 103 інструменти зібрані тут
  types/
    index.ts              # Спільні типи (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Спільний DNS-клієнт для запитів (UDP/TCP, dns-packet)
    rate-limiter.ts       # Обмежувач швидкості для кожного провайдера
    cache.ts              # TTL-кеш для DNS-відповідей
  dns/                    # Інструменти DNS-розвідки (12)
  dnssec/                 # Інструменти валідації DNSSEC (8)
  email/                  # Інструменти безпеки пошти (9)
  hijack/                 # Інструменти перехоплення та захоплення (9)
  tunnel/                 # Інструменти виявлення DNS-тунелювання (7)
  ct/                     # Інструменти прозорості сертифікатів (7)
  domain/                 # Інструменти розвідки доменів (10)
  typo/                   # Інструменти тайпосквотингу та захисту бренду (8)
  blocklist/              # Інструменти блок-листів та репутації (6)
  infra/                  # Інструменти безпеки інфраструктури (9)
  privacy/                # Інструменти приватності DNS (6)
  threat/                 # Інструменти пасивного DNS та розвідки загроз (7)
  report/                 # Інструменти відповідності та звітності (5)
  data/                   # Статичні дані (DKIM-селектори, списки DNSBL, сигнатури інструментів)
```

**Проєктні рішення:**

- **3 залежності, нічого більше** &mdash; `@modelcontextprotocol/sdk` для протоколу MCP, `zod` для валідації вхідних даних, `dns-packet` для створення сирих DNS-пакетів. Жодного роздутого дерева залежностей. Жодних нативних модулів. Жодних C-прив'язок.
- **100% локальне ядро** &mdash; Кожен інструмент працює через прямі DNS-запити з використанням `dgram` (UDP) та `net` (TCP) сокетів з `dns-packet` для кодування/декодування у мережевому форматі. Зовнішні API-виклики не потрібні для жодної основної функціональності.
- **13 провайдерів, 1 сервер** &mdash; Кожна категорія безпеки є незалежним модулем. AI-агент обирає, які інструменти використовувати, на основі контексту розслідування.
- **Сирий доступ до DNS** &mdash; На відміну від інструментів, побудованих на `dns.resolve()`, dns-security-mcp створює сирі DNS-пакети. Це дозволяє запитувати записи DNSSEC (DS, DNSKEY, RRSIG, NSEC), запити класу CHAOS (version.bind), нерекурсивні запити (сноупінг кешу), спроби AXFR (трансфер зони) та опції EDNS &mdash; жодне з цього неможливе через вбудований DNS-модуль Node.
- **TTL-кешування** &mdash; DNS-відповіді кешуються з урахуванням TTL-значень записів. Запити до CT-логів кешуються на 15 хвилин. RDAP-відповіді кешуються на 10 хвилин. Запобігає надлишковим запитам під час багатоінструментних робочих процесів.
- **Плавна деградація** &mdash; Відсутність API-ключів ніколи не призводить до краху сервера. Необов'язкові інструменти збагачення повертають чіткі повідомлення: "Встановіть SECURITYTRAILS_API_KEY для збагачених пасивних DNS-даних."
- **Декілька форматів виводу** &mdash; Звіти можуть бути згенеровані у форматі JSON (машиночитний), Markdown (людиночитний) або SARIF (інтеграція з IDE/CI).

---

## Частина набору MCP Security Suite

| Проєкт | Домен | Інструменти |
|--------|-------|-------------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Тестування безпеки на основі браузера | 39 інструментів |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Хмарна безпека (AWS/Azure/GCP) | 38 інструментів |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | Безпека GitHub | 39 інструментів |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Розвідка вразливостей | 23 інструменти |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT та розвідка | 37 інструментів |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Темна мережа та розвідка загроз | 66 інструментів |
| **dns-security-mcp** | **Розвідка DNS-безпеки** | **103 інструменти** |

---

## Внесок

Внески вітаються. Дивіться [CONTRIBUTING.md](../CONTRIBUTING.md) для інструкцій.

---

<p align="center">
<b>Лише для авторизованого тестування та оцінки безпеки.</b><br>
Завжди переконуйтеся, що у вас є належна авторизація перед проведенням тестування DNS-безпеки на будь-якій цілі.
</p>

<p align="center">
  <a href="../LICENSE">MIT License</a> &bull; Створено <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

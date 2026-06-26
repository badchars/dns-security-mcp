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
  <strong>Русский</strong> |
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

<h3 align="center">Самый полный набор инструментов DNS-безопасности для ИИ-агентов.</h3>

<p align="center">
  Валидация DNSSEC, обнаружение захвата поддоменов, анализ DNS-туннелирования, тайпсквоттинг, аудит безопасности электронной почты, мониторинг прозрачности сертификатов, проверка чёрных списков, укрепление инфраструктуры &mdash; всё объединено в одном MCP-сервере.<br>
  <b>103 инструмента. 13 категорий. 3 зависимости. 100% локально.</b> Для основного функционала не требуются внешние API-вызовы.
</p>

<br>

<p align="center">
  <a href="#проблема">Проблема</a> &bull;
  <a href="#чем-отличается">Чем отличается</a> &bull;
  <a href="#быстрый-старт">Быстрый старт</a> &bull;
  <a href="#что-может-ии">Что может ИИ</a> &bull;
  <a href="#справочник-инструментов-103-инструмента">Инструменты (103)</a> &bull;
  <a href="#конфигурация">Конфигурация</a> &bull;
  <a href="#использование-cli">CLI</a> &bull;
  <a href="#архитектура">Архитектура</a> &bull;
  <a href="../CONTRIBUTING.md">Участие в разработке</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Лицензия"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 инструмента">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 зависимости">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API-ключи необязательны">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp демо" width="800">
</p>

---

## Проблема

DNS является основой каждого интернет-сервиса и одновременно самой недооценённой поверхностью атаки. Неправильно настроенный DNSSEC, висячие CNAME-записи, отсутствие SPF/DKIM/DMARC, DNS-туннелирование, домены-тайпсквоттеры, истекающие сертификаты, открытые резолверы &mdash; вектора атак повсюду, но инструменты для их обнаружения разбросаны по десяткам специализированных утилит, каждая со своим синтаксисом, своим форматом вывода и своей кривой обучения.

```
Традиционный рабочий процесс DNS-безопасности:
  проверка DNS-записей               ->  dig / nslookup (ручной парсинг)
  валидация DNSSEC                   ->  dnsviz.net веб-интерфейс + delv CLI
  аудит безопасности почты           ->  mxtoolbox.com + dmarcian.com (2 веб-интерфейса)
  обнаружение захвата поддоменов     ->  subjack / nuclei + ручной анализ CNAME
  поиск DNS-туннелирования           ->  Wireshark pcap + собственные скрипты
  мониторинг сертификатов            ->  crt.sh веб-интерфейс + certspotter
  проверка тайпсквоттинга            ->  dnstwist CLI + ручная проверка
  сканирование чёрных списков        ->  multirbl.valli.org + поиск по spamhaus
  тестирование инфраструктуры        ->  множество CLI-утилит + веб-сервисы
  генерация отчёта о соответствии    ->  копирование всего в документ вручную
  ─────────────────────────────────
  Итого: 8+ инструментов, 5+ веб-интерфейсов, часы ручной корреляции
```

**dns-security-mcp** предоставляет вашему ИИ-агенту 103 инструмента в 13 категориях через [Model Context Protocol](https://modelcontextprotocol.io). Агент выполняет DNS-разведку, валидирует цепочки DNSSEC, проводит аудит аутентификации электронной почты, обнаруживает риски перехвата, выявляет туннелирование, мониторит сертификаты, находит тайпсквоттинг, проверяет чёрные списки, укрепляет инфраструктуру и генерирует отчёты о соответствии &mdash; всё в одном диалоге, всё из локальных DNS-запросов.

```
С dns-security-mcp:
  Вы: "Проведи полный аудит безопасности example.com"

  Агент: -> dns_lookup: разрешено 14 типов записей, найдено 3 сервера имён
         -> dnssec_full_audit: DNSSEC подписан, цепочка валидна, RRSIG истекает через 12 дней
         -> email_full_audit: SPF присутствует (строгий), DKIM найден (3 селектора),
            DMARC p=reject — отличная безопасность почты
         -> hijack_subdomain_takeover: обнаружено 2 висячих CNAME (staging, old-api)
         -> ct_unauthorized_detect: найден 1 сертификат от неавторизованного CA
         -> bl_domain_score: рейтинг риска 15/100 — чисто
         -> infra_ns_diversity: 4 NS в 3 ASN — хорошее разнообразие
         -> report_generate: сгенерирован полный SARIF-отчёт

         "example.com имеет надёжную защиту DNS и электронной почты.
          Два критических обнаружения: staging.example.com и old-api.example.com
          имеют висячие CNAME-записи, указывающие на выведенные из эксплуатации
          сервисы — непосредственный риск захвата поддоменов. Один сертификат от
          неавторизованного CA (Let's Debug) найден в журналах CT. Срок действия
          RRSIG DNSSEC истекает через 12 дней — запланируйте ротацию ключей."
```

---

## Чем отличается

Большинство DNS-инструментов выдают необработанные записи. dns-security-mcp даёт вашему ИИ-агенту возможность **анализировать всю поверхность DNS-атак одновременно**.

<table>
<thead>
<tr>
<th></th>
<th>Традиционный подход</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Интерфейс</b></td>
<td>8+ CLI-утилит, 5+ веб-интерфейсов, ручной парсинг</td>
<td>MCP &mdash; ИИ-агент вызывает инструменты в диалоговом режиме</td>
</tr>
<tr>
<td><b>Охват</b></td>
<td>Одна категория за раз</td>
<td>13 категорий, 103 инструмента с параллельным запросом</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net для визуализации, delv для валидации</td>
<td>Агент валидирует полную цепочку доверия, проверяет DS/DNSKEY/RRSIG/NSEC, аудирует алгоритмы, обнаруживает ротацию ключей</td>
</tr>
<tr>
<td><b>Безопасность почты</b></td>
<td>mxtoolbox + dmarcian + ручные проверки</td>
<td>Агент проверяет SPF + DKIM (12 селекторов) + DMARC + BIMI + MTA-STS + DANE + PTR + оценку подделываемости</td>
</tr>
<tr>
<td><b>Перехват</b></td>
<td>subjack для CNAME, ручная проверка NS/MX</td>
<td>Агент проверяет висячие CNAME + NS + MX, цепочку делегирования, DNS rebinding, безопасность регистратора, влияние BGP</td>
</tr>
<tr>
<td><b>Туннелирование</b></td>
<td>Wireshark + собственные скрипты</td>
<td>Агент выполняет анализ энтропии, проверку длины, обнаружение полезной нагрузки TXT, сигнатуры инструментов (iodine, dnscat2, Cobalt Strike), анализ тайминга скрытых каналов</td>
</tr>
<tr>
<td><b>API-ключи</b></td>
<td>Различные, часто обязательные</td>
<td>100% локальное ядро &mdash; API-ключи необязательны, только для обогащения данных</td>
</tr>
<tr>
<td><b>Зависимости</b></td>
<td>Десятки утилит для установки</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 зависимости, нулевая конфигурация</td>
</tr>
<tr>
<td><b>Вывод</b></td>
<td>Сырой текст, ручная корреляция</td>
<td>Отчёты в формате JSON, Markdown или SARIF &mdash; ИИ автоматически коррелирует находки</td>
</tr>
</tbody>
</table>

---

## Быстрый старт

### Вариант 1: npx (без установки)

```bash
npx dns-security-mcp
```

Все 103 инструмента работают сразу. API-ключи для основного функционала не требуются &mdash; всё выполняется через локальные DNS-запросы.

### Вариант 2: bunx (быстрее)

```bash
bunx dns-security-mcp
```

### Вариант 3: Клонирование

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Подключение к ИИ-агенту

<details open>
<summary><b>Claude Code</b></summary>

```bash
# С npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# С локальным клоном
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Добавьте в `~/Library/Application Support/Claude/claude_desktop_config.json`:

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
<summary><b>Cursor / Windsurf / другие MCP-клиенты</b></summary>

Тот же формат JSON-конфигурации. Укажите команду `npx dns-security-mcp` или путь к вашей локальной установке.

</details>

### Начните запрашивать

```
Вы: "Проверь, есть ли у example.com проблемы с DNS-безопасностью"
```

Вот и всё. Агент выполняет разведку, валидирует DNSSEC, проверяет безопасность почты, сканирует на предмет рисков перехвата и многое другое &mdash; автоматически.

---

## Что может ИИ

### Полный аудит безопасности

```
Вы: "Проведи комплексный аудит DNS-безопасности target.com"

Агент: -> report_full_audit {domain: "target.com"}
       -> "Полный аудит DNS-безопасности для target.com:
          КРИТИЧЕСКИЙ: 2 висячих CNAME (риск захвата поддоменов)
          ВЫСОКИЙ: DNSSEC не включён — уязвимость к отравлению кэша
          ВЫСОКИЙ: Политика DMARC 'none' — возможна подделка почты
          СРЕДНИЙ: MTA-STS не настроен
          НИЗКИЙ: 2 NS-сервера в одной подсети /24
          Оценка: 42/100 — требуются значительные улучшения.
          Сгенерирован полный SARIF-отчёт с 8 находками."
```

### Оценка подделки электронной почты

```
Вы: "Может ли кто-то подделать письма от нашего домена bigcorp.com?"

Агент: -> email_spoofability_score {domain: "bigcorp.com"}
       -> email_check_spf {domain: "bigcorp.com"}
       -> email_check_dmarc {domain: "bigcorp.com"}
       -> email_check_dkim {domain: "bigcorp.com"}
       -> "Оценка подделываемости: 72/100 (ВЫСОКИЙ РИСК)
          SPF: Присутствует, но использует ~all (softfail) вместо -all
          DKIM: Найден только 1 селектор (google), остальные отсутствуют
          DMARC: Политика p=none без отчётности rua
          Рекомендация: Измените SPF на -all, установите DMARC p=reject,
          добавьте DKIM для всех отправляющих сервисов."
```

### Поиск захвата поддоменов

```
Вы: "Проверь все поддомены startup.io на риск захвата"

Агент: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
       -> hijack_dangling_cname {domain: "startup.io"}
       -> hijack_dangling_ns {domain: "startup.io"}
       -> hijack_dangling_mx {domain: "startup.io"}
       -> "Найдено 4 поддомена под угрозой:
          КРИТИЧЕСКИЙ: docs.startup.io -> CNAME на ReadTheDocs (не зарегистрирован)
          КРИТИЧЕСКИЙ: staging.startup.io -> CNAME на Heroku (приложение удалено)
          ВЫСОКИЙ: old-blog.startup.io -> CNAME на Ghost.io (срок истёк)
          СРЕДНИЙ: mail2.startup.io -> MX указывает на выведенный из эксплуатации сервер
          Все 4 могут быть захвачены злоумышленником. Требуются немедленные действия."
```

### Обнаружение DNS-туннелирования

```
Вы: "Проанализируй эти DNS-запросы на туннелирование: [список подозрительных запросов]"

Агент: -> tunnel_full_scan {queries: [...], timestamps: [...]}
       -> "Вероятность туннелирования: 94/100 (ОЧЕНЬ ВЫСОКАЯ)
          Энтропия: 4,8 бит/символ в среднем (норма <3,5)
          Длина запросов: 180+ символов в среднем (норма <50)
          Сигнатура инструмента: Совпадает с шаблоном кодирования iodine
          Скрытый канал: Обнаружен маячковый сигнал с интервалом 30 секунд
          Полезная нагрузка TXT: Данные в кодировке Base64 в ответах
          Вердикт: Активный DNS-туннель, вероятно C2 на базе iodine."
```

### Обнаружение тайпсквоттинга

```
Вы: "Найди домены-тайпсквоттеры, нацеленные на mybank.com"

Агент: -> typo_full_scan {domain: "mybank.com", check_registered: true}
       -> "Сгенерировано 847 вариантов тайпсквоттинга по 7 методикам.
          42 зарегистрированы и разрешаются:
          - myb4nk.com (гомоглиф) -> разрешается в 185.x.x.x (подозрительно)
          - mybank.co (вариация TLD) -> страница-парковка
          - my-bank.com (комбосквоттинг) -> обнаружена фишинговая страница
          - mybanк.com (IDN/кириллическая 'к') -> перенаправление на сборщик учётных данных
          ВЫСОКИЙ РИСК: 4 домена активно раздают фишинговый контент.
          Рекомендуется подать запросы на удаление mybanк.com и my-bank.com."
```

### Мониторинг прозрачности сертификатов

```
Вы: "Отслеживай сертификаты, выпущенные для нашего домена за последние 7 дней"

Агент: -> ct_monitor {domain: "company.com", days: 7}
       -> ct_unauthorized_detect {domain: "company.com"}
       -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
       -> "Активность сертификатов для company.com (за последние 7 дней):
          Выпущено 3 новых сертификата:
          - *.company.com от Let's Encrypt (ожидаемый)
          - api.company.com от DigiCert (ожидаемый)
          - company.com от GoGetSSL (НЕАВТОРИЗОВАННЫЙ — отсутствует в CAA)
          Скоро истекает: 2 сертификата истекают в течение 30 дней.
          Действие: Расследуйте сертификат GoGetSSL — ваша CAA-запись
          разрешает только Let's Encrypt и DigiCert."
```

---

## Справочник инструментов (103 инструмента)

### Обзор категорий

| Категория | Кол-во | Описание |
|-----------|--------|----------|
| :mag: [DNS-разведка](#-dns-разведка-12) | 12 | Поиск записей, передача зоны, подглядывание кэша, обход NSEC, распространение, split-horizon |
| :shield: [Валидация DNSSEC](#-валидация-dnssec-8) | 8 | Цепочка доверия, проверки DS/DNSKEY/RRSIG/NSEC, аудит алгоритмов, ротация ключей |
| :email: [Безопасность почты](#-безопасность-почты-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, оценка подделываемости |
| :warning: [Перехват и захват](#-перехват-и-захват-9) | 9 | Висячие CNAME/NS/MX, цепочка делегирования, DNS rebinding, безопасность регистратора, влияние BGP |
| :hole: [Обнаружение DNS-туннелирования](#-обнаружение-dns-туннелирования-7) | 7 | Анализ энтропии, проверка длины, полезная нагрузка TXT, сигнатуры инструментов, скрытые каналы |
| :lock: [Прозрачность сертификатов](#-прозрачность-сертификатов-7) | 7 | Поиск в журналах CT, аудит wildcard, обнаружение неавторизованных CA, мониторинг истечения |
| :globe_with_meridians: [Доменная разведка](#-доменная-разведка-10) | 10 | WHOIS/RDAP, возраст домена, история, обнаружение DGA, репутация, информация о хостинге |
| :dart: [Тайпсквоттинг и защита бренда](#-тайпсквоттинг-и-защита-бренда-8) | 8 | Гомоглифы, битсквоттинг, вариации TLD, комбосквоттинг, звуковой сквоттинг, IDN-гомограф, клавиатурная близость |
| :no_entry: [Чёрные списки и репутация](#-чёрные-списки-и-репутация-6) | 6 | DNSBL/RBL, SURBL, списки фишинга, списки вредоносного ПО, обнаружение fast-flux, оценка рисков |
| :gear: [Безопасность инфраструктуры](#-безопасность-инфраструктуры-9) | 9 | Открытый резолвер, усиление, ограничение частоты, CVE ПО, EDNS, TCP fallback, DNS cookies |
| :detective: [Приватность DNS](#-приватность-dns-6) | 6 | Тестирование DoH, DoT, DoQ, обнаружение утечки ECS, аудит резолвера, тест на утечку DNS |
| :biohazard: [Пассивный DNS и разведка угроз](#-пассивный-dns-и-разведка-угроз-7) | 7 | Пассивный DNS, совместный хостинг, IP-в-домены, каналы вредоносного ПО, обнаружение C2, проверка sinkhole |
| :page_facing_up: [Соответствие и отчётность](#-соответствие-и-отчётность-5) | 5 | Соответствие RFC, тесты CIS, полный аудит, отчёты SARIF/Markdown/JSON, сравнение с базовым состоянием |

---

<details open>
<summary><h3>:mag: DNS-разведка (12)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `dns_lookup` | Параллельное разрешение всех типов DNS-записей для домена |
| `dns_reverse` | Выполнение PTR (обратного DNS) запроса с валидацией FCrDNS (Forward Confirmed rDNS) |
| `dns_zone_transfer` | Попытка AXFR (полной передачи зоны) с сервера имён домена по TCP |
| `dns_subdomain_enum` | Перечисление поддоменов с помощью пассивного поиска в журналах CT (Certificate Transparency) через crt.sh |
| `dns_cache_snoop` | Подглядывание DNS-кэша путём отправки нерекурсивного запроса (RD=0) на сервер имён |
| `dns_nsec_walk` | Попытка обхода DNSSEC NSEC-зоны для перечисления доменных имён в подписанной зоне |
| `dns_wildcard_detect` | Обнаружение wildcard DNS-конфигураций путём разрешения случайных несуществующих поддоменов |
| `dns_server_fingerprint` | Идентификация DNS-сервера через запрос CHAOS-класса TXT-записей (version.bind) |
| `dns_recursive_check` | Проверка, является ли сервер имён открытым рекурсивным резолвером (RD=1 для внешнего домена) |
| `dns_propagation` | Проверка распространения DNS путём запросов к 20+ глобально распределённым публичным резолверам |
| `dns_split_horizon` | Обнаружение split-horizon (split-brain) DNS путём сравнения ответов внутренних и внешних резолверов |
| `dns_ttl_analysis` | Анализ значений DNS TTL по всем типам записей для домена |

</details>

<details>
<summary><h3>:shield: Валидация DNSSEC (8)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `dnssec_validate` | Полная валидация цепочки доверия DNSSEC от корня через TLD до домена |
| `dnssec_check_ds` | Проверка DS (Delegation Signer) записей для домена |
| `dnssec_check_dnskey` | Перечисление всех DNSKEY-записей для домена |
| `dnssec_check_rrsig` | Проверка RRSIG (Resource Record Signature) записей и сроков истечения |
| `dnssec_check_nsec` | Проверка NSEC/NSEC3 записей для домена |
| `dnssec_algorithm_audit` | Инвентаризация всех DNSSEC-алгоритмов, используемых в DS, DNSKEY и RRSIG записях |
| `dnssec_key_rollover` | Проверка индикаторов ротации ключей DNSSEC |
| `dnssec_full_audit` | Комплексный аудит DNSSEC: все 7 проверок объединены в единый отчёт |

</details>

<details>
<summary><h3>:email: Безопасность почты (9)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `email_check_spf` | Проверка SPF (Sender Policy Framework) записи с анализом механизмов |
| `email_check_dkim` | Проверка DKIM-записей путём опроса распространённых селекторов (google, selector1, dkim и т.д.) |
| `email_check_dmarc` | Проверка DMARC-записи с анализом политики и конфигурации отчётности |
| `email_check_bimi` | Проверка BIMI (Brand Indicators for Message Identification) записи |
| `email_check_mta_sts` | Проверка конфигурации MTA-STS (Mail Transfer Agent Strict Transport Security) |
| `email_check_dane` | Проверка DANE/TLSA записей для MX-хостов домена |
| `email_check_ptr` | Проверка PTR и FCrDNS (Forward-Confirmed reverse DNS) для MX-хостов |
| `email_spoofability_score` | Расчёт оценки подделываемости почты (0-100) на основе SPF, DKIM, DMARC |
| `email_full_audit` | Комплексный аудит безопасности электронной почты по всем протоколам |

</details>

<details>
<summary><h3>:warning: Перехват и захват (9)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `hijack_dangling_cname` | Обнаружение висячих CNAME-записей, позволяющих захват поддоменов |
| `hijack_dangling_ns` | Обнаружение висячих NS-записей, позволяющих полный захват домена |
| `hijack_dangling_mx` | Обнаружение висячих MX-записей, позволяющих перехват электронной почты |
| `hijack_ns_delegation` | Обход цепочки DNS-делегирования и проверка консистентности |
| `hijack_dns_rebinding` | Обнаружение кандидатов для DNS rebinding через смену IP в сочетании с низким TTL |
| `hijack_registrar_security` | Проверка состояния безопасности регистратора домена через RDAP |
| `hijack_change_monitor` | Мониторинг изменений DNS-записей путём сравнения с сохранённым базовым состоянием |
| `hijack_subdomain_takeover` | Полное сканирование захвата поддоменов с использованием журналов CT и разрешения CNAME |
| `hijack_bgp_impact` | Оценка влияния перехвата домена на уровне BGP через Team Cymru ASN lookup |

</details>

<details>
<summary><h3>:hole: Обнаружение DNS-туннелирования (7)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `tunnel_entropy_analysis` | Расчёт энтропии Шеннона для каждой метки поддомена для обнаружения туннелирования |
| `tunnel_query_length` | Измерение длины меток поддоменов и общей длины запросов для обнаружения аномалий |
| `tunnel_txt_payload` | Обнаружение закодированных полезных нагрузок в TXT-записях: base64, hex, бинарные маркеры |
| `tunnel_record_anomaly` | Анализ запросов на паттерны злоупотребления типами записей, используемые при туннелировании |
| `tunnel_tool_signatures` | Сопоставление шаблонов с известными инструментами: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Обнаружение скрытых каналов через анализ тайминга маячковых сигналов и паттернов меток |
| `tunnel_full_scan` | Все 6 проверок туннелирования объединены с общей оценкой вероятности (0-100) |

</details>

<details>
<summary><h3>:lock: Прозрачность сертификатов (7)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `ct_search` | Поиск в журналах CT через crt.sh сертификатов, выпущенных для домена |
| `ct_wildcard_audit` | Аудит журналов CT на наличие wildcard-сертификатов |
| `ct_unauthorized_detect` | Обнаружение неавторизованных сертификатов путём перекрёстной проверки журналов CT с CAA-записями |
| `ct_monitor` | Мониторинг журналов CT на недавно выпущенные сертификаты за N дней |
| `ct_check_caa` | Проверка CAA (Certification Authority Authorization) DNS-записей |
| `ct_cert_inventory` | Построение полного реестра сертификатов из журналов CT |
| `ct_expiry_monitor` | Поиск сертификатов, истекающих в течение N дней |

</details>

<details>
<summary><h3>:globe_with_meridians: Доменная разведка (10)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `domain_whois` | Запрос RDAP для получения WHOIS-информации о домене |
| `domain_age` | Определение возраста домена по дате создания в RDAP |
| `domain_history` | Получение истории событий домена из RDAP |
| `domain_expiry_risk` | Оценка риска истечения домена через RDAP |
| `domain_parked_detect` | Обнаружение припаркованных доменов и страниц продажи |
| `domain_dga_detect` | Анализ доменов на характеристики DGA (Domain Generation Algorithm) |
| `domain_newly_registered` | Поиск недавно выпущенных сертификатов в журналах CT для обнаружения новых доменов |
| `domain_reputation` | Мультисервисная проверка репутации домена |
| `domain_hosting_info` | Получение деталей хостинг-инфраструктуры для домена |
| `domain_related` | Поиск связанных доменов через общие NS, MX, IP и совпадения в CT |

</details>

<details>
<summary><h3>:dart: Тайпсквоттинг и защита бренда (8)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `typo_homoglyph` | Генерация визуально похожих вариантов домена (o/0, l/1, rn/m, кириллические двойники) |
| `typo_bitsquat` | Генерация всех вариантов с одноразрядной инверсией для каждого символа домена |
| `typo_tld_variation` | Тестирование распространённых путаниц TLD (.com/.co/.cm/.om/.net и т.д.) |
| `typo_combosquat` | Генерация комбинаций бренд+ключевое слово (login-, secure-, my-, -app и т.д.) |
| `typo_soundsquat` | Генерация фонетически похожих вариантов с использованием звуковых замен |
| `typo_idn_homograph` | Генерация IDN-гомографных вариантов с использованием кириллических, греческих, армянских символов |
| `typo_keyboard_proximity` | Генерация опечаток клавиатурной близости QWERTY: соседние клавиши, пропуски, удвоения, перестановки |
| `typo_full_scan` | Все 7 техник тайпсквоттинга объединены с опциональной проверкой регистрации |

</details>

<details>
<summary><h3>:no_entry: Чёрные списки и репутация (6)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `bl_check_dnsbl` | Проверка IP по множеству DNS-чёрных списков (DNSBL/RBL) |
| `bl_check_surbl` | Проверка домена по доменным чёрным спискам (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Проверка домена на фишинговые индикаторы через чёрные списки и возраст домена |
| `bl_check_malware` | Проверка домена по чёрным спискам вредоносного ПО (abuse.ch и др.) |
| `bl_fast_flux_detect` | Обнаружение fast-flux DNS-поведения через множественные замеры разрешения |
| `bl_domain_score` | Агрегированная оценка риска домена (0-100) по DNSBL, возрасту, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Безопасность инфраструктуры (9)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `infra_open_resolver` | Проверка, является ли сервер имён открытым резолвером, принимающим внешние рекурсивные запросы |
| `infra_amplification` | Измерение коэффициента DNS-усиления сервера имён |
| `infra_rate_limiting` | Тестирование ограничения частоты ответов (RRL) на сервере имён |
| `infra_software_cve` | Идентификация ПО DNS-сервера через CHAOS version.bind |
| `infra_edns_compliance` | Тестирование соответствия EDNS0 сервера имён |
| `infra_tcp_fallback` | Тестирование поддержки TCP fallback для больших ответов |
| `infra_dns_cookie` | Тестирование поддержки DNS Cookie (RFC 7873) |
| `infra_axfr_protection` | Тестирование защиты от передачи зоны (AXFR) |
| `infra_ns_diversity` | Анализ разнообразия серверов имён (количество, распределение ASN, подсети /24) |

</details>

<details>
<summary><h3>:detective: Приватность DNS (6)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `privacy_doh_test` | Тестирование подключения и ответа DNS-over-HTTPS (DoH) эндпоинта |
| `privacy_dot_test` | Тестирование подключения и безопасности DNS-over-TLS (DoT) эндпоинта |
| `privacy_doq_test` | Тестирование поддержки DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | Тестирование утечки EDNS Client Subnet (ECS) на резолвере |
| `privacy_resolver_audit` | Комплексный аудит приватности DNS-резолвера |
| `privacy_leak_test` | Тест на утечку DNS: определение, какие резолверы фактически использует ваша система |

</details>

<details>
<summary><h3>:biohazard: Пассивный DNS и разведка угроз (7)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `threat_passive_dns` | Запрос пассивных DNS-данных для домена |
| `threat_cohosting` | Анализ совместного хостинга доменов через обратный DNS и журналы CT |
| `threat_ip_to_domains` | Разрешение IP во все известные домены через PTR-записи и поиск в журналах CT |
| `threat_malicious_feed` | Проверка домена по бесплатным каналам разведки угроз (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Анализ доменов на индикаторы C2: DGA-оценка, fast-flux, низкий TTL, DNSBL |
| `threat_actor_infra` | Картирование инфраструктуры домена: NS, MX, IP, ASN (Team Cymru), регистратор (RDAP) |
| `threat_sinkhole_check` | Проверка, разрешается ли домен в известные sinkhole-операторы (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Соответствие и отчётность (5)</h3></summary>

| Инструмент | Описание |
|------------|----------|
| `report_rfc_compliance` | Проверка соответствия RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | Проверки в стиле CIS DNS Benchmark: DNSSEC, аутентификация почты, разнообразие NS, передача зоны, скрытие версии |
| `report_full_audit` | Комплексный аудит по всем категориям с оценками критичности |
| `report_generate` | Полный аудит с выводом в формате JSON, Markdown или SARIF |
| `report_compare` | Сравнение текущего аудита с предыдущим базовым состоянием для обнаружения отклонений |

</details>

---

## Конфигурация

### Переменные окружения

Все переменные окружения **необязательны**. Основной функционал (103 инструмента) работает полностью через локальные DNS-запросы без каких-либо внешних API-вызовов.

```bash
# Необязательно: Пользовательский DNS-резолвер (по умолчанию: системный резолвер)
export DNS_RESOLVER=8.8.8.8

# Необязательно: SecurityTrails API для обогащённых пассивных DNS-данных
export SECURITYTRAILS_API_KEY=your-key

# Необязательно: VirusTotal API для обогащения репутации домена
export VIRUSTOTAL_API_KEY=your-key

# Необязательно: Google Safe Browsing API для проверки фишинговых/вредоносных URL
export SAFEBROWSING_API_KEY=your-key
```

| Переменная | Обязательна | Что включает |
|------------|-------------|--------------|
| `DNS_RESOLVER` | Нет | Переопределение системного DNS-резолвера для всех запросов |
| `SECURITYTRAILS_API_KEY` | Нет | Обогащённые пассивные DNS-данные и доменная разведка |
| `VIRUSTOTAL_API_KEY` | Нет | Оценка репутации домена через VirusTotal |
| `SAFEBROWSING_API_KEY` | Нет | Проверки Google Safe Browsing для фишинговых/вредоносных доменов |

**Без каких-либо API-ключей** все 103 инструмента работают через локальные DNS-запросы, публичные DNS-резолверы, RDAP, crt.sh (Certificate Transparency) и DNS-чёрные списки. API-ключи лишь добавляют опциональное обогащение от сторонних сервисов разведки угроз.

---

## Использование CLI

```bash
# Показать справку
npx dns-security-mcp --help

# Список всех 103 инструментов с описаниями
npx dns-security-mcp --list

# Запуск любого инструмента напрямую из командной строки
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# С использованием Bun (быстрее запуск)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# С пользовательским DNS-резолвером
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Архитектура

```
src/
  index.ts                # Точка входа CLI (--help, --list, --tool, stdio-сервер)
  protocol/
    mcp-server.ts         # Настройка MCP-сервера (stdio-транспорт)
    tools.ts              # Реестр инструментов — все 103 инструмента собраны здесь
  types/
    index.ts              # Общие типы (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Общий DNS-клиент для запросов (UDP/TCP, dns-packet)
    rate-limiter.ts       # Ограничитель частоты для каждого провайдера
    cache.ts              # TTL-кэш для DNS-ответов
  dns/                    # Инструменты DNS-разведки (12)
  dnssec/                 # Инструменты валидации DNSSEC (8)
  email/                  # Инструменты безопасности почты (9)
  hijack/                 # Инструменты перехвата и захвата (9)
  tunnel/                 # Инструменты обнаружения DNS-туннелирования (7)
  ct/                     # Инструменты прозрачности сертификатов (7)
  domain/                 # Инструменты доменной разведки (10)
  typo/                   # Инструменты тайпсквоттинга и защиты бренда (8)
  blocklist/              # Инструменты чёрных списков и репутации (6)
  infra/                  # Инструменты безопасности инфраструктуры (9)
  privacy/                # Инструменты приватности DNS (6)
  threat/                 # Инструменты пассивного DNS и разведки угроз (7)
  report/                 # Инструменты соответствия и отчётности (5)
  data/                   # Статические данные (селекторы DKIM, списки DNSBL, сигнатуры инструментов)
```

**Проектные решения:**

- **3 зависимости, ничего лишнего** &mdash; `@modelcontextprotocol/sdk` для протокола MCP, `zod` для валидации входных данных, `dns-packet` для формирования сырых DNS-пакетов. Никакого раздутого дерева зависимостей. Никаких нативных модулей. Никаких привязок к C.
- **100% локальное ядро** &mdash; Каждый инструмент работает через прямые DNS-запросы с использованием `dgram` (UDP) и `net` (TCP) сокетов с `dns-packet` для кодирования/декодирования проводного формата. Для основного функционала не требуются внешние API-вызовы.
- **13 провайдеров, 1 сервер** &mdash; Каждая категория безопасности является независимым модулем. ИИ-агент выбирает инструменты на основе контекста расследования.
- **Сырой доступ к DNS** &mdash; В отличие от инструментов, построенных на `dns.resolve()`, dns-security-mcp формирует сырые DNS-пакеты. Это позволяет запрашивать DNSSEC-записи (DS, DNSKEY, RRSIG, NSEC), CHAOS-класс запросов (version.bind), нерекурсивные запросы (подглядывание кэша), попытки AXFR (передача зоны) и опции EDNS &mdash; ничего из этого невозможно со встроенным DNS-модулем Node.
- **TTL-кэширование** &mdash; DNS-ответы кэшируются с учётом TTL записей. Запросы к журналам CT кэшируются на 15 минут. Ответы RDAP кэшируются на 10 минут. Предотвращение избыточных запросов при мультиинструментальных рабочих процессах.
- **Мягкая деградация** &mdash; Отсутствие API-ключей никогда не приводит к сбою сервера. Опциональные инструменты обогащения возвращают понятные сообщения: "Set SECURITYTRAILS_API_KEY for enriched passive DNS data."
- **Множество форматов вывода** &mdash; Отчёты могут быть сгенерированы в формате JSON (машиночитаемый), Markdown (человекочитаемый) или SARIF (интеграция с IDE/CI).

---

## Часть пакета безопасности MCP

| Проект | Область | Инструменты |
|--------|---------|-------------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Тестирование безопасности через браузер | 39 инструментов |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Безопасность облака (AWS/Azure/GCP) | 38 инструментов |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | Безопасность GitHub | 39 инструментов |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Разведка уязвимостей | 23 инструмента |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT и разведка | 37 инструментов |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Даркнет и разведка угроз | 66 инструментов |
| **dns-security-mcp** | **DNS-разведка безопасности** | **103 инструмента** |

---

## Участие в разработке

Мы приветствуем участие. Ознакомьтесь с [CONTRIBUTING.md](../CONTRIBUTING.md) для получения руководства.

---

<p align="center">
<b>Только для авторизованного тестирования и оценки безопасности.</b><br>
Всегда убедитесь, что у вас есть соответствующее разрешение перед проведением тестирования DNS-безопасности любой цели.
</p>

<p align="center">
  <a href="../LICENSE">Лицензия MIT</a> &bull; Создано <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

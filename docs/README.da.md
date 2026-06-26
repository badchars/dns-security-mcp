<p align="center">
  <a href="../README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <a href="README.it.md">Italiano</a> |
  <strong>Dansk</strong> |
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

<h3 align="center">Det mest omfattende DNS-sikkerhedsv&aelig;rkt&oslash;jssæt til AI-agenter.</h3>

<p align="center">
  DNSSEC-validering, subdomain-overtagelsesdetektion, DNS-tunnelinganalyse, typosquatting, e-mailsikkerhedsrevision, certifikatgennemsigtighedsoverv&aring;gning, blokeringslistekontrol, infrastrukturhærdning &mdash; samlet i &eacute;n enkelt MCP-server.<br>
  <b>103 v&aelig;rkt&oslash;jer. 13 kategorier. 3 afhængigheder. 100 % lokalt.</b> Ingen eksterne API-kald kr&aelig;ves til kernefunktionalitet.
</p>

<br>

<p align="center">
  <a href="#problemet">Problemet</a> &bull;
  <a href="#hvad-g%C3%B8r-den-anderledes">Hvad g&oslash;r den anderledes</a> &bull;
  <a href="#hurtig-start">Hurtig start</a> &bull;
  <a href="#hvad-ai-agenten-kan-g%C3%B8re">Hvad AI-agenten kan g&oslash;re</a> &bull;
  <a href="#v%C3%A6rkt%C3%B8jsreference-103-v%C3%A6rkt%C3%B8jer">V&aelig;rkt&oslash;jer (103)</a> &bull;
  <a href="#konfiguration">Konfiguration</a> &bull;
  <a href="#cli-brug">CLI-brug</a> &bull;
  <a href="#arkitektur">Arkitektur</a> &bull;
  <a href="../CONTRIBUTING.md">Bidrag</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Licens"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 v&aelig;rkt&oslash;jer">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 afhængigheder">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API-n&oslash;gler valgfrie">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp demo" width="800">
</p>

---

## Problemet

DNS er fundamentet for enhver internettjeneste, og det er den mest oversete angrebsflade. Fejlkonfigureret DNSSEC, hængende CNAME-poster, manglende SPF/DKIM/DMARC, DNS-tunneling, typosquatting-domæner, udl&oslash;bende certifikater, &aring;bne resolvere &mdash; angrebsvektorerne er overalt, men v&aelig;rkt&oslash;jerne til at opdage dem er spredt over adskillige specialiserede v&aelig;rkt&oslash;jer, hver med sin egen syntaks, sit eget outputformat og sin egen indlæringskurve.

```
Traditionel DNS-sikkerhedsarbejdsgang:
  tjek DNS-poster                 ->  dig / nslookup (manuel parsing)
  valider DNSSEC                  ->  dnsviz.net web-UI + delv CLI
  revider e-mailsikkerhed         ->  mxtoolbox.com + dmarcian.com (2 web-UI'er)
  opdag subdomain-overtagelse     ->  subjack / nuclei + manuel CNAME-gennemgang
  find DNS-tunneling              ->  Wireshark pcap + tilpassede scripts
  overv&aring;g certifikater              ->  crt.sh web-UI + certspotter
  tjek typosquatting              ->  dnstwist CLI + manuel gennemgang
  skan blokeringslister           ->  multirbl.valli.org + spamhaus-opslag
  test infrastruktur              ->  flere CLI-v&aelig;rkt&oslash;jer + web-tjekkere
  generer compliance-rapport      ->  kopiér-indsæt det hele i et dokument
  ─────────────────────────────────
  I alt: 8+ v&aelig;rkt&oslash;jer, 5+ web-UI'er, timer med manuel korrelation
```

**dns-security-mcp** giver din AI-agent 103 v&aelig;rkt&oslash;jer p&aring; tv&aelig;rs af 13 kategorier via [Model Context Protocol](https://modelcontextprotocol.io). Agenten udf&oslash;rer DNS-rekognoscering, validerer DNSSEC-kæder, reviderer e-mailgodkendelse, opdager kapring, identificerer tunneling, overv&aring;ger certifikater, fanger typosquatting, tjekker blokeringslister, hærder infrastruktur og genererer compliance-rapporter &mdash; alt i &eacute;n enkelt samtale, alt fra lokale DNS-foresp&oslash;rgsler.

```
Med dns-security-mcp:
  Dig: "K&oslash;r en fuld sikkerhedsrevision p&aring; example.com"

  Agent: -> dns_lookup: 14 posttyper opsl&aring;et, 3 navneservere fundet
         -> dnssec_full_audit: DNSSEC signeret, kæde gyldig, RRSIG udl&oslash;ber om 12 dage
         -> email_full_audit: SPF til stede (strikt), DKIM fundet (3 selektorer),
            DMARC p=reject — fremragende e-mailsikkerhed
         -> hijack_subdomain_takeover: 2 hængende CNAME'er opdaget (staging, old-api)
         -> ct_unauthorized_detect: 1 certifikat fra uautoriseret CA fundet
         -> bl_domain_score: Risikoscore 15/100 — rent
         -> infra_ns_diversity: 4 NS p&aring; tv&aelig;rs af 3 ASN'er — god diversitet
         -> report_generate: Fuld SARIF-rapport genereret

         "example.com har en stærk DNS- og e-mailsikkerhedsposition.
          To kritiske fund: staging.example.com og old-api.example.com
          har hængende CNAME-poster der peger p&aring; nedlagte tjenester —
          umiddelbar risiko for subdomain-overtagelse. Et certifikat fra en
          ikke-autoriseret CA (Let's Debug) blev fundet i CT-logfiler. DNSSEC
          RRSIG udl&oslash;ber om 12 dage — planlæg n&oslash;glerotation."
```

---

## Hvad g&oslash;r den anderledes

De fleste DNS-v&aelig;rkt&oslash;jer giver dig r&aring; poster. dns-security-mcp giver din AI-agent evnen til at **r&aelig;sonnere p&aring; tv&aelig;rs af hele DNS-angrebsfladen samtidigt**.

<table>
<thead>
<tr>
<th></th>
<th>Traditionel tilgang</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Gr&aelig;nseflade</b></td>
<td>8+ CLI-v&aelig;rkt&oslash;jer, 5+ web-UI'er, manuel parsing</td>
<td>MCP &mdash; AI-agent kalder v&aelig;rkt&oslash;jer samtalebaseret</td>
</tr>
<tr>
<td><b>D&aelig;kning</b></td>
<td>&Eacute;n kategori ad gangen</td>
<td>13 kategorier, 103 v&aelig;rkt&oslash;jer foresp&oslash;rges parallelt</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net til visualisering, delv til validering</td>
<td>Agent validerer fuld tillidskæde, tjekker DS/DNSKEY/RRSIG/NSEC, reviderer algoritmer, opdager n&oslash;glerotation</td>
</tr>
<tr>
<td><b>E-mailsikkerhed</b></td>
<td>mxtoolbox + dmarcian + manuelle tjek</td>
<td>Agent tjekker SPF + DKIM (12 selektorer) + DMARC + BIMI + MTA-STS + DANE + PTR + spoofability-score</td>
</tr>
<tr>
<td><b>Kapring</b></td>
<td>subjack til CNAME'er, manuel NS/MX-gennemgang</td>
<td>Agent tjekker hængende CNAME + NS + MX, delegeringskæde, DNS-rebinding, registrar-sikkerhed, BGP-p&aring;virkning</td>
</tr>
<tr>
<td><b>Tunneling</b></td>
<td>Wireshark + tilpassede scripts</td>
<td>Agent k&oslash;rer entropianalyse, længdetjek, TXT-payloaddetektion, v&aelig;rkt&oslash;jssignaturer (iodine, dnscat2, Cobalt Strike), skjult kanal-timinganalyse</td>
</tr>
<tr>
<td><b>API-n&oslash;gler</b></td>
<td>Diverse, ofte p&aring;kr&aelig;vet</td>
<td>100 % lokal kerne &mdash; API-n&oslash;gler valgfrie kun til berigelse</td>
</tr>
<tr>
<td><b>Afhængigheder</b></td>
<td>Masser af v&aelig;rkt&oslash;jer at installere</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 afhængigheder, nul konfiguration</td>
</tr>
<tr>
<td><b>Output</b></td>
<td>R&aring; tekst, manuel korrelation</td>
<td>JSON-, Markdown- eller SARIF-rapporter &mdash; AI korrelerer fund automatisk</td>
</tr>
</tbody>
</table>

---

## Hurtig start

### Mulighed 1: npx (ingen installation)

```bash
npx dns-security-mcp
```

Alle 103 v&aelig;rkt&oslash;jer virker med det samme. Ingen API-n&oslash;gler kr&aelig;ves til kernefunktionalitet &mdash; alt k&oslash;rer via lokale DNS-foresp&oslash;rgsler.

### Mulighed 2: bunx (hurtigere)

```bash
bunx dns-security-mcp
```

### Mulighed 3: Klon

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Forbind til din AI-agent

<details open>
<summary><b>Claude Code</b></summary>

```bash
# Med npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# Med lokal klon
claude mcp add dns-security-mcp -- bun run /sti/til/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Tilf&oslash;j til `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "dns-security": {
      "command": "npx",
      "args": ["-y", "dns-security-mcp"],
      "env": {
        "SECURITYTRAILS_API_KEY": "valgfri",
        "VIRUSTOTAL_API_KEY": "valgfri",
        "SAFEBROWSING_API_KEY": "valgfri",
        "DNS_RESOLVER": "valgfri"
      }
    }
  }
}
```

</details>

<details>
<summary><b>Cursor / Windsurf / andre MCP-klienter</b></summary>

Samme JSON-konfigurationsformat. Peg kommandoen mod `npx dns-security-mcp` eller din lokale installationssti.

</details>

### Begynd at foresp&oslash;rge

```
Dig: "Tjek om example.com har nogen DNS-sikkerhedsproblemer"
```

Det er det hele. Agenten k&oslash;rer rekognoscering, validerer DNSSEC, tjekker e-mailsikkerhed, scanner for kapringsrisici og mere &mdash; automatisk.

---

## Hvad AI-agenten kan g&oslash;re

### Fuld sikkerhedsrevision

```
Dig: "K&oslash;r en omfattende DNS-sikkerhedsrevision p&aring; target.com"

Agent: -> report_full_audit {domain: "target.com"}
       -> "Komplet DNS-sikkerhedsrevision for target.com:
          KRITISK: 2 hængende CNAME'er (risiko for subdomain-overtagelse)
          H&Oslash;J: DNSSEC ikke aktiveret — s&aring;rbar over for cache-forgiftning
          H&Oslash;J: DMARC-politik er 'none' — e-mailspoofing muligt
          MIDDEL: MTA-STS ikke konfigureret
          LAV: 2 NS-servere i samme /24-subnet
          Score: 42/100 — betydelige forbedringer n&oslash;dvendige.
          Fuld SARIF-rapport genereret med 8 fund."
```

### Vurdering af e-mail-spoofing

```
Dig: "Kan nogen forfalske e-mails fra vores domæne bigcorp.com?"

Agent: -> email_spoofability_score {domain: "bigcorp.com"}
       -> email_check_spf {domain: "bigcorp.com"}
       -> email_check_dmarc {domain: "bigcorp.com"}
       -> email_check_dkim {domain: "bigcorp.com"}
       -> "Spoofability-score: 72/100 (H&Oslash;J RISIKO)
          SPF: Til stede men bruger ~all (softfail) i stedet for -all
          DKIM: Kun 1 selektor fundet (google), mangler andre
          DMARC: Politik er p=none uden rua-rapportering
          Anbefaling: Ændr SPF til -all, sæt DMARC p=reject,
          tilf&oslash;j DKIM for alle afsendende tjenester."
```

### Jagt p&aring; subdomain-overtagelse

```
Dig: "Tjek alle subdomæner af startup.io for overtagelsesrisiko"

Agent: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
       -> hijack_dangling_cname {domain: "startup.io"}
       -> hijack_dangling_ns {domain: "startup.io"}
       -> hijack_dangling_mx {domain: "startup.io"}
       -> "Fandt 4 subdomæner i farezonen:
          KRITISK: docs.startup.io -> CNAME til ReadTheDocs (ugjort krav)
          KRITISK: staging.startup.io -> CNAME til Heroku (app slettet)
          H&Oslash;J: old-blog.startup.io -> CNAME til Ghost.io (udl&oslash;bet)
          MIDDEL: mail2.startup.io -> MX peger p&aring; nedlagt server
          Alle 4 kan overtages af en angriber. Omg&aring;ende handling kr&aelig;ves."
```

### DNS-tunnelingdetektion

```
Dig: "Analysér disse DNS-foresp&oslash;rgsler for tunneling: [liste over mistænkelige foresp&oslash;rgsler]"

Agent: -> tunnel_full_scan {queries: [...], timestamps: [...]}
       -> "Tunnelingssandsynlighed: 94/100 (MEGET H&Oslash;J)
          Entropi: 4,8 bits/tegn gennemsnit (normalt er <3,5)
          Foresp&oslash;rgselslængde: 180+ tegn gennemsnit (normalt er <50)
          V&aelig;rkt&oslash;jssignatur: Matcher iodine-kodningsmønster
          Skjult kanal: Beaconing detekteret med 30s intervaller
          TXT-payloads: Base64-kodet data i svar
          Konklusion: Aktiv DNS-tunnel, sandsynligvis iodine-baseret C2."
```

### Typosquatting-detektion

```
Dig: "Find typosquatting-domæner der m&aring;lretter mybank.com"

Agent: -> typo_full_scan {domain: "mybank.com", check_registered: true}
       -> "Genererede 847 typosquat-varianter p&aring; tv&aelig;rs af 7 teknikker.
          42 er registrerede og aktive:
          - myb4nk.com (homoglyf) -> opl&oslash;ser til 185.x.x.x (mistænkeligt)
          - mybank.co (TLD-variation) -> parkeret side
          - my-bank.com (combosquat) -> phishing-side detekteret
          - myban&#1082;.com (IDN/kyrillisk '&#1082;') -> omdirigering til credential-h&oslash;ster
          H&Oslash;J RISIKO: 4 domæner serverer aktivt phishing-indhold.
          Anbefaler takedown-anmodninger for myban&#1082;.com og my-bank.com."
```

### Certifikatgennemsigtighedsoverv&aring;gning

```
Dig: "Overv&aring;g certifikater udstedt for vores domæne de seneste 7 dage"

Agent: -> ct_monitor {domain: "company.com", days: 7}
       -> ct_unauthorized_detect {domain: "company.com"}
       -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
       -> "Certifikataktivitet for company.com (seneste 7 dage):
          3 nye certifikater udstedt:
          - *.company.com af Let's Encrypt (forventet)
          - api.company.com af DigiCert (forventet)
          - company.com af GoGetSSL (UAUTORISERET — ikke i CAA)
          Udl&oslash;ber snart: 2 certifikater udl&oslash;ber inden for 30 dage.
          Handling: Unders&oslash;g GoGetSSL-certifikatet — din CAA-post
          tillader kun Let's Encrypt og DigiCert."
```

---

## V&aelig;rkt&oslash;jsreference (103 v&aelig;rkt&oslash;jer)

### Kategorioversigt

| Kategori | V&aelig;rkt&oslash;jer | Beskrivelse |
|----------|-------|-------------|
| :mag: [DNS-rekognoscering](#-dns-rekognoscering-12) | 12 | Postopslag, zoneoverf&oslash;rsel, cache-snooping, NSEC-walking, propagering, split-horizon |
| :shield: [DNSSEC-validering](#-dnssec-validering-8) | 8 | Tillidskæde, DS/DNSKEY/RRSIG/NSEC-tjek, algoritmerevision, n&oslash;glerotation |
| :email: [E-mailsikkerhed](#-e-mailsikkerhed-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, spoofability-scoring |
| :warning: [Kapring & overtagelse](#-kapring--overtagelse-9) | 9 | Hængende CNAME/NS/MX, delegeringskæde, DNS-rebinding, registrar-sikkerhed, BGP-p&aring;virkning |
| :hole: [DNS-tunnelingdetektion](#-dns-tunnelingdetektion-7) | 7 | Entropianalyse, længdetjek, TXT-payloads, v&aelig;rkt&oslash;jssignaturer, skjulte kanaler |
| :lock: [Certifikatgennemsigtighed](#-certifikatgennemsigtighed-7) | 7 | CT-logsøgning, wildcard-revision, uautoriseret CA-detektion, udl&oslash;bsoverv&aring;gning |
| :globe_with_meridians: [Domæneintelligens](#-domæneintelligens-10) | 10 | WHOIS/RDAP, domænealder, historik, DGA-detektion, omd&oslash;mme, hostinginfo |
| :dart: [Typosquatting & brandbeskyttelse](#-typosquatting--brandbeskyttelse-8) | 8 | Homoglyf, bitsquat, TLD-variation, combosquat, soundsquat, IDN-homograf, tastaturproximitet |
| :no_entry: [Blokeringsliste & omd&oslash;mme](#-blokeringsliste--omdømme-6) | 6 | DNSBL/RBL, SURBL, phishing-lister, malware-lister, fast-flux-detektion, risikoscoring |
| :gear: [Infrastruktursikkerhed](#-infrastruktursikkerhed-9) | 9 | &Aring;ben resolver, forstærkning, ratebegr&aelig;nsning, software-CVE, EDNS, TCP-fallback, DNS-cookies |
| :detective: [DNS-privatliv](#-dns-privatliv-6) | 6 | DoH-, DoT-, DoQ-test, ECS-l&aelig;kagedetektion, resolver-revision, DNS-l&aelig;kagetest |
| :biohazard: [Passiv DNS & trusselsintelligens](#-passiv-dns--trusselsintelligens-7) | 7 | Passiv DNS, co-hosting, IP-til-domæner, ondsindede feeds, C2-detektion, sinkhole-tjek |
| :page_facing_up: [Compliance & rapportering](#-compliance--rapportering-5) | 5 | RFC-compliance, CIS-benchmarks, fuld revision, SARIF/Markdown/JSON-rapporter, baseline-sammenligning |

---

<details open>
<summary><h3>:mag: DNS-rekognoscering (12)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `dns_lookup` | Opl&oslash;s alle DNS-posttyper for et domæne parallelt |
| `dns_reverse` | Udf&oslash;r PTR (omvendt DNS) opslag med Forward Confirmed rDNS (FCrDNS) validering |
| `dns_zone_transfer` | Fors&oslash;g AXFR (fuld zoneoverf&oslash;rsel) mod et domænes navneserver via TCP |
| `dns_subdomain_enum` | Optæl subdomæner ved hj&aelig;lp af passive CT (Certificate Transparency) logopslag via crt.sh |
| `dns_cache_snoop` | Udf&oslash;r DNS-cache-snooping ved at sende ikke-rekursiv foresp&oslash;rgsel (RD=0) til en navneserver |
| `dns_nsec_walk` | Fors&oslash;g DNSSEC NSEC-zonevandring for at optælle domænenavne i en signeret zone |
| `dns_wildcard_detect` | Detekt&eacute;r wildcard DNS-konfigurationer ved at opl&oslash;se tilfældige ikke-eksisterende subdomæner |
| `dns_server_fingerprint` | Fingeraftryk en DNS-server ved at foresp&oslash;rge CHAOS-klasse TXT-poster (version.bind) |
| `dns_recursive_check` | Test om en navneserver er en &aring;ben rekursiv resolver (RD=1 for eksternt domæne) |
| `dns_propagation` | Tjek DNS-propagering ved at foresp&oslash;rge 20+ globalt distribuerede offentlige resolvere |
| `dns_split_horizon` | Detekt&eacute;r split-horizon (split-brain) DNS ved at sammenligne interne vs. eksterne resolver-svar |
| `dns_ttl_analysis` | Analysér DNS TTL-v&aelig;rdier p&aring; tv&aelig;rs af alle posttyper for et domæne |

</details>

<details>
<summary><h3>:shield: DNSSEC-validering (8)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `dnssec_validate` | Fuld DNSSEC tillidskædevalidering fra rod til TLD til domæne |
| `dnssec_check_ds` | Tjek DS (Delegation Signer) poster for et domæne |
| `dnssec_check_dnskey` | List alle DNSKEY-poster for et domæne |
| `dnssec_check_rrsig` | Tjek RRSIG (Resource Record Signature) poster og udl&oslash;b |
| `dnssec_check_nsec` | Tjek NSEC/NSEC3-poster for et domæne |
| `dnssec_algorithm_audit` | Inventar over alle DNSSEC-algoritmer brugt i DS-, DNSKEY- og RRSIG-poster |
| `dnssec_key_rollover` | Tjek for DNSSEC-n&oslash;glerotationsindikatorer |
| `dnssec_full_audit` | Omfattende DNSSEC-revision: alle 7 tjek kombineret med samlet rapport |

</details>

<details>
<summary><h3>:email: E-mailsikkerhed (9)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `email_check_spf` | Tjek SPF (Sender Policy Framework) post med mekanismeanalyse |
| `email_check_dkim` | Tjek DKIM-poster ved at pr&oslash;ve almindelige selektorer (google, selector1, dkim osv.) |
| `email_check_dmarc` | Tjek DMARC-post med politikanalyse og rapporteringskonfiguration |
| `email_check_bimi` | Tjek BIMI (Brand Indicators for Message Identification) post |
| `email_check_mta_sts` | Tjek MTA-STS (Mail Transfer Agent Strict Transport Security) konfiguration |
| `email_check_dane` | Tjek DANE/TLSA-poster for et domænes MX-v&aelig;rter |
| `email_check_ptr` | Tjek PTR og FCrDNS (Forward-Confirmed reverse DNS) for MX-v&aelig;rter |
| `email_spoofability_score` | Beregn e-mail-spoofability-score (0-100) baseret p&aring; SPF, DKIM, DMARC |
| `email_full_audit` | Omfattende e-mailsikkerhedsrevision p&aring; tv&aelig;rs af alle protokoller |

</details>

<details>
<summary><h3>:warning: Kapring & overtagelse (9)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `hijack_dangling_cname` | Detekt&eacute;r hængende CNAME-poster der kan muligg&oslash;re subdomain-overtagelse |
| `hijack_dangling_ns` | Detekt&eacute;r hængende NS-poster der kan muligg&oslash;re fuld domæneovertagelse |
| `hijack_dangling_mx` | Detekt&eacute;r hængende MX-poster der kan muligg&oslash;re e-mailkapring |
| `hijack_ns_delegation` | Gennemg&aring; DNS-delegeringskæden og verificér konsistens |
| `hijack_dns_rebinding` | Detekt&eacute;r DNS-rebinding-kandidater via IP-&aelig;ndringer kombineret med lav TTL |
| `hijack_registrar_security` | Tjek domæneregistrar-sikkerhedsposition via RDAP |
| `hijack_change_monitor` | Overv&aring;g DNS-post&aelig;ndringer ved at sammenligne med en gemt baseline |
| `hijack_subdomain_takeover` | Fuld subdomain-overtagelsesscanning ved hj&aelig;lp af CT-logfiler og CNAME-opl&oslash;sning |
| `hijack_bgp_impact` | Vurdér BGP-niveau-p&aring;virkning af domænekapring via Team Cymru ASN-opslag |

</details>

<details>
<summary><h3>:hole: DNS-tunnelingdetektion (7)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `tunnel_entropy_analysis` | Beregn Shannon-entropi per subdomain-label for at detektere tunneling |
| `tunnel_query_length` | M&aring;l subdomain-label og samlet foresp&oslash;rgselslængde for anomalidetektion |
| `tunnel_txt_payload` | Detekt&eacute;r kodede payloads i TXT-poster: base64, hex, binære mark&oslash;rer |
| `tunnel_record_anomaly` | Analysér foresp&oslash;rgsler for posttypemisbrugsmønstre brugt i tunneling |
| `tunnel_tool_signatures` | Match mønstre mod kendte v&aelig;rkt&oslash;jer: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Detekt&eacute;r skjulte kanaler gennem beaconing-timinganalyse og labelmønsteranalyse |
| `tunnel_full_scan` | Alle 6 tunneltjek kombineret med samlet sandsynlighedsscore (0-100) |

</details>

<details>
<summary><h3>:lock: Certifikatgennemsigtighed (7)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `ct_search` | S&oslash;g i CT-logfiler via crt.sh efter certifikater udstedt til et domæne |
| `ct_wildcard_audit` | Revider CT-logfiler for wildcard-certifikater |
| `ct_unauthorized_detect` | Detekt&eacute;r uautoriserede certifikater ved at krydsreferere CT-logfiler med CAA-poster |
| `ct_monitor` | Overv&aring;g CT-logfiler for nyligt udstedte certifikater inden for N dage |
| `ct_check_caa` | Tjek CAA (Certification Authority Authorization) DNS-poster |
| `ct_cert_inventory` | Opbyg et komplet certifikatinventar fra CT-logfiler |
| `ct_expiry_monitor` | Find certifikater der udl&oslash;ber inden for N dage |

</details>

<details>
<summary><h3>:globe_with_meridians: Domæneintelligens (10)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `domain_whois` | Foresp&oslash;rg RDAP for domæne-WHOIS-information |
| `domain_age` | Bestem domænealder via RDAP-oprettelsesdato |
| `domain_history` | Hent domænehændelseshistorik fra RDAP |
| `domain_expiry_risk` | Vurdér domæneudl&oslash;bsrisiko via RDAP |
| `domain_parked_detect` | Detekt&eacute;r om et domæne er en parkeret/til-salg-side |
| `domain_dga_detect` | Analysér domæner for DGA (Domain Generation Algorithm) karakteristika |
| `domain_newly_registered` | S&oslash;g CT-logfiler for nyligt udstedte certifikater for at opdage nye domæner |
| `domain_reputation` | Multi-kilde domæneomd&oslash;mmetjek |
| `domain_hosting_info` | F&aring; hostinginfrastrukturdetaljer for et domæne |
| `domain_related` | Find relaterede domæner gennem delt NS, MX, IP og CT-samforekomst |

</details>

<details>
<summary><h3>:dart: Typosquatting & brandbeskyttelse (8)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `typo_homoglyph` | Generer visuelt lignende domænevarianter (o/0, l/1, rn/m, kyrilliske lookalikes) |
| `typo_bitsquat` | Generer alle enkelt-bit-flip-varianter af hvert tegn i domænet |
| `typo_tld_variation` | Test almindelige TLD-forvekslinger (.com/.co/.cm/.om/.net osv.) |
| `typo_combosquat` | Generer brand+n&oslash;gleords-kombinationer (login-, secure-, my-, -app osv.) |
| `typo_soundsquat` | Generer fonetisk lignende varianter ved hj&aelig;lp af lydsubstitutioner |
| `typo_idn_homograph` | Generer IDN-homografvarianter ved hj&aelig;lp af kyrilliske, græske, armenske tegn |
| `typo_keyboard_proximity` | Generer QWERTY-tastaturproximitetstastefejl: nabotaster, udeladelser, fordobling, ombytninger |
| `typo_full_scan` | Alle 7 typosquatting-teknikker kombineret med valgfri registreringstjek |

</details>

<details>
<summary><h3>:no_entry: Blokeringsliste & omd&oslash;mme (6)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `bl_check_dnsbl` | Tjek en IP mod flere DNS-baserede blokeringslister (DNSBL/RBL) |
| `bl_check_surbl` | Tjek et domæne mod domænebaserede blokeringslister (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Tjek domæne for phishing-indikatorer via blokeringslister og domænealder |
| `bl_check_malware` | Tjek domæne mod malware-specifikke blokeringslister (abuse.ch osv.) |
| `bl_fast_flux_detect` | Detekt&eacute;r fast-flux DNS-adf&aelig;rd via flere tidsbestemte opl&oslash;sninger |
| `bl_domain_score` | Aggregeret domænerisikoscore (0-100) fra DNSBL, alder, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Infrastruktursikkerhed (9)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `infra_open_resolver` | Test om en navneserver er en &aring;ben resolver der accepterer eksterne rekursive foresp&oslash;rgsler |
| `infra_amplification` | M&aring;l DNS-forstærkningsfaktoren for en navneserver |
| `infra_rate_limiting` | Test Response Rate Limiting (RRL) p&aring; en navneserver |
| `infra_software_cve` | Fingeraftryk DNS-serversoftware via CHAOS version.bind |
| `infra_edns_compliance` | Test EDNS0-compliance for en navneserver |
| `infra_tcp_fallback` | Test TCP-fallback-underst&oslash;ttelse for store svar |
| `infra_dns_cookie` | Test DNS Cookie-underst&oslash;ttelse (RFC 7873) |
| `infra_axfr_protection` | Test zoneoverf&oslash;rsels- (AXFR) beskyttelse |
| `infra_ns_diversity` | Analysér navneserverdiversitet (antal, ASN-distribution, /24-subnets) |

</details>

<details>
<summary><h3>:detective: DNS-privatliv (6)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `privacy_doh_test` | Test DNS-over-HTTPS (DoH) endpoint-forbindelse og svar |
| `privacy_dot_test` | Test DNS-over-TLS (DoT) endpoint-forbindelse og sikkerhed |
| `privacy_doq_test` | Test DNS-over-QUIC (DoQ) underst&oslash;ttelse |
| `privacy_ecs_leak` | Test EDNS Client Subnet (ECS) l&aelig;kage p&aring; en resolver |
| `privacy_resolver_audit` | Omfattende privatlivsrevision af en DNS-resolver |
| `privacy_leak_test` | DNS-l&aelig;kagetest: bestem hvilke(n) resolver(e) dit system faktisk bruger |

</details>

<details>
<summary><h3>:biohazard: Passiv DNS & trusselsintelligens (7)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `threat_passive_dns` | Foresp&oslash;rg passive DNS-data for et domæne |
| `threat_cohosting` | Analysér domæne-co-hosting via omvendt DNS og CT-logfiler |
| `threat_ip_to_domains` | Opl&oslash;s IP til alle kendte domæner via PTR-poster og CT-logs&oslash;gninger |
| `threat_malicious_feed` | Tjek domæne mod gratis trusselsintelligensfeeds (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Analysér domæner for C2-indikatorer: DGA-score, fast-flux, lav TTL, DNSBL |
| `threat_actor_infra` | Kortlæg domæneinfrastruktur: NS, MX, IP, ASN (Team Cymru), registrar (RDAP) |
| `threat_sinkhole_check` | Tjek om et domæne opl&oslash;ser til kendte sinkhole-operat&oslash;rer (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Compliance & rapportering (5)</h3></summary>

| V&aelig;rkt&oslash;j | Beskrivelse |
|------|-------------|
| `report_rfc_compliance` | Test compliance med RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | CIS DNS Benchmark-lignende tjek: DNSSEC, e-mailgodkendelse, NS-diversitet, zoneoverf&oslash;rsel, versionsskjulning |
| `report_full_audit` | Omfattende revision p&aring; tv&aelig;rs af alle kategorier med alvorlighedsvurderinger |
| `report_generate` | Fuld revision med output i JSON-, Markdown- eller SARIF-format |
| `report_compare` | Sammenlign aktuel revision med en tidligere baseline for at opdage drift |

</details>

---

## Konfiguration

### Milj&oslash;variabler

Alle milj&oslash;variabler er **valgfrie**. Kernefunktionalitet (103 v&aelig;rkt&oslash;jer) fungerer helt via lokale DNS-foresp&oslash;rgsler uden eksterne API-kald.

```bash
# Valgfrit: Tilpasset DNS-resolver (standard: systemresolver)
export DNS_RESOLVER=8.8.8.8

# Valgfrit: SecurityTrails API til berigede passive DNS-data
export SECURITYTRAILS_API_KEY=your-key

# Valgfrit: VirusTotal API til domæneomd&oslash;mmeberigelse
export VIRUSTOTAL_API_KEY=your-key

# Valgfrit: Google Safe Browsing API til phishing/malware URL-tjek
export SAFEBROWSING_API_KEY=your-key
```

| Variabel | P&aring;kr&aelig;vet | Hvad den aktiverer |
|----------|----------|----------------|
| `DNS_RESOLVER` | Nej | Tilsidesæt system-DNS-resolveren for alle foresp&oslash;rgsler |
| `SECURITYTRAILS_API_KEY` | Nej | Berigede passive DNS- og domæneintelligendata |
| `VIRUSTOTAL_API_KEY` | Nej | Domæneomd&oslash;mmescoring via VirusTotal |
| `SAFEBROWSING_API_KEY` | Nej | Google Safe Browsing-tjek for phishing/malware-domæner |

**Uden nogen API-n&oslash;gler** fungerer alle 103 v&aelig;rkt&oslash;jer ved hj&aelig;lp af lokale DNS-foresp&oslash;rgsler, offentlige DNS-resolvere, RDAP, crt.sh (Certificate Transparency) og DNS-baserede blokeringslister. API-n&oslash;gler tilf&oslash;jer kun valgfri berigelse fra tredjeparts trusselsintelligenstjenester.

---

## CLI-brug

```bash
# Vis hjælp
npx dns-security-mcp --help

# List alle 103 v&aelig;rkt&oslash;jer med beskrivelser
npx dns-security-mcp --list

# K&oslash;r ethvert v&aelig;rkt&oslash;j direkte fra kommandolinjen
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Med Bun (hurtigere opstart)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Med tilpasset DNS-resolver
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Arkitektur

```
src/
  index.ts                # CLI-indgangspunkt (--help, --list, --tool, stdio-server)
  protocol/
    mcp-server.ts         # MCP-serveropsætning (stdio-transport)
    tools.ts              # V&aelig;rkt&oslash;jsregister — alle 103 v&aelig;rkt&oslash;jer samlet her
  types/
    index.ts              # Delte typer (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Delt DNS-foresp&oslash;rgselsklient (UDP/TCP, dns-packet)
    rate-limiter.ts       # Ratebegr&aelig;nser per udbyder
    cache.ts              # TTL-cache til DNS-svar
  dns/                    # DNS-rekognosceringv&aelig;rkt&oslash;jer (12)
  dnssec/                 # DNSSEC-valideringv&aelig;rkt&oslash;jer (8)
  email/                  # E-mailsikkerhedsv&aelig;rkt&oslash;jer (9)
  hijack/                 # Kapring & overtagelsesv&aelig;rkt&oslash;jer (9)
  tunnel/                 # DNS-tunnelingdetektionsv&aelig;rkt&oslash;jer (7)
  ct/                     # Certifikatgennemsigtighedsv&aelig;rkt&oslash;jer (7)
  domain/                 # Domæneintelligenssv&aelig;rkt&oslash;jer (10)
  typo/                   # Typosquatting & brandbeskyttelsesv&aelig;rkt&oslash;jer (8)
  blocklist/              # Blokeringsliste & omd&oslash;mmev&aelig;rkt&oslash;jer (6)
  infra/                  # Infrastruktursikkerhedsv&aelig;rkt&oslash;jer (9)
  privacy/                # DNS-privatlivsv&aelig;rkt&oslash;jer (6)
  threat/                 # Passiv DNS & trusselsintelligenssv&aelig;rkt&oslash;jer (7)
  report/                 # Compliance & rapporteringsv&aelig;rkt&oslash;jer (5)
  data/                   # Statisk data (DKIM-selektorer, DNSBL-lister, v&aelig;rkt&oslash;jssignaturer)
```

**Designbeslutninger:**

- **3 afhængigheder, intet andet** &mdash; `@modelcontextprotocol/sdk` til MCP-protokollen, `zod` til inputvalidering, `dns-packet` til r&aring; DNS-pakkeopbygning. Intet oppustet afhængighedstr&aelig;. Ingen native moduler. Ingen C-bindinger.
- **100 % lokal kerne** &mdash; Hvert v&aelig;rkt&oslash;j fungerer via direkte DNS-foresp&oslash;rgsler ved hj&aelig;lp af `dgram` (UDP) og `net` (TCP) sockets med `dns-packet` til wire-format-kodning/-afkodning. Ingen eksterne API-kald kr&aelig;ves til nogen kernefunktionalitet.
- **13 udbydere, 1 server** &mdash; Hver sikkerhedskategori er et uafhængigt modul. AI-agenten v&aelig;lger hvilke v&aelig;rkt&oslash;jer der skal bruges baseret p&aring; unders&oslash;gelseskonteksten.
- **R&aring; DNS-adgang** &mdash; I modsætning til v&aelig;rkt&oslash;jer bygget p&aring; `dns.resolve()` opbygger dns-security-mcp r&aring; DNS-pakker. Dette muligg&oslash;r DNSSEC-postforesp&oslash;rgsler (DS, DNSKEY, RRSIG, NSEC), CHAOS-klasse-foresp&oslash;rgsler (version.bind), ikke-rekursive foresp&oslash;rgsler (cache-snooping), AXFR-fors&oslash;g (zoneoverf&oslash;rsel) og EDNS-indstillinger &mdash; intet af dette er muligt med Nodes indbyggede DNS-modul.
- **TTL-caching** &mdash; DNS-svar caches med respekt for postens TTL-v&aelig;rdier. CT-logforesp&oslash;rgsler caches i 15 minutter. RDAP-svar caches i 10 minutter. Forhindrer overfl&oslash;dige foresp&oslash;rgsler under multi-v&aelig;rkt&oslash;jsarbejdsgange.
- **Elegant degradering** &mdash; Manglende API-n&oslash;gler crasher aldrig serveren. Valgfrie beringsv&aelig;rkt&oslash;jer returnerer klare beskeder: "Sæt SECURITYTRAILS_API_KEY for berigede passive DNS-data."
- **Flere outputformater** &mdash; Rapporter kan genereres som JSON (maskinlæsbar), Markdown (menneskelæsbar) eller SARIF (IDE/CI-integration).

---

## Del af MCP Security Suite

| Projekt | Dom&aelig;ne | V&aelig;rkt&oslash;jer |
|---|---|---|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Browserbaseret sikkerhedstest | 39 v&aelig;rkt&oslash;jer |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Cloudsikkerhed (AWS/Azure/GCP) | 38 v&aelig;rkt&oslash;jer |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | GitHub-sikkerhedsposition | 39 v&aelig;rkt&oslash;jer |
| [cve-mcp](https://github.com/badchars/cve-mcp) | S&aring;rbarhedsintelligens | 23 v&aelig;rkt&oslash;jer |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT & rekognoscering | 37 v&aelig;rkt&oslash;jer |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Dark web & trusselsintelligens | 66 v&aelig;rkt&oslash;jer |
| **dns-security-mcp** | **DNS-sikkerhedsintelligens** | **103 v&aelig;rkt&oslash;jer** |

---

## Bidrag

Bidrag er velkomne. Se [CONTRIBUTING.md](../CONTRIBUTING.md) for retningslinjer.

---

<p align="center">
<b>Kun til autoriseret sikkerhedstest og -vurdering.</b><br>
S&oslash;rg altid for at have korrekt autorisation, f&oslash;r du udf&oslash;rer DNS-sikkerhedstest p&aring; et m&aring;l.
</p>

<p align="center">
  <a href="../LICENSE">MIT-licens</a> &bull; Bygget af <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

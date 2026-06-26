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
  <strong>Norsk</strong> |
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

<h3 align="center">Det mest omfattende DNS-sikkerhetsverktoysettet for AI-agenter.</h3>

<p align="center">
  DNSSEC-validering, oppdagelse av subdomene-overtakelse, DNS-tunnelanalyse, typosquatting, e-postsikkerhetsrevisjon, sertifikattransparensovervaking, blokkliste-sjekking, infrastrukturherding &mdash; samlet i en enkelt MCP-server.<br>
  <b>103 verktoy. 13 kategorier. 3 avhengigheter. 100 % lokalt.</b> Ingen eksterne API-kall krevet for kjernefunksjonalitet.
</p>

<br>

<p align="center">
  <a href="#problemet">Problemet</a> &bull;
  <a href="#hva-som-gjor-det-annerledes">Hva som gjor det annerledes</a> &bull;
  <a href="#hurtigstart">Hurtigstart</a> &bull;
  <a href="#hva-ai-agenten-kan-gjore">Hva AI-agenten kan gjore</a> &bull;
  <a href="#verktoy-referanse-103-verktoy">Verktoy (103)</a> &bull;
  <a href="#konfigurasjon">Konfigurasjon</a> &bull;
  <a href="#cli-bruk">CLI-bruk</a> &bull;
  <a href="#arkitektur">Arkitektur</a> &bull;
  <a href="../CONTRIBUTING.md">Bidra</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Lisens"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 verktoy">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 avhengigheter">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API-nokler valgfrie">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp demo" width="800">
</p>

---

## Problemet

DNS er grunnlaget for alle internetttjenester, og det er den mest oversette angrepsflaten. Feilkonfigurert DNSSEC, hengende CNAME-poster, manglende SPF/DKIM/DMARC, DNS-tunneling, typosquatting-domener, utlopende sertifikater, apne resolvere &mdash; angrepsvektorene finnes overalt, men verktoyene for a oppdage dem er fragmentert pa tvers av dusinvis av spesialiserte verktoy, hvert med sin egen syntaks, sitt eget utdataformat og sin egen laeringskurve.

```
Tradisjonell DNS-sikkerhetsarbeidsflyt:
  sjekk DNS-poster                ->  dig / nslookup (manuell parsing)
  valider DNSSEC                  ->  dnsviz.net web-grensesnitt + delv CLI
  revider e-postsikkerhet         ->  mxtoolbox.com + dmarcian.com (2 web-grensesnitt)
  oppdag subdomene-overtakelse    ->  subjack / nuclei + manuell CNAME-gjennomgang
  finn DNS-tunneling              ->  Wireshark pcap + egne skript
  overvak sertifikater            ->  crt.sh web-grensesnitt + certspotter
  sjekk typosquatting             ->  dnstwist CLI + manuell gjennomgang
  skann blokklister               ->  multirbl.valli.org + spamhaus-oppslag
  test infrastruktur              ->  flere CLI-verktoy + web-sjekkere
  generer samsvarsrapport         ->  kopier-lim alt inn i et dokument
  ─────────────────────────────────
  Totalt: 8+ verktoy, 5+ web-grensesnitt, timer med manuell korrelasjon
```

**dns-security-mcp** gir AI-agenten din 103 verktoy pa tvers av 13 kategorier via [Model Context Protocol](https://modelcontextprotocol.io). Agenten utforer DNS-rekognosering, validerer DNSSEC-kjeder, reviderer e-postautentisering, oppdager kapringsrisiko, identifiserer tunneling, overvaker sertifikater, fanger opp typosquatting, sjekker blokklister, herder infrastruktur og genererer samsvarsrapporter &mdash; alt i en enkelt samtale, alt fra lokale DNS-sporringer.

```
Med dns-security-mcp:
  Du: "Kjor en full sikkerhetsrevisjon pa example.com"

  Agent: -> dns_lookup: 14 posttyper lest opp, 3 navneservere funnet
         -> dnssec_full_audit: DNSSEC signert, kjede gyldig, RRSIG utloper om 12 dager
         -> email_full_audit: SPF til stede (streng), DKIM funnet (3 velgere),
            DMARC p=reject — utmerket e-postsikkerhet
         -> hijack_subdomain_takeover: 2 hengende CNAME-er oppdaget (staging, old-api)
         -> ct_unauthorized_detect: 1 sertifikat fra uautorisert CA funnet
         -> bl_domain_score: Risikoscore 15/100 — rent
         -> infra_ns_diversity: 4 NS pa tvers av 3 ASN-er — god diversitet
         -> report_generate: Full SARIF-rapport generert

         "example.com har sterk DNS- og e-postsikkerhetsstilling.
          To kritiske funn: staging.example.com og old-api.example.com
          har hengende CNAME-poster som peker til utrangerte tjenester —
          umiddelbar risiko for subdomene-overtakelse. Ett sertifikat fra en
          ikke-autorisert CA (Let's Debug) ble funnet i CT-logger. DNSSEC RRSIG
          utloper om 12 dager — planlegg nokkelrotasjon."
```

---

## Hva som gjor det annerledes

De fleste DNS-verktoy gir deg rade poster. dns-security-mcp gir AI-agenten din evnen til a **resonnere pa tvers av hele DNS-angrepsflaten samtidig**.

<table>
<thead>
<tr>
<th></th>
<th>Tradisjonell tilnaerming</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Grensesnitt</b></td>
<td>8+ CLI-verktoy, 5+ web-grensesnitt, manuell parsing</td>
<td>MCP &mdash; AI-agenten kaller verktoy i samtale</td>
</tr>
<tr>
<td><b>Dekning</b></td>
<td>En kategori om gangen</td>
<td>13 kategorier, 103 verktoy kjort parallelt</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net for visualisering, delv for validering</td>
<td>Agenten validerer full tillitskjede, sjekker DS/DNSKEY/RRSIG/NSEC, reviderer algoritmer, oppdager nokkelrullering</td>
</tr>
<tr>
<td><b>E-postsikkerhet</b></td>
<td>mxtoolbox + dmarcian + manuelle sjekker</td>
<td>Agenten sjekker SPF + DKIM (12 velgere) + DMARC + BIMI + MTA-STS + DANE + PTR + forfalskelighetscore</td>
</tr>
<tr>
<td><b>Kapring</b></td>
<td>subjack for CNAME-er, manuell NS/MX-gjennomgang</td>
<td>Agenten sjekker hengende CNAME + NS + MX, delegeringskjede, DNS-rebinding, registrarsikkerhet, BGP-pavirkning</td>
</tr>
<tr>
<td><b>Tunneling</b></td>
<td>Wireshark + egne skript</td>
<td>Agenten kjorer entropianalyse, lengdesjekker, TXT-nyttelastdeteksjon, verktoy-signaturer (iodine, dnscat2, Cobalt Strike), tidsanalyse av skjulte kanaler</td>
</tr>
<tr>
<td><b>API-nokler</b></td>
<td>Ulike, ofte pakreved</td>
<td>100 % lokal kjerne &mdash; API-nokler valgfrie kun for berikelse</td>
</tr>
<tr>
<td><b>Avhengigheter</b></td>
<td>Dusinvis av verktoy a installere</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 avhengigheter, null konfigurasjon</td>
</tr>
<tr>
<td><b>Utdata</b></td>
<td>Ratekst, manuell korrelasjon</td>
<td>JSON-, Markdown- eller SARIF-rapporter &mdash; AI korrelerer funn automatisk</td>
</tr>
</tbody>
</table>

---

## Hurtigstart

### Alternativ 1: npx (ingen installasjon)

```bash
npx dns-security-mcp
```

Alle 103 verktoy fungerer umiddelbart. Ingen API-nokler krevet for kjernefunksjonalitet &mdash; alt kjorer via lokale DNS-sporringer.

### Alternativ 2: bunx (raskere)

```bash
bunx dns-security-mcp
```

### Alternativ 3: Klon

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Koble til AI-agenten din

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

Legg til i `~/Library/Application Support/Claude/claude_desktop_config.json`:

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

Samme JSON-konfigurasjonsformat. Pek kommandoen til `npx dns-security-mcp` eller din lokale installasjonssti.

</details>

### Begynn a sporr

```
Du: "Sjekk om example.com har noen DNS-sikkerhetsproblemer"
```

Det er alt. Agenten kjorer rekognosering, validerer DNSSEC, sjekker e-postsikkerhet, skanner etter kapringsrisiko og mer &mdash; automatisk.

---

## Hva AI-agenten kan gjore

### Full sikkerhetsrevisjon

```
Du: "Kjor en omfattende DNS-sikkerhetsrevisjon pa target.com"

Agent: -> report_full_audit {domain: "target.com"}
       -> "Komplett DNS-sikkerhetsrevisjon for target.com:
          KRITISK: 2 hengende CNAME-er (risiko for subdomene-overtakelse)
          HOY: DNSSEC ikke aktivert — sarbar for cache-forgiftning
          HOY: DMARC-policy er 'none' — e-postforfalskning mulig
          MIDDELS: MTA-STS ikke konfigurert
          LAV: 2 NS-servere i samme /24-subnett
          Score: 42/100 — betydelige forbedringer nodvendig.
          Full SARIF-rapport generert med 8 funn."
```

### Vurdering av e-postforfalskning

```
Du: "Kan noen forfalske e-poster fra domenet vart bigcorp.com?"

Agent: -> email_spoofability_score {domain: "bigcorp.com"}
       -> email_check_spf {domain: "bigcorp.com"}
       -> email_check_dmarc {domain: "bigcorp.com"}
       -> email_check_dkim {domain: "bigcorp.com"}
       -> "Forfalskelighetsscore: 72/100 (HOY RISIKO)
          SPF: Til stede, men bruker ~all (softfail) i stedet for -all
          DKIM: Bare 1 velger funnet (google), mangler andre
          DMARC: Policy er p=none uten rua-rapportering
          Anbefaling: Endre SPF til -all, sett DMARC p=reject,
          legg til DKIM for alle sendetjenester."
```

### Jakt pa subdomene-overtakelse

```
Du: "Sjekk alle underdomener til startup.io for overtakelsesrisiko"

Agent: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
       -> hijack_dangling_cname {domain: "startup.io"}
       -> hijack_dangling_ns {domain: "startup.io"}
       -> hijack_dangling_mx {domain: "startup.io"}
       -> "Fant 4 underdomener i faresonen:
          KRITISK: docs.startup.io -> CNAME til ReadTheDocs (ugjort krav)
          KRITISK: staging.startup.io -> CNAME til Heroku (app slettet)
          HOY: old-blog.startup.io -> CNAME til Ghost.io (utlopt)
          MIDDELS: mail2.startup.io -> MX peker til utrangert server
          Alle 4 kan overtas av en angriper. Umiddelbar handling krevet."
```

### DNS-tunneloppdagelse

```
Du: "Analyser disse DNS-sporringene for tunneling: [liste over mistenkte sporringer]"

Agent: -> tunnel_full_scan {queries: [...], timestamps: [...]}
       -> "Tunnelsannsynlighet: 94/100 (VELDIG HOY)
          Entropi: 4,8 bits/tegn gjennomsnitt (normalt er <3,5)
          Sporringslengde: 180+ tegn gjennomsnitt (normalt er <50)
          Verktoy-signatur: Matcher iodine-kodningsmonstre
          Skjult kanal: Beaconing oppdaget med 30s intervaller
          TXT-nyttelaster: Base64-kodede data i svar
          Konklusjon: Aktiv DNS-tunnel, sannsynligvis iodine-basert C2."
```

### Typosquatting-oppdagelse

```
Du: "Finn typosquatting-domener som retter seg mot mybank.com"

Agent: -> typo_full_scan {domain: "mybank.com", check_registered: true}
       -> "Genererte 847 typosquat-varianter pa tvers av 7 teknikker.
          42 er registrert og aktive:
          - myb4nk.com (homoglyf) -> leses opp til 185.x.x.x (mistenkelig)
          - mybank.co (TLD-variasjon) -> parkert side
          - my-bank.com (combosquat) -> phishing-side oppdaget
          - mybank.com (IDN/kyrillisk 'k') -> omdirigerer til legitimasjonshosting
          HOY RISIKO: 4 domener serverer aktivt phishing-innhold.
          Anbefaler fjerningsforesporsel for mybank.com og my-bank.com."
```

### Sertifikattransparensovervaking

```
Du: "Overvak sertifikater utstedt for domenet vart de siste 7 dagene"

Agent: -> ct_monitor {domain: "company.com", days: 7}
       -> ct_unauthorized_detect {domain: "company.com"}
       -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
       -> "Sertifikataktivitet for company.com (siste 7 dager):
          3 nye sertifikater utstedt:
          - *.company.com av Let's Encrypt (forventet)
          - api.company.com av DigiCert (forventet)
          - company.com av GoGetSSL (UAUTORISERT — ikke i CAA)
          Utloper snart: 2 sertifikater utloper innen 30 dager.
          Handling: Undersok GoGetSSL-sertifikatet — CAA-posten din
          tillater kun Let's Encrypt og DigiCert."
```

---

## Verktoy-referanse (103 verktoy)

### Kategorioversikt

| Kategori | Verktoy | Beskrivelse |
|----------|---------|-------------|
| :mag: [DNS-rekognosering](#-dns-rekognosering-12) | 12 | Oppslag av poster, soneoverforinger, cache-snoking, NSEC-vandring, propagering, split-horizon |
| :shield: [DNSSEC-validering](#-dnssec-validering-8) | 8 | Tillitskjede, DS/DNSKEY/RRSIG/NSEC-sjekker, algoritmerevisjon, nokkelrullering |
| :email: [E-postsikkerhet](#-e-postsikkerhet-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, forfalskelighetsscoring |
| :warning: [Kapring og overtakelse](#-kapring-og-overtakelse-9) | 9 | Hengende CNAME/NS/MX, delegeringskjede, DNS-rebinding, registrarsikkerhet, BGP-pavirkning |
| :hole: [DNS-tunneloppdagelse](#-dns-tunneloppdagelse-7) | 7 | Entropianalyse, lengdesjekker, TXT-nyttelaster, verktoy-signaturer, skjulte kanaler |
| :lock: [Sertifikattransparens](#-sertifikattransparens-7) | 7 | CT-loggsok, jokertegnrevisjon, uautorisert CA-oppdagelse, utlopsovervaking |
| :globe_with_meridians: [Domeneetterretning](#-domeneetterretning-10) | 10 | WHOIS/RDAP, domenealder, historikk, DGA-oppdagelse, omdomme, vertsinformasjon |
| :dart: [Typosquatting og merkevarebeskyttelse](#-typosquatting-og-merkevarebeskyttelse-8) | 8 | Homoglyf, bitsquat, TLD-variasjon, combosquat, soundsquat, IDN-homograf, tastaturnaerhet |
| :no_entry: [Blokkliste og omdomme](#-blokkliste-og-omdomme-6) | 6 | DNSBL/RBL, SURBL, phishing-lister, skadevare-lister, fast-flux-oppdagelse, risikopoenggivning |
| :gear: [Infrastruktursikkerhet](#-infrastruktursikkerhet-9) | 9 | Apen resolver, forsterkning, hastighetsbegrensning, programvare-CVE, EDNS, TCP-tilbakefall, DNS-informasjonskapsler |
| :detective: [DNS-personvern](#-dns-personvern-6) | 6 | DoH-, DoT-, DoQ-testing, ECS-lekkasjedeteksjon, resolverrevisjon, DNS-lekkasjetest |
| :biohazard: [Passiv DNS og trusseletterretning](#-passiv-dns-og-trusseletterretning-7) | 7 | Passiv DNS, samhosting, IP-til-domener, ondsinnede feeder, C2-oppdagelse, sinkhole-sjekk |
| :page_facing_up: [Samsvar og rapportering](#-samsvar-og-rapportering-5) | 5 | RFC-samsvar, CIS-referansemaling, full revisjon, SARIF/Markdown/JSON-rapporter, grunnlinje-sammenligning |

---

<details open>
<summary><h3>:mag: DNS-rekognosering (12)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `dns_lookup` | Los opp alle DNS-posttyper for et domene parallelt |
| `dns_reverse` | Utfor PTR (omvendt DNS) oppslag med Forward Confirmed rDNS (FCrDNS)-validering |
| `dns_zone_transfer` | Forsok AXFR (full soneoverforing) mot et domenes navneserver via TCP |
| `dns_subdomain_enum` | Tell opp underdomener ved hjelp av passive CT (sertifikattransparens) loggoppslag via crt.sh |
| `dns_cache_snoop` | Utfor DNS-cache-snoking ved a sende ikke-rekursiv sporring (RD=0) til en navneserver |
| `dns_nsec_walk` | Forsok DNSSEC NSEC-sonevandring for a telle opp domenenavn i en signert sone |
| `dns_wildcard_detect` | Oppdag jokertegn-DNS-konfigurasjoner ved a lose opp tilfeldige ikke-eksisterende underdomener |
| `dns_server_fingerprint` | Fingeravtrykk en DNS-server ved a sporr CHAOS-klasse TXT-poster (version.bind) |
| `dns_recursive_check` | Test om en navneserver er en apen rekursiv resolver (RD=1 for eksternt domene) |
| `dns_propagation` | Sjekk DNS-propagering ved a sporr 20+ globalt distribuerte offentlige resolvere |
| `dns_split_horizon` | Oppdag split-horizon (split-brain) DNS ved a sammenligne interne vs. eksterne resolversvar |
| `dns_ttl_analysis` | Analyser DNS TTL-verdier pa tvers av alle posttyper for et domene |

</details>

<details>
<summary><h3>:shield: DNSSEC-validering (8)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `dnssec_validate` | Full DNSSEC-tillitskjedevalidering fra rot til TLD til domene |
| `dnssec_check_ds` | Sjekk DS (Delegation Signer)-poster for et domene |
| `dnssec_check_dnskey` | List alle DNSKEY-poster for et domene |
| `dnssec_check_rrsig` | Sjekk RRSIG (Resource Record Signature)-poster og utlop |
| `dnssec_check_nsec` | Sjekk NSEC/NSEC3-poster for et domene |
| `dnssec_algorithm_audit` | Inventar alle DNSSEC-algoritmer brukt i DS-, DNSKEY- og RRSIG-poster |
| `dnssec_key_rollover` | Sjekk for DNSSEC-nokkelrulleringsindikatorer |
| `dnssec_full_audit` | Omfattende DNSSEC-revisjon: alle 7 sjekker kombinert med samlet rapport |

</details>

<details>
<summary><h3>:email: E-postsikkerhet (9)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `email_check_spf` | Sjekk SPF (Sender Policy Framework)-post med mekanismeanalyse |
| `email_check_dkim` | Sjekk DKIM-poster ved a prove vanlige velgere (google, selector1, dkim, osv.) |
| `email_check_dmarc` | Sjekk DMARC-post med policyanalyse og rapporteringskonfigurasjon |
| `email_check_bimi` | Sjekk BIMI (Brand Indicators for Message Identification)-post |
| `email_check_mta_sts` | Sjekk MTA-STS (Mail Transfer Agent Strict Transport Security)-konfigurasjon |
| `email_check_dane` | Sjekk DANE/TLSA-poster for et domenes MX-verter |
| `email_check_ptr` | Sjekk PTR og FCrDNS (Forward-Confirmed reverse DNS) for MX-verter |
| `email_spoofability_score` | Beregn e-postforfalskelighetsscore (0-100) basert pa SPF, DKIM, DMARC |
| `email_full_audit` | Omfattende e-postsikkerhetsrevisjon pa tvers av alle protokoller |

</details>

<details>
<summary><h3>:warning: Kapring og overtakelse (9)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `hijack_dangling_cname` | Oppdag hengende CNAME-poster som kan tillate subdomene-overtakelse |
| `hijack_dangling_ns` | Oppdag hengende NS-poster som kan tillate full domene-overtakelse |
| `hijack_dangling_mx` | Oppdag hengende MX-poster som kan tillate e-postkapring |
| `hijack_ns_delegation` | Vandre DNS-delegeringskjeden og verifiser konsistens |
| `hijack_dns_rebinding` | Oppdag DNS-rebinding-kandidater via IP-endringer kombinert med lav TTL |
| `hijack_registrar_security` | Sjekk domeneregistrarens sikkerhetsposisjon via RDAP |
| `hijack_change_monitor` | Overvak DNS-postendringer ved a sammenligne mot en lagret grunnlinje |
| `hijack_subdomain_takeover` | Full subdomene-overtakelsesskanning ved hjelp av CT-logger og CNAME-opplosning |
| `hijack_bgp_impact` | Vurder BGP-nivaets pavirkning av domenekapring via Team Cymru ASN-oppslag |

</details>

<details>
<summary><h3>:hole: DNS-tunneloppdagelse (7)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `tunnel_entropy_analysis` | Beregn Shannon-entropi per underdomeneetikett for a oppdage tunneling |
| `tunnel_query_length` | Mal underdomeneetikett- og total sporringslengde for anomalioppdagelse |
| `tunnel_txt_payload` | Oppdag kodede nyttelaster i TXT-poster: base64, heksadesimal, binaere markorer |
| `tunnel_record_anomaly` | Analyser sporringer for posttype-misbruksmonster brukt i tunneling |
| `tunnel_tool_signatures` | Match monstre mot kjente verktoy: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Oppdag skjulte kanaler gjennom beaconing-tidsanalyse og etikett-monsteranalyse |
| `tunnel_full_scan` | Alle 6 tunnelsjekker kombinert med samlet sannsynlighetsscore (0-100) |

</details>

<details>
<summary><h3>:lock: Sertifikattransparens (7)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `ct_search` | Sok i CT-logger via crt.sh etter sertifikater utstedt til et domene |
| `ct_wildcard_audit` | Revider CT-logger for jokertegnsertifikater |
| `ct_unauthorized_detect` | Oppdag uautoriserte sertifikater ved a kryssreferere CT-logger med CAA-poster |
| `ct_monitor` | Overvak CT-logger for nylig utstedte sertifikater innen N dager |
| `ct_check_caa` | Sjekk CAA (Certification Authority Authorization) DNS-poster |
| `ct_cert_inventory` | Bygg en komplett sertifikatoversikt fra CT-logger |
| `ct_expiry_monitor` | Finn sertifikater som utloper innen N dager |

</details>

<details>
<summary><h3>:globe_with_meridians: Domeneetterretning (10)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `domain_whois` | Sporr RDAP for domene-WHOIS-informasjon |
| `domain_age` | Bestem domenealder via RDAP-opprettelsesdato |
| `domain_history` | Hent domenehendelsehistorikk fra RDAP |
| `domain_expiry_risk` | Vurder domeneutlopsrisiko via RDAP |
| `domain_parked_detect` | Oppdag om et domene er en parkert/til-salgs-side |
| `domain_dga_detect` | Analyser domener for DGA (Domain Generation Algorithm)-kjennetegn |
| `domain_newly_registered` | Sok i CT-logger etter nylig utstedte sertifikater for a oppdage nye domener |
| `domain_reputation` | Domeneomdommessjekk fra flere kilder |
| `domain_hosting_info` | Hent vertsinfrastrukturdetaljer for et domene |
| `domain_related` | Finn relaterte domener gjennom delt NS, MX, IP og CT-samforekomst |

</details>

<details>
<summary><h3>:dart: Typosquatting og merkevarebeskyttelse (8)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `typo_homoglyph` | Generer visuelt like domenevarianter (o/0, l/1, rn/m, kyrilliske lookalikes) |
| `typo_bitsquat` | Generer alle enkelt-bit-flipp-varianter av hvert tegn i domenet |
| `typo_tld_variation` | Test vanlige TLD-forvekslinger (.com/.co/.cm/.om/.net, osv.) |
| `typo_combosquat` | Generer merkevare+nokkelordkombinasjoner (login-, secure-, my-, -app, osv.) |
| `typo_soundsquat` | Generer fonetisk like varianter ved hjelp av lydsubstitusjoner |
| `typo_idn_homograph` | Generer IDN-homografvarianter med kyrilliske, greske, armenske tegn |
| `typo_keyboard_proximity` | Generer QWERTY-tastaturnaerhetstypoer: tilstotende taster, utelatelser, doblinger, byttinger |
| `typo_full_scan` | Alle 7 typosquatting-teknikker kombinert med valgfri registreringssjekk |

</details>

<details>
<summary><h3>:no_entry: Blokkliste og omdomme (6)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `bl_check_dnsbl` | Sjekk en IP mot flere DNS-baserte blokklister (DNSBL/RBL) |
| `bl_check_surbl` | Sjekk et domene mot domenebaserte blokklister (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Sjekk domene for phishing-indikatorer via blokklister og domenealder |
| `bl_check_malware` | Sjekk domene mot skadevare-spesifikke blokklister (abuse.ch, osv.) |
| `bl_fast_flux_detect` | Oppdag fast-flux DNS-atferd via flere tidsbestemte opplosninger |
| `bl_domain_score` | Aggregert domenerisikoscore (0-100) fra DNSBL, alder, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Infrastruktursikkerhet (9)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `infra_open_resolver` | Test om en navneserver er en apen resolver som aksepterer eksterne rekursive sporringer |
| `infra_amplification` | Mal DNS-forsterkningsfaktoren til en navneserver |
| `infra_rate_limiting` | Test Response Rate Limiting (RRL) pa en navneserver |
| `infra_software_cve` | Fingeravtrykk DNS-serverprogramvare via CHAOS version.bind |
| `infra_edns_compliance` | Test EDNS0-samsvar for en navneserver |
| `infra_tcp_fallback` | Test TCP-tilbakefallstotte for store svar |
| `infra_dns_cookie` | Test DNS Cookie-stotte (RFC 7873) |
| `infra_axfr_protection` | Test soneoverforingsbeskyttelse (AXFR) |
| `infra_ns_diversity` | Analyser navneserverdiversitet (antall, ASN-distribusjon, /24-subnett) |

</details>

<details>
<summary><h3>:detective: DNS-personvern (6)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `privacy_doh_test` | Test DNS-over-HTTPS (DoH) endepunkttilkobling og svar |
| `privacy_dot_test` | Test DNS-over-TLS (DoT) endepunkttilkobling og sikkerhet |
| `privacy_doq_test` | Test DNS-over-QUIC (DoQ)-stotte |
| `privacy_ecs_leak` | Test EDNS Client Subnet (ECS)-lekkasje pa en resolver |
| `privacy_resolver_audit` | Omfattende personvernrevisjon av en DNS-resolver |
| `privacy_leak_test` | DNS-lekkasjetest: bestem hvilke(n) resolver(e) systemet ditt faktisk bruker |

</details>

<details>
<summary><h3>:biohazard: Passiv DNS og trusseletterretning (7)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `threat_passive_dns` | Sporr passive DNS-data for et domene |
| `threat_cohosting` | Analyser domenesamhosting via omvendt DNS og CT-logger |
| `threat_ip_to_domains` | Los opp IP til alle kjente domener via PTR-poster og CT-loggsok |
| `threat_malicious_feed` | Sjekk domene mot gratis trusselintelligensfeeder (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Analyser domener for C2-indikatorer: DGA-score, fast-flux, lav TTL, DNSBL |
| `threat_actor_infra` | Kartlegg domeneinfrastruktur: NS, MX, IP, ASN (Team Cymru), registrar (RDAP) |
| `threat_sinkhole_check` | Sjekk om et domene loses opp til kjente sinkhole-operatorer (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Samsvar og rapportering (5)</h3></summary>

| Verktoy | Beskrivelse |
|---------|-------------|
| `report_rfc_compliance` | Test samsvar med RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | CIS DNS Benchmark-stilsjekker: DNSSEC, e-postautentisering, NS-diversitet, soneoverforing, versjonsmasking |
| `report_full_audit` | Omfattende revisjon pa tvers av alle kategorier med alvorlighetsgraderinger |
| `report_generate` | Full revisjon med utdata i JSON-, Markdown- eller SARIF-format |
| `report_compare` | Sammenlign gjeldende revisjon mot en tidligere grunnlinje for a oppdage avvik |

</details>

---

## Konfigurasjon

### Miljovariable

Alle miljovariable er **valgfrie**. Kjernefunksjonalitet (103 verktoy) fungerer helt via lokale DNS-sporringer uten eksterne API-kall.

```bash
# Valgfri: Egendefinert DNS-resolver (standard: systemresolver)
export DNS_RESOLVER=8.8.8.8

# Valgfri: SecurityTrails API for berikede passive DNS-data
export SECURITYTRAILS_API_KEY=din-nokkel

# Valgfri: VirusTotal API for domeneomdommeberikelse
export VIRUSTOTAL_API_KEY=din-nokkel

# Valgfri: Google Safe Browsing API for phishing/skadevare-URL-sjekker
export SAFEBROWSING_API_KEY=din-nokkel
```

| Variabel | Pakreved | Hva den aktiverer |
|----------|----------|-------------------|
| `DNS_RESOLVER` | Nei | Overstyr systemets DNS-resolver for alle sporringer |
| `SECURITYTRAILS_API_KEY` | Nei | Berikede passive DNS- og domeneetterretningsdata |
| `VIRUSTOTAL_API_KEY` | Nei | Domeneomdommepoenggiving via VirusTotal |
| `SAFEBROWSING_API_KEY` | Nei | Google Safe Browsing-sjekker for phishing/skadevaredomener |

**Uten noen API-nokler** fungerer alle 103 verktoy ved hjelp av lokale DNS-sporringer, offentlige DNS-resolvere, RDAP, crt.sh (sertifikattransparens) og DNS-baserte blokklister. API-nokler legger kun til valgfri berikelse fra tredjeparts trusselintelligenstjenester.

---

## CLI-bruk

```bash
# Vis hjelp
npx dns-security-mcp --help

# List alle 103 verktoy med beskrivelser
npx dns-security-mcp --list

# Kjor et hvilket som helst verktoy direkte fra kommandolinjen
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Med Bun (raskere oppstart)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Med egendefinert DNS-resolver
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Arkitektur

```
src/
  index.ts                # CLI-inngangspunkt (--help, --list, --tool, stdio-server)
  protocol/
    mcp-server.ts         # MCP-serveroppsett (stdio-transport)
    tools.ts              # Verktoyregister — alle 103 verktoy samlet her
  types/
    index.ts              # Delte typer (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Delt DNS-sporringsklient (UDP/TCP, dns-packet)
    rate-limiter.ts       # Hastighetsbegrenser per leverandor
    cache.ts              # TTL-hurtigbuffer for DNS-svar
  dns/                    # DNS-rekognoseringsverktoy (12)
  dnssec/                 # DNSSEC-valideringsverktoy (8)
  email/                  # E-postsikkerhetsverktoy (9)
  hijack/                 # Kapring- og overtakelsesverktoy (9)
  tunnel/                 # DNS-tunneloppdagelsesverktoy (7)
  ct/                     # Sertifikattransparensverktoy (7)
  domain/                 # Domeneetterretningsverktoy (10)
  typo/                   # Typosquatting- og merkevarebeskyttelsesverktoy (8)
  blocklist/              # Blokkliste- og omdomme-verktoy (6)
  infra/                  # Infrastruktursikkerhetsverktoy (9)
  privacy/                # DNS-personvernverktoy (6)
  threat/                 # Passiv DNS- og trusseletterretningsverktoy (7)
  report/                 # Samsvars- og rapporteringsverktoy (5)
  data/                   # Statiske data (DKIM-velgere, DNSBL-lister, verktoy-signaturer)
```

**Designvalg:**

- **3 avhengigheter, ingenting annet** &mdash; `@modelcontextprotocol/sdk` for MCP-protokollen, `zod` for inputvalidering, `dns-packet` for rad DNS-pakkekonstruksjon. Ingen oppblaest avhengighetstre. Ingen native-moduler. Ingen C-bindinger.
- **100 % lokal kjerne** &mdash; Hvert verktoy fungerer via direkte DNS-sporringer med `dgram` (UDP) og `net` (TCP) sockets med `dns-packet` for wireformat-koding/dekoding. Ingen eksterne API-kall krevet for noen kjernefunksjonalitet.
- **13 leverandorer, 1 server** &mdash; Hver sikkerhetskategori er en uavhengig modul. AI-agenten velger hvilke verktoy som skal brukes basert pa undersokelseskonteksten.
- **Ra DNS-tilgang** &mdash; I motsetning til verktoy bygget pa `dns.resolve()`, konstruerer dns-security-mcp rade DNS-pakker. Dette muliggjor DNSSEC-postforresporsler (DS, DNSKEY, RRSIG, NSEC), CHAOS-klassesporringer (version.bind), ikke-rekursive sporringer (cache-snoking), AXFR-forsok (soneoverforing) og EDNS-alternativer &mdash; ingenting av dette er mulig med Nodes innebygde DNS-modul.
- **TTL-hurtigbuffer** &mdash; DNS-svar caches med respekt for postenes TTL-verdier. CT-loggsporringer caches i 15 minutter. RDAP-svar caches i 10 minutter. Forhindrer overflodige sporringer under flertrinns-arbeidsflyter.
- **Elegant degradering** &mdash; Manglende API-nokler krasjer aldri serveren. Valgfrie berikelsesverktoy returnerer tydelige meldinger: "Sett SECURITYTRAILS_API_KEY for berikede passive DNS-data."
- **Flere utdataformater** &mdash; Rapporter kan genereres som JSON (maskinlesbar), Markdown (menneskelesbar) eller SARIF (IDE/CI-integrasjon).

---

## Del av MCP-sikkerhetssuiten

| Prosjekt | Omrade | Verktoy |
|----------|--------|---------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Nettleserbasert sikkerhetstesting | 39 verktoy |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Skysikkerhet (AWS/Azure/GCP) | 38 verktoy |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | GitHub-sikkerhetsposisjon | 39 verktoy |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Sarbarhetsetterretning | 23 verktoy |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT og rekognosering | 37 verktoy |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Morkenettet og trusseletterretning | 66 verktoy |
| **dns-security-mcp** | **DNS-sikkerhetsetterretning** | **103 verktoy** |

---

## Bidra

Bidrag er velkomne. Se [CONTRIBUTING.md](../CONTRIBUTING.md) for retningslinjer.

---

<p align="center">
<b>Kun for autorisert sikkerhetstesting og vurdering.</b><br>
Sarv alltid for at du har riktig autorisasjon for du utforer DNS-sikkerhetstesting pa et mal.
</p>

<p align="center">
  <a href="../LICENSE">MIT-lisens</a> &bull; Bygget av <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

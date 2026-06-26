<p align="center">
  <a href="../README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <strong>Deutsch</strong> |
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

<h3 align="center">Das umfassendste DNS-Sicherheits-Toolkit für KI-Agenten.</h3>

<p align="center">
  DNSSEC-Validierung, Subdomain-Takeover-Erkennung, DNS-Tunneling-Analyse, Typosquatting, E-Mail-Sicherheitsaudit, Certificate-Transparency-Überwachung, Blocklist-Prüfung, Infrastruktur-Härtung &mdash; vereint in einem einzigen MCP-Server.<br>
  <b>103 Tools. 13 Kategorien. 3 Abhängigkeiten. 100% lokal.</b> Keine externen API-Aufrufe für die Kernfunktionalität erforderlich.
</p>

<br>

<p align="center">
  <a href="#das-problem">Das Problem</a> &bull;
  <a href="#was-es-anders-macht">Was es anders macht</a> &bull;
  <a href="#schnellstart">Schnellstart</a> &bull;
  <a href="#was-die-ki-kann">Was die KI kann</a> &bull;
  <a href="#tool-referenz-103-tools">Tools (103)</a> &bull;
  <a href="#konfiguration">Konfiguration</a> &bull;
  <a href="#cli-nutzung">CLI-Nutzung</a> &bull;
  <a href="#architektur">Architektur</a> &bull;
  <a href="../CONTRIBUTING.md">Mitwirken</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Lizenz"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 Tools">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 Abhängigkeiten">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API-Schlüssel optional">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp Demo" width="800">
</p>

---

## Das Problem

DNS ist das Fundament jedes Internetdienstes und gleichzeitig die am meisten übersehene Angriffsfläche. Fehlkonfiguriertes DNSSEC, verwaiste CNAME-Einträge, fehlende SPF/DKIM/DMARC-Konfiguration, DNS-Tunneling, Typosquatting-Domains, ablaufende Zertifikate, offene Resolver &mdash; die Angriffsvektoren sind überall, doch die Werkzeuge zu ihrer Erkennung sind über Dutzende spezialisierter Hilfsprogramme verstreut, jedes mit eigener Syntax, eigenem Ausgabeformat und eigener Lernkurve.

```
Traditioneller DNS-Sicherheits-Workflow:
  DNS-Einträge prüfen              ->  dig / nslookup (manuelles Parsen)
  DNSSEC validieren                ->  dnsviz.net Web-UI + delv CLI
  E-Mail-Sicherheit auditieren     ->  mxtoolbox.com + dmarcian.com (2 Web-UIs)
  Subdomain-Takeover erkennen      ->  subjack / nuclei + manuelle CNAME-Prüfung
  DNS-Tunneling finden             ->  Wireshark pcap + eigene Skripte
  Zertifikate überwachen           ->  crt.sh Web-UI + certspotter
  Typosquatting prüfen             ->  dnstwist CLI + manuelle Prüfung
  Blocklisten scannen              ->  multirbl.valli.org + spamhaus-Abfrage
  Infrastruktur testen             ->  diverse CLI-Tools + Web-Checker
  Compliance-Bericht erstellen     ->  alles per Copy-Paste in ein Dokument
  ─────────────────────────────────
  Gesamt: 8+ Tools, 5+ Web-UIs, stundenlange manuelle Korrelation
```

**dns-security-mcp** stellt Ihrem KI-Agenten 103 Tools in 13 Kategorien über das [Model Context Protocol](https://modelcontextprotocol.io) zur Verfügung. Der Agent führt DNS-Aufklärung durch, validiert DNSSEC-Ketten, auditiert E-Mail-Authentifizierung, erkennt Hijacking-Risiken, identifiziert Tunneling, überwacht Zertifikate, entdeckt Typosquatting, prüft Blocklisten, härtet die Infrastruktur und erstellt Compliance-Berichte &mdash; alles in einer einzigen Konversation, alles über lokale DNS-Abfragen.

```
Mit dns-security-mcp:
  Sie: "Führe ein vollständiges Sicherheitsaudit für example.com durch"

  Agent: -> dns_lookup: 14 Eintragstypen aufgelöst, 3 Nameserver gefunden
         -> dnssec_full_audit: DNSSEC signiert, Kette gültig, RRSIG läuft in 12 Tagen ab
         -> email_full_audit: SPF vorhanden (strikt), DKIM gefunden (3 Selektoren),
            DMARC p=reject — ausgezeichnete E-Mail-Sicherheit
         -> hijack_subdomain_takeover: 2 verwaiste CNAMEs erkannt (staging, old-api)
         -> ct_unauthorized_detect: 1 Zertifikat von nicht autorisierter CA gefunden
         -> bl_domain_score: Risikobewertung 15/100 — sauber
         -> infra_ns_diversity: 4 NS über 3 ASNs — gute Diversität
         -> report_generate: Vollständiger SARIF-Bericht generiert

         "example.com hat eine starke DNS- und E-Mail-Sicherheitsposition.
          Zwei kritische Befunde: staging.example.com und old-api.example.com
          haben verwaiste CNAME-Einträge, die auf stillgelegte Dienste zeigen —
          unmittelbares Subdomain-Takeover-Risiko. Ein Zertifikat einer nicht
          autorisierten CA (Let's Debug) wurde in CT-Logs gefunden. DNSSEC-RRSIG
          läuft in 12 Tagen ab — Schlüsselrotation planen."
```

---

## Was es anders macht

Die meisten DNS-Tools liefern rohe Einträge. dns-security-mcp gibt Ihrem KI-Agenten die Fähigkeit, **gleichzeitig über die gesamte DNS-Angriffsfläche zu analysieren**.

<table>
<thead>
<tr>
<th></th>
<th>Traditioneller Ansatz</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Schnittstelle</b></td>
<td>8+ CLI-Tools, 5+ Web-UIs, manuelles Parsen</td>
<td>MCP &mdash; KI-Agent ruft Tools dialogbasiert auf</td>
</tr>
<tr>
<td><b>Abdeckung</b></td>
<td>Eine Kategorie auf einmal</td>
<td>13 Kategorien, 103 Tools parallel abfragbar</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net zur Visualisierung, delv zur Validierung</td>
<td>Agent validiert die gesamte Vertrauenskette, prüft DS/DNSKEY/RRSIG/NSEC, auditiert Algorithmen, erkennt Schlüsselwechsel</td>
</tr>
<tr>
<td><b>E-Mail-Sicherheit</b></td>
<td>mxtoolbox + dmarcian + manuelle Prüfungen</td>
<td>Agent prüft SPF + DKIM (12 Selektoren) + DMARC + BIMI + MTA-STS + DANE + PTR + Spoofing-Bewertung</td>
</tr>
<tr>
<td><b>Hijacking</b></td>
<td>subjack für CNAMEs, manuelle NS/MX-Prüfung</td>
<td>Agent prüft verwaiste CNAME + NS + MX, Delegierungskette, DNS-Rebinding, Registrar-Sicherheit, BGP-Auswirkung</td>
</tr>
<tr>
<td><b>Tunneling</b></td>
<td>Wireshark + eigene Skripte</td>
<td>Agent führt Entropie-Analyse, Längenprüfungen, TXT-Payload-Erkennung, Tool-Signaturen (iodine, dnscat2, Cobalt Strike), Timing-Analyse verdeckter Kanäle durch</td>
</tr>
<tr>
<td><b>API-Schlüssel</b></td>
<td>Verschiedene, oft erforderlich</td>
<td>100% lokaler Kern &mdash; API-Schlüssel nur optional für Anreicherung</td>
</tr>
<tr>
<td><b>Abhängigkeiten</b></td>
<td>Dutzende Tools zu installieren</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 Abhängigkeiten, keine Konfiguration nötig</td>
</tr>
<tr>
<td><b>Ausgabe</b></td>
<td>Rohtext, manuelle Korrelation</td>
<td>JSON-, Markdown- oder SARIF-Berichte &mdash; KI korreliert Befunde automatisch</td>
</tr>
</tbody>
</table>

---

## Schnellstart

### Option 1: npx (ohne Installation)

```bash
npx dns-security-mcp
```

Alle 103 Tools funktionieren sofort. Keine API-Schlüssel für die Kernfunktionalität erforderlich &mdash; alles läuft über lokale DNS-Abfragen.

### Option 2: bunx (schneller)

```bash
bunx dns-security-mcp
```

### Option 3: Klonen

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Verbindung mit Ihrem KI-Agenten

<details open>
<summary><b>Claude Code</b></summary>

```bash
# Mit npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# Mit lokalem Klon
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Fügen Sie Folgendes zu `~/Library/Application Support/Claude/claude_desktop_config.json` hinzu:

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
<summary><b>Cursor / Windsurf / andere MCP-Clients</b></summary>

Gleiches JSON-Konfigurationsformat. Verweisen Sie den Befehl auf `npx dns-security-mcp` oder Ihren lokalen Installationspfad.

</details>

### Abfragen starten

```
Sie: "Prüfe, ob example.com DNS-Sicherheitsprobleme hat"
```

Das war's. Der Agent führt Aufklärung durch, validiert DNSSEC, prüft die E-Mail-Sicherheit, scannt auf Hijacking-Risiken und mehr &mdash; automatisch.

---

## Was die KI kann

### Vollständiges Sicherheitsaudit

```
Sie: "Führe ein umfassendes DNS-Sicherheitsaudit für target.com durch"

Agent: -> report_full_audit {domain: "target.com"}
       -> "Vollständiges DNS-Sicherheitsaudit für target.com:
          KRITISCH: 2 verwaiste CNAMEs (Subdomain-Takeover-Risiko)
          HOCH: DNSSEC nicht aktiviert — anfällig für Cache-Poisoning
          HOCH: DMARC-Richtlinie ist 'none' — E-Mail-Spoofing möglich
          MITTEL: MTA-STS nicht konfiguriert
          NIEDRIG: 2 NS-Server im selben /24-Subnetz
          Bewertung: 42/100 — erhebliche Verbesserungen erforderlich.
          Vollständiger SARIF-Bericht mit 8 Befunden generiert."
```

### E-Mail-Spoofing-Bewertung

```
Sie: "Kann jemand E-Mails von unserer Domain bigcorp.com fälschen?"

Agent: -> email_spoofability_score {domain: "bigcorp.com"}
       -> email_check_spf {domain: "bigcorp.com"}
       -> email_check_dmarc {domain: "bigcorp.com"}
       -> email_check_dkim {domain: "bigcorp.com"}
       -> "Spoofing-Bewertung: 72/100 (HOHES RISIKO)
          SPF: Vorhanden, aber verwendet ~all (Softfail) statt -all
          DKIM: Nur 1 Selektor gefunden (google), weitere fehlen
          DMARC: Richtlinie ist p=none ohne rua-Berichterstattung
          Empfehlung: SPF auf -all ändern, DMARC p=reject setzen,
          DKIM für alle sendenden Dienste hinzufügen."
```

### Subdomain-Takeover-Suche

```
Sie: "Prüfe alle Subdomains von startup.io auf Takeover-Risiko"

Agent: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
       -> hijack_dangling_cname {domain: "startup.io"}
       -> hijack_dangling_ns {domain: "startup.io"}
       -> hijack_dangling_mx {domain: "startup.io"}
       -> "4 gefährdete Subdomains gefunden:
          KRITISCH: docs.startup.io -> CNAME zu ReadTheDocs (nicht beansprucht)
          KRITISCH: staging.startup.io -> CNAME zu Heroku (App gelöscht)
          HOCH: old-blog.startup.io -> CNAME zu Ghost.io (abgelaufen)
          MITTEL: mail2.startup.io -> MX zeigt auf stillgelegten Server
          Alle 4 können von einem Angreifer übernommen werden. Sofortiges Handeln erforderlich."
```

### DNS-Tunneling-Erkennung

```
Sie: "Analysiere diese DNS-Abfragen auf Tunneling: [Liste verdächtiger Abfragen]"

Agent: -> tunnel_full_scan {queries: [...], timestamps: [...]}
       -> "Tunneling-Wahrscheinlichkeit: 94/100 (SEHR HOCH)
          Entropie: 4,8 Bit/Zeichen Durchschnitt (normal ist <3,5)
          Abfragelänge: 180+ Zeichen Durchschnitt (normal ist <50)
          Tool-Signatur: Entspricht iodine-Codierungsmuster
          Verdeckter Kanal: Beaconing in 30s-Intervallen erkannt
          TXT-Payloads: Base64-codierte Daten in Antworten
          Ergebnis: Aktiver DNS-Tunnel, wahrscheinlich iodine-basiertes C2."
```

### Typosquatting-Erkennung

```
Sie: "Finde Typosquatting-Domains, die auf mybank.com abzielen"

Agent: -> typo_full_scan {domain: "mybank.com", check_registered: true}
       -> "847 Typosquat-Varianten über 7 Techniken generiert.
          42 sind registriert und auflösbar:
          - myb4nk.com (Homoglyphe) -> löst auf zu 185.x.x.x (verdächtig)
          - mybank.co (TLD-Variation) -> geparkte Seite
          - my-bank.com (Combosquat) -> Phishing-Seite erkannt
          - mybanк.com (IDN/Kyrillisches 'к') -> Weiterleitung zu Credential-Harvester
          HOHES RISIKO: 4 Domains liefern aktiv Phishing-Inhalte aus.
          Takedown-Anträge für mybanк.com und my-bank.com empfohlen."
```

### Certificate-Transparency-Überwachung

```
Sie: "Überwache die in den letzten 7 Tagen für unsere Domain ausgestellten Zertifikate"

Agent: -> ct_monitor {domain: "company.com", days: 7}
       -> ct_unauthorized_detect {domain: "company.com"}
       -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
       -> "Zertifikatsaktivität für company.com (letzte 7 Tage):
          3 neue Zertifikate ausgestellt:
          - *.company.com von Let's Encrypt (erwartet)
          - api.company.com von DigiCert (erwartet)
          - company.com von GoGetSSL (NICHT AUTORISIERT — nicht in CAA)
          Bald ablaufend: 2 Zertifikate laufen innerhalb von 30 Tagen ab.
          Maßnahme: Das GoGetSSL-Zertifikat untersuchen — Ihr CAA-
          Eintrag erlaubt nur Let's Encrypt und DigiCert."
```

---

## Tool-Referenz (103 Tools)

### Kategorienübersicht

| Kategorie | Tools | Beschreibung |
|-----------|-------|--------------|
| :mag: [DNS-Aufklärung](#-dns-aufklärung-12) | 12 | Eintragsabfrage, Zonentransfer, Cache-Snooping, NSEC-Walking, Propagation, Split-Horizon |
| :shield: [DNSSEC-Validierung](#-dnssec-validierung-8) | 8 | Vertrauenskette, DS/DNSKEY/RRSIG/NSEC-Prüfungen, Algorithmus-Audit, Schlüsselwechsel |
| :email: [E-Mail-Sicherheit](#-e-mail-sicherheit-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, Spoofing-Bewertung |
| :warning: [Hijacking & Takeover](#-hijacking--takeover-9) | 9 | Verwaiste CNAME/NS/MX, Delegierungskette, DNS-Rebinding, Registrar-Sicherheit, BGP-Auswirkung |
| :hole: [DNS-Tunneling-Erkennung](#-dns-tunneling-erkennung-7) | 7 | Entropie-Analyse, Längenprüfungen, TXT-Payloads, Tool-Signaturen, verdeckte Kanäle |
| :lock: [Certificate Transparency](#-certificate-transparency-7) | 7 | CT-Log-Suche, Wildcard-Audit, Erkennung nicht autorisierter CAs, Ablaufüberwachung |
| :globe_with_meridians: [Domain-Intelligenz](#-domain-intelligenz-10) | 10 | WHOIS/RDAP, Domain-Alter, Historie, DGA-Erkennung, Reputation, Hosting-Informationen |
| :dart: [Typosquatting & Markenschutz](#-typosquatting--markenschutz-8) | 8 | Homoglyphe, Bitsquat, TLD-Variation, Combosquat, Soundsquat, IDN-Homograph, Tastaturproximität |
| :no_entry: [Blocklist & Reputation](#-blocklist--reputation-6) | 6 | DNSBL/RBL, SURBL, Phishing-Listen, Malware-Listen, Fast-Flux-Erkennung, Risikobewertung |
| :gear: [Infrastruktur-Sicherheit](#-infrastruktur-sicherheit-9) | 9 | Offener Resolver, Amplifikation, Rate-Limiting, Software-CVE, EDNS, TCP-Fallback, DNS-Cookies |
| :detective: [DNS-Datenschutz](#-dns-datenschutz-6) | 6 | DoH-, DoT-, DoQ-Tests, ECS-Leak-Erkennung, Resolver-Audit, DNS-Leak-Test |
| :biohazard: [Passives DNS & Threat-Intel](#-passives-dns--threat-intel-7) | 7 | Passives DNS, Co-Hosting, IP-zu-Domains, bösartige Feeds, C2-Erkennung, Sinkhole-Prüfung |
| :page_facing_up: [Compliance & Berichterstattung](#-compliance--berichterstattung-5) | 5 | RFC-Konformität, CIS-Benchmarks, Vollaudit, SARIF/Markdown/JSON-Berichte, Baseline-Vergleich |

---

<details open>
<summary><h3>:mag: DNS-Aufklärung (12)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `dns_lookup` | Alle DNS-Eintragstypen für eine Domain parallel auflösen |
| `dns_reverse` | PTR-Abfrage (Reverse-DNS) mit Forward-Confirmed-rDNS-Validierung (FCrDNS) durchführen |
| `dns_zone_transfer` | AXFR-Versuch (vollständiger Zonentransfer) gegen den Nameserver einer Domain über TCP |
| `dns_subdomain_enum` | Subdomains über passive CT-Log-Abfragen (Certificate Transparency) via crt.sh aufzählen |
| `dns_cache_snoop` | DNS-Cache-Snooping durch Senden einer nicht-rekursiven Abfrage (RD=0) an einen Nameserver |
| `dns_nsec_walk` | DNSSEC-NSEC-Zone-Walking zur Aufzählung von Domainnamen in einer signierten Zone |
| `dns_wildcard_detect` | Wildcard-DNS-Konfigurationen durch Auflösung zufälliger nicht-existierender Subdomains erkennen |
| `dns_server_fingerprint` | DNS-Server-Fingerprinting durch Abfrage von CHAOS-Klasse-TXT-Einträgen (version.bind) |
| `dns_recursive_check` | Testen, ob ein Nameserver ein offener rekursiver Resolver ist (RD=1 für externe Domain) |
| `dns_propagation` | DNS-Propagation durch Abfrage von 20+ global verteilten öffentlichen Resolvern prüfen |
| `dns_split_horizon` | Split-Horizon-DNS (Split-Brain) durch Vergleich interner und externer Resolver-Antworten erkennen |
| `dns_ttl_analysis` | DNS-TTL-Werte über alle Eintragstypen einer Domain analysieren |

</details>

<details>
<summary><h3>:shield: DNSSEC-Validierung (8)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `dnssec_validate` | Vollständige DNSSEC-Vertrauensketten-Validierung vom Root über TLD bis zur Domain |
| `dnssec_check_ds` | DS-Einträge (Delegation Signer) für eine Domain prüfen |
| `dnssec_check_dnskey` | Alle DNSKEY-Einträge für eine Domain auflisten |
| `dnssec_check_rrsig` | RRSIG-Einträge (Resource Record Signature) und deren Ablauf prüfen |
| `dnssec_check_nsec` | NSEC/NSEC3-Einträge für eine Domain prüfen |
| `dnssec_algorithm_audit` | Alle in DS-, DNSKEY- und RRSIG-Einträgen verwendeten DNSSEC-Algorithmen inventarisieren |
| `dnssec_key_rollover` | Auf DNSSEC-Schlüsselwechsel-Indikatoren prüfen |
| `dnssec_full_audit` | Umfassendes DNSSEC-Audit: alle 7 Prüfungen mit einheitlichem Bericht kombiniert |

</details>

<details>
<summary><h3>:email: E-Mail-Sicherheit (9)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `email_check_spf` | SPF-Eintrag (Sender Policy Framework) mit Mechanismus-Analyse prüfen |
| `email_check_dkim` | DKIM-Einträge durch Abfrage gängiger Selektoren (google, selector1, dkim, etc.) prüfen |
| `email_check_dmarc` | DMARC-Eintrag mit Richtlinien-Analyse und Berichtskonfiguration prüfen |
| `email_check_bimi` | BIMI-Eintrag (Brand Indicators for Message Identification) prüfen |
| `email_check_mta_sts` | MTA-STS-Konfiguration (Mail Transfer Agent Strict Transport Security) prüfen |
| `email_check_dane` | DANE/TLSA-Einträge für die MX-Hosts einer Domain prüfen |
| `email_check_ptr` | PTR- und FCrDNS-Einträge (Forward-Confirmed reverse DNS) für MX-Hosts prüfen |
| `email_spoofability_score` | E-Mail-Spoofing-Bewertung (0-100) basierend auf SPF, DKIM, DMARC berechnen |
| `email_full_audit` | Umfassendes E-Mail-Sicherheitsaudit über alle Protokolle |

</details>

<details>
<summary><h3>:warning: Hijacking & Takeover (9)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `hijack_dangling_cname` | Verwaiste CNAME-Einträge erkennen, die Subdomain-Takeover ermöglichen könnten |
| `hijack_dangling_ns` | Verwaiste NS-Einträge erkennen, die vollständiges Domain-Takeover ermöglichen könnten |
| `hijack_dangling_mx` | Verwaiste MX-Einträge erkennen, die E-Mail-Hijacking ermöglichen könnten |
| `hijack_ns_delegation` | Die DNS-Delegierungskette durchlaufen und Konsistenz überprüfen |
| `hijack_dns_rebinding` | DNS-Rebinding-Kandidaten durch IP-Änderungen in Kombination mit niedrigem TTL erkennen |
| `hijack_registrar_security` | Sicherheitsstatus des Domain-Registrars über RDAP prüfen |
| `hijack_change_monitor` | DNS-Eintragsänderungen durch Vergleich mit einer gespeicherten Baseline überwachen |
| `hijack_subdomain_takeover` | Vollständiger Subdomain-Takeover-Scan mittels CT-Logs und CNAME-Auflösung |
| `hijack_bgp_impact` | BGP-Auswirkung eines Domain-Hijackings über Team-Cymru-ASN-Abfrage bewerten |

</details>

<details>
<summary><h3>:hole: DNS-Tunneling-Erkennung (7)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `tunnel_entropy_analysis` | Shannon-Entropie pro Subdomain-Label zur Tunneling-Erkennung berechnen |
| `tunnel_query_length` | Subdomain-Label- und Gesamtabfragelängen zur Anomalie-Erkennung messen |
| `tunnel_txt_payload` | Codierte Payloads in TXT-Einträgen erkennen: Base64, Hex, Binärmarker |
| `tunnel_record_anomaly` | Abfragen auf Eintragstyp-Missbrauchsmuster analysieren, die bei Tunneling verwendet werden |
| `tunnel_tool_signatures` | Muster mit bekannten Tools abgleichen: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Verdeckte Kanäle durch Beaconing-Timing-Analyse und Label-Muster-Analyse erkennen |
| `tunnel_full_scan` | Alle 6 Tunnel-Prüfungen mit Gesamtwahrscheinlichkeits-Score (0-100) kombiniert |

</details>

<details>
<summary><h3>:lock: Certificate Transparency (7)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `ct_search` | CT-Logs über crt.sh nach für eine Domain ausgestellten Zertifikaten durchsuchen |
| `ct_wildcard_audit` | CT-Logs auf Wildcard-Zertifikate auditieren |
| `ct_unauthorized_detect` | Nicht autorisierte Zertifikate durch Abgleich von CT-Logs mit CAA-Einträgen erkennen |
| `ct_monitor` | CT-Logs auf kürzlich ausgestellte Zertifikate innerhalb von N Tagen überwachen |
| `ct_check_caa` | CAA-DNS-Einträge (Certification Authority Authorization) prüfen |
| `ct_cert_inventory` | Vollständiges Zertifikatsinventar aus CT-Logs erstellen |
| `ct_expiry_monitor` | Zertifikate finden, die innerhalb von N Tagen ablaufen |

</details>

<details>
<summary><h3>:globe_with_meridians: Domain-Intelligenz (10)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `domain_whois` | RDAP für Domain-WHOIS-Informationen abfragen |
| `domain_age` | Domain-Alter über RDAP-Erstellungsdatum bestimmen |
| `domain_history` | Domain-Ereignishistorie aus RDAP abrufen |
| `domain_expiry_risk` | Domain-Ablaufrisiko über RDAP bewerten |
| `domain_parked_detect` | Erkennen, ob eine Domain eine geparkte/Verkaufsseite ist |
| `domain_dga_detect` | Domains auf DGA-Merkmale (Domain Generation Algorithm) analysieren |
| `domain_newly_registered` | CT-Logs nach kürzlich ausgestellten Zertifikaten durchsuchen, um neue Domains zu entdecken |
| `domain_reputation` | Domain-Reputationsprüfung aus mehreren Quellen |
| `domain_hosting_info` | Hosting-Infrastruktur-Details für eine Domain abrufen |
| `domain_related` | Verwandte Domains über gemeinsame NS, MX, IP und CT-Koinzidenzen finden |

</details>

<details>
<summary><h3>:dart: Typosquatting & Markenschutz (8)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `typo_homoglyph` | Visuell ähnliche Domain-Varianten generieren (o/0, l/1, rn/m, kyrillische Lookalikes) |
| `typo_bitsquat` | Alle Einzelbit-Flip-Varianten jedes Zeichens in der Domain generieren |
| `typo_tld_variation` | Gängige TLD-Verwechslungen testen (.com/.co/.cm/.om/.net, etc.) |
| `typo_combosquat` | Marke+Schlüsselwort-Kombinationen generieren (login-, secure-, my-, -app, etc.) |
| `typo_soundsquat` | Phonetisch ähnliche Varianten durch Klangsubstitutionen generieren |
| `typo_idn_homograph` | IDN-Homograph-Varianten mit kyrillischen, griechischen, armenischen Zeichen generieren |
| `typo_keyboard_proximity` | QWERTY-Tastaturproximität-Tippfehler generieren: benachbarte Tasten, Auslassungen, Verdopplungen, Vertauschungen |
| `typo_full_scan` | Alle 7 Typosquatting-Techniken mit optionaler Registrierungsprüfung kombiniert |

</details>

<details>
<summary><h3>:no_entry: Blocklist & Reputation (6)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `bl_check_dnsbl` | Eine IP gegen mehrere DNS-basierte Blocklisten (DNSBL/RBL) prüfen |
| `bl_check_surbl` | Eine Domain gegen domain-basierte Blocklisten (SURBL, Spamhaus DBL, URIBL) prüfen |
| `bl_check_phishing` | Domain auf Phishing-Indikatoren über Blocklisten und Domain-Alter prüfen |
| `bl_check_malware` | Domain gegen Malware-spezifische Blocklisten (abuse.ch, etc.) prüfen |
| `bl_fast_flux_detect` | Fast-Flux-DNS-Verhalten über mehrere zeitgesteuerte Auflösungen erkennen |
| `bl_domain_score` | Aggregierte Domain-Risikobewertung (0-100) aus DNSBL, Alter, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Infrastruktur-Sicherheit (9)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `infra_open_resolver` | Testen, ob ein Nameserver ein offener Resolver ist, der externe rekursive Abfragen akzeptiert |
| `infra_amplification` | DNS-Amplifikationsfaktor eines Nameservers messen |
| `infra_rate_limiting` | Response-Rate-Limiting (RRL) eines Nameservers testen |
| `infra_software_cve` | DNS-Server-Software über CHAOS version.bind fingerabdrucken |
| `infra_edns_compliance` | EDNS0-Konformität eines Nameservers testen |
| `infra_tcp_fallback` | TCP-Fallback-Unterstützung für große Antworten testen |
| `infra_dns_cookie` | DNS-Cookie-Unterstützung (RFC 7873) testen |
| `infra_axfr_protection` | Zonentransfer-Schutz (AXFR) testen |
| `infra_ns_diversity` | Nameserver-Diversität analysieren (Anzahl, ASN-Verteilung, /24-Subnetze) |

</details>

<details>
<summary><h3>:detective: DNS-Datenschutz (6)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `privacy_doh_test` | DNS-over-HTTPS (DoH) Endpunkt-Konnektivität und Antwort testen |
| `privacy_dot_test` | DNS-over-TLS (DoT) Endpunkt-Konnektivität und Sicherheit testen |
| `privacy_doq_test` | DNS-over-QUIC (DoQ) Unterstützung testen |
| `privacy_ecs_leak` | EDNS-Client-Subnet-Leak (ECS) auf einem Resolver testen |
| `privacy_resolver_audit` | Umfassendes Datenschutz-Audit eines DNS-Resolvers |
| `privacy_leak_test` | DNS-Leak-Test: Ermitteln, welche(n) Resolver Ihr System tatsächlich verwendet |

</details>

<details>
<summary><h3>:biohazard: Passives DNS & Threat-Intel (7)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `threat_passive_dns` | Passive-DNS-Daten für eine Domain abfragen |
| `threat_cohosting` | Domain-Co-Hosting über Reverse-DNS und CT-Logs analysieren |
| `threat_ip_to_domains` | IP über PTR-Einträge und CT-Log-Suchen zu allen bekannten Domains auflösen |
| `threat_malicious_feed` | Domain gegen kostenlose Threat-Intelligence-Feeds prüfen (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Domains auf C2-Indikatoren analysieren: DGA-Score, Fast-Flux, niedriger TTL, DNSBL |
| `threat_actor_infra` | Domain-Infrastruktur kartieren: NS, MX, IP, ASN (Team Cymru), Registrar (RDAP) |
| `threat_sinkhole_check` | Prüfen, ob eine Domain zu bekannten Sinkhole-Betreibern auflöst (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Compliance & Berichterstattung (5)</h3></summary>

| Tool | Beschreibung |
|------|--------------|
| `report_rfc_compliance` | Konformität mit RFC 1035, 4034, 6891, 7208, 7489 testen |
| `report_best_practice` | CIS-DNS-Benchmark-Prüfungen: DNSSEC, E-Mail-Auth, NS-Diversität, Zonentransfer, Versions-Verschleierung |
| `report_full_audit` | Umfassendes Audit über alle Kategorien mit Schweregraden |
| `report_generate` | Vollständiges Audit mit Ausgabe im JSON-, Markdown- oder SARIF-Format |
| `report_compare` | Aktuelles Audit mit einer vorherigen Baseline vergleichen, um Abweichungen zu erkennen |

</details>

---

## Konfiguration

### Umgebungsvariablen

Alle Umgebungsvariablen sind **optional**. Die Kernfunktionalität (103 Tools) arbeitet vollständig über lokale DNS-Abfragen ohne externe API-Aufrufe.

```bash
# Optional: Benutzerdefinierter DNS-Resolver (Standard: System-Resolver)
export DNS_RESOLVER=8.8.8.8

# Optional: SecurityTrails-API für angereicherte passive DNS-Daten
export SECURITYTRAILS_API_KEY=your-key

# Optional: VirusTotal-API für Domain-Reputations-Anreicherung
export VIRUSTOTAL_API_KEY=your-key

# Optional: Google Safe Browsing API für Phishing/Malware-URL-Prüfungen
export SAFEBROWSING_API_KEY=your-key
```

| Variable | Erforderlich | Was sie ermöglicht |
|----------|-------------|-------------------|
| `DNS_RESOLVER` | Nein | Überschreibt den System-DNS-Resolver für alle Abfragen |
| `SECURITYTRAILS_API_KEY` | Nein | Angereicherte passive DNS- und Domain-Intelligence-Daten |
| `VIRUSTOTAL_API_KEY` | Nein | Domain-Reputationsbewertung über VirusTotal |
| `SAFEBROWSING_API_KEY` | Nein | Google-Safe-Browsing-Prüfungen für Phishing/Malware-Domains |

**Ohne API-Schlüssel** funktionieren alle 103 Tools über lokale DNS-Abfragen, öffentliche DNS-Resolver, RDAP, crt.sh (Certificate Transparency) und DNS-basierte Blocklisten. API-Schlüssel fügen lediglich optionale Anreicherung durch Drittanbieter-Threat-Intelligence-Dienste hinzu.

---

## CLI-Nutzung

```bash
# Hilfe anzeigen
npx dns-security-mcp --help

# Alle 103 Tools mit Beschreibungen auflisten
npx dns-security-mcp --list

# Beliebiges Tool direkt von der Kommandozeile ausführen
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Mit Bun (schnellerer Start)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Mit benutzerdefiniertem DNS-Resolver
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Architektur

```
src/
  index.ts                # CLI-Einstiegspunkt (--help, --list, --tool, stdio-Server)
  protocol/
    mcp-server.ts         # MCP-Server-Setup (stdio-Transport)
    tools.ts              # Tool-Registry — alle 103 Tools hier zusammengestellt
  types/
    index.ts              # Gemeinsame Typen (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Gemeinsamer DNS-Abfrage-Client (UDP/TCP, dns-packet)
    rate-limiter.ts       # Rate-Limiter pro Provider
    cache.ts              # TTL-Cache für DNS-Antworten
  dns/                    # DNS-Aufklärungstools (12)
  dnssec/                 # DNSSEC-Validierungstools (8)
  email/                  # E-Mail-Sicherheitstools (9)
  hijack/                 # Hijacking- & Takeover-Tools (9)
  tunnel/                 # DNS-Tunneling-Erkennungstools (7)
  ct/                     # Certificate-Transparency-Tools (7)
  domain/                 # Domain-Intelligenz-Tools (10)
  typo/                   # Typosquatting- & Markenschutz-Tools (8)
  blocklist/              # Blocklist- & Reputations-Tools (6)
  infra/                  # Infrastruktur-Sicherheitstools (9)
  privacy/                # DNS-Datenschutz-Tools (6)
  threat/                 # Passive-DNS- & Threat-Intel-Tools (7)
  report/                 # Compliance- & Berichtstools (5)
  data/                   # Statische Daten (DKIM-Selektoren, DNSBL-Listen, Tool-Signaturen)
```

**Design-Entscheidungen:**

- **3 Abhängigkeiten, sonst nichts** &mdash; `@modelcontextprotocol/sdk` für das MCP-Protokoll, `zod` für Eingabevalidierung, `dns-packet` für die Erstellung roher DNS-Pakete. Kein aufgeblähter Abhängigkeitsbaum. Keine nativen Module. Keine C-Bindings.
- **100% lokaler Kern** &mdash; Jedes Tool arbeitet über direkte DNS-Abfragen mit `dgram` (UDP) und `net` (TCP) Sockets sowie `dns-packet` für die Wire-Format-Codierung/Decodierung. Keine externen API-Aufrufe für die Kernfunktionalität erforderlich.
- **13 Provider, 1 Server** &mdash; Jede Sicherheitskategorie ist ein unabhängiges Modul. Der KI-Agent wählt basierend auf dem Untersuchungskontext die passenden Tools aus.
- **Roher DNS-Zugriff** &mdash; Im Gegensatz zu Tools, die auf `dns.resolve()` aufbauen, erstellt dns-security-mcp rohe DNS-Pakete. Dies ermöglicht DNSSEC-Eintragsabfragen (DS, DNSKEY, RRSIG, NSEC), CHAOS-Klasse-Abfragen (version.bind), nicht-rekursive Abfragen (Cache-Snooping), AXFR-Versuche (Zonentransfer) und EDNS-Optionen &mdash; nichts davon ist mit dem integrierten DNS-Modul von Node möglich.
- **TTL-Caching** &mdash; DNS-Antworten werden unter Berücksichtigung der TTL-Werte zwischengespeichert. CT-Log-Abfragen werden 15 Minuten gecacht. RDAP-Antworten werden 10 Minuten gecacht. Verhindert redundante Abfragen bei Multi-Tool-Workflows.
- **Graceful Degradation** &mdash; Fehlende API-Schlüssel lassen den Server niemals abstürzen. Optionale Anreicherungstools geben klare Meldungen zurück: "Set SECURITYTRAILS_API_KEY for enriched passive DNS data."
- **Mehrere Ausgabeformate** &mdash; Berichte können als JSON (maschinenlesbar), Markdown (menschenlesbar) oder SARIF (IDE/CI-Integration) generiert werden.

---

## Teil der MCP Security Suite

| Projekt | Bereich | Tools |
|---------|---------|-------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Browserbasierte Sicherheitstests | 39 Tools |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Cloud-Sicherheit (AWS/Azure/GCP) | 38 Tools |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | GitHub-Sicherheitsstatus | 39 Tools |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Schwachstellen-Intelligenz | 23 Tools |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT & Aufklärung | 37 Tools |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Darknet & Threat-Intelligence | 66 Tools |
| **dns-security-mcp** | **DNS-Sicherheitsintelligenz** | **103 Tools** |

---

## Mitwirken

Beiträge sind willkommen. Siehe [CONTRIBUTING.md](../CONTRIBUTING.md) für Richtlinien.

---

<p align="center">
<b>Nur für autorisierte Sicherheitstests und -bewertungen.</b><br>
Stellen Sie stets sicher, dass Sie eine ordnungsgemäße Genehmigung haben, bevor Sie DNS-Sicherheitstests an einem Ziel durchführen.
</p>

<p align="center">
  <a href="../LICENSE">MIT-Lizenz</a> &bull; Erstellt von <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

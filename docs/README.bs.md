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
  <strong>Bosanski</strong> |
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

<h3 align="center">Najsveobuhvatniji DNS sigurnosni alat za AI agente.</h3>

<p align="center">
  DNSSEC validacija, detekcija preuzimanja poddomena, analiza DNS tuneliranja, typosquatting, revizija sigurnosti e-pošte, praćenje transparentnosti certifikata, provjera bloklisti, ojačavanje infrastrukture &mdash; objedinjeno u jedan MCP server.<br>
  <b>103 alata. 13 kategorija. 3 zavisnosti. 100% lokalno.</b> Nije potreban nijedan eksterni API poziv za osnovnu funkcionalnost.
</p>

<br>

<p align="center">
  <a href="#problem">Problem</a> &bull;
  <a href="#po-čemu-se-razlikuje">Po čemu se razlikuje</a> &bull;
  <a href="#brzi-početak">Brzi početak</a> &bull;
  <a href="#šta-ai-može-uraditi">Šta AI može uraditi</a> &bull;
  <a href="#referenca-alata-103-alata">Alati (103)</a> &bull;
  <a href="#konfiguracija">Konfiguracija</a> &bull;
  <a href="#korištenje-iz-komandne-linije">Komandna linija</a> &bull;
  <a href="#arhitektura">Arhitektura</a> &bull;
  <a href="../CONTRIBUTING.md">Doprinos</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Licenca"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 alata">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 zavisnosti">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API ključevi opcionalni">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp demo" width="800">
</p>

---

## Problem

DNS je temelj svakog internet servisa i najzapostavljenija napadna površina. Pogrešno konfigurisan DNSSEC, viseći CNAME zapisi, nedostajući SPF/DKIM/DMARC, DNS tuneliranje, typosquatting domeni, certifikati koji ističu, otvoreni resolveri &mdash; vektori napada su svuda, ali alati za njihovo otkrivanje su raštrkani po desetinama specijalizovanih programa, svaki sa svojom sintaksom, svojim formatom izlaza i svojom krivuljom učenja.

```
Tradicionalni DNS sigurnosni tok rada:
  provjera DNS zapisa              ->  dig / nslookup (ručno parsiranje)
  validacija DNSSEC-a              ->  dnsviz.net web UI + delv CLI
  revizija sigurnosti e-pošte      ->  mxtoolbox.com + dmarcian.com (2 web UI-a)
  detekcija preuzimanja poddomena  ->  subjack / nuclei + ručna provjera CNAME-a
  pronalaženje DNS tuneliranja     ->  Wireshark pcap + prilagođene skripte
  praćenje certifikata             ->  crt.sh web UI + certspotter
  provjera typosquattinga          ->  dnstwist CLI + ručna provjera
  skeniranje bloklisti             ->  multirbl.valli.org + spamhaus pretraga
  testiranje infrastrukture        ->  višestruki CLI alati + web provjere
  generisanje izvještaja o usklađenosti -> kopiraj-zalijepi sve u dokument
  ─────────────────────────────────
  Ukupno: 8+ alata, 5+ web UI-a, sati ručne korelacije
```

**dns-security-mcp** pruža vašem AI agentu 103 alata u 13 kategorija putem [Model Context Protocola](https://modelcontextprotocol.io). Agent izvodi DNS izviđanje, validira DNSSEC lance, revidira autentikaciju e-pošte, detektuje rizike od preuzimanja, identificira tuneliranje, prati certifikate, otkriva typosquatting, provjerava blokliste, ojačava infrastrukturu i generiše izvještaje o usklađenosti &mdash; sve u jednom razgovoru, sve iz lokalnih DNS upita.

```
Sa dns-security-mcp:
  Vi: "Pokreni potpunu sigurnosnu reviziju za example.com"

  Agent: -> dns_lookup: 14 tipova zapisa razriješeno, 3 nameservera pronađena
         -> dnssec_full_audit: DNSSEC potpisan, lanac validan, RRSIG ističe za 12 dana
         -> email_full_audit: SPF prisutan (strogi), DKIM pronađen (3 selektora),
            DMARC p=reject — odlična sigurnost e-pošte
         -> hijack_subdomain_takeover: 2 viseća CNAME-a detektovana (staging, old-api)
         -> ct_unauthorized_detect: 1 certifikat od neovlaštenog CA pronađen
         -> bl_domain_score: Ocjena rizika 15/100 — čisto
         -> infra_ns_diversity: 4 NS-a u 3 ASN-a — dobra raznolikost
         -> report_generate: Potpuni SARIF izvještaj generisan

         "example.com ima jaku DNS i sigurnosnu poziciju e-pošte.
          Dva kritična nalaza: staging.example.com i old-api.example.com
          imaju viseće CNAME zapise koji pokazuju na dekomisionirane servise —
          neposredan rizik od preuzimanja poddomena. Jedan certifikat od
          neovlaštenog CA (Let's Debug) pronađen je u CT logovima. DNSSEC RRSIG
          ističe za 12 dana — zakažite rotaciju ključeva."
```

---

## Po čemu se razlikuje

Većina DNS alata vam daje sirove zapise. dns-security-mcp daje vašem AI agentu sposobnost da **rasuđuje o cijeloj DNS napadnoj površini istovremeno**.

<table>
<thead>
<tr>
<th></th>
<th>Tradicionalni pristup</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Interfejs</b></td>
<td>8+ CLI alata, 5+ web UI-a, ručno parsiranje</td>
<td>MCP &mdash; AI agent poziva alate konverzacijski</td>
</tr>
<tr>
<td><b>Pokrivenost</b></td>
<td>Jedna kategorija u isto vrijeme</td>
<td>13 kategorija, 103 alata upitana paralelno</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net za vizualizaciju, delv za validaciju</td>
<td>Agent validira potpuni lanac povjerenja, provjerava DS/DNSKEY/RRSIG/NSEC, revidira algoritme, detektuje rotaciju ključeva</td>
</tr>
<tr>
<td><b>Sigurnost e-pošte</b></td>
<td>mxtoolbox + dmarcian + ručne provjere</td>
<td>Agent provjerava SPF + DKIM (12 selektora) + DMARC + BIMI + MTA-STS + DANE + PTR + ocjenu podložnosti lažiranju</td>
</tr>
<tr>
<td><b>Preuzimanje</b></td>
<td>subjack za CNAME-ove, ručna provjera NS/MX</td>
<td>Agent provjerava viseće CNAME + NS + MX, lanac delegacije, DNS rebinding, sigurnost registrara, BGP uticaj</td>
</tr>
<tr>
<td><b>Tuneliranje</b></td>
<td>Wireshark + prilagođene skripte</td>
<td>Agent pokreće analizu entropije, provjere dužine, detekciju TXT korisnih podataka, potpise alata (iodine, dnscat2, Cobalt Strike), analizu tajminga skrivenih kanala</td>
</tr>
<tr>
<td><b>API ključevi</b></td>
<td>Razni, često obavezni</td>
<td>100% lokalna jezgra &mdash; API ključevi opcionalni samo za obogaćivanje</td>
</tr>
<tr>
<td><b>Zavisnosti</b></td>
<td>Desetine alata za instalaciju</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 zavisnosti, nula konfiguracije</td>
</tr>
<tr>
<td><b>Izlaz</b></td>
<td>Sirovi tekst, ručna korelacija</td>
<td>JSON, Markdown ili SARIF izvještaji &mdash; AI automatski korelira nalaze</td>
</tr>
</tbody>
</table>

---

## Brzi početak

### Opcija 1: npx (bez instalacije)

```bash
npx dns-security-mcp
```

Svih 103 alata rade odmah. Nisu potrebni API ključevi za osnovnu funkcionalnost &mdash; sve radi putem lokalnih DNS upita.

### Opcija 2: bunx (brže)

```bash
bunx dns-security-mcp
```

### Opcija 3: Kloniraj

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Povežite se sa vašim AI agentom

<details open>
<summary><b>Claude Code</b></summary>

```bash
# Sa npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# Sa lokalnim klonom
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Dodajte u `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "dns-security": {
      "command": "npx",
      "args": ["-y", "dns-security-mcp"],
      "env": {
        "SECURITYTRAILS_API_KEY": "opcionalno",
        "VIRUSTOTAL_API_KEY": "opcionalno",
        "SAFEBROWSING_API_KEY": "opcionalno",
        "DNS_RESOLVER": "opcionalno"
      }
    }
  }
}
```

</details>

<details>
<summary><b>Cursor / Windsurf / drugi MCP klijenti</b></summary>

Isti JSON konfiguracijski format. Usmjerite komandu na `npx dns-security-mcp` ili putanju vaše lokalne instalacije.

</details>

### Počnite s upitima

```
Vi: "Provjeri da li example.com ima bilo kakve DNS sigurnosne probleme"
```

To je to. Agent pokreće izviđanje, validira DNSSEC, provjerava sigurnost e-pošte, skenira rizike od preuzimanja i još mnogo toga &mdash; automatski.

---

## Šta AI može uraditi

### Potpuna sigurnosna revizija

```
Vi: "Pokreni sveobuhvatnu DNS sigurnosnu reviziju za target.com"

Agent: -> report_full_audit {domain: "target.com"}
       -> "Potpuna DNS sigurnosna revizija za target.com:
          KRITIČNO: 2 viseća CNAME-a (rizik od preuzimanja poddomena)
          VISOKO: DNSSEC nije omogućen — ranjiv na trovanje keša
          VISOKO: DMARC politika je 'none' — moguće lažiranje e-pošte
          SREDNJE: MTA-STS nije konfigurisan
          NISKO: 2 NS servera u istoj /24 podmreži
          Ocjena: 42/100 — potrebna su značajna poboljšanja.
          Potpuni SARIF izvještaj generisan sa 8 nalaza."
```

### Procjena podložnosti lažiranju e-pošte

```
Vi: "Može li neko lažirati e-poštu sa našeg domena bigcorp.com?"

Agent: -> email_spoofability_score {domain: "bigcorp.com"}
       -> email_check_spf {domain: "bigcorp.com"}
       -> email_check_dmarc {domain: "bigcorp.com"}
       -> email_check_dkim {domain: "bigcorp.com"}
       -> "Ocjena podložnosti lažiranju: 72/100 (VISOK RIZIK)
          SPF: Prisutan ali koristi ~all (softfail) umjesto -all
          DKIM: Pronađen samo 1 selektor (google), nedostaju ostali
          DMARC: Politika je p=none bez rua izvještavanja
          Preporuka: Promijenite SPF na -all, postavite DMARC p=reject,
          dodajte DKIM za sve servise za slanje."
```

### Lov na preuzimanje poddomena

```
Vi: "Provjeri sve poddomene startup.io za rizik od preuzimanja"

Agent: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
       -> hijack_dangling_cname {domain: "startup.io"}
       -> hijack_dangling_ns {domain: "startup.io"}
       -> hijack_dangling_mx {domain: "startup.io"}
       -> "Pronađena 4 poddomena u riziku:
          KRITIČNO: docs.startup.io -> CNAME na ReadTheDocs (nezauzeto)
          KRITIČNO: staging.startup.io -> CNAME na Heroku (aplikacija obrisana)
          VISOKO: old-blog.startup.io -> CNAME na Ghost.io (isteklo)
          SREDNJE: mail2.startup.io -> MX pokazuje na dekomisionirani server
          Sva 4 može preuzeti napadač. Potrebna hitna akcija."
```

### Detekcija DNS tuneliranja

```
Vi: "Analiziraj ove DNS upite za tuneliranje: [lista sumnjivih upita]"

Agent: -> tunnel_full_scan {queries: [...], timestamps: [...]}
       -> "Vjerovatnoća tuneliranja: 94/100 (VEOMA VISOKA)
          Entropija: 4.8 bita/znak prosjek (normalno je <3.5)
          Dužina upita: 180+ znakova prosjek (normalno je <50)
          Potpis alata: Odgovara iodine obrascu kodiranja
          Skriveni kanal: Otkriveno signaliziranje u intervalima od 30s
          TXT korisni podaci: Base64-kodirani podaci u odgovorima
          Presuda: Aktivan DNS tunel, vjerovatno iodine-bazirani C2."
```

### Detekcija typosquattinga

```
Vi: "Pronađi typosquatting domene koji ciljaju mybank.com"

Agent: -> typo_full_scan {domain: "mybank.com", check_registered: true}
       -> "Generisano 847 typosquat varijanti u 7 tehnika.
          42 su registrovane i razrješavaju:
          - myb4nk.com (homoglif) -> razrješava na 185.x.x.x (sumnjivo)
          - mybank.co (TLD varijacija) -> parkirana stranica
          - my-bank.com (combosquat) -> detektovana phishing stranica
          - mybanк.com (IDN/ćirilica 'к') -> preusmjeravanje na sakupljač akreditiva
          VISOK RIZIK: 4 domena aktivno serviraju phishing sadržaj.
          Preporučujemo zahtjeve za uklanjanje za mybanк.com i my-bank.com."
```

### Praćenje transparentnosti certifikata

```
Vi: "Prati certifikate izdane za naš domen u posljednjih 7 dana"

Agent: -> ct_monitor {domain: "company.com", days: 7}
       -> ct_unauthorized_detect {domain: "company.com"}
       -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
       -> "Aktivnost certifikata za company.com (posljednjih 7 dana):
          3 nova certifikata izdana:
          - *.company.com od Let's Encrypt (očekivano)
          - api.company.com od DigiCert (očekivano)
          - company.com od GoGetSSL (NEOVLAŠTENO — nije u CAA)
          Uskoro ističu: 2 certifikata ističu u roku od 30 dana.
          Akcija: Istražite GoGetSSL certifikat — vaš CAA
          zapis dozvoljava samo Let's Encrypt i DigiCert."
```

---

## Referenca alata (103 alata)

### Pregled kategorija

| Kategorija | Alati | Opis |
|----------|-------|-------------|
| :mag: [DNS izviđanje](#-dns-izviđanje-12) | 12 | Pretraga zapisa, transfer zone, njušenje keša, NSEC obilazak, propagacija, split-horizon |
| :shield: [DNSSEC validacija](#-dnssec-validacija-8) | 8 | Lanac povjerenja, provjere DS/DNSKEY/RRSIG/NSEC, revizija algoritama, rotacija ključeva |
| :email: [Sigurnost e-pošte](#-sigurnost-e-pošte-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, ocjenjivanje podložnosti lažiranju |
| :warning: [Preuzimanje i otmica](#-preuzimanje-i-otmica-9) | 9 | Viseći CNAME/NS/MX, lanac delegacije, DNS rebinding, sigurnost registrara, BGP uticaj |
| :hole: [Detekcija DNS tuneliranja](#-detekcija-dns-tuneliranja-7) | 7 | Analiza entropije, provjere dužine, TXT korisni podaci, potpisi alata, skriveni kanali |
| :lock: [Transparentnost certifikata](#-transparentnost-certifikata-7) | 7 | Pretraga CT logova, revizija wildcarda, detekcija neovlaštenih CA, praćenje isteka |
| :globe_with_meridians: [Domen inteligencija](#-domen-inteligencija-10) | 10 | WHOIS/RDAP, starost domena, historija, DGA detekcija, reputacija, informacije o hostingu |
| :dart: [Typosquatting i zaštita brenda](#-typosquatting-i-zaštita-brenda-8) | 8 | Homoglif, bitsquat, TLD varijacija, combosquat, soundsquat, IDN homograf, blizina tastature |
| :no_entry: [Blokliste i reputacija](#-blokliste-i-reputacija-6) | 6 | DNSBL/RBL, SURBL, phishing liste, malware liste, detekcija fast-fluxa, ocjena rizika |
| :gear: [Sigurnost infrastrukture](#-sigurnost-infrastrukture-9) | 9 | Otvoreni resolver, amplifikacija, ograničenje brzine, softverski CVE, EDNS, TCP fallback, DNS kolačići |
| :detective: [DNS privatnost](#-dns-privatnost-6) | 6 | DoH, DoT, DoQ testiranje, detekcija ECS curenja, revizija resolvera, test DNS curenja |
| :biohazard: [Pasivni DNS i obavještajne prijetnje](#-pasivni-dns-i-obavještajne-prijetnje-7) | 7 | Pasivni DNS, ko-hosting, IP-u-domene, maliciozni feedovi, C2 detekcija, provjera sinkholea |
| :page_facing_up: [Usklađenost i izvještavanje](#-usklađenost-i-izvještavanje-5) | 5 | RFC usklađenost, CIS mjerila, potpuna revizija, SARIF/Markdown/JSON izvještaji, poređenje sa baznom linijom |

---

<details open>
<summary><h3>:mag: DNS izviđanje (12)</h3></summary>

| Alat | Opis |
|------|-------------|
| `dns_lookup` | Razriješi sve tipove DNS zapisa za domen paralelno |
| `dns_reverse` | Izvrši PTR (obrnuti DNS) pretragu sa Forward Confirmed rDNS (FCrDNS) validacijom |
| `dns_zone_transfer` | Pokušaj AXFR (potpuni transfer zone) prema nameserveru domena putem TCP |
| `dns_subdomain_enum` | Enumeracija poddomena korištenjem pasivnih CT (transparentnost certifikata) pretraga logova putem crt.sh |
| `dns_cache_snoop` | Izvrši DNS njušenje keša slanjem nerekurzivnog upita (RD=0) nameserveru |
| `dns_nsec_walk` | Pokušaj DNSSEC NSEC obilazak zone za enumeraciju imena domena u potpisanoj zoni |
| `dns_wildcard_detect` | Detektuj wildcard DNS konfiguracije razrješavanjem nasumičnih nepostojećih poddomena |
| `dns_server_fingerprint` | Identifikuj DNS server upitom CHAOS klase TXT zapisa (version.bind) |
| `dns_recursive_check` | Testiraj da li je nameserver otvoreni rekurzivni resolver (RD=1 za eksterni domen) |
| `dns_propagation` | Provjeri DNS propagaciju upitima prema 20+ globalno distribuiranih javnih resolvera |
| `dns_split_horizon` | Detektuj split-horizon (split-brain) DNS poređenjem odgovora internog i eksternog resolvera |
| `dns_ttl_analysis` | Analiziraj DNS TTL vrijednosti za sve tipove zapisa domena |

</details>

<details>
<summary><h3>:shield: DNSSEC validacija (8)</h3></summary>

| Alat | Opis |
|------|-------------|
| `dnssec_validate` | Potpuna validacija DNSSEC lanca povjerenja od korijena do TLD-a do domena |
| `dnssec_check_ds` | Provjeri DS (Delegation Signer) zapise za domen |
| `dnssec_check_dnskey` | Izlistaj sve DNSKEY zapise za domen |
| `dnssec_check_rrsig` | Provjeri RRSIG (Resource Record Signature) zapise i istek |
| `dnssec_check_nsec` | Provjeri NSEC/NSEC3 zapise za domen |
| `dnssec_algorithm_audit` | Inventar svih DNSSEC algoritama korištenih u DS, DNSKEY i RRSIG zapisima |
| `dnssec_key_rollover` | Provjeri indikatore rotacije DNSSEC ključeva |
| `dnssec_full_audit` | Sveobuhvatna DNSSEC revizija: svih 7 provjera kombinovanih sa objedinjenim izvještajem |

</details>

<details>
<summary><h3>:email: Sigurnost e-pošte (9)</h3></summary>

| Alat | Opis |
|------|-------------|
| `email_check_spf` | Provjeri SPF (Sender Policy Framework) zapis sa analizom mehanizama |
| `email_check_dkim` | Provjeri DKIM zapise ispitivanjem uobičajenih selektora (google, selector1, dkim, itd.) |
| `email_check_dmarc` | Provjeri DMARC zapis sa analizom politike i konfiguracije izvještavanja |
| `email_check_bimi` | Provjeri BIMI (Brand Indicators for Message Identification) zapis |
| `email_check_mta_sts` | Provjeri MTA-STS (Mail Transfer Agent Strict Transport Security) konfiguraciju |
| `email_check_dane` | Provjeri DANE/TLSA zapise za MX hostove domena |
| `email_check_ptr` | Provjeri PTR i FCrDNS (Forward-Confirmed reverse DNS) za MX hostove |
| `email_spoofability_score` | Izračunaj ocjenu podložnosti lažiranju e-pošte (0-100) na osnovu SPF, DKIM, DMARC |
| `email_full_audit` | Sveobuhvatna revizija sigurnosti e-pošte kroz sve protokole |

</details>

<details>
<summary><h3>:warning: Preuzimanje i otmica (9)</h3></summary>

| Alat | Opis |
|------|-------------|
| `hijack_dangling_cname` | Detektuj viseće CNAME zapise koji bi mogli omogućiti preuzimanje poddomena |
| `hijack_dangling_ns` | Detektuj viseće NS zapise koji bi mogli omogućiti potpuno preuzimanje domena |
| `hijack_dangling_mx` | Detektuj viseće MX zapise koji bi mogli omogućiti otmicu e-pošte |
| `hijack_ns_delegation` | Prati DNS lanac delegacije i provjeri konzistentnost |
| `hijack_dns_rebinding` | Detektuj kandidate za DNS rebinding putem promjena IP-a kombinovanih sa niskim TTL-om |
| `hijack_registrar_security` | Provjeri sigurnosnu poziciju registrara domena putem RDAP |
| `hijack_change_monitor` | Prati promjene DNS zapisa poređenjem sa pohranjenom baznom linijom |
| `hijack_subdomain_takeover` | Potpuno skeniranje preuzimanja poddomena korištenjem CT logova i CNAME razrješavanja |
| `hijack_bgp_impact` | Procijeni BGP-nivo uticaja otmice domena putem Team Cymru ASN pretrage |

</details>

<details>
<summary><h3>:hole: Detekcija DNS tuneliranja (7)</h3></summary>

| Alat | Opis |
|------|-------------|
| `tunnel_entropy_analysis` | Izračunaj Shannon entropiju po oznaci poddomena za detekciju tuneliranja |
| `tunnel_query_length` | Mjeri dužinu oznake poddomena i ukupnu dužinu upita za detekciju anomalija |
| `tunnel_txt_payload` | Detektuj kodirane korisne podatke u TXT zapisima: base64, hex, binarni markeri |
| `tunnel_record_anomaly` | Analiziraj upite za obrasce zloupotrebe tipova zapisa korištenih u tuneliranju |
| `tunnel_tool_signatures` | Uporedi obrasce sa poznatim alatima: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Detektuj skrivene kanale kroz analizu tajminga signaliziranja i analizu obrazaca oznaka |
| `tunnel_full_scan` | Svih 6 provjera tunela kombinovanih sa ukupnom ocjenom vjerovatnoće (0-100) |

</details>

<details>
<summary><h3>:lock: Transparentnost certifikata (7)</h3></summary>

| Alat | Opis |
|------|-------------|
| `ct_search` | Pretraži CT logove putem crt.sh za certifikate izdane domenu |
| `ct_wildcard_audit` | Revidiraj CT logove za wildcard certifikate |
| `ct_unauthorized_detect` | Detektuj neovlaštene certifikate ukrštanjem CT logova sa CAA zapisima |
| `ct_monitor` | Prati CT logove za nedavno izdane certifikate u posljednjih N dana |
| `ct_check_caa` | Provjeri CAA (Certification Authority Authorization) DNS zapise |
| `ct_cert_inventory` | Izgradi potpuni inventar certifikata iz CT logova |
| `ct_expiry_monitor` | Pronađi certifikate koji ističu u roku od N dana |

</details>

<details>
<summary><h3>:globe_with_meridians: Domen inteligencija (10)</h3></summary>

| Alat | Opis |
|------|-------------|
| `domain_whois` | Upitaj RDAP za WHOIS informacije o domenu |
| `domain_age` | Odredi starost domena putem RDAP datuma kreiranja |
| `domain_history` | Preuzmi historiju događaja domena iz RDAP |
| `domain_expiry_risk` | Procijeni rizik od isteka domena putem RDAP |
| `domain_parked_detect` | Detektuj da li je domen parkirana/na-prodaju stranica |
| `domain_dga_detect` | Analiziraj domene za DGA (Domain Generation Algorithm) karakteristike |
| `domain_newly_registered` | Pretraži CT logove za nedavno izdane certifikate radi otkrivanja novih domena |
| `domain_reputation` | Provjera reputacije domena iz više izvora |
| `domain_hosting_info` | Dobij detalje hosting infrastrukture za domen |
| `domain_related` | Pronađi povezane domene kroz dijeljene NS, MX, IP i CT ko-pojave |

</details>

<details>
<summary><h3>:dart: Typosquatting i zaštita brenda (8)</h3></summary>

| Alat | Opis |
|------|-------------|
| `typo_homoglyph` | Generiši vizualno slične varijante domena (o/0, l/1, rn/m, ćirilični sličnjaci) |
| `typo_bitsquat` | Generiši sve varijante jednobitnog okretanja za svaki znak u domenu |
| `typo_tld_variation` | Testiraj uobičajene TLD zabune (.com/.co/.cm/.om/.net, itd.) |
| `typo_combosquat` | Generiši kombinacije brend+ključna_riječ (login-, secure-, my-, -app, itd.) |
| `typo_soundsquat` | Generiši fonetski slične varijante korištenjem zvučnih zamjena |
| `typo_idn_homograph` | Generiši IDN homograf varijante korištenjem ćiriličnih, grčkih, jermenskih znakova |
| `typo_keyboard_proximity` | Generiši QWERTY tipke blizine tastature: susjedne tipke, izostavljanja, duplikati, zamjene |
| `typo_full_scan` | Svih 7 typosquatting tehnika kombinovanih sa opcionalnom provjerom registracije |

</details>

<details>
<summary><h3>:no_entry: Blokliste i reputacija (6)</h3></summary>

| Alat | Opis |
|------|-------------|
| `bl_check_dnsbl` | Provjeri IP protiv višestrukih DNS-baziranih bloklisti (DNSBL/RBL) |
| `bl_check_surbl` | Provjeri domen protiv domen-baziranih bloklisti (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Provjeri domen za phishing indikatore putem bloklisti i starosti domena |
| `bl_check_malware` | Provjeri domen protiv malware-specifičnih bloklisti (abuse.ch, itd.) |
| `bl_fast_flux_detect` | Detektuj fast-flux DNS ponašanje putem višestrukih vremenski mjerenih razrješavanja |
| `bl_domain_score` | Agregirana ocjena rizika domena (0-100) iz DNSBL, starosti, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Sigurnost infrastrukture (9)</h3></summary>

| Alat | Opis |
|------|-------------|
| `infra_open_resolver` | Testiraj da li nameserver prihvata eksterne rekurzivne upite kao otvoreni resolver |
| `infra_amplification` | Mjeri DNS faktor amplifikacije nameservera |
| `infra_rate_limiting` | Testiraj ograničenje brzine odgovora (RRL) na nameserveru |
| `infra_software_cve` | Identifikuj softver DNS servera putem CHAOS version.bind |
| `infra_edns_compliance` | Testiraj EDNS0 usklađenost nameservera |
| `infra_tcp_fallback` | Testiraj podršku za TCP fallback za velike odgovore |
| `infra_dns_cookie` | Testiraj podršku za DNS kolačiće (RFC 7873) |
| `infra_axfr_protection` | Testiraj zaštitu od transfera zone (AXFR) |
| `infra_ns_diversity` | Analiziraj raznolikost nameservera (broj, distribucija ASN-ova, /24 podmreže) |

</details>

<details>
<summary><h3>:detective: DNS privatnost (6)</h3></summary>

| Alat | Opis |
|------|-------------|
| `privacy_doh_test` | Testiraj DNS-over-HTTPS (DoH) krajnju tačku konekcije i odgovor |
| `privacy_dot_test` | Testiraj DNS-over-TLS (DoT) krajnju tačku konekcije i sigurnost |
| `privacy_doq_test` | Testiraj podršku za DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | Testiraj EDNS Client Subnet (ECS) curenje na resolveru |
| `privacy_resolver_audit` | Sveobuhvatna revizija privatnosti DNS resolvera |
| `privacy_leak_test` | Test DNS curenja: utvrdi koji resolver(i) vaš sistem zapravo koristi |

</details>

<details>
<summary><h3>:biohazard: Pasivni DNS i obavještajne prijetnje (7)</h3></summary>

| Alat | Opis |
|------|-------------|
| `threat_passive_dns` | Upitaj pasivne DNS podatke za domen |
| `threat_cohosting` | Analiziraj ko-hosting domena putem obrnutog DNS-a i CT logova |
| `threat_ip_to_domains` | Razriješi IP na sve poznate domene putem PTR zapisa i pretraga CT logova |
| `threat_malicious_feed` | Provjeri domen protiv besplatnih feedova obavještajnih prijetnji (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Analiziraj domene za C2 indikatore: DGA ocjena, fast-flux, nizak TTL, DNSBL |
| `threat_actor_infra` | Mapiraj infrastrukturu domena: NS, MX, IP, ASN (Team Cymru), registrar (RDAP) |
| `threat_sinkhole_check` | Provjeri da li domen razrješava na poznate sinkhole operatore (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Usklađenost i izvještavanje (5)</h3></summary>

| Alat | Opis |
|------|-------------|
| `report_rfc_compliance` | Testiraj usklađenost sa RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | Provjere u stilu CIS DNS mjerila: DNSSEC, autentikacija e-pošte, raznolikost NS-a, transfer zone, skrivanje verzije |
| `report_full_audit` | Sveobuhvatna revizija kroz sve kategorije sa ocjenama ozbiljnosti |
| `report_generate` | Potpuna revizija sa izlazom u JSON, Markdown ili SARIF formatu |
| `report_compare` | Uporedi trenutnu reviziju sa prethodnom baznom linijom za detekciju odstupanja |

</details>

---

## Konfiguracija

### Varijable okruženja

Sve varijable okruženja su **opcionalne**. Osnovna funkcionalnost (103 alata) radi u potpunosti putem lokalnih DNS upita bez eksternih API poziva.

```bash
# Opcionalno: Prilagođeni DNS resolver (podrazumijevano: sistemski resolver)
export DNS_RESOLVER=8.8.8.8

# Opcionalno: SecurityTrails API za obogaćene pasivne DNS podatke
export SECURITYTRAILS_API_KEY=your-key

# Opcionalno: VirusTotal API za obogaćivanje reputacije domena
export VIRUSTOTAL_API_KEY=your-key

# Opcionalno: Google Safe Browsing API za provjere phishing/malware URL-ova
export SAFEBROWSING_API_KEY=your-key
```

| Varijabla | Obavezna | Šta omogućava |
|----------|----------|----------------|
| `DNS_RESOLVER` | Ne | Zaobiđi sistemski DNS resolver za sve upite |
| `SECURITYTRAILS_API_KEY` | Ne | Obogaćeni pasivni DNS i podaci o domen inteligenciji |
| `VIRUSTOTAL_API_KEY` | Ne | Ocjenjivanje reputacije domena putem VirusTotal-a |
| `SAFEBROWSING_API_KEY` | Ne | Google Safe Browsing provjere za phishing/malware domene |

**Bez ikakvih API ključeva**, svih 103 alata funkcionišu korištenjem lokalnih DNS upita, javnih DNS resolvera, RDAP, crt.sh (transparentnost certifikata) i DNS-baziranih bloklisti. API ključevi samo dodaju opcionalno obogaćivanje iz servisa obavještajnih prijetnji trećih strana.

---

## Korištenje iz komandne linije

```bash
# Prikaži pomoć
npx dns-security-mcp --help

# Izlistaj svih 103 alata sa opisima
npx dns-security-mcp --list

# Pokreni bilo koji alat direktno iz komandne linije
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Korištenje Buna (brže pokretanje)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Sa prilagođenim DNS resolverom
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Arhitektura

```
src/
  index.ts                # CLI ulazna tačka (--help, --list, --tool, stdio server)
  protocol/
    mcp-server.ts         # MCP server postavke (stdio transport)
    tools.ts              # Registar alata — svih 103 alata sklopljeno ovdje
  types/
    index.ts              # Dijeljeni tipovi (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Dijeljeni DNS klijent za upite (UDP/TCP, dns-packet)
    rate-limiter.ts       # Ograničivač brzine po provajderu
    cache.ts              # TTL keš za DNS odgovore
  dns/                    # Alati za DNS izviđanje (12)
  dnssec/                 # Alati za DNSSEC validaciju (8)
  email/                  # Alati za sigurnost e-pošte (9)
  hijack/                 # Alati za preuzimanje i otmicu (9)
  tunnel/                 # Alati za detekciju DNS tuneliranja (7)
  ct/                     # Alati za transparentnost certifikata (7)
  domain/                 # Alati za domen inteligenciju (10)
  typo/                   # Alati za typosquatting i zaštitu brenda (8)
  blocklist/              # Alati za blokliste i reputaciju (6)
  infra/                  # Alati za sigurnost infrastrukture (9)
  privacy/                # Alati za DNS privatnost (6)
  threat/                 # Alati za pasivni DNS i obavještajne prijetnje (7)
  report/                 # Alati za usklađenost i izvještavanje (5)
  data/                   # Statički podaci (DKIM selektori, DNSBL liste, potpisi alata)
```

**Odluke u dizajnu:**

- **3 zavisnosti, ništa više** &mdash; `@modelcontextprotocol/sdk` za MCP protokol, `zod` za validaciju unosa, `dns-packet` za izradu sirovih DNS paketa. Bez napuhanog stabla zavisnosti. Bez nativnih modula. Bez C vezivanja.
- **100% lokalna jezgra** &mdash; Svaki alat radi putem direktnih DNS upita koristeći `dgram` (UDP) i `net` (TCP) utičnice sa `dns-packet` za kodiranje/dekodiranje formata na žici. Nije potreban nijedan eksterni API poziv za bilo koju osnovnu funkcionalnost.
- **13 provajdera, 1 server** &mdash; Svaka sigurnosna kategorija je nezavisan modul. AI agent bira koje alate da koristi na osnovu konteksta istrage.
- **Sirovi DNS pristup** &mdash; Za razliku od alata izgrađenih na `dns.resolve()`, dns-security-mcp kreira sirove DNS pakete. Ovo omogućava upite za DNSSEC zapise (DS, DNSKEY, RRSIG, NSEC), upite CHAOS klase (version.bind), nerekurzivne upite (njušenje keša), AXFR pokušaje (transfer zone) i EDNS opcije &mdash; ništa od toga nije moguće sa ugrađenim DNS modulom Node-a.
- **TTL keširanje** &mdash; DNS odgovori se keširaju poštujući TTL vrijednosti zapisa. CT log upiti keširani 15 minuta. RDAP odgovori keširani 10 minuta. Sprječava redundantne upite tokom višealatnih tokova rada.
- **Graciozna degradacija** &mdash; Nedostajući API ključevi nikada ne ruše server. Opcionalni alati za obogaćivanje vraćaju jasne poruke: "Postavite SECURITYTRAILS_API_KEY za obogaćene pasivne DNS podatke."
- **Višestruki izlazni formati** &mdash; Izvještaji se mogu generisati kao JSON (mašinski čitljiv), Markdown (ljudski čitljiv) ili SARIF (IDE/CI integracija).

---

## Dio MCP sigurnosnog paketa

| Projekat | Domen | Alati |
|---|---|---|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Sigurnosno testiranje bazirano na pretraživaču | 39 alata |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Cloud sigurnost (AWS/Azure/GCP) | 38 alata |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | GitHub sigurnosna pozicija | 39 alata |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Obavještajne informacije o ranjivostima | 23 alata |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT i izviđanje | 37 alata |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Dark web i obavještajne prijetnje | 66 alata |
| **dns-security-mcp** | **DNS sigurnosna inteligencija** | **103 alata** |

---

## Doprinos

Doprinosi su dobrodošli. Pogledajte [CONTRIBUTING.md](../CONTRIBUTING.md) za smjernice.

---

<p align="center">
<b>Samo za ovlašteno sigurnosno testiranje i procjenu.</b><br>
Uvijek se uvjerite da imate odgovarajuće ovlaštenje prije izvođenja DNS sigurnosnog testiranja na bilo kojem cilju.
</p>

<p align="center">
  <a href="../LICENSE">MIT Licenca</a> &bull; Izradio <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

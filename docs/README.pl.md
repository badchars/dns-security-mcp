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
  <strong>Polski</strong> |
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

<h3 align="center">Najbardziej kompleksowy zestaw narzedzi do bezpieczenstwa DNS dla agentow AI.</h3>

<p align="center">
  Walidacja DNSSEC, wykrywanie przejecia subdomen, analiza tunelowania DNS, typosquatting, audyt bezpieczenstwa poczty e-mail, monitorowanie przejrzystosci certyfikatow, sprawdzanie list blokowania, wzmacnianie infrastruktury &mdash; wszystko zunifikowane w jednym serwerze MCP.<br>
  <b>103 narzedzia. 13 kategorii. 3 zaleznosci. 100% lokalne.</b> Podstawowa funkcjonalnosc nie wymaga zewnetrznych wywolan API.
</p>

<br>

<p align="center">
  <a href="#problem">Problem</a> &bull;
  <a href="#czym-sie-rozni">Czym sie rozni</a> &bull;
  <a href="#szybki-start">Szybki start</a> &bull;
  <a href="#co-potrafi-agent-ai">Co potrafi agent AI</a> &bull;
  <a href="#katalog-narzedzi-103-narzedzia">Narzedzia (103)</a> &bull;
  <a href="#konfiguracja">Konfiguracja</a> &bull;
  <a href="#uzycie-z-wiersza-polecen">Wiersz polecen</a> &bull;
  <a href="#architektura">Architektura</a> &bull;
  <a href="../CONTRIBUTING.md">Wspolpraca</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Licencja"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 narzedzia">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 zaleznosci">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="Klucze API opcjonalne">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp demo" width="800">
</p>

---

## Problem

DNS jest fundamentem kazdej uslugi internetowej i jednoczesnie najbardziej zaniedbanym wektorem ataku. Bledna konfiguracja DNSSEC, wiszace rekordy CNAME, brakujace SPF/DKIM/DMARC, tunelowanie DNS, domeny typosquattingowe, wygasajace certyfikaty, otwarte resolvery &mdash; wektory ataku sa wszedzie, ale narzedzia do ich wykrywania sa rozproszone po dziesieciu roznych wyspecjalizowanych narzedzi, z ktorych kazde ma wlasna skladnie, wlasny format wyjsciowy i wlasna krzywa nauki.

```
Tradycyjny przebieg pracy z bezpieczenstwem DNS:
  sprawdzenie rekordow DNS           ->  dig / nslookup (reczne parsowanie)
  walidacja DNSSEC                   ->  dnsviz.net web UI + delv CLI
  audyt bezpieczenstwa poczty        ->  mxtoolbox.com + dmarcian.com (2 interfejsy webowe)
  wykrywanie przejecia subdomen      ->  subjack / nuclei + reczna analiza CNAME
  wykrywanie tunelowania DNS         ->  Wireshark pcap + wlasne skrypty
  monitorowanie certyfikatow         ->  crt.sh web UI + certspotter
  sprawdzanie typosquattingu         ->  dnstwist CLI + reczna analiza
  skanowanie list blokowania         ->  multirbl.valli.org + spamhaus lookup
  testowanie infrastruktury          ->  wiele narzedzi CLI + skanery online
  generowanie raportu zgodnosci      ->  kopiuj-wklej wszystko do dokumentu
  ─────────────────────────────────
  Lacznie: 8+ narzedzi, 5+ interfejsow webowych, godziny recznej korelacji
```

**dns-security-mcp** udostepnia Twojemu agentowi AI 103 narzedzia w 13 kategoriach za posrednictwem [Model Context Protocol](https://modelcontextprotocol.io). Agent przeprowadza rekonesans DNS, waliduje lancuchy DNSSEC, audytuje uwierzytelnianie poczty e-mail, wykrywa ryzyko przejecia domen, identyfikuje tunelowanie, monitoruje certyfikaty, wykrywa typosquatting, sprawdza listy blokowania, wzmacnia infrastrukture i generuje raporty zgodnosci &mdash; wszystko w jednej rozmowie, wszystko na podstawie lokalnych zapytan DNS.

```
Z dns-security-mcp:
  Ty: "Przeprowadz pelny audyt bezpieczenstwa dla example.com"

  Agent: -> dns_lookup: rozwiazano 14 typow rekordow, znaleziono 3 serwery nazw
         -> dnssec_full_audit: DNSSEC podpisane, lancuch poprawny, RRSIG wygasa za 12 dni
         -> email_full_audit: SPF obecny (scisly), DKIM znaleziony (3 selektory),
            DMARC p=reject — doskonale bezpieczenstwo poczty
         -> hijack_subdomain_takeover: wykryto 2 wiszace rekordy CNAME (staging, old-api)
         -> ct_unauthorized_detect: znaleziono 1 certyfikat od nieautoryzowanego CA
         -> bl_domain_score: wynik ryzyka 15/100 — czysty
         -> infra_ns_diversity: 4 NS w 3 roznych ASN — dobra roznorodnosc
         -> report_generate: wygenerowano pelny raport SARIF

         "example.com ma silna postawe bezpieczenstwa DNS i poczty.
          Dwa krytyczne ustalenia: staging.example.com i old-api.example.com
          maja wiszace rekordy CNAME wskazujace na wycofane uslugi —
          natychmiastowe ryzyko przejecia subdomeny. Znaleziono jeden certyfikat
          od nieautoryzowanego CA (Let's Debug) w logach CT. DNSSEC RRSIG
          wygasa za 12 dni — zaplanuj rotacje kluczy."
```

---

## Czym sie rozni

Wiekszosci narzedzi DNS udostepnia surowe rekordy. dns-security-mcp daje Twojemu agentowi AI mozliwosc **jednoczesnego wnioskowania w calej powierzchni ataku DNS**.

<table>
<thead>
<tr>
<th></th>
<th>Tradycyjne podejscie</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Interfejs</b></td>
<td>8+ narzedzi CLI, 5+ interfejsow webowych, reczne parsowanie</td>
<td>MCP &mdash; agent AI wywoluje narzedzia konwersacyjnie</td>
</tr>
<tr>
<td><b>Pokrycie</b></td>
<td>Jedna kategoria na raz</td>
<td>13 kategorii, 103 narzedzia uruchamiane rownolegle</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net do wizualizacji, delv do walidacji</td>
<td>Agent waliduje pelny lancuch zaufania, sprawdza DS/DNSKEY/RRSIG/NSEC, audytuje algorytmy, wykrywa rotacje kluczy</td>
</tr>
<tr>
<td><b>Bezpieczenstwo poczty</b></td>
<td>mxtoolbox + dmarcian + reczne sprawdzanie</td>
<td>Agent sprawdza SPF + DKIM (12 selektorow) + DMARC + BIMI + MTA-STS + DANE + PTR + wynik podatnosci na spoofing</td>
</tr>
<tr>
<td><b>Przejecie domeny</b></td>
<td>subjack dla CNAME, reczna analiza NS/MX</td>
<td>Agent sprawdza wiszace CNAME + NS + MX, lancuch delegacji, DNS rebinding, bezpieczenstwo rejestratora, wplyw BGP</td>
</tr>
<tr>
<td><b>Tunelowanie</b></td>
<td>Wireshark + wlasne skrypty</td>
<td>Agent przeprowadza analize entropii, sprawdzanie dlugosci, wykrywanie ladunkow TXT, sygnatury narzedzi (iodine, dnscat2, Cobalt Strike), analize czasowa kanalow ukrytych</td>
</tr>
<tr>
<td><b>Klucze API</b></td>
<td>Rozne, czesto wymagane</td>
<td>100% lokalne jadro &mdash; klucze API opcjonalne, tylko do wzbogacania danych</td>
</tr>
<tr>
<td><b>Zaleznosci</b></td>
<td>Dziesiatki narzedzi do instalacji</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 zaleznosci, zero konfiguracji</td>
</tr>
<tr>
<td><b>Dane wyjsciowe</b></td>
<td>Surowy tekst, reczna korelacja</td>
<td>Raporty w formacie JSON, Markdown lub SARIF &mdash; AI automatycznie koreluje ustalenia</td>
</tr>
</tbody>
</table>

---

## Szybki start

### Opcja 1: npx (bez instalacji)

```bash
npx dns-security-mcp
```

Wszystkie 103 narzedzia dzialaja natychmiast. Klucze API nie sa wymagane dla podstawowej funkcjonalnosci &mdash; wszystko dziala na lokalnych zapytaniach DNS.

### Opcja 2: bunx (szybsze)

```bash
bunx dns-security-mcp
```

### Opcja 3: Klonowanie

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Polaczenie z agentem AI

<details open>
<summary><b>Claude Code</b></summary>

```bash
# Z npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# Z lokalnym klonem
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Dodaj do `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "dns-security": {
      "command": "npx",
      "args": ["-y", "dns-security-mcp"],
      "env": {
        "SECURITYTRAILS_API_KEY": "opcjonalny",
        "VIRUSTOTAL_API_KEY": "opcjonalny",
        "SAFEBROWSING_API_KEY": "opcjonalny",
        "DNS_RESOLVER": "opcjonalny"
      }
    }
  }
}
```

</details>

<details>
<summary><b>Cursor / Windsurf / inne klienty MCP</b></summary>

Ten sam format konfiguracji JSON. Ustaw komende na `npx dns-security-mcp` lub sciezke do lokalnej instalacji.

</details>

### Zacznij odpytywac

```
Ty: "Sprawdz, czy example.com ma jakiekolwiek problemy z bezpieczenstwem DNS"
```

To wszystko. Agent przeprowadza rekonesans, waliduje DNSSEC, sprawdza bezpieczenstwo poczty, skanuje pod katem ryzyka przejecia i wiele wiecej &mdash; automatycznie.

---

## Co potrafi agent AI

### Pelny audyt bezpieczenstwa

```
Ty: "Przeprowadz kompleksowy audyt bezpieczenstwa DNS dla target.com"

Agent: -> report_full_audit {domain: "target.com"}
       -> "Pelny audyt bezpieczenstwa DNS dla target.com:
          KRYTYCZNE: 2 wiszace rekordy CNAME (ryzyko przejecia subdomeny)
          WYSOKIE: DNSSEC nie wlaczone — podatnosc na zatruwanie cache
          WYSOKIE: Polityka DMARC to 'none' — mozliwy spoofing poczty
          SREDNIE: MTA-STS nieskonfigurowane
          NISKIE: 2 serwery NS w tej samej podsieci /24
          Wynik: 42/100 — potrzebne znaczace ulepszenia.
          Wygenerowano pelny raport SARIF z 8 ustaleniami."
```

### Ocena podatnosci na spoofing poczty

```
Ty: "Czy ktos moze podszywac sie pod e-maile z naszej domeny bigcorp.com?"

Agent: -> email_spoofability_score {domain: "bigcorp.com"}
       -> email_check_spf {domain: "bigcorp.com"}
       -> email_check_dmarc {domain: "bigcorp.com"}
       -> email_check_dkim {domain: "bigcorp.com"}
       -> "Wynik podatnosci na spoofing: 72/100 (WYSOKIE RYZYKO)
          SPF: Obecny, ale uzywa ~all (softfail) zamiast -all
          DKIM: Znaleziono tylko 1 selektor (google), brakuje pozostalych
          DMARC: Polityka p=none bez raportowania rua
          Rekomendacja: Zmien SPF na -all, ustaw DMARC p=reject,
          dodaj DKIM dla wszystkich uslug wysylajacych."
```

### Polowanie na przejecie subdomen

```
Ty: "Sprawdz wszystkie subdomeny startup.io pod katem ryzyka przejecia"

Agent: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
       -> hijack_dangling_cname {domain: "startup.io"}
       -> hijack_dangling_ns {domain: "startup.io"}
       -> hijack_dangling_mx {domain: "startup.io"}
       -> "Znaleziono 4 subdomeny zagrozone:
          KRYTYCZNE: docs.startup.io -> CNAME do ReadTheDocs (niezajete)
          KRYTYCZNE: staging.startup.io -> CNAME do Heroku (aplikacja usunieta)
          WYSOKIE: old-blog.startup.io -> CNAME do Ghost.io (wygasle)
          SREDNIE: mail2.startup.io -> MX wskazuje na wycofany serwer
          Wszystkie 4 moga zostac przejete przez atakujacego. Wymagane natychmiastowe dzialanie."
```

### Wykrywanie tunelowania DNS

```
Ty: "Przeanalizuj te zapytania DNS pod katem tunelowania: [lista podejrzanych zapytan]"

Agent: -> tunnel_full_scan {queries: [...], timestamps: [...]}
       -> "Prawdopodobienstwo tunelowania: 94/100 (BARDZO WYSOKIE)
          Entropia: srednia 4.8 bitow/znak (norma to <3.5)
          Dlugosc zapytania: srednia 180+ znakow (norma to <50)
          Sygnatura narzedzia: Pasuje do wzorca kodowania iodine
          Kanal ukryty: Wykryto beaconing w odstebach 30-sekundowych
          Ladunki TXT: Dane zakodowane w Base64 w odpowiedziach
          Werdykt: Aktywny tunel DNS, prawdopodobnie C2 oparte na iodine."
```

### Wykrywanie typosquattingu

```
Ty: "Znajdz domeny typosquattingowe wymierzone w mybank.com"

Agent: -> typo_full_scan {domain: "mybank.com", check_registered: true}
       -> "Wygenerowano 847 wariantow typosquattingowych przy uzyciu 7 technik.
          42 sa zarejestrowane i rozwiazywane:
          - myb4nk.com (homoglif) -> rozwiazuje do 185.x.x.x (podejrzane)
          - mybank.co (wariant TLD) -> strona parkingowa
          - my-bank.com (combosquat) -> wykryto strone phishingowa
          - mybanк.com (IDN/cyrylickie 'к') -> przekierowanie do strony kradnacej dane
          WYSOKIE RYZYKO: 4 domeny aktywnie serwuja tresci phishingowe.
          Zalecamy wnioski o usuniecie mybanк.com i my-bank.com."
```

### Monitorowanie przejrzystosci certyfikatow

```
Ty: "Monitoruj certyfikaty wydane dla naszej domeny w ciagu ostatnich 7 dni"

Agent: -> ct_monitor {domain: "company.com", days: 7}
       -> ct_unauthorized_detect {domain: "company.com"}
       -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
       -> "Aktywnosc certyfikatow dla company.com (ostatnie 7 dni):
          3 nowe certyfikaty wydane:
          - *.company.com przez Let's Encrypt (oczekiwany)
          - api.company.com przez DigiCert (oczekiwany)
          - company.com przez GoGetSSL (NIEAUTORYZOWANY — nie w CAA)
          Wkrotce wygasajace: 2 certyfikaty wygasaja w ciagu 30 dni.
          Dzialanie: Zbadaj certyfikat GoGetSSL — Twoj rekord CAA
          zezwala tylko na Let's Encrypt i DigiCert."
```

---

## Katalog narzedzi (103 narzedzia)

### Przeglad kategorii

| Kategoria | Narzedzia | Opis |
|----------|-------|-------------|
| :mag: [Rekonesans DNS](#-rekonesans-dns-12) | 12 | Wyszukiwanie rekordow, transfer stref, podgladanie cache, NSEC walking, propagacja, split-horizon |
| :shield: [Walidacja DNSSEC](#-walidacja-dnssec-8) | 8 | Lancuch zaufania, sprawdzanie DS/DNSKEY/RRSIG/NSEC, audyt algorytmow, rotacja kluczy |
| :email: [Bezpieczenstwo poczty](#-bezpieczenstwo-poczty-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, wynik podatnosci na spoofing |
| :warning: [Przejecie i przejmowanie](#-przejecie-i-przejmowanie-9) | 9 | Wiszace CNAME/NS/MX, lancuch delegacji, DNS rebinding, bezpieczenstwo rejestratora, wplyw BGP |
| :hole: [Wykrywanie tunelowania DNS](#-wykrywanie-tunelowania-dns-7) | 7 | Analiza entropii, sprawdzanie dlugosci, ladunki TXT, sygnatury narzedzi, kanaly ukryte |
| :lock: [Przejrzystosc certyfikatow](#-przejrzystosc-certyfikatow-7) | 7 | Przeszukiwanie logow CT, audyt wildcardow, wykrywanie nieautoryzowanych CA, monitorowanie wygasania |
| :globe_with_meridians: [Wywiad domenowy](#-wywiad-domenowy-10) | 10 | WHOIS/RDAP, wiek domeny, historia, wykrywanie DGA, reputacja, informacje o hostingu |
| :dart: [Typosquatting i ochrona marki](#-typosquatting-i-ochrona-marki-8) | 8 | Homoglif, bitsquat, wariant TLD, combosquat, soundsquat, homograf IDN, bliskosc klawiatury |
| :no_entry: [Listy blokowania i reputacja](#-listy-blokowania-i-reputacja-6) | 6 | DNSBL/RBL, SURBL, listy phishingowe, listy malware, wykrywanie fast-flux, ocena ryzyka |
| :gear: [Bezpieczenstwo infrastruktury](#-bezpieczenstwo-infrastruktury-9) | 9 | Otwarty resolver, amplifikacja, limitowanie odpowiedzi, CVE oprogramowania, EDNS, TCP fallback, DNS cookies |
| :detective: [Prywatnosc DNS](#-prywatnosc-dns-6) | 6 | Testowanie DoH, DoT, DoQ, wykrywanie wycieku ECS, audyt resolvera, test wycieku DNS |
| :biohazard: [Pasywny DNS i wywiad zagrozen](#-pasywny-dns-i-wywiad-zagrozen-7) | 7 | Pasywny DNS, wspol-hosting, IP-do-domen, zlosliwe feedy, wykrywanie C2, sprawdzanie sinkhole |
| :page_facing_up: [Zgodnosc i raportowanie](#-zgodnosc-i-raportowanie-5) | 5 | Zgodnosc z RFC, testy CIS, pelny audyt, raporty SARIF/Markdown/JSON, porownanie z linia bazowa |

---

<details open>
<summary><h3>:mag: Rekonesans DNS (12)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `dns_lookup` | Rownolegle rozwiazywanie wszystkich typow rekordow DNS dla domeny |
| `dns_reverse` | Wyszukiwanie PTR (odwrotne DNS) z walidacja Forward Confirmed rDNS (FCrDNS) |
| `dns_zone_transfer` | Proba AXFR (pelny transfer strefy) na serwerze nazw domeny przez TCP |
| `dns_subdomain_enum` | Enumeracja subdomen przy uzyciu pasywnego wyszukiwania logow CT (Certificate Transparency) przez crt.sh |
| `dns_cache_snoop` | Podgladanie cache DNS przez wyslanie nierekursywnego zapytania (RD=0) do serwera nazw |
| `dns_nsec_walk` | Proba DNSSEC NSEC zone walking w celu enumeracji nazw domen w podpisanej strefie |
| `dns_wildcard_detect` | Wykrywanie konfiguracji wildcard DNS przez rozwiazywanie losowych nieistniejacych subdomen |
| `dns_server_fingerprint` | Fingerprinting serwera DNS przez odpytywanie rekordow TXT klasy CHAOS (version.bind) |
| `dns_recursive_check` | Test czy serwer nazw jest otwartym rekursywnym resolverem (RD=1 dla zewnetrznej domeny) |
| `dns_propagation` | Sprawdzanie propagacji DNS przez odpytywanie ponad 20 globalnie rozproszonych publicznych resolverow |
| `dns_split_horizon` | Wykrywanie split-horizon (split-brain) DNS przez porownanie odpowiedzi resolverow wewnetrznych i zewnetrznych |
| `dns_ttl_analysis` | Analiza wartosci TTL DNS dla wszystkich typow rekordow domeny |

</details>

<details>
<summary><h3>:shield: Walidacja DNSSEC (8)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `dnssec_validate` | Pelna walidacja lancucha zaufania DNSSEC od roota przez TLD do domeny |
| `dnssec_check_ds` | Sprawdzanie rekordow DS (Delegation Signer) dla domeny |
| `dnssec_check_dnskey` | Lista wszystkich rekordow DNSKEY dla domeny |
| `dnssec_check_rrsig` | Sprawdzanie rekordow RRSIG (Resource Record Signature) i ich wygasania |
| `dnssec_check_nsec` | Sprawdzanie rekordow NSEC/NSEC3 dla domeny |
| `dnssec_algorithm_audit` | Inwentaryzacja wszystkich algorytmow DNSSEC uzywanych w rekordach DS, DNSKEY i RRSIG |
| `dnssec_key_rollover` | Sprawdzanie wskaznikow rotacji kluczy DNSSEC |
| `dnssec_full_audit` | Kompleksowy audyt DNSSEC: wszystkie 7 sprawdzen polaczonych ze zunifikowanym raportem |

</details>

<details>
<summary><h3>:email: Bezpieczenstwo poczty (9)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `email_check_spf` | Sprawdzanie rekordu SPF (Sender Policy Framework) z analiza mechanizmow |
| `email_check_dkim` | Sprawdzanie rekordow DKIM przez sondowanie popularnych selektorow (google, selector1, dkim itd.) |
| `email_check_dmarc` | Sprawdzanie rekordu DMARC z analiza polityki i konfiguracji raportowania |
| `email_check_bimi` | Sprawdzanie rekordu BIMI (Brand Indicators for Message Identification) |
| `email_check_mta_sts` | Sprawdzanie konfiguracji MTA-STS (Mail Transfer Agent Strict Transport Security) |
| `email_check_dane` | Sprawdzanie rekordow DANE/TLSA dla hostow MX domeny |
| `email_check_ptr` | Sprawdzanie PTR i FCrDNS (Forward-Confirmed reverse DNS) dla hostow MX |
| `email_spoofability_score` | Obliczanie wyniku podatnosci na spoofing poczty (0-100) na podstawie SPF, DKIM, DMARC |
| `email_full_audit` | Kompleksowy audyt bezpieczenstwa poczty we wszystkich protokolach |

</details>

<details>
<summary><h3>:warning: Przejecie i przejmowanie (9)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `hijack_dangling_cname` | Wykrywanie wiszacych rekordow CNAME umozliwiajacych przejecie subdomeny |
| `hijack_dangling_ns` | Wykrywanie wiszacych rekordow NS umozliwiajacych pelne przejecie domeny |
| `hijack_dangling_mx` | Wykrywanie wiszacych rekordow MX umozliwiajacych przejecie poczty |
| `hijack_ns_delegation` | Przechodzenie lancucha delegacji DNS i weryfikacja spojnosci |
| `hijack_dns_rebinding` | Wykrywanie kandydatow do DNS rebinding przez zmiany IP w polaczeniu z niskim TTL |
| `hijack_registrar_security` | Sprawdzanie bezpieczenstwa rejestratora domeny przez RDAP |
| `hijack_change_monitor` | Monitorowanie zmian rekordow DNS przez porownanie z zapamietana linia bazowa |
| `hijack_subdomain_takeover` | Pelne skanowanie przejecia subdomen przy uzyciu logow CT i rozwiazywania CNAME |
| `hijack_bgp_impact` | Ocena wplywu BGP na przejecie domeny przez wyszukiwanie ASN Team Cymru |

</details>

<details>
<summary><h3>:hole: Wykrywanie tunelowania DNS (7)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `tunnel_entropy_analysis` | Obliczanie entropii Shannona dla kazdej etykiety subdomeny w celu wykrycia tunelowania |
| `tunnel_query_length` | Pomiar dlugosci etykiet subdomen i calkowitej dlugosci zapytan do wykrywania anomalii |
| `tunnel_txt_payload` | Wykrywanie zakodowanych ladunkow w rekordach TXT: base64, hex, znaczniki binarne |
| `tunnel_record_anomaly` | Analiza zapytan pod katem wzorcow naduzywania typow rekordow stosowanych w tunelowaniu |
| `tunnel_tool_signatures` | Dopasowywanie wzorcow do znanych narzedzi: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Wykrywanie kanalow ukrytych przez analize czasowa beaconingu i wzorcow etykiet |
| `tunnel_full_scan` | Wszystkie 6 sprawdzen tunelowania polaczonych z ogolnym wynikiem prawdopodobienstwa (0-100) |

</details>

<details>
<summary><h3>:lock: Przejrzystosc certyfikatow (7)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `ct_search` | Przeszukiwanie logow CT przez crt.sh w poszukiwaniu certyfikatow wydanych dla domeny |
| `ct_wildcard_audit` | Audyt logow CT pod katem certyfikatow wildcard |
| `ct_unauthorized_detect` | Wykrywanie nieautoryzowanych certyfikatow przez porownanie logow CT z rekordami CAA |
| `ct_monitor` | Monitorowanie logow CT pod katem ostatnio wydanych certyfikatow w ciagu N dni |
| `ct_check_caa` | Sprawdzanie rekordow CAA (Certification Authority Authorization) w DNS |
| `ct_cert_inventory` | Budowanie pelnego inwentarza certyfikatow z logow CT |
| `ct_expiry_monitor` | Wyszukiwanie certyfikatow wygasajacych w ciagu N dni |

</details>

<details>
<summary><h3>:globe_with_meridians: Wywiad domenowy (10)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `domain_whois` | Zapytanie RDAP o informacje WHOIS domeny |
| `domain_age` | Okreslanie wieku domeny na podstawie daty utworzenia z RDAP |
| `domain_history` | Pobieranie historii zdarzen domeny z RDAP |
| `domain_expiry_risk` | Ocena ryzyka wygasniecia domeny przez RDAP |
| `domain_parked_detect` | Wykrywanie czy domena jest strona parkingowa/na sprzedaz |
| `domain_dga_detect` | Analiza domen pod katem cech DGA (Domain Generation Algorithm) |
| `domain_newly_registered` | Przeszukiwanie logow CT pod katem ostatnio wydanych certyfikatow w celu odkrycia nowych domen |
| `domain_reputation` | Wielozrodlowe sprawdzanie reputacji domeny |
| `domain_hosting_info` | Pobieranie szczegolow infrastruktury hostingowej domeny |
| `domain_related` | Wyszukiwanie powiazanych domen poprzez wspoldzielone NS, MX, IP i wspolwystepowanie w CT |

</details>

<details>
<summary><h3>:dart: Typosquatting i ochrona marki (8)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `typo_homoglyph` | Generowanie wizualnie podobnych wariantow domen (o/0, l/1, rn/m, cyrylickie odpowiedniki) |
| `typo_bitsquat` | Generowanie wszystkich wariantow z odwroceniem pojedynczego bitu dla kazdego znaku domeny |
| `typo_tld_variation` | Testowanie powszechnych pomylek TLD (.com/.co/.cm/.om/.net itd.) |
| `typo_combosquat` | Generowanie kombinacji marka+slowo kluczowe (login-, secure-, my-, -app itd.) |
| `typo_soundsquat` | Generowanie fonetycznie podobnych wariantow z uzyciem substytucji dzwiekowych |
| `typo_idn_homograph` | Generowanie wariantow homografow IDN z uzyciem znakow cyrylicy, greki i armeskiego |
| `typo_keyboard_proximity` | Generowanie literowek opartych na bliskosci klawiszy QWERTY: sasiednie klawisze, pominiecica, podwojenia, zamiany |
| `typo_full_scan` | Wszystkie 7 technik typosquattingowych polaczonych z opcjonalnym sprawdzaniem rejestracji |

</details>

<details>
<summary><h3>:no_entry: Listy blokowania i reputacja (6)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `bl_check_dnsbl` | Sprawdzanie IP na wielu listach blokowania opartych na DNS (DNSBL/RBL) |
| `bl_check_surbl` | Sprawdzanie domeny na listach blokowania domen (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Sprawdzanie domeny pod katem wskaznikow phishingu przez listy blokowania i wiek domeny |
| `bl_check_malware` | Sprawdzanie domeny na listach blokowania malware (abuse.ch itd.) |
| `bl_fast_flux_detect` | Wykrywanie zachowania fast-flux DNS przez wielokrotne rozwiazywanie z pomiarem czasu |
| `bl_domain_score` | Zagregowany wynik ryzyka domeny (0-100) z DNSBL, wieku, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Bezpieczenstwo infrastruktury (9)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `infra_open_resolver` | Test czy serwer nazw jest otwartym resolverem akceptujacym zewnetrzne zapytania rekursywne |
| `infra_amplification` | Pomiar wspolczynnika amplifikacji DNS serwera nazw |
| `infra_rate_limiting` | Testowanie limitowania odpowiedzi (RRL) na serwerze nazw |
| `infra_software_cve` | Fingerprinting oprogramowania serwera DNS przez CHAOS version.bind |
| `infra_edns_compliance` | Testowanie zgodnosci EDNS0 serwera nazw |
| `infra_tcp_fallback` | Testowanie wsparcia TCP fallback dla duzych odpowiedzi |
| `infra_dns_cookie` | Testowanie wsparcia DNS Cookie (RFC 7873) |
| `infra_axfr_protection` | Testowanie ochrony przed transferem stref (AXFR) |
| `infra_ns_diversity` | Analiza roznorodnosci serwerow nazw (liczba, rozklad ASN, podsieci /24) |

</details>

<details>
<summary><h3>:detective: Prywatnosc DNS (6)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `privacy_doh_test` | Testowanie polaczenia i odpowiedzi punktu koncowego DNS-over-HTTPS (DoH) |
| `privacy_dot_test` | Testowanie polaczenia i bezpieczenstwa punktu koncowego DNS-over-TLS (DoT) |
| `privacy_doq_test` | Testowanie wsparcia DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | Testowanie wycieku EDNS Client Subnet (ECS) na resolverze |
| `privacy_resolver_audit` | Kompleksowy audyt prywatnosci resolvera DNS |
| `privacy_leak_test` | Test wycieku DNS: okreslanie ktorego resolvera(-ow) faktycznie uzywa Twoj system |

</details>

<details>
<summary><h3>:biohazard: Pasywny DNS i wywiad zagrozen (7)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `threat_passive_dns` | Zapytanie o pasywne dane DNS dla domeny |
| `threat_cohosting` | Analiza wspol-hostingu domeny przez odwrotne DNS i logi CT |
| `threat_ip_to_domains` | Rozwiazywanie IP do wszystkich znanych domen przez rekordy PTR i przeszukiwanie logow CT |
| `threat_malicious_feed` | Sprawdzanie domeny w darmowych feedach wywiadowczych (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Analiza domen pod katem wskaznikow C2: wynik DGA, fast-flux, niski TTL, DNSBL |
| `threat_actor_infra` | Mapowanie infrastruktury domeny: NS, MX, IP, ASN (Team Cymru), rejestrator (RDAP) |
| `threat_sinkhole_check` | Sprawdzanie czy domena rozwiazuje do znanych operatorow sinkhole (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Zgodnosc i raportowanie (5)</h3></summary>

| Narzedzie | Opis |
|------|-------------|
| `report_rfc_compliance` | Testowanie zgodnosci z RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | Sprawdzenia w stylu CIS DNS Benchmark: DNSSEC, uwierzytelnianie poczty, roznorodnosc NS, transfer stref, ukrywanie wersji |
| `report_full_audit` | Kompleksowy audyt we wszystkich kategoriach z ocenami waznosci |
| `report_generate` | Pelny audyt z danymi wyjsciowymi w formacie JSON, Markdown lub SARIF |
| `report_compare` | Porownanie biezacego audytu z poprzednia linia bazowa w celu wykrycia dryfu |

</details>

---

## Konfiguracja

### Zmienne srodowiskowe

Wszystkie zmienne srodowiskowe sa **opcjonalne**. Podstawowa funkcjonalnosc (103 narzedzia) dziala calkowicie na lokalnych zapytaniach DNS bez zadnych zewnetrznych wywolan API.

```bash
# Opcjonalnie: Wlasny resolver DNS (domyslnie: systemowy resolver)
export DNS_RESOLVER=8.8.8.8

# Opcjonalnie: SecurityTrails API dla wzbogaconych danych pasywnego DNS
export SECURITYTRAILS_API_KEY=your-key

# Opcjonalnie: VirusTotal API dla wzbogacania reputacji domen
export VIRUSTOTAL_API_KEY=your-key

# Opcjonalnie: Google Safe Browsing API do sprawdzania adresow URL phishingowych/malware
export SAFEBROWSING_API_KEY=your-key
```

| Zmienna | Wymagana | Co wlacza |
|----------|----------|----------------|
| `DNS_RESOLVER` | Nie | Nadpisanie systemowego resolvera DNS dla wszystkich zapytan |
| `SECURITYTRAILS_API_KEY` | Nie | Wzbogacone dane pasywnego DNS i wywiadu domenowego |
| `VIRUSTOTAL_API_KEY` | Nie | Ocena reputacji domen przez VirusTotal |
| `SAFEBROWSING_API_KEY` | Nie | Sprawdzanie Google Safe Browsing dla domen phishingowych/malware |

**Bez jakichkolwiek kluczy API** wszystkie 103 narzedzia dzialaja na lokalnych zapytaniach DNS, publicznych resolverach DNS, RDAP, crt.sh (Certificate Transparency) i listach blokowania opartych na DNS. Klucze API dodaja jedynie opcjonalne wzbogacanie danych z zewnetrznych serwisow wywiadu zagrozen.

---

## Uzycie z wiersza polecen

```bash
# Wyswietl pomoc
npx dns-security-mcp --help

# Wylistuj wszystkie 103 narzedzia z opisami
npx dns-security-mcp --list

# Uruchom dowolne narzedzie bezposrednio z wiersza polecen
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Uzywajac Bun (szybszy start)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Z wlasnym resolverem DNS
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Architektura

```
src/
  index.ts                # Punkt wejscia CLI (--help, --list, --tool, serwer stdio)
  protocol/
    mcp-server.ts         # Konfiguracja serwera MCP (transport stdio)
    tools.ts              # Rejestr narzedzi — wszystkie 103 narzedzia zebrane tutaj
  types/
    index.ts              # Wspoldzielone typy (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Wspoldzielony klient DNS (UDP/TCP, dns-packet)
    rate-limiter.ts       # Limiter czestotliwosci dla kazdego dostawcy
    cache.ts              # Cache TTL dla odpowiedzi DNS
  dns/                    # Narzedzia rekonesansu DNS (12)
  dnssec/                 # Narzedzia walidacji DNSSEC (8)
  email/                  # Narzedzia bezpieczenstwa poczty (9)
  hijack/                 # Narzedzia przejecia i przejmowania (9)
  tunnel/                 # Narzedzia wykrywania tunelowania DNS (7)
  ct/                     # Narzedzia przejrzystosci certyfikatow (7)
  domain/                 # Narzedzia wywiadu domenowego (10)
  typo/                   # Narzedzia typosquattingu i ochrony marki (8)
  blocklist/              # Narzedzia list blokowania i reputacji (6)
  infra/                  # Narzedzia bezpieczenstwa infrastruktury (9)
  privacy/                # Narzedzia prywatnosci DNS (6)
  threat/                 # Narzedzia pasywnego DNS i wywiadu zagrozen (7)
  report/                 # Narzedzia zgodnosci i raportowania (5)
  data/                   # Dane statyczne (selektory DKIM, listy DNSBL, sygnatury narzedzi)
```

**Decyzje projektowe:**

- **3 zaleznosci, nic wiecej** &mdash; `@modelcontextprotocol/sdk` dla protokolu MCP, `zod` do walidacji danych wejsciowych, `dns-packet` do tworzenia surowych pakietow DNS. Bez rozdmuchanego drzewa zaleznosci. Bez natywnych modulow. Bez bindowan C.
- **100% lokalne jadro** &mdash; Kazde narzedzie dziala przez bezposrednie zapytania DNS z uzyciem gniazd `dgram` (UDP) i `net` (TCP) z `dns-packet` do kodowania/dekodowania formatu przewodowego. Zadne zewnetrzne wywolania API nie sa wymagane dla podstawowej funkcjonalnosci.
- **13 dostawcow, 1 serwer** &mdash; Kazda kategoria bezpieczenstwa jest niezaleznym modulem. Agent AI wybiera narzedzia do uzycia na podstawie kontekstu badania.
- **Surowy dostep do DNS** &mdash; W przeciwienstwie do narzedzi zbudowanych na `dns.resolve()`, dns-security-mcp tworzy surowe pakiety DNS. Umozliwia to zapytania o rekordy DNSSEC (DS, DNSKEY, RRSIG, NSEC), zapytania klasy CHAOS (version.bind), zapytania nierekursywne (podgladanie cache), proby AXFR (transfer stref) i opcje EDNS &mdash; nic z tego nie jest mozliwe z wbudowanym modulem DNS Node'a.
- **Cache z TTL** &mdash; Odpowiedzi DNS sa buforowane z poszanowaniem wartosci TTL rekordow. Zapytania do logow CT buforowane na 15 minut. Odpowiedzi RDAP buforowane na 10 minut. Zapobiega nadmiarowym zapytaniom podczas przebiegow z wieloma narzedziami.
- **Lagodna degradacja** &mdash; Brakujace klucze API nigdy nie powoduja awarii serwera. Opcjonalne narzedzia wzbogacajace zwracaja czytelne komunikaty: "Ustaw SECURITYTRAILS_API_KEY dla wzbogaconych danych pasywnego DNS."
- **Wiele formatow wyjsciowych** &mdash; Raporty moga byc generowane jako JSON (czytelne maszynowo), Markdown (czytelne dla ludzi) lub SARIF (integracja z IDE/CI).

---

## Czesc pakietu MCP Security Suite

| Projekt | Domena | Narzedzia |
|---|---|---|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Testowanie bezpieczenstwa w przegladarce | 39 narzedzi |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Bezpieczenstwo chmury (AWS/Azure/GCP) | 38 narzedzi |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | Bezpieczenstwo GitHub | 39 narzedzi |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Wywiad podatnosci | 23 narzedzia |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT i rekonesans | 37 narzedzi |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Dark web i wywiad zagrozen | 66 narzedzi |
| **dns-security-mcp** | **Wywiad bezpieczenstwa DNS** | **103 narzedzia** |

---

## Wspolpraca

Wklady sa mile widziane. Wytyczne znajdziesz w [CONTRIBUTING.md](../CONTRIBUTING.md).

---

<p align="center">
<b>Tylko do autoryzowanych testow i ocen bezpieczenstwa.</b><br>
Przed przeprowadzeniem testow bezpieczenstwa DNS na jakimkolwiek celu zawsze upewnij sie, ze posiadasz odpowiednia autoryzacje.
</p>

<p align="center">
  <a href="../LICENSE">Licencja MIT</a> &bull; Stworzony przez <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

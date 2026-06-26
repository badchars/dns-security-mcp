<p align="center">
  <a href="../README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <strong>Italiano</strong> |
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

<h3 align="center">Il toolkit di sicurezza DNS pi&ugrave; completo per agenti AI.</h3>

<p align="center">
  Validazione DNSSEC, rilevamento di subdomain takeover, analisi di DNS tunneling, typosquatting, audit della sicurezza email, monitoraggio della Certificate Transparency, controllo delle blocklist, hardening dell'infrastruttura &mdash; tutto unificato in un unico server MCP.<br>
  <b>103 strumenti. 13 categorie. 3 dipendenze. 100% locale.</b> Nessuna chiamata API esterna necessaria per le funzionalit&agrave; principali.
</p>

<br>

<p align="center">
  <a href="#il-problema">Il Problema</a> &bull;
  <a href="#in-cosa-si-distingue">In Cosa Si Distingue</a> &bull;
  <a href="#avvio-rapido">Avvio Rapido</a> &bull;
  <a href="#cosa-pu%C3%B2-fare-lai">Cosa Pu&ograve; Fare l'AI</a> &bull;
  <a href="#riferimento-strumenti-103-strumenti">Strumenti (103)</a> &bull;
  <a href="#configurazione">Configurazione</a> &bull;
  <a href="#utilizzo-da-riga-di-comando">Riga di Comando</a> &bull;
  <a href="#architettura">Architettura</a> &bull;
  <a href="../CONTRIBUTING.md">Contribuire</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Licenza"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 Strumenti">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 Dipendenze">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="Chiavi API Opzionali">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="Demo di dns-security-mcp" width="800">
</p>

---

## Il Problema

Il DNS è la base di ogni servizio internet ed è la superficie di attacco più trascurata. DNSSEC mal configurato, record CNAME pendenti, SPF/DKIM/DMARC mancanti, DNS tunneling, domini di typosquatting, certificati in scadenza, resolver aperti &mdash; i vettori di attacco sono ovunque, ma gli strumenti per rilevarli sono frammentati su decine di utility specializzate, ognuna con la propria sintassi, il proprio formato di output e la propria curva di apprendimento.

```
Flusso di lavoro tradizionale per la sicurezza DNS:
  controllare i record DNS            ->  dig / nslookup (parsing manuale)
  validare DNSSEC                     ->  dnsviz.net web UI + delv CLI
  audit della sicurezza email         ->  mxtoolbox.com + dmarcian.com (2 interfacce web)
  rilevare subdomain takeover         ->  subjack / nuclei + revisione manuale dei CNAME
  trovare DNS tunneling               ->  Wireshark pcap + script personalizzati
  monitorare i certificati            ->  crt.sh web UI + certspotter
  controllare il typosquatting        ->  dnstwist CLI + revisione manuale
  scansionare le blocklist            ->  multirbl.valli.org + ricerca spamhaus
  testare l'infrastruttura            ->  molteplici strumenti CLI + verificatori web
  generare report di conformità       ->  copia-incolla tutto in un documento
  ─────────────────────────────────
  Totale: 8+ strumenti, 5+ interfacce web, ore di correlazione manuale
```

**dns-security-mcp** fornisce al tuo agente AI 103 strumenti in 13 categorie tramite il [Model Context Protocol](https://modelcontextprotocol.io). L'agente esegue ricognizione DNS, valida le catene DNSSEC, verifica l'autenticazione email, rileva rischi di hijacking, identifica il tunneling, monitora i certificati, individua il typosquatting, controlla le blocklist, rafforza l'infrastruttura e genera report di conformità &mdash; tutto in un'unica conversazione, tutto tramite query DNS locali.

```
Con dns-security-mcp:
  Tu: "Esegui un audit di sicurezza completo su example.com"

  Agente: -> dns_lookup: 14 tipi di record risolti, 3 nameserver trovati
          -> dnssec_full_audit: DNSSEC firmato, catena valida, RRSIG scade tra 12 giorni
          -> email_full_audit: SPF presente (strict), DKIM trovato (3 selettori),
             DMARC p=reject — eccellente sicurezza email
          -> hijack_subdomain_takeover: 2 CNAME pendenti rilevati (staging, old-api)
          -> ct_unauthorized_detect: 1 certificato da CA non autorizzata trovato
          -> bl_domain_score: Punteggio di rischio 15/100 — pulito
          -> infra_ns_diversity: 4 NS su 3 ASN — buona diversità
          -> report_generate: Report completo SARIF generato

          "example.com ha una solida postura di sicurezza DNS ed email.
           Due risultati critici: staging.example.com e old-api.example.com
           hanno record CNAME pendenti che puntano a servizi dismessi —
           rischio immediato di subdomain takeover. Un certificato da una CA
           non autorizzata (Let's Debug) è stato trovato nei log CT. L'RRSIG
           DNSSEC scade tra 12 giorni — pianificare la rotazione delle chiavi."
```

---

## In Cosa Si Distingue

La maggior parte degli strumenti DNS fornisce record grezzi. dns-security-mcp dà al tuo agente AI la capacità di **ragionare simultaneamente sull'intera superficie di attacco DNS**.

<table>
<thead>
<tr>
<th></th>
<th>Approccio Tradizionale</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Interfaccia</b></td>
<td>8+ strumenti CLI, 5+ interfacce web, parsing manuale</td>
<td>MCP &mdash; l'agente AI chiama gli strumenti in modo conversazionale</td>
</tr>
<tr>
<td><b>Copertura</b></td>
<td>Una categoria alla volta</td>
<td>13 categorie, 103 strumenti interrogati in parallelo</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net per la visualizzazione, delv per la validazione</td>
<td>L'agente valida l'intera catena di fiducia, controlla DS/DNSKEY/RRSIG/NSEC, verifica gli algoritmi, rileva la rotazione delle chiavi</td>
</tr>
<tr>
<td><b>Sicurezza email</b></td>
<td>mxtoolbox + dmarcian + controlli manuali</td>
<td>L'agente controlla SPF + DKIM (12 selettori) + DMARC + BIMI + MTA-STS + DANE + PTR + punteggio di spoofabilità</td>
</tr>
<tr>
<td><b>Hijacking</b></td>
<td>subjack per i CNAME, revisione manuale di NS/MX</td>
<td>L'agente controlla CNAME + NS + MX pendenti, catena di delega, DNS rebinding, sicurezza del registrar, impatto BGP</td>
</tr>
<tr>
<td><b>Tunneling</b></td>
<td>Wireshark + script personalizzati</td>
<td>L'agente esegue analisi dell'entropia, controlli di lunghezza, rilevamento payload TXT, firme di strumenti (iodine, dnscat2, Cobalt Strike), analisi temporale dei canali nascosti</td>
</tr>
<tr>
<td><b>Chiavi API</b></td>
<td>Varie, spesso obbligatorie</td>
<td>Core 100% locale &mdash; chiavi API opzionali solo per arricchimento</td>
</tr>
<tr>
<td><b>Dipendenze</b></td>
<td>Decine di strumenti da installare</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 dipendenze, zero configurazione</td>
</tr>
<tr>
<td><b>Output</b></td>
<td>Testo grezzo, correlazione manuale</td>
<td>Report JSON, Markdown o SARIF &mdash; l'AI correla i risultati automaticamente</td>
</tr>
</tbody>
</table>

---

## Avvio Rapido

### Opzione 1: npx (senza installazione)

```bash
npx dns-security-mcp
```

Tutti i 103 strumenti funzionano immediatamente. Nessuna chiave API necessaria per le funzionalità principali &mdash; tutto viene eseguito tramite query DNS locali.

### Opzione 2: bunx (più veloce)

```bash
bunx dns-security-mcp
```

### Opzione 3: Clone

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Collegamento al tuo agente AI

<details open>
<summary><b>Claude Code</b></summary>

```bash
# Con npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# Con clone locale
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Aggiungi a `~/Library/Application Support/Claude/claude_desktop_config.json`:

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
<summary><b>Cursor / Windsurf / altri client MCP</b></summary>

Stesso formato di configurazione JSON. Punta il comando a `npx dns-security-mcp` o al percorso della tua installazione locale.

</details>

### Inizia a interrogare

```
Tu: "Controlla se example.com ha problemi di sicurezza DNS"
```

Tutto qui. L'agente esegue la ricognizione, valida DNSSEC, controlla la sicurezza email, scansiona i rischi di hijacking e altro ancora &mdash; automaticamente.

---

## Cosa Può Fare l'AI

### Audit di Sicurezza Completo

```
Tu: "Esegui un audit di sicurezza DNS completo su target.com"

Agente: -> report_full_audit {domain: "target.com"}
        -> "Audit di sicurezza DNS completo per target.com:
           CRITICO: 2 CNAME pendenti (rischio di subdomain takeover)
           ALTO: DNSSEC non abilitato — vulnerabile al cache poisoning
           ALTO: Policy DMARC impostata su 'none' — possibile spoofing email
           MEDIO: MTA-STS non configurato
           BASSO: 2 server NS nella stessa sottorete /24
           Punteggio: 42/100 — necessari miglioramenti significativi.
           Report completo SARIF generato con 8 risultati."
```

### Valutazione dello Spoofing Email

```
Tu: "Qualcuno può falsificare le email dal nostro dominio bigcorp.com?"

Agente: -> email_spoofability_score {domain: "bigcorp.com"}
        -> email_check_spf {domain: "bigcorp.com"}
        -> email_check_dmarc {domain: "bigcorp.com"}
        -> email_check_dkim {domain: "bigcorp.com"}
        -> "Punteggio di spoofabilità: 72/100 (RISCHIO ALTO)
           SPF: Presente ma usa ~all (softfail) invece di -all
           DKIM: Trovato solo 1 selettore (google), altri mancanti
           DMARC: Policy p=none senza reporting rua
           Raccomandazione: Cambiare SPF in -all, impostare DMARC p=reject,
           aggiungere DKIM per tutti i servizi di invio."
```

### Ricerca di Subdomain Takeover

```
Tu: "Controlla tutti i sottodomini di startup.io per rischio di takeover"

Agente: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
        -> hijack_dangling_cname {domain: "startup.io"}
        -> hijack_dangling_ns {domain: "startup.io"}
        -> hijack_dangling_mx {domain: "startup.io"}
        -> "Trovati 4 sottodomini a rischio:
           CRITICO: docs.startup.io -> CNAME a ReadTheDocs (non reclamato)
           CRITICO: staging.startup.io -> CNAME a Heroku (app eliminata)
           ALTO: old-blog.startup.io -> CNAME a Ghost.io (scaduto)
           MEDIO: mail2.startup.io -> MX punta a server dismesso
           Tutti e 4 possono essere reclamati da un attaccante. Azione immediata necessaria."
```

### Rilevamento di DNS Tunneling

```
Tu: "Analizza queste query DNS per tunneling: [lista di query sospette]"

Agente: -> tunnel_full_scan {queries: [...], timestamps: [...]}
        -> "Probabilità di tunneling: 94/100 (MOLTO ALTA)
           Entropia: 4.8 bit/char in media (normale è <3.5)
           Lunghezza query: 180+ char in media (normale è <50)
           Firma strumento: Corrisponde al pattern di codifica iodine
           Canale nascosto: Beaconing rilevato a intervalli di 30s
           Payload TXT: Dati codificati in Base64 nelle risposte
           Verdetto: Tunnel DNS attivo, probabilmente C2 basato su iodine."
```

### Rilevamento di Typosquatting

```
Tu: "Trova domini di typosquatting che prendono di mira mybank.com"

Agente: -> typo_full_scan {domain: "mybank.com", check_registered: true}
        -> "Generati 847 varianti di typosquat con 7 tecniche.
           42 sono registrati e risolvono:
           - myb4nk.com (omoglifo) -> risolve a 185.x.x.x (sospetto)
           - mybank.co (variazione TLD) -> pagina parcheggiata
           - my-bank.com (combosquat) -> pagina di phishing rilevata
           - mybanк.com (IDN/Cirillico 'к') -> redirect a raccoglitore di credenziali
           RISCHIO ALTO: 4 domini servono attivamente contenuti di phishing.
           Si raccomanda richiesta di takedown per mybanк.com e my-bank.com."
```

### Monitoraggio della Certificate Transparency

```
Tu: "Monitora i certificati emessi per il nostro dominio negli ultimi 7 giorni"

Agente: -> ct_monitor {domain: "company.com", days: 7}
        -> ct_unauthorized_detect {domain: "company.com"}
        -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
        -> "Attività certificati per company.com (ultimi 7 giorni):
           3 nuovi certificati emessi:
           - *.company.com da Let's Encrypt (previsto)
           - api.company.com da DigiCert (previsto)
           - company.com da GoGetSSL (NON AUTORIZZATO — non nel CAA)
           In scadenza: 2 certificati scadono entro 30 giorni.
           Azione: Investigare il certificato GoGetSSL — il tuo record CAA
           autorizza solo Let's Encrypt e DigiCert."
```

---

## Riferimento Strumenti (103 strumenti)

### Panoramica delle Categorie

| Categoria | Strumenti | Descrizione |
|-----------|-----------|-------------|
| :mag: [Ricognizione DNS](#-ricognizione-dns-12) | 12 | Ricerca record, trasferimento di zona, cache snooping, NSEC walking, propagazione, split-horizon |
| :shield: [Validazione DNSSEC](#-validazione-dnssec-8) | 8 | Catena di fiducia, controlli DS/DNSKEY/RRSIG/NSEC, audit degli algoritmi, rotazione delle chiavi |
| :email: [Sicurezza Email](#-sicurezza-email-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, punteggio di spoofabilità |
| :warning: [Hijacking e Takeover](#-hijacking-e-takeover-9) | 9 | CNAME/NS/MX pendenti, catena di delega, DNS rebinding, sicurezza del registrar, impatto BGP |
| :hole: [Rilevamento DNS Tunneling](#-rilevamento-dns-tunneling-7) | 7 | Analisi dell'entropia, controlli di lunghezza, payload TXT, firme di strumenti, canali nascosti |
| :lock: [Certificate Transparency](#-certificate-transparency-7) | 7 | Ricerca log CT, audit wildcard, rilevamento CA non autorizzate, monitoraggio scadenze |
| :globe_with_meridians: [Intelligence sui Domini](#-intelligence-sui-domini-10) | 10 | WHOIS/RDAP, età del dominio, cronologia, rilevamento DGA, reputazione, info sull'hosting |
| :dart: [Typosquatting e Protezione del Brand](#-typosquatting-e-protezione-del-brand-8) | 8 | Omoglifo, bitsquat, variazione TLD, combosquat, soundsquat, omografo IDN, prossimità tastiera |
| :no_entry: [Blocklist e Reputazione](#-blocklist-e-reputazione-6) | 6 | DNSBL/RBL, SURBL, liste di phishing, liste di malware, rilevamento fast-flux, punteggio di rischio |
| :gear: [Sicurezza dell'Infrastruttura](#-sicurezza-dellinfrastruttura-9) | 9 | Resolver aperto, amplificazione, rate limiting, CVE del software, EDNS, fallback TCP, DNS cookie |
| :detective: [Privacy DNS](#-privacy-dns-6) | 6 | Test DoH, DoT, DoQ, rilevamento leak ECS, audit del resolver, test di DNS leak |
| :biohazard: [DNS Passivo e Threat Intel](#-dns-passivo-e-threat-intel-7) | 7 | DNS passivo, co-hosting, IP-a-domini, feed malevoli, rilevamento C2, controllo sinkhole |
| :page_facing_up: [Conformità e Reportistica](#-conformit%C3%A0-e-reportistica-5) | 5 | Conformità RFC, benchmark CIS, audit completo, report SARIF/Markdown/JSON, confronto baseline |

---

<details open>
<summary><h3>:mag: Ricognizione DNS (12)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `dns_lookup` | Risolve tutti i tipi di record DNS per un dominio in parallelo |
| `dns_reverse` | Esegue una ricerca PTR (DNS inverso) con validazione Forward Confirmed rDNS (FCrDNS) |
| `dns_zone_transfer` | Tenta un AXFR (trasferimento di zona completo) verso il nameserver del dominio via TCP |
| `dns_subdomain_enum` | Enumera i sottodomini utilizzando ricerche passive nei log CT (Certificate Transparency) tramite crt.sh |
| `dns_cache_snoop` | Esegue DNS cache snooping inviando una query non ricorsiva (RD=0) a un nameserver |
| `dns_nsec_walk` | Tenta il DNSSEC NSEC zone walking per enumerare i nomi di dominio in una zona firmata |
| `dns_wildcard_detect` | Rileva configurazioni DNS wildcard risolvendo sottodomini casuali inesistenti |
| `dns_server_fingerprint` | Identifica un server DNS interrogando i record TXT di classe CHAOS (version.bind) |
| `dns_recursive_check` | Testa se un nameserver è un resolver ricorsivo aperto (RD=1 per dominio esterno) |
| `dns_propagation` | Controlla la propagazione DNS interrogando oltre 20 resolver pubblici distribuiti globalmente |
| `dns_split_horizon` | Rileva DNS split-horizon (split-brain) confrontando le risposte di resolver interni ed esterni |
| `dns_ttl_analysis` | Analizza i valori TTL DNS per tutti i tipi di record di un dominio |

</details>

<details>
<summary><h3>:shield: Validazione DNSSEC (8)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `dnssec_validate` | Validazione completa della catena di fiducia DNSSEC dalla root al TLD al dominio |
| `dnssec_check_ds` | Controlla i record DS (Delegation Signer) per un dominio |
| `dnssec_check_dnskey` | Elenca tutti i record DNSKEY per un dominio |
| `dnssec_check_rrsig` | Controlla i record RRSIG (Resource Record Signature) e la loro scadenza |
| `dnssec_check_nsec` | Controlla i record NSEC/NSEC3 per un dominio |
| `dnssec_algorithm_audit` | Inventario di tutti gli algoritmi DNSSEC usati nei record DS, DNSKEY e RRSIG |
| `dnssec_key_rollover` | Controlla gli indicatori di rotazione delle chiavi DNSSEC |
| `dnssec_full_audit` | Audit DNSSEC completo: tutti i 7 controlli combinati con report unificato |

</details>

<details>
<summary><h3>:email: Sicurezza Email (9)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `email_check_spf` | Controlla il record SPF (Sender Policy Framework) con analisi dei meccanismi |
| `email_check_dkim` | Controlla i record DKIM sondando i selettori comuni (google, selector1, dkim, ecc.) |
| `email_check_dmarc` | Controlla il record DMARC con analisi della policy e configurazione del reporting |
| `email_check_bimi` | Controlla il record BIMI (Brand Indicators for Message Identification) |
| `email_check_mta_sts` | Controlla la configurazione MTA-STS (Mail Transfer Agent Strict Transport Security) |
| `email_check_dane` | Controlla i record DANE/TLSA per gli host MX del dominio |
| `email_check_ptr` | Controlla PTR e FCrDNS (Forward-Confirmed reverse DNS) per gli host MX |
| `email_spoofability_score` | Calcola il punteggio di spoofabilità email (0-100) basato su SPF, DKIM, DMARC |
| `email_full_audit` | Audit completo della sicurezza email su tutti i protocolli |

</details>

<details>
<summary><h3>:warning: Hijacking e Takeover (9)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `hijack_dangling_cname` | Rileva record CNAME pendenti che potrebbero consentire il subdomain takeover |
| `hijack_dangling_ns` | Rileva record NS pendenti che potrebbero consentire il takeover completo del dominio |
| `hijack_dangling_mx` | Rileva record MX pendenti che potrebbero consentire l'hijacking delle email |
| `hijack_ns_delegation` | Percorre la catena di delega DNS e verifica la coerenza |
| `hijack_dns_rebinding` | Rileva candidati al DNS rebinding tramite cambiamenti IP combinati con TTL basso |
| `hijack_registrar_security` | Controlla la postura di sicurezza del registrar del dominio tramite RDAP |
| `hijack_change_monitor` | Monitora i cambiamenti dei record DNS confrontandoli con una baseline memorizzata |
| `hijack_subdomain_takeover` | Scansione completa di subdomain takeover usando log CT e risoluzione CNAME |
| `hijack_bgp_impact` | Valuta l'impatto a livello BGP dell'hijacking del dominio tramite ricerca ASN Team Cymru |

</details>

<details>
<summary><h3>:hole: Rilevamento DNS Tunneling (7)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `tunnel_entropy_analysis` | Calcola l'entropia di Shannon per etichetta di sottodominio per rilevare il tunneling |
| `tunnel_query_length` | Misura la lunghezza dell'etichetta di sottodominio e della query totale per rilevare anomalie |
| `tunnel_txt_payload` | Rileva payload codificati nei record TXT: marcatori base64, hex, binari |
| `tunnel_record_anomaly` | Analizza le query per pattern di abuso dei tipi di record usati nel tunneling |
| `tunnel_tool_signatures` | Confronta i pattern con strumenti noti: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Rileva canali nascosti attraverso l'analisi temporale del beaconing e l'analisi dei pattern delle etichette |
| `tunnel_full_scan` | Tutti i 6 controlli di tunneling combinati con punteggio di probabilità complessivo (0-100) |

</details>

<details>
<summary><h3>:lock: Certificate Transparency (7)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `ct_search` | Cerca nei log CT tramite crt.sh i certificati emessi per un dominio |
| `ct_wildcard_audit` | Audit dei log CT per i certificati wildcard |
| `ct_unauthorized_detect` | Rileva certificati non autorizzati incrociando i log CT con i record CAA |
| `ct_monitor` | Monitora i log CT per certificati emessi di recente entro N giorni |
| `ct_check_caa` | Controlla i record DNS CAA (Certification Authority Authorization) |
| `ct_cert_inventory` | Costruisce un inventario completo dei certificati dai log CT |
| `ct_expiry_monitor` | Trova i certificati in scadenza entro N giorni |

</details>

<details>
<summary><h3>:globe_with_meridians: Intelligence sui Domini (10)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `domain_whois` | Interroga RDAP per le informazioni WHOIS del dominio |
| `domain_age` | Determina l'età del dominio tramite la data di creazione RDAP |
| `domain_history` | Recupera la cronologia degli eventi del dominio da RDAP |
| `domain_expiry_risk` | Valuta il rischio di scadenza del dominio tramite RDAP |
| `domain_parked_detect` | Rileva se un dominio è una pagina parcheggiata/in vendita |
| `domain_dga_detect` | Analizza i domini per caratteristiche DGA (Domain Generation Algorithm) |
| `domain_newly_registered` | Cerca nei log CT certificati emessi di recente per scoprire nuovi domini |
| `domain_reputation` | Controllo reputazione del dominio da fonti multiple |
| `domain_hosting_info` | Ottiene i dettagli dell'infrastruttura di hosting per un dominio |
| `domain_related` | Trova domini correlati tramite NS, MX, IP condivisi e co-occorrenza CT |

</details>

<details>
<summary><h3>:dart: Typosquatting e Protezione del Brand (8)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `typo_homoglyph` | Genera varianti di dominio visivamente simili (o/0, l/1, rn/m, caratteri cirillici simili) |
| `typo_bitsquat` | Genera tutte le varianti a singolo bit-flip per ogni carattere del dominio |
| `typo_tld_variation` | Testa le confusioni comuni tra TLD (.com/.co/.cm/.om/.net, ecc.) |
| `typo_combosquat` | Genera combinazioni brand+parola chiave (login-, secure-, my-, -app, ecc.) |
| `typo_soundsquat` | Genera varianti foneticamente simili usando sostituzioni sonore |
| `typo_idn_homograph` | Genera varianti di omografi IDN usando caratteri cirillici, greci, armeni |
| `typo_keyboard_proximity` | Genera errori di battitura per prossimità da tastiera QWERTY: tasti adiacenti, omissioni, doppie, scambi |
| `typo_full_scan` | Tutte le 7 tecniche di typosquatting combinate con controllo opzionale della registrazione |

</details>

<details>
<summary><h3>:no_entry: Blocklist e Reputazione (6)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `bl_check_dnsbl` | Controlla un IP su molteplici blocklist basate su DNS (DNSBL/RBL) |
| `bl_check_surbl` | Controlla un dominio su blocklist basate sui domini (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Controlla un dominio per indicatori di phishing tramite blocklist ed età del dominio |
| `bl_check_malware` | Controlla un dominio su blocklist specifiche per malware (abuse.ch, ecc.) |
| `bl_fast_flux_detect` | Rileva comportamento DNS fast-flux tramite risoluzioni multiple temporizzate |
| `bl_domain_score` | Punteggio di rischio aggregato del dominio (0-100) da DNSBL, età, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Sicurezza dell'Infrastruttura (9)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `infra_open_resolver` | Testa se un nameserver è un resolver aperto che accetta query ricorsive esterne |
| `infra_amplification` | Misura il fattore di amplificazione DNS di un nameserver |
| `infra_rate_limiting` | Testa il Response Rate Limiting (RRL) su un nameserver |
| `infra_software_cve` | Identifica il software del server DNS tramite CHAOS version.bind |
| `infra_edns_compliance` | Testa la conformità EDNS0 di un nameserver |
| `infra_tcp_fallback` | Testa il supporto al fallback TCP per risposte di grandi dimensioni |
| `infra_dns_cookie` | Testa il supporto ai DNS Cookie (RFC 7873) |
| `infra_axfr_protection` | Testa la protezione contro il trasferimento di zona (AXFR) |
| `infra_ns_diversity` | Analizza la diversità dei nameserver (conteggio, distribuzione ASN, sottoreti /24) |

</details>

<details>
<summary><h3>:detective: Privacy DNS (6)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `privacy_doh_test` | Testa la connettività e la risposta dell'endpoint DNS-over-HTTPS (DoH) |
| `privacy_dot_test` | Testa la connettività e la sicurezza dell'endpoint DNS-over-TLS (DoT) |
| `privacy_doq_test` | Testa il supporto DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | Testa il leak di EDNS Client Subnet (ECS) su un resolver |
| `privacy_resolver_audit` | Audit completo della privacy di un resolver DNS |
| `privacy_leak_test` | Test di DNS leak: determina quale(i) resolver il tuo sistema utilizza effettivamente |

</details>

<details>
<summary><h3>:biohazard: DNS Passivo e Threat Intel (7)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `threat_passive_dns` | Interroga dati DNS passivi per un dominio |
| `threat_cohosting` | Analizza il co-hosting del dominio tramite DNS inverso e log CT |
| `threat_ip_to_domains` | Risolve un IP a tutti i domini conosciuti tramite record PTR e ricerche nei log CT |
| `threat_malicious_feed` | Controlla un dominio su feed di threat intelligence gratuiti (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Analizza i domini per indicatori C2: punteggio DGA, fast-flux, TTL basso, DNSBL |
| `threat_actor_infra` | Mappa l'infrastruttura del dominio: NS, MX, IP, ASN (Team Cymru), registrar (RDAP) |
| `threat_sinkhole_check` | Controlla se un dominio risolve a operatori sinkhole noti (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Conformità e Reportistica (5)</h3></summary>

| Strumento | Descrizione |
|-----------|-------------|
| `report_rfc_compliance` | Testa la conformità con RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | Controlli in stile CIS DNS Benchmark: DNSSEC, autenticazione email, diversità NS, trasferimento di zona, occultamento versione |
| `report_full_audit` | Audit completo su tutte le categorie con classificazione di gravità |
| `report_generate` | Audit completo con output in formato JSON, Markdown o SARIF |
| `report_compare` | Confronta l'audit corrente con una baseline precedente per rilevare le variazioni |

</details>

---

## Configurazione

### Variabili d'Ambiente

Tutte le variabili d'ambiente sono **opzionali**. Le funzionalità principali (103 strumenti) funzionano interamente tramite query DNS locali senza alcuna chiamata API esterna.

```bash
# Opzionale: Resolver DNS personalizzato (predefinito: resolver di sistema)
export DNS_RESOLVER=8.8.8.8

# Opzionale: API SecurityTrails per dati DNS passivi arricchiti
export SECURITYTRAILS_API_KEY=your-key

# Opzionale: API VirusTotal per arricchimento della reputazione del dominio
export VIRUSTOTAL_API_KEY=your-key

# Opzionale: API Google Safe Browsing per controlli URL di phishing/malware
export SAFEBROWSING_API_KEY=your-key
```

| Variabile | Obbligatoria | Cosa abilita |
|-----------|-------------|-------------|
| `DNS_RESOLVER` | No | Sovrascrive il resolver DNS di sistema per tutte le query |
| `SECURITYTRAILS_API_KEY` | No | Dati DNS passivi e intelligence sui domini arricchiti |
| `VIRUSTOTAL_API_KEY` | No | Punteggio di reputazione del dominio tramite VirusTotal |
| `SAFEBROWSING_API_KEY` | No | Controlli Google Safe Browsing per domini di phishing/malware |

**Senza alcuna chiave API**, tutti i 103 strumenti funzionano utilizzando query DNS locali, resolver DNS pubblici, RDAP, crt.sh (Certificate Transparency) e blocklist basate su DNS. Le chiavi API aggiungono solo arricchimento opzionale da servizi di threat intelligence di terze parti.

---

## Utilizzo da Riga di Comando

```bash
# Mostra la guida
npx dns-security-mcp --help

# Elenca tutti i 103 strumenti con descrizioni
npx dns-security-mcp --list

# Esegui qualsiasi strumento direttamente dalla riga di comando
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Usando Bun (avvio più veloce)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Con resolver DNS personalizzato
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Architettura

```
src/
  index.ts                # Punto di ingresso CLI (--help, --list, --tool, server stdio)
  protocol/
    mcp-server.ts         # Configurazione server MCP (trasporto stdio)
    tools.ts              # Registro strumenti — tutti i 103 strumenti assemblati qui
  types/
    index.ts              # Tipi condivisi (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Client DNS condiviso per le query (UDP/TCP, dns-packet)
    rate-limiter.ts       # Rate limiter per provider
    cache.ts              # Cache TTL per le risposte DNS
  dns/                    # Strumenti di Ricognizione DNS (12)
  dnssec/                 # Strumenti di Validazione DNSSEC (8)
  email/                  # Strumenti di Sicurezza Email (9)
  hijack/                 # Strumenti di Hijacking e Takeover (9)
  tunnel/                 # Strumenti di Rilevamento DNS Tunneling (7)
  ct/                     # Strumenti di Certificate Transparency (7)
  domain/                 # Strumenti di Intelligence sui Domini (10)
  typo/                   # Strumenti di Typosquatting e Protezione del Brand (8)
  blocklist/              # Strumenti di Blocklist e Reputazione (6)
  infra/                  # Strumenti di Sicurezza dell'Infrastruttura (9)
  privacy/                # Strumenti di Privacy DNS (6)
  threat/                 # Strumenti di DNS Passivo e Threat Intel (7)
  report/                 # Strumenti di Conformità e Reportistica (5)
  data/                   # Dati statici (selettori DKIM, liste DNSBL, firme di strumenti)
```

**Scelte progettuali:**

- **3 dipendenze, nient'altro** &mdash; `@modelcontextprotocol/sdk` per il protocollo MCP, `zod` per la validazione degli input, `dns-packet` per la costruzione di pacchetti DNS grezzi. Nessun albero di dipendenze gonfiato. Nessun modulo nativo. Nessun binding C.
- **Core 100% locale** &mdash; Ogni strumento funziona tramite query DNS dirette usando socket `dgram` (UDP) e `net` (TCP) con `dns-packet` per la codifica/decodifica nel formato wire. Nessuna chiamata API esterna necessaria per alcuna funzionalità principale.
- **13 provider, 1 server** &mdash; Ogni categoria di sicurezza è un modulo indipendente. L'agente AI sceglie quali strumenti usare in base al contesto dell'indagine.
- **Accesso DNS grezzo** &mdash; A differenza degli strumenti basati su `dns.resolve()`, dns-security-mcp costruisce pacchetti DNS grezzi. Questo consente query per record DNSSEC (DS, DNSKEY, RRSIG, NSEC), query di classe CHAOS (version.bind), query non ricorsive (cache snooping), tentativi AXFR (trasferimento di zona) e opzioni EDNS &mdash; nessuna delle quali è possibile con il modulo DNS integrato di Node.
- **Caching TTL** &mdash; Le risposte DNS vengono memorizzate nella cache rispettando i valori TTL dei record. Le query ai log CT vengono memorizzate per 15 minuti. Le risposte RDAP per 10 minuti. Previene query ridondanti durante flussi di lavoro multi-strumento.
- **Degradazione graduale** &mdash; Le chiavi API mancanti non causano mai il crash del server. Gli strumenti di arricchimento opzionali restituiscono messaggi chiari: "Imposta SECURITYTRAILS_API_KEY per dati DNS passivi arricchiti."
- **Formati di output multipli** &mdash; I report possono essere generati come JSON (leggibile dalle macchine), Markdown (leggibile dall'uomo) o SARIF (integrazione IDE/CI).

---

## Parte della Suite di Sicurezza MCP

| Progetto | Ambito | Strumenti |
|---|---|---|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Test di sicurezza basati sul browser | 39 strumenti |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Sicurezza cloud (AWS/Azure/GCP) | 38 strumenti |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | Postura di sicurezza GitHub | 39 strumenti |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Intelligence sulle vulnerabilità | 23 strumenti |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT e ricognizione | 37 strumenti |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Dark web e threat intelligence | 66 strumenti |
| **dns-security-mcp** | **Intelligence sulla sicurezza DNS** | **103 strumenti** |

---

## Contribuire

I contributi sono benvenuti. Consulta [CONTRIBUTING.md](../CONTRIBUTING.md) per le linee guida.

---

<p align="center">
<b>Solo per test e valutazioni di sicurezza autorizzati.</b><br>
Assicurati sempre di avere l'autorizzazione adeguata prima di eseguire test di sicurezza DNS su qualsiasi obiettivo.
</p>

<p align="center">
  <a href="../LICENSE">Licenza MIT</a> &bull; Creato da <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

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
  <strong>Ελληνικά</strong> |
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

<h3 align="center">Η πιο ολοκληρωμένη εργαλειοθήκη ασφάλειας DNS για πράκτορες AI.</h3>

<p align="center">
  Επικύρωση DNSSEC, ανίχνευση κατάληψης υποτομέων, ανάλυση DNS tunneling, typosquatting, έλεγχος ασφάλειας email, παρακολούθηση Certificate Transparency, έλεγχος λιστών αποκλεισμού, ενίσχυση υποδομής &mdash; ενοποιημένα σε έναν μόνο MCP server.<br>
  <b>103 εργαλεία. 13 κατηγορίες. 3 εξαρτήσεις. 100% τοπικά.</b> Δεν απαιτούνται εξωτερικές κλήσεις API για τη βασική λειτουργικότητα.
</p>

<br>

<p align="center">
  <a href="#το-πρόβλημα">Το Πρόβλημα</a> &bull;
  <a href="#πώς-διαφέρει">Πώς Διαφέρει</a> &bull;
  <a href="#γρήγορη-εκκίνηση">Γρήγορη Εκκίνηση</a> &bull;
  <a href="#τι-μπορεί-να-κάνει-το-ai">Τι Μπορεί να Κάνει το AI</a> &bull;
  <a href="#αναφορά-εργαλείων-103-εργαλεία">Εργαλεία (103)</a> &bull;
  <a href="#ρυθμίσεις">Ρυθμίσεις</a> &bull;
  <a href="#χρήση-cli">Χρήση CLI</a> &bull;
  <a href="#αρχιτεκτονική">Αρχιτεκτονική</a> &bull;
  <a href="../CONTRIBUTING.md">Συνεισφορά</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Άδεια"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 Εργαλεία">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 Εξαρτήσεις">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="Κλειδιά API Προαιρετικά">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp demo" width="800">
</p>

---

## Το Πρόβλημα

Το DNS είναι το θεμέλιο κάθε υπηρεσίας στο διαδίκτυο, και είναι η πιο παραμελημένη επιφάνεια επίθεσης. Λανθασμένη ρύθμιση DNSSEC, εκκρεμείς εγγραφές CNAME, ελλιπείς SPF/DKIM/DMARC, DNS tunneling, typosquatting domains, πιστοποιητικά που λήγουν, ανοιχτοί resolvers &mdash; οι φορείς επίθεσης βρίσκονται παντού, αλλά τα εργαλεία για την ανίχνευσή τους είναι κατακερματισμένα σε δεκάδες εξειδικευμένα βοηθητικά προγράμματα, καθένα με τη δική του σύνταξη, τη δική του μορφή εξόδου και τη δική του καμπύλη εκμάθησης.

```
Παραδοσιακή ροή εργασίας ασφάλειας DNS:
  έλεγχος εγγραφών DNS             ->  dig / nslookup (χειροκίνητη ανάλυση)
  επικύρωση DNSSEC                 ->  dnsviz.net web UI + delv CLI
  έλεγχος ασφάλειας email          ->  mxtoolbox.com + dmarcian.com (2 web UIs)
  ανίχνευση κατάληψης υποτομέων    ->  subjack / nuclei + χειροκίνητη αναθεώρηση CNAME
  εύρεση DNS tunneling             ->  Wireshark pcap + προσαρμοσμένα scripts
  παρακολούθηση πιστοποιητικών     ->  crt.sh web UI + certspotter
  έλεγχος typosquatting            ->  dnstwist CLI + χειροκίνητη αναθεώρηση
  σάρωση λιστών αποκλεισμού        ->  multirbl.valli.org + spamhaus lookup
  δοκιμή υποδομής                  ->  πολλαπλά εργαλεία CLI + web checkers
  δημιουργία αναφοράς συμμόρφωσης  ->  αντιγραφή-επικόλληση τα πάντα σε ένα έγγραφο
  ─────────────────────────────────
  Σύνολο: 8+ εργαλεία, 5+ web UIs, ώρες χειροκίνητης συσχέτισης
```

Το **dns-security-mcp** δίνει στον πράκτορα AI σας 103 εργαλεία σε 13 κατηγορίες μέσω του [Model Context Protocol](https://modelcontextprotocol.io). Ο πράκτορας εκτελεί αναγνώριση DNS, επικυρώνει αλυσίδες DNSSEC, ελέγχει πιστοποίηση email, ανιχνεύει κινδύνους παραβίασης, εντοπίζει tunneling, παρακολουθεί πιστοποιητικά, εντοπίζει typosquatting, ελέγχει λίστες αποκλεισμού, ενισχύει την υποδομή και δημιουργεί αναφορές συμμόρφωσης &mdash; όλα σε μία συνομιλία, όλα από τοπικά ερωτήματα DNS.

```
Με το dns-security-mcp:
  Εσείς: "Εκτέλεσε πλήρη έλεγχο ασφάλειας στο example.com"

  Πράκτορας: -> dns_lookup: 14 τύποι εγγραφών επιλύθηκαν, 3 nameservers βρέθηκαν
             -> dnssec_full_audit: DNSSEC υπογεγραμμένο, αλυσίδα έγκυρη, RRSIG λήγει σε 12 ημέρες
             -> email_full_audit: SPF παρόν (αυστηρό), DKIM βρέθηκε (3 selectors),
                DMARC p=reject — εξαιρετική ασφάλεια email
             -> hijack_subdomain_takeover: 2 εκκρεμείς CNAMEs ανιχνεύθηκαν (staging, old-api)
             -> ct_unauthorized_detect: 1 πιστοποιητικό από μη εξουσιοδοτημένη CA βρέθηκε
             -> bl_domain_score: Βαθμολογία κινδύνου 15/100 — καθαρό
             -> infra_ns_diversity: 4 NS σε 3 ASNs — καλή ποικιλομορφία
             -> report_generate: Πλήρης αναφορά SARIF δημιουργήθηκε

             "Το example.com έχει ισχυρή θέση ασφάλειας DNS και email.
              Δύο κρίσιμα ευρήματα: staging.example.com και old-api.example.com
              έχουν εκκρεμείς εγγραφές CNAME που δείχνουν σε αποσυρμένες υπηρεσίες —
              άμεσος κίνδυνος κατάληψης υποτομέα. Ένα πιστοποιητικό από μη
              εξουσιοδοτημένη CA (Let's Debug) βρέθηκε στα CT logs. Το DNSSEC RRSIG
              λήγει σε 12 ημέρες — προγραμματίστε εναλλαγή κλειδιών."
```

---

## Πώς Διαφέρει

Τα περισσότερα εργαλεία DNS σας δίνουν ακατέργαστες εγγραφές. Το dns-security-mcp δίνει στον πράκτορα AI σας τη δυνατότητα να **συλλογίζεται ταυτόχρονα για ολόκληρη την επιφάνεια επίθεσης DNS**.

<table>
<thead>
<tr>
<th></th>
<th>Παραδοσιακή Προσέγγιση</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Διεπαφή</b></td>
<td>8+ εργαλεία CLI, 5+ web UIs, χειροκίνητη ανάλυση</td>
<td>MCP &mdash; ο πράκτορας AI καλεί εργαλεία συνομιλιακά</td>
</tr>
<tr>
<td><b>Κάλυψη</b></td>
<td>Μία κατηγορία τη φορά</td>
<td>13 κατηγορίες, 103 εργαλεία ερωτώνται παράλληλα</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net για οπτικοποίηση, delv για επικύρωση</td>
<td>Ο πράκτορας επικυρώνει πλήρη αλυσίδα εμπιστοσύνης, ελέγχει DS/DNSKEY/RRSIG/NSEC, ελέγχει αλγορίθμους, ανιχνεύει εναλλαγή κλειδιών</td>
</tr>
<tr>
<td><b>Ασφάλεια email</b></td>
<td>mxtoolbox + dmarcian + χειροκίνητοι έλεγχοι</td>
<td>Ο πράκτορας ελέγχει SPF + DKIM (12 selectors) + DMARC + BIMI + MTA-STS + DANE + PTR + βαθμολογία πλαστογραφίας</td>
</tr>
<tr>
<td><b>Παραβίαση</b></td>
<td>subjack για CNAMEs, χειροκίνητη αναθεώρηση NS/MX</td>
<td>Ο πράκτορας ελέγχει εκκρεμείς CNAME + NS + MX, αλυσίδα ανάθεσης, DNS rebinding, ασφάλεια registrar, επίπτωση BGP</td>
</tr>
<tr>
<td><b>Tunneling</b></td>
<td>Wireshark + προσαρμοσμένα scripts</td>
<td>Ο πράκτορας εκτελεί ανάλυση εντροπίας, ελέγχους μήκους, ανίχνευση TXT payload, υπογραφές εργαλείων (iodine, dnscat2, Cobalt Strike), ανάλυση χρονισμού κρυφών καναλιών</td>
</tr>
<tr>
<td><b>Κλειδιά API</b></td>
<td>Διάφορα, συχνά απαιτούμενα</td>
<td>100% τοπικός πυρήνας &mdash; κλειδιά API προαιρετικά μόνο για εμπλουτισμό</td>
</tr>
<tr>
<td><b>Εξαρτήσεις</b></td>
<td>Δεκάδες εργαλεία προς εγκατάσταση</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 εξαρτήσεις, μηδενική ρύθμιση</td>
</tr>
<tr>
<td><b>Έξοδος</b></td>
<td>Ακατέργαστο κείμενο, χειροκίνητη συσχέτιση</td>
<td>Αναφορές JSON, Markdown ή SARIF &mdash; το AI συσχετίζει ευρήματα αυτόματα</td>
</tr>
</tbody>
</table>

---

## Γρήγορη Εκκίνηση

### Επιλογή 1: npx (χωρίς εγκατάσταση)

```bash
npx dns-security-mcp
```

Και τα 103 εργαλεία λειτουργούν αμέσως. Δεν απαιτούνται κλειδιά API για τη βασική λειτουργικότητα &mdash; όλα εκτελούνται μέσω τοπικών ερωτημάτων DNS.

### Επιλογή 2: bunx (ταχύτερο)

```bash
bunx dns-security-mcp
```

### Επιλογή 3: Κλωνοποίηση

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Σύνδεση με τον πράκτορα AI σας

<details open>
<summary><b>Claude Code</b></summary>

```bash
# Με npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# Με τοπικό κλώνο
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Προσθέστε στο `~/Library/Application Support/Claude/claude_desktop_config.json`:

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
<summary><b>Cursor / Windsurf / άλλοι MCP clients</b></summary>

Ίδια μορφή ρύθμισης JSON. Κατευθύνετε την εντολή στο `npx dns-security-mcp` ή στη διαδρομή τοπικής εγκατάστασής σας.

</details>

### Ξεκινήστε ερωτήσεις

```
Εσείς: "Έλεγξε αν το example.com έχει προβλήματα ασφάλειας DNS"
```

Αυτό είναι. Ο πράκτορας εκτελεί αναγνώριση, επικυρώνει DNSSEC, ελέγχει ασφάλεια email, σαρώνει για κινδύνους παραβίασης και πολλά άλλα &mdash; αυτόματα.

---

## Τι Μπορεί να Κάνει το AI

### Πλήρης Έλεγχος Ασφάλειας

```
Εσείς: "Εκτέλεσε ολοκληρωμένο έλεγχο ασφάλειας DNS στο target.com"

Πράκτορας: -> report_full_audit {domain: "target.com"}
           -> "Πλήρης έλεγχος ασφάλειας DNS για το target.com:
              ΚΡΙΣΙΜΟ: 2 εκκρεμείς CNAMEs (κίνδυνος κατάληψης υποτομέα)
              ΥΨΗΛΟ: Το DNSSEC δεν είναι ενεργοποιημένο — ευάλωτο σε cache poisoning
              ΥΨΗΛΟ: Η πολιτική DMARC είναι 'none' — δυνατή η πλαστογράφηση email
              ΜΕΣΑΙΟ: Το MTA-STS δεν είναι ρυθμισμένο
              ΧΑΜΗΛΟ: 2 NS servers στο ίδιο υποδίκτυο /24
              Βαθμολογία: 42/100 — χρειάζονται σημαντικές βελτιώσεις.
              Πλήρης αναφορά SARIF δημιουργήθηκε με 8 ευρήματα."
```

### Αξιολόγηση Πλαστογράφησης Email

```
Εσείς: "Μπορεί κάποιος να πλαστογραφήσει emails από τον τομέα μας bigcorp.com;"

Πράκτορας: -> email_spoofability_score {domain: "bigcorp.com"}
           -> email_check_spf {domain: "bigcorp.com"}
           -> email_check_dmarc {domain: "bigcorp.com"}
           -> email_check_dkim {domain: "bigcorp.com"}
           -> "Βαθμολογία πλαστογραφίας: 72/100 (ΥΨΗΛΟΣ ΚΙΝΔΥΝΟΣ)
              SPF: Υπάρχει αλλά χρησιμοποιεί ~all (softfail) αντί για -all
              DKIM: Βρέθηκε μόνο 1 selector (google), λείπουν άλλοι
              DMARC: Η πολιτική είναι p=none χωρίς αναφορά rua
              Σύσταση: Αλλάξτε SPF σε -all, ορίστε DMARC p=reject,
              προσθέστε DKIM για όλες τις υπηρεσίες αποστολής."
```

### Αναζήτηση Κατάληψης Υποτομέων

```
Εσείς: "Έλεγξε όλους τους υποτομείς του startup.io για κίνδυνο κατάληψης"

Πράκτορας: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
           -> hijack_dangling_cname {domain: "startup.io"}
           -> hijack_dangling_ns {domain: "startup.io"}
           -> hijack_dangling_mx {domain: "startup.io"}
           -> "Βρέθηκαν 4 υποτομείς σε κίνδυνο:
              ΚΡΙΣΙΜΟ: docs.startup.io -> CNAME σε ReadTheDocs (μη διεκδικημένο)
              ΚΡΙΣΙΜΟ: staging.startup.io -> CNAME σε Heroku (εφαρμογή διαγράφηκε)
              ΥΨΗΛΟ: old-blog.startup.io -> CNAME σε Ghost.io (έληξε)
              ΜΕΣΑΙΟ: mail2.startup.io -> MX δείχνει σε αποσυρμένο server
              Και τα 4 μπορούν να διεκδικηθούν από επιτιθέμενο. Απαιτείται άμεση δράση."
```

### Ανίχνευση DNS Tunneling

```
Εσείς: "Ανάλυσε αυτά τα ερωτήματα DNS για tunneling: [λίστα ύποπτων ερωτημάτων]"

Πράκτορας: -> tunnel_full_scan {queries: [...], timestamps: [...]}
           -> "Πιθανότητα tunneling: 94/100 (ΠΟΛΥ ΥΨΗΛΗ)
              Εντροπία: 4.8 bits/char μ.ο. (κανονικό είναι <3.5)
              Μήκος ερωτήματος: 180+ χαρακτήρες μ.ο. (κανονικό είναι <50)
              Υπογραφή εργαλείου: Ταιριάζει με μοτίβο κωδικοποίησης iodine
              Κρυφό κανάλι: Ανιχνεύθηκε beaconing σε διαστήματα 30 δευτ.
              TXT payloads: Δεδομένα κωδικοποιημένα σε Base64 στις απαντήσεις
              Ετυμηγορία: Ενεργό DNS tunnel, πιθανώς C2 βασισμένο σε iodine."
```

### Ανίχνευση Typosquatting

```
Εσείς: "Βρες typosquatting domains που στοχεύουν το mybank.com"

Πράκτορας: -> typo_full_scan {domain: "mybank.com", check_registered: true}
           -> "Δημιουργήθηκαν 847 παραλλαγές typosquat σε 7 τεχνικές.
              42 είναι καταχωρημένες και επιλύονται:
              - myb4nk.com (homoglyph) -> επιλύεται σε 185.x.x.x (ύποπτο)
              - mybank.co (παραλλαγή TLD) -> σελίδα parking
              - my-bank.com (combosquat) -> ανιχνεύθηκε σελίδα phishing
              - mybanк.com (IDN/Κυριλλικό 'к') -> ανακατεύθυνση σε harvester credentials
              ΥΨΗΛΟΣ ΚΙΝΔΥΝΟΣ: 4 domains εξυπηρετούν ενεργά περιεχόμενο phishing.
              Συνιστάται υποβολή αιτημάτων αφαίρεσης για mybanк.com και my-bank.com."
```

### Παρακολούθηση Certificate Transparency

```
Εσείς: "Παρακολούθησε τα πιστοποιητικά που εκδόθηκαν για τον τομέα μας τις τελευταίες 7 ημέρες"

Πράκτορας: -> ct_monitor {domain: "company.com", days: 7}
           -> ct_unauthorized_detect {domain: "company.com"}
           -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
           -> "Δραστηριότητα πιστοποιητικών για company.com (τελευταίες 7 ημέρες):
              3 νέα πιστοποιητικά εκδόθηκαν:
              - *.company.com από Let's Encrypt (αναμενόμενο)
              - api.company.com από DigiCert (αναμενόμενο)
              - company.com από GoGetSSL (ΜΗ ΕΞΟΥΣΙΟΔΟΤΗΜΕΝΟ — δεν είναι στο CAA)
              Λήγουν σύντομα: 2 πιστοποιητικά λήγουν εντός 30 ημερών.
              Ενέργεια: Ερευνήστε το πιστοποιητικό GoGetSSL — η εγγραφή CAA σας
              επιτρέπει μόνο Let's Encrypt και DigiCert."
```

---

## Αναφορά Εργαλείων (103 εργαλεία)

### Επισκόπηση Κατηγοριών

| Κατηγορία | Εργαλεία | Περιγραφή |
|-----------|----------|-----------|
| :mag: [Αναγνώριση DNS](#-αναγνώριση-dns-12) | 12 | Αναζήτηση εγγραφών, μεταφορά ζώνης, cache snooping, NSEC walking, διάδοση, split-horizon |
| :shield: [Επικύρωση DNSSEC](#-επικύρωση-dnssec-8) | 8 | Αλυσίδα εμπιστοσύνης, έλεγχοι DS/DNSKEY/RRSIG/NSEC, έλεγχος αλγορίθμων, εναλλαγή κλειδιών |
| :email: [Ασφάλεια Email](#-ασφάλεια-email-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, βαθμολογία πλαστογραφίας |
| :warning: [Παραβίαση & Κατάληψη](#-παραβίαση--κατάληψη-9) | 9 | Εκκρεμείς CNAME/NS/MX, αλυσίδα ανάθεσης, DNS rebinding, ασφάλεια registrar, επίπτωση BGP |
| :hole: [Ανίχνευση DNS Tunneling](#-ανίχνευση-dns-tunneling-7) | 7 | Ανάλυση εντροπίας, έλεγχοι μήκους, TXT payloads, υπογραφές εργαλείων, κρυφά κανάλια |
| :lock: [Certificate Transparency](#-certificate-transparency-7) | 7 | Αναζήτηση CT logs, έλεγχος wildcard, ανίχνευση μη εξουσιοδοτημένης CA, παρακολούθηση λήξης |
| :globe_with_meridians: [Πληροφορίες Τομέα](#-πληροφορίες-τομέα-10) | 10 | WHOIS/RDAP, ηλικία τομέα, ιστορικό, ανίχνευση DGA, φήμη, πληροφορίες hosting |
| :dart: [Typosquatting & Προστασία Επωνυμίας](#-typosquatting--προστασία-επωνυμίας-8) | 8 | Homoglyph, bitsquat, παραλλαγή TLD, combosquat, soundsquat, IDN homograph, γειτνίαση πληκτρολογίου |
| :no_entry: [Λίστα Αποκλεισμού & Φήμη](#-λίστα-αποκλεισμού--φήμη-6) | 6 | DNSBL/RBL, SURBL, λίστες phishing, λίστες malware, ανίχνευση fast-flux, βαθμολογία κινδύνου |
| :gear: [Ασφάλεια Υποδομής](#-ασφάλεια-υποδομής-9) | 9 | Ανοιχτός resolver, ενίσχυση, rate limiting, CVE λογισμικού, EDNS, TCP fallback, DNS cookies |
| :detective: [Ιδιωτικότητα DNS](#-ιδιωτικότητα-dns-6) | 6 | DoH, DoT, DoQ δοκιμές, ανίχνευση διαρροής ECS, έλεγχος resolver, δοκιμή διαρροής DNS |
| :biohazard: [Παθητικό DNS & Πληροφορίες Απειλών](#-παθητικό-dns--πληροφορίες-απειλών-7) | 7 | Παθητικό DNS, co-hosting, IP-σε-domains, κακόβουλες τροφοδοσίες, ανίχνευση C2, έλεγχος sinkhole |
| :page_facing_up: [Συμμόρφωση & Αναφορές](#-συμμόρφωση--αναφορές-5) | 5 | Συμμόρφωση RFC, CIS benchmarks, πλήρης έλεγχος, αναφορές SARIF/Markdown/JSON, σύγκριση βάσης αναφοράς |

---

<details open>
<summary><h3>:mag: Αναγνώριση DNS (12)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `dns_lookup` | Επίλυση όλων των τύπων εγγραφών DNS για έναν τομέα παράλληλα |
| `dns_reverse` | Εκτέλεση αντίστροφης αναζήτησης PTR (reverse DNS) με επικύρωση FCrDNS (Forward Confirmed rDNS) |
| `dns_zone_transfer` | Απόπειρα AXFR (πλήρης μεταφορά ζώνης) σε nameserver τομέα μέσω TCP |
| `dns_subdomain_enum` | Απαρίθμηση υποτομέων χρησιμοποιώντας παθητικές αναζητήσεις CT (Certificate Transparency) logs μέσω crt.sh |
| `dns_cache_snoop` | Εκτέλεση DNS cache snooping στέλνοντας μη αναδρομικό ερώτημα (RD=0) σε nameserver |
| `dns_nsec_walk` | Απόπειρα DNSSEC NSEC zone walking για απαρίθμηση ονομάτων τομέα σε υπογεγραμμένη ζώνη |
| `dns_wildcard_detect` | Ανίχνευση ρυθμίσεων wildcard DNS επιλύοντας τυχαίους ανύπαρκτους υποτομείς |
| `dns_server_fingerprint` | Αποτύπωση DNS server ερωτώντας εγγραφές CHAOS class TXT (version.bind) |
| `dns_recursive_check` | Δοκιμή αν ένας nameserver είναι ανοιχτός αναδρομικός resolver (RD=1 για εξωτερικό τομέα) |
| `dns_propagation` | Έλεγχος διάδοσης DNS ερωτώντας 20+ παγκοσμίως κατανεμημένους δημόσιους resolvers |
| `dns_split_horizon` | Ανίχνευση split-horizon (split-brain) DNS συγκρίνοντας απαντήσεις εσωτερικού έναντι εξωτερικού resolver |
| `dns_ttl_analysis` | Ανάλυση τιμών DNS TTL σε όλους τους τύπους εγγραφών για έναν τομέα |

</details>

<details>
<summary><h3>:shield: Επικύρωση DNSSEC (8)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `dnssec_validate` | Πλήρης επικύρωση αλυσίδας εμπιστοσύνης DNSSEC από root σε TLD σε τομέα |
| `dnssec_check_ds` | Έλεγχος εγγραφών DS (Delegation Signer) για έναν τομέα |
| `dnssec_check_dnskey` | Λίστα όλων των εγγραφών DNSKEY για έναν τομέα |
| `dnssec_check_rrsig` | Έλεγχος εγγραφών RRSIG (Resource Record Signature) και λήξης |
| `dnssec_check_nsec` | Έλεγχος εγγραφών NSEC/NSEC3 για έναν τομέα |
| `dnssec_algorithm_audit` | Καταγραφή όλων των αλγορίθμων DNSSEC που χρησιμοποιούνται σε εγγραφές DS, DNSKEY και RRSIG |
| `dnssec_key_rollover` | Έλεγχος για δείκτες εναλλαγής κλειδιών DNSSEC |
| `dnssec_full_audit` | Ολοκληρωμένος έλεγχος DNSSEC: και οι 7 έλεγχοι συνδυασμένοι με ενοποιημένη αναφορά |

</details>

<details>
<summary><h3>:email: Ασφάλεια Email (9)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `email_check_spf` | Έλεγχος εγγραφής SPF (Sender Policy Framework) με ανάλυση μηχανισμών |
| `email_check_dkim` | Έλεγχος εγγραφών DKIM δοκιμάζοντας κοινούς selectors (google, selector1, dkim, κλπ.) |
| `email_check_dmarc` | Έλεγχος εγγραφής DMARC με ανάλυση πολιτικής και ρύθμισης αναφοράς |
| `email_check_bimi` | Έλεγχος εγγραφής BIMI (Brand Indicators for Message Identification) |
| `email_check_mta_sts` | Έλεγχος ρύθμισης MTA-STS (Mail Transfer Agent Strict Transport Security) |
| `email_check_dane` | Έλεγχος εγγραφών DANE/TLSA για τους MX hosts ενός τομέα |
| `email_check_ptr` | Έλεγχος PTR και FCrDNS (Forward-Confirmed reverse DNS) για MX hosts |
| `email_spoofability_score` | Υπολογισμός βαθμολογίας πλαστογραφίας email (0-100) βάσει SPF, DKIM, DMARC |
| `email_full_audit` | Ολοκληρωμένος έλεγχος ασφάλειας email σε όλα τα πρωτόκολλα |

</details>

<details>
<summary><h3>:warning: Παραβίαση & Κατάληψη (9)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `hijack_dangling_cname` | Ανίχνευση εκκρεμών εγγραφών CNAME που θα μπορούσαν να επιτρέψουν κατάληψη υποτομέα |
| `hijack_dangling_ns` | Ανίχνευση εκκρεμών εγγραφών NS που θα μπορούσαν να επιτρέψουν πλήρη κατάληψη τομέα |
| `hijack_dangling_mx` | Ανίχνευση εκκρεμών εγγραφών MX που θα μπορούσαν να επιτρέψουν παραβίαση email |
| `hijack_ns_delegation` | Ακολούθηση της αλυσίδας ανάθεσης DNS και επαλήθευση συνέπειας |
| `hijack_dns_rebinding` | Ανίχνευση υποψηφίων DNS rebinding μέσω αλλαγών IP σε συνδυασμό με χαμηλό TTL |
| `hijack_registrar_security` | Έλεγχος θέσης ασφάλειας registrar τομέα μέσω RDAP |
| `hijack_change_monitor` | Παρακολούθηση αλλαγών εγγραφών DNS συγκρίνοντας με αποθηκευμένη βάση αναφοράς |
| `hijack_subdomain_takeover` | Πλήρης σάρωση κατάληψης υποτομέα χρησιμοποιώντας CT logs και επίλυση CNAME |
| `hijack_bgp_impact` | Αξιολόγηση επίπτωσης επιπέδου BGP της παραβίασης τομέα μέσω αναζήτησης ASN Team Cymru |

</details>

<details>
<summary><h3>:hole: Ανίχνευση DNS Tunneling (7)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `tunnel_entropy_analysis` | Υπολογισμός εντροπίας Shannon ανά ετικέτα υποτομέα για ανίχνευση tunneling |
| `tunnel_query_length` | Μέτρηση μήκους ετικέτας υποτομέα και συνολικού ερωτήματος για ανίχνευση ανωμαλιών |
| `tunnel_txt_payload` | Ανίχνευση κωδικοποιημένων payloads σε εγγραφές TXT: base64, hex, δυαδικοί δείκτες |
| `tunnel_record_anomaly` | Ανάλυση ερωτημάτων για μοτίβα κατάχρησης τύπων εγγραφών που χρησιμοποιούνται σε tunneling |
| `tunnel_tool_signatures` | Αντιστοίχιση μοτίβων με γνωστά εργαλεία: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Ανίχνευση κρυφών καναλιών μέσω ανάλυσης χρονισμού beaconing και μοτίβων ετικετών |
| `tunnel_full_scan` | Και οι 6 έλεγχοι tunnel συνδυασμένοι με συνολική βαθμολογία πιθανότητας (0-100) |

</details>

<details>
<summary><h3>:lock: Certificate Transparency (7)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `ct_search` | Αναζήτηση CT logs μέσω crt.sh για πιστοποιητικά που εκδόθηκαν σε τομέα |
| `ct_wildcard_audit` | Έλεγχος CT logs για πιστοποιητικά wildcard |
| `ct_unauthorized_detect` | Ανίχνευση μη εξουσιοδοτημένων πιστοποιητικών διασταυρώνοντας CT logs με εγγραφές CAA |
| `ct_monitor` | Παρακολούθηση CT logs για πρόσφατα εκδοθέντα πιστοποιητικά εντός N ημερών |
| `ct_check_caa` | Έλεγχος εγγραφών DNS CAA (Certification Authority Authorization) |
| `ct_cert_inventory` | Δημιουργία πλήρους καταγραφής πιστοποιητικών από CT logs |
| `ct_expiry_monitor` | Εύρεση πιστοποιητικών που λήγουν εντός N ημερών |

</details>

<details>
<summary><h3>:globe_with_meridians: Πληροφορίες Τομέα (10)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `domain_whois` | Αναζήτηση RDAP για πληροφορίες WHOIS τομέα |
| `domain_age` | Προσδιορισμός ηλικίας τομέα μέσω ημερομηνίας δημιουργίας RDAP |
| `domain_history` | Ανάκτηση ιστορικού συμβάντων τομέα από RDAP |
| `domain_expiry_risk` | Αξιολόγηση κινδύνου λήξης τομέα μέσω RDAP |
| `domain_parked_detect` | Ανίχνευση αν ένας τομέας είναι σταθμευμένη/προς πώληση σελίδα |
| `domain_dga_detect` | Ανάλυση τομέων για χαρακτηριστικά DGA (Domain Generation Algorithm) |
| `domain_newly_registered` | Αναζήτηση CT logs για πρόσφατα εκδοθέντα πιστοποιητικά για ανακάλυψη νέων τομέων |
| `domain_reputation` | Έλεγχος φήμης τομέα από πολλαπλές πηγές |
| `domain_hosting_info` | Λήψη λεπτομερειών υποδομής hosting για έναν τομέα |
| `domain_related` | Εύρεση σχετικών τομέων μέσω κοινών NS, MX, IP και συν-εμφάνισης CT |

</details>

<details>
<summary><h3>:dart: Typosquatting & Προστασία Επωνυμίας (8)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `typo_homoglyph` | Δημιουργία οπτικά παρόμοιων παραλλαγών τομέα (o/0, l/1, rn/m, Κυριλλικά lookalikes) |
| `typo_bitsquat` | Δημιουργία όλων των παραλλαγών αναστροφής μεμονωμένου bit κάθε χαρακτήρα του τομέα |
| `typo_tld_variation` | Δοκιμή κοινών συγχύσεων TLD (.com/.co/.cm/.om/.net, κλπ.) |
| `typo_combosquat` | Δημιουργία συνδυασμών επωνυμίας+λέξης-κλειδιού (login-, secure-, my-, -app, κλπ.) |
| `typo_soundsquat` | Δημιουργία φωνητικά παρόμοιων παραλλαγών χρησιμοποιώντας ηχητικές αντικαταστάσεις |
| `typo_idn_homograph` | Δημιουργία παραλλαγών IDN homograph χρησιμοποιώντας Κυριλλικούς, Ελληνικούς, Αρμενικούς χαρακτήρες |
| `typo_keyboard_proximity` | Δημιουργία typos γειτνίασης πληκτρολογίου QWERTY: γειτονικά πλήκτρα, παραλείψεις, διπλασιασμοί, αντιμεταθέσεις |
| `typo_full_scan` | Και οι 7 τεχνικές typosquatting συνδυασμένες με προαιρετικό έλεγχο καταχώρησης |

</details>

<details>
<summary><h3>:no_entry: Λίστα Αποκλεισμού & Φήμη (6)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `bl_check_dnsbl` | Έλεγχος IP σε πολλαπλές λίστες αποκλεισμού βασισμένες σε DNS (DNSBL/RBL) |
| `bl_check_surbl` | Έλεγχος τομέα σε λίστες αποκλεισμού βασισμένες σε τομείς (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Έλεγχος τομέα για δείκτες phishing μέσω λιστών αποκλεισμού και ηλικίας τομέα |
| `bl_check_malware` | Έλεγχος τομέα σε λίστες αποκλεισμού ειδικές για malware (abuse.ch, κλπ.) |
| `bl_fast_flux_detect` | Ανίχνευση συμπεριφοράς fast-flux DNS μέσω πολλαπλών χρονομετρημένων επιλύσεων |
| `bl_domain_score` | Συγκεντρωτική βαθμολογία κινδύνου τομέα (0-100) από DNSBL, ηλικία, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Ασφάλεια Υποδομής (9)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `infra_open_resolver` | Δοκιμή αν ένας nameserver είναι ανοιχτός resolver που δέχεται εξωτερικά αναδρομικά ερωτήματα |
| `infra_amplification` | Μέτρηση παράγοντα ενίσχυσης DNS ενός nameserver |
| `infra_rate_limiting` | Δοκιμή Response Rate Limiting (RRL) σε nameserver |
| `infra_software_cve` | Αποτύπωση λογισμικού DNS server μέσω CHAOS version.bind |
| `infra_edns_compliance` | Δοκιμή συμμόρφωσης EDNS0 ενός nameserver |
| `infra_tcp_fallback` | Δοκιμή υποστήριξης TCP fallback για μεγάλες απαντήσεις |
| `infra_dns_cookie` | Δοκιμή υποστήριξης DNS Cookie (RFC 7873) |
| `infra_axfr_protection` | Δοκιμή προστασίας μεταφοράς ζώνης (AXFR) |
| `infra_ns_diversity` | Ανάλυση ποικιλομορφίας nameserver (πλήθος, κατανομή ASN, υποδίκτυα /24) |

</details>

<details>
<summary><h3>:detective: Ιδιωτικότητα DNS (6)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `privacy_doh_test` | Δοκιμή σύνδεσης και απόκρισης endpoint DNS-over-HTTPS (DoH) |
| `privacy_dot_test` | Δοκιμή σύνδεσης και ασφάλειας endpoint DNS-over-TLS (DoT) |
| `privacy_doq_test` | Δοκιμή υποστήριξης DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | Δοκιμή διαρροής EDNS Client Subnet (ECS) σε resolver |
| `privacy_resolver_audit` | Ολοκληρωμένος έλεγχος ιδιωτικότητας ενός DNS resolver |
| `privacy_leak_test` | Δοκιμή διαρροής DNS: προσδιορισμός ποιον/ποιους resolver(s) χρησιμοποιεί πραγματικά το σύστημά σας |

</details>

<details>
<summary><h3>:biohazard: Παθητικό DNS & Πληροφορίες Απειλών (7)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `threat_passive_dns` | Αναζήτηση δεδομένων παθητικού DNS για έναν τομέα |
| `threat_cohosting` | Ανάλυση co-hosting τομέα μέσω reverse DNS και CT logs |
| `threat_ip_to_domains` | Επίλυση IP σε όλους τους γνωστούς τομείς μέσω εγγραφών PTR και αναζητήσεων CT logs |
| `threat_malicious_feed` | Έλεγχος τομέα σε δωρεάν τροφοδοσίες πληροφοριών απειλών (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Ανάλυση τομέων για δείκτες C2: βαθμολογία DGA, fast-flux, χαμηλό TTL, DNSBL |
| `threat_actor_infra` | Χαρτογράφηση υποδομής τομέα: NS, MX, IP, ASN (Team Cymru), registrar (RDAP) |
| `threat_sinkhole_check` | Έλεγχος αν ένας τομέας επιλύεται σε γνωστούς φορείς sinkhole (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Συμμόρφωση & Αναφορές (5)</h3></summary>

| Εργαλείο | Περιγραφή |
|----------|-----------|
| `report_rfc_compliance` | Δοκιμή συμμόρφωσης με RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | Έλεγχοι τύπου CIS DNS Benchmark: DNSSEC, πιστοποίηση email, ποικιλομορφία NS, μεταφορά ζώνης, απόκρυψη έκδοσης |
| `report_full_audit` | Ολοκληρωμένος έλεγχος σε όλες τις κατηγορίες με αξιολογήσεις σοβαρότητας |
| `report_generate` | Πλήρης έλεγχος με έξοδο σε μορφή JSON, Markdown ή SARIF |
| `report_compare` | Σύγκριση τρέχοντος ελέγχου με προηγούμενη βάση αναφοράς για ανίχνευση αποκλίσεων |

</details>

---

## Ρυθμίσεις

### Μεταβλητές Περιβάλλοντος

Όλες οι μεταβλητές περιβάλλοντος είναι **προαιρετικές**. Η βασική λειτουργικότητα (103 εργαλεία) λειτουργεί εξ ολοκλήρου μέσω τοπικών ερωτημάτων DNS χωρίς εξωτερικές κλήσεις API.

```bash
# Προαιρετικό: Προσαρμοσμένος DNS resolver (προεπιλογή: resolver συστήματος)
export DNS_RESOLVER=8.8.8.8

# Προαιρετικό: SecurityTrails API για εμπλουτισμένα δεδομένα παθητικού DNS
export SECURITYTRAILS_API_KEY=your-key

# Προαιρετικό: VirusTotal API για εμπλουτισμό φήμης τομέα
export VIRUSTOTAL_API_KEY=your-key

# Προαιρετικό: Google Safe Browsing API για ελέγχους phishing/malware URLs
export SAFEBROWSING_API_KEY=your-key
```

| Μεταβλητή | Απαιτείται | Τι ενεργοποιεί |
|-----------|-----------|----------------|
| `DNS_RESOLVER` | Όχι | Αντικατάσταση του DNS resolver συστήματος για όλα τα ερωτήματα |
| `SECURITYTRAILS_API_KEY` | Όχι | Εμπλουτισμένα δεδομένα παθητικού DNS και πληροφοριών τομέα |
| `VIRUSTOTAL_API_KEY` | Όχι | Βαθμολογία φήμης τομέα μέσω VirusTotal |
| `SAFEBROWSING_API_KEY` | Όχι | Έλεγχοι Google Safe Browsing για τομείς phishing/malware |

**Χωρίς κανένα κλειδί API**, και τα 103 εργαλεία λειτουργούν χρησιμοποιώντας τοπικά ερωτήματα DNS, δημόσιους DNS resolvers, RDAP, crt.sh (Certificate Transparency) και λίστες αποκλεισμού βασισμένες σε DNS. Τα κλειδιά API προσθέτουν μόνο προαιρετικό εμπλουτισμό από υπηρεσίες πληροφοριών απειλών τρίτων.

---

## Χρήση CLI

```bash
# Εμφάνιση βοήθειας
npx dns-security-mcp --help

# Λίστα και των 103 εργαλείων με περιγραφές
npx dns-security-mcp --list

# Εκτέλεση οποιουδήποτε εργαλείου απευθείας από τη γραμμή εντολών
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Χρήση Bun (ταχύτερη εκκίνηση)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Με προσαρμοσμένο DNS resolver
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Αρχιτεκτονική

```
src/
  index.ts                # Σημείο εισόδου CLI (--help, --list, --tool, stdio server)
  protocol/
    mcp-server.ts         # Ρύθμιση MCP server (stdio transport)
    tools.ts              # Μητρώο εργαλείων — και τα 103 εργαλεία συγκεντρώνονται εδώ
  types/
    index.ts              # Κοινοί τύποι (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Κοινός DNS query client (UDP/TCP, dns-packet)
    rate-limiter.ts       # Rate limiter ανά πάροχο
    cache.ts              # Κρυφή μνήμη TTL για απαντήσεις DNS
  dns/                    # Εργαλεία Αναγνώρισης DNS (12)
  dnssec/                 # Εργαλεία Επικύρωσης DNSSEC (8)
  email/                  # Εργαλεία Ασφάλειας Email (9)
  hijack/                 # Εργαλεία Παραβίασης & Κατάληψης (9)
  tunnel/                 # Εργαλεία Ανίχνευσης DNS Tunneling (7)
  ct/                     # Εργαλεία Certificate Transparency (7)
  domain/                 # Εργαλεία Πληροφοριών Τομέα (10)
  typo/                   # Εργαλεία Typosquatting & Προστασίας Επωνυμίας (8)
  blocklist/              # Εργαλεία Λίστας Αποκλεισμού & Φήμης (6)
  infra/                  # Εργαλεία Ασφάλειας Υποδομής (9)
  privacy/                # Εργαλεία Ιδιωτικότητας DNS (6)
  threat/                 # Εργαλεία Παθητικού DNS & Πληροφοριών Απειλών (7)
  report/                 # Εργαλεία Συμμόρφωσης & Αναφορών (5)
  data/                   # Στατικά δεδομένα (DKIM selectors, λίστες DNSBL, υπογραφές εργαλείων)
```

**Σχεδιαστικές αποφάσεις:**

- **3 εξαρτήσεις, τίποτα άλλο** &mdash; `@modelcontextprotocol/sdk` για το πρωτόκολλο MCP, `zod` για επικύρωση εισόδου, `dns-packet` για κατασκευή ακατέργαστων πακέτων DNS. Χωρίς φουσκωμένο δέντρο εξαρτήσεων. Χωρίς native modules. Χωρίς C bindings.
- **100% τοπικός πυρήνας** &mdash; Κάθε εργαλείο λειτουργεί μέσω απευθείας ερωτημάτων DNS χρησιμοποιώντας `dgram` (UDP) και `net` (TCP) sockets με `dns-packet` για κωδικοποίηση/αποκωδικοποίηση μορφής wire. Δεν απαιτούνται εξωτερικές κλήσεις API για καμία βασική λειτουργικότητα.
- **13 πάροχοι, 1 server** &mdash; Κάθε κατηγορία ασφάλειας είναι ανεξάρτητο module. Ο πράκτορας AI επιλέγει ποια εργαλεία θα χρησιμοποιήσει βάσει του πλαισίου έρευνας.
- **Ακατέργαστη πρόσβαση DNS** &mdash; Σε αντίθεση με εργαλεία βασισμένα στο `dns.resolve()`, το dns-security-mcp κατασκευάζει ακατέργαστα πακέτα DNS. Αυτό επιτρέπει ερωτήματα εγγραφών DNSSEC (DS, DNSKEY, RRSIG, NSEC), ερωτήματα CHAOS class (version.bind), μη αναδρομικά ερωτήματα (cache snooping), απόπειρες AXFR (μεταφορά ζώνης) και επιλογές EDNS &mdash; τίποτα από αυτά δεν είναι δυνατό με το ενσωματωμένο DNS module του Node.
- **Κρυφή μνήμη TTL** &mdash; Οι απαντήσεις DNS αποθηκεύονται σε cache σεβόμενες τις τιμές TTL εγγραφών. Τα ερωτήματα CT logs αποθηκεύονται σε cache για 15 λεπτά. Οι απαντήσεις RDAP αποθηκεύονται σε cache για 10 λεπτά. Αποτρέπονται περιττά ερωτήματα κατά τη διάρκεια ροών εργασίας πολλαπλών εργαλείων.
- **Ομαλή υποβάθμιση** &mdash; Τα ελλιπή κλειδιά API δεν καταρρίπτουν ποτέ τον server. Τα προαιρετικά εργαλεία εμπλουτισμού επιστρέφουν σαφή μηνύματα: "Set SECURITYTRAILS_API_KEY for enriched passive DNS data."
- **Πολλαπλές μορφές εξόδου** &mdash; Οι αναφορές μπορούν να δημιουργηθούν ως JSON (αναγνώσιμο από μηχανή), Markdown (αναγνώσιμο από άνθρωπο) ή SARIF (ενσωμάτωση IDE/CI).

---

## Μέρος της Σουίτας Ασφάλειας MCP

| Έργο | Τομέας | Εργαλεία |
|------|--------|----------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Δοκιμές ασφάλειας βασισμένες σε browser | 39 εργαλεία |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Ασφάλεια cloud (AWS/Azure/GCP) | 38 εργαλεία |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | Θέση ασφάλειας GitHub | 39 εργαλεία |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Πληροφορίες ευπαθειών | 23 εργαλεία |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT & αναγνώριση | 37 εργαλεία |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Dark web & πληροφορίες απειλών | 66 εργαλεία |
| **dns-security-mcp** | **Πληροφορίες ασφάλειας DNS** | **103 εργαλεία** |

---

## Συνεισφορά

Οι συνεισφορές είναι ευπρόσδεκτες. Δείτε το [CONTRIBUTING.md](../CONTRIBUTING.md) για οδηγίες.

---

<p align="center">
<b>Μόνο για εξουσιοδοτημένες δοκιμές και αξιολόγηση ασφάλειας.</b><br>
Βεβαιωθείτε πάντα ότι έχετε κατάλληλη εξουσιοδότηση πριν εκτελέσετε δοκιμές ασφάλειας DNS σε οποιονδήποτε στόχο.
</p>

<p align="center">
  <a href="../LICENSE">MIT License</a> &bull; Κατασκευάστηκε από <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

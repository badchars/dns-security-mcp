<p align="center">
  <a href="../README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <strong>Français</strong> |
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

<h3 align="center">La boite a outils de securite DNS la plus complete pour les agents IA.</h3>

<p align="center">
  Validation DNSSEC, detection de prise de controle de sous-domaines, analyse de tunneling DNS, typosquatting, audit de securite des e-mails, surveillance de la transparence des certificats, verification des listes de blocage, renforcement de l'infrastructure &mdash; unifies dans un seul serveur MCP.<br>
  <b>103 outils. 13 categories. 3 dependances. 100 % local.</b> Aucun appel API externe requis pour les fonctionnalites de base.
</p>

<br>

<p align="center">
  <a href="#le-probleme">Le probleme</a> &bull;
  <a href="#en-quoi-cest-different">En quoi c'est different</a> &bull;
  <a href="#demarrage-rapide">Demarrage rapide</a> &bull;
  <a href="#ce-que-lia-peut-faire">Ce que l'IA peut faire</a> &bull;
  <a href="#reference-des-outils-103-outils">Outils (103)</a> &bull;
  <a href="#configuration">Configuration</a> &bull;
  <a href="#utilisation-en-ligne-de-commande">Ligne de commande</a> &bull;
  <a href="#architecture">Architecture</a> &bull;
  <a href="../CONTRIBUTING.md">Contribuer</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Licence"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 outils">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 dependances">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="Cles API optionnelles">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="demo dns-security-mcp" width="800">
</p>

---

## Le probleme

Le DNS est le fondement de tout service Internet, et c'est la surface d'attaque la plus negligee. DNSSEC mal configure, enregistrements CNAME pendants, SPF/DKIM/DMARC manquants, tunneling DNS, domaines de typosquatting, certificats expirants, resolveurs ouverts &mdash; les vecteurs d'attaque sont partout, mais les outils pour les detecter sont fragmentes a travers des dizaines d'utilitaires specialises, chacun avec sa propre syntaxe, son propre format de sortie et sa propre courbe d'apprentissage.

```
Flux de travail traditionnel de securite DNS :
  verifier les enregistrements DNS   ->  dig / nslookup (analyse manuelle)
  valider DNSSEC                     ->  interface web dnsviz.net + CLI delv
  auditer la securite des e-mails    ->  mxtoolbox.com + dmarcian.com (2 interfaces web)
  detecter la prise de sous-domaines ->  subjack / nuclei + revue manuelle des CNAME
  trouver le tunneling DNS           ->  capture Wireshark pcap + scripts personnalises
  surveiller les certificats         ->  interface web crt.sh + certspotter
  verifier le typosquatting          ->  CLI dnstwist + revue manuelle
  scanner les listes de blocage      ->  multirbl.valli.org + recherche spamhaus
  tester l'infrastructure            ->  multiples outils CLI + verificateurs web
  generer un rapport de conformite   ->  copier-coller le tout dans un document
  ─────────────────────────────────────
  Total : 8+ outils, 5+ interfaces web, des heures de correlation manuelle
```

**dns-security-mcp** donne a votre agent IA 103 outils repartis en 13 categories via le [Model Context Protocol](https://modelcontextprotocol.io). L'agent effectue la reconnaissance DNS, valide les chaines DNSSEC, audite l'authentification des e-mails, detecte les risques de detournement, identifie le tunneling, surveille les certificats, repere le typosquatting, verifie les listes de blocage, renforce l'infrastructure et genere des rapports de conformite &mdash; le tout en une seule conversation, le tout a partir de requetes DNS locales.

```
Avec dns-security-mcp :
  Vous : "Lance un audit de securite complet sur example.com"

  Agent : -> dns_lookup : 14 types d'enregistrements resolus, 3 serveurs de noms trouves
          -> dnssec_full_audit : DNSSEC signe, chaine valide, RRSIG expire dans 12 jours
          -> email_full_audit : SPF present (strict), DKIM trouve (3 selecteurs),
             DMARC p=reject — excellente securite des e-mails
          -> hijack_subdomain_takeover : 2 CNAME pendants detectes (staging, old-api)
          -> ct_unauthorized_detect : 1 certificat d'une CA non autorisee trouve
          -> bl_domain_score : Score de risque 15/100 — propre
          -> infra_ns_diversity : 4 NS repartis sur 3 ASN — bonne diversite
          -> report_generate : Rapport SARIF complet genere

          "example.com presente une posture de securite DNS et e-mail solide.
           Deux constatations critiques : staging.example.com et old-api.example.com
           ont des enregistrements CNAME pendants pointant vers des services
           decommissionnes — risque immediat de prise de controle de sous-domaines.
           Un certificat d'une CA non autorisee (Let's Debug) a ete trouve dans
           les journaux CT. Le RRSIG DNSSEC expire dans 12 jours — planifiez
           la rotation des cles."
```

---

## En quoi c'est different

La plupart des outils DNS vous donnent des enregistrements bruts. dns-security-mcp donne a votre agent IA la capacite de **raisonner simultanement sur l'ensemble de la surface d'attaque DNS**.

<table>
<thead>
<tr>
<th></th>
<th>Approche traditionnelle</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Interface</b></td>
<td>8+ outils CLI, 5+ interfaces web, analyse manuelle</td>
<td>MCP &mdash; l'agent IA appelle les outils de maniere conversationnelle</td>
</tr>
<tr>
<td><b>Couverture</b></td>
<td>Une categorie a la fois</td>
<td>13 categories, 103 outils interroges en parallele</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net pour la visualisation, delv pour la validation</td>
<td>L'agent valide la chaine de confiance complete, verifie DS/DNSKEY/RRSIG/NSEC, audite les algorithmes, detecte la rotation des cles</td>
</tr>
<tr>
<td><b>Securite des e-mails</b></td>
<td>mxtoolbox + dmarcian + verifications manuelles</td>
<td>L'agent verifie SPF + DKIM (12 selecteurs) + DMARC + BIMI + MTA-STS + DANE + PTR + score d'usurpation</td>
</tr>
<tr>
<td><b>Detournement</b></td>
<td>subjack pour les CNAME, revue manuelle NS/MX</td>
<td>L'agent verifie les CNAME/NS/MX pendants, la chaine de delegation, le DNS rebinding, la securite du registrar, l'impact BGP</td>
</tr>
<tr>
<td><b>Tunneling</b></td>
<td>Wireshark + scripts personnalises</td>
<td>L'agent execute l'analyse d'entropie, les verifications de longueur, la detection de charge utile TXT, les signatures d'outils (iodine, dnscat2, Cobalt Strike), l'analyse temporelle des canaux caches</td>
</tr>
<tr>
<td><b>Cles API</b></td>
<td>Diverses, souvent requises</td>
<td>Coeur 100 % local &mdash; cles API optionnelles pour l'enrichissement uniquement</td>
</tr>
<tr>
<td><b>Dependances</b></td>
<td>Des dizaines d'outils a installer</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 dependances, zero configuration</td>
</tr>
<tr>
<td><b>Sortie</b></td>
<td>Texte brut, correlation manuelle</td>
<td>Rapports JSON, Markdown ou SARIF &mdash; l'IA correle automatiquement les resultats</td>
</tr>
</tbody>
</table>

---

## Demarrage rapide

### Option 1 : npx (sans installation)

```bash
npx dns-security-mcp
```

Les 103 outils fonctionnent immediatement. Aucune cle API requise pour les fonctionnalites de base &mdash; tout s'execute via des requetes DNS locales.

### Option 2 : bunx (plus rapide)

```bash
bunx dns-security-mcp
```

### Option 3 : Cloner

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Connecter a votre agent IA

<details open>
<summary><b>Claude Code</b></summary>

```bash
# Avec npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# Avec un clone local
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Ajoutez a `~/Library/Application Support/Claude/claude_desktop_config.json` :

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
<summary><b>Cursor / Windsurf / autres clients MCP</b></summary>

Meme format de configuration JSON. Pointez la commande vers `npx dns-security-mcp` ou le chemin de votre installation locale.

</details>

### Commencer a interroger

```
Vous : "Verifie si example.com a des problemes de securite DNS"
```

C'est tout. L'agent lance la reconnaissance, valide DNSSEC, verifie la securite des e-mails, recherche les risques de detournement, et bien plus &mdash; automatiquement.

---

## Ce que l'IA peut faire

### Audit de securite complet

```
Vous : "Lance un audit de securite DNS complet sur target.com"

Agent : -> report_full_audit {domain: "target.com"}
        -> "Audit de securite DNS complet pour target.com :
           CRITIQUE : 2 CNAME pendants (risque de prise de controle de sous-domaines)
           ELEVE : DNSSEC non active — vulnerable a l'empoisonnement de cache
           ELEVE : La politique DMARC est 'none' — usurpation d'e-mail possible
           MOYEN : MTA-STS non configure
           FAIBLE : 2 serveurs NS dans le meme sous-reseau /24
           Score : 42/100 — des ameliorations significatives sont necessaires.
           Rapport SARIF complet genere avec 8 constatations."
```

### Evaluation de l'usurpation d'e-mail

```
Vous : "Quelqu'un peut-il usurper des e-mails de notre domaine bigcorp.com ?"

Agent : -> email_spoofability_score {domain: "bigcorp.com"}
        -> email_check_spf {domain: "bigcorp.com"}
        -> email_check_dmarc {domain: "bigcorp.com"}
        -> email_check_dkim {domain: "bigcorp.com"}
        -> "Score d'usurpation : 72/100 (RISQUE ELEVE)
           SPF : Present mais utilise ~all (softfail) au lieu de -all
           DKIM : Un seul selecteur trouve (google), les autres manquent
           DMARC : La politique est p=none sans rapport rua
           Recommandation : Changez SPF en -all, definissez DMARC p=reject,
           ajoutez DKIM pour tous les services d'envoi."
```

### Recherche de prise de controle de sous-domaines

```
Vous : "Verifie tous les sous-domaines de startup.io pour les risques de prise de controle"

Agent : -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
        -> hijack_dangling_cname {domain: "startup.io"}
        -> hijack_dangling_ns {domain: "startup.io"}
        -> hijack_dangling_mx {domain: "startup.io"}
        -> "4 sous-domaines a risque trouves :
           CRITIQUE : docs.startup.io -> CNAME vers ReadTheDocs (non reclame)
           CRITIQUE : staging.startup.io -> CNAME vers Heroku (application supprimee)
           ELEVE : old-blog.startup.io -> CNAME vers Ghost.io (expire)
           MOYEN : mail2.startup.io -> MX pointe vers un serveur decommissionne
           Les 4 peuvent etre revendiques par un attaquant. Action immediate requise."
```

### Detection de tunneling DNS

```
Vous : "Analyse ces requetes DNS pour detecter du tunneling : [liste de requetes suspectes]"

Agent : -> tunnel_full_scan {queries: [...], timestamps: [...]}
        -> "Probabilite de tunneling : 94/100 (TRES ELEVE)
           Entropie : 4,8 bits/car en moyenne (la normale est <3,5)
           Longueur des requetes : 180+ car en moyenne (la normale est <50)
           Signature d'outil : Correspond au modele d'encodage iodine
           Canal cache : Balisage detecte a intervalles de 30s
           Charges utiles TXT : Donnees encodees en Base64 dans les reponses
           Verdict : Tunnel DNS actif, probablement un C2 base sur iodine."
```

### Detection de typosquatting

```
Vous : "Trouve les domaines de typosquatting ciblant mybank.com"

Agent : -> typo_full_scan {domain: "mybank.com", check_registered: true}
        -> "847 variantes de typosquatting generees a travers 7 techniques.
           42 sont enregistrees et resolvent :
           - myb4nk.com (homoglyphe) -> resout vers 185.x.x.x (suspect)
           - mybank.co (variation de TLD) -> page parkee
           - my-bank.com (combosquat) -> page de phishing detectee
           - mybank.com (IDN/cyrillique 'k') -> redirection vers un collecteur d'identifiants
           RISQUE ELEVE : 4 domaines servent activement du contenu de phishing.
           Recommandation : demandes de retrait pour mybank.com et my-bank.com."
```

### Surveillance de la transparence des certificats

```
Vous : "Surveille les certificats emis pour notre domaine ces 7 derniers jours"

Agent : -> ct_monitor {domain: "company.com", days: 7}
        -> ct_unauthorized_detect {domain: "company.com"}
        -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
        -> "Activite des certificats pour company.com (7 derniers jours) :
           3 nouveaux certificats emis :
           - *.company.com par Let's Encrypt (attendu)
           - api.company.com par DigiCert (attendu)
           - company.com par GoGetSSL (NON AUTORISE — absent du CAA)
           Expiration proche : 2 certificats expirent dans les 30 jours.
           Action : Investiguer le certificat GoGetSSL — votre enregistrement
           CAA n'autorise que Let's Encrypt et DigiCert."
```

---

## Reference des outils (103 outils)

### Apercu des categories

| Categorie | Outils | Description |
|-----------|--------|-------------|
| :mag: [Reconnaissance DNS](#-reconnaissance-dns-12) | 12 | Recherche d'enregistrements, transfert de zone, espionnage de cache, parcours NSEC, propagation, split-horizon |
| :shield: [Validation DNSSEC](#-validation-dnssec-8) | 8 | Chaine de confiance, verifications DS/DNSKEY/RRSIG/NSEC, audit des algorithmes, rotation des cles |
| :email: [Securite des e-mails](#-securite-des-e-mails-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, score d'usurpation |
| :warning: [Detournement et prise de controle](#-detournement-et-prise-de-controle-9) | 9 | CNAME/NS/MX pendants, chaine de delegation, DNS rebinding, securite du registrar, impact BGP |
| :hole: [Detection de tunneling DNS](#-detection-de-tunneling-dns-7) | 7 | Analyse d'entropie, verifications de longueur, charges utiles TXT, signatures d'outils, canaux caches |
| :lock: [Transparence des certificats](#-transparence-des-certificats-7) | 7 | Recherche dans les journaux CT, audit des wildcards, detection de CA non autorisees, surveillance d'expiration |
| :globe_with_meridians: [Intelligence de domaine](#-intelligence-de-domaine-10) | 10 | WHOIS/RDAP, age du domaine, historique, detection DGA, reputation, infos d'hebergement |
| :dart: [Typosquatting et protection de marque](#-typosquatting-et-protection-de-marque-8) | 8 | Homoglyphe, bitsquat, variation de TLD, combosquat, soundsquat, homographe IDN, proximite clavier |
| :no_entry: [Liste de blocage et reputation](#-liste-de-blocage-et-reputation-6) | 6 | DNSBL/RBL, SURBL, listes de phishing, listes de malwares, detection fast-flux, score de risque |
| :gear: [Securite de l'infrastructure](#-securite-de-linfrastructure-9) | 9 | Resolveur ouvert, amplification, limitation de debit, CVE logiciel, EDNS, repli TCP, cookies DNS |
| :detective: [Confidentialite DNS](#-confidentialite-dns-6) | 6 | Tests DoH, DoT, DoQ, detection de fuite ECS, audit de resolveur, test de fuite DNS |
| :biohazard: [DNS passif et renseignement sur les menaces](#-dns-passif-et-renseignement-sur-les-menaces-7) | 7 | DNS passif, co-hebergement, IP vers domaines, flux malveillants, detection C2, verification sinkhole |
| :page_facing_up: [Conformite et rapports](#-conformite-et-rapports-5) | 5 | Conformite RFC, benchmarks CIS, audit complet, rapports SARIF/Markdown/JSON, comparaison de reference |

---

<details open>
<summary><h3>:mag: Reconnaissance DNS (12)</h3></summary>

| Outil | Description |
|-------|-------------|
| `dns_lookup` | Resoudre tous les types d'enregistrements DNS pour un domaine en parallele |
| `dns_reverse` | Effectuer une recherche PTR (DNS inverse) avec validation FCrDNS (Forward Confirmed rDNS) |
| `dns_zone_transfer` | Tenter un AXFR (transfert de zone complet) contre le serveur de noms d'un domaine via TCP |
| `dns_subdomain_enum` | Enumerer les sous-domaines en utilisant des recherches passives dans les journaux CT (Certificate Transparency) via crt.sh |
| `dns_cache_snoop` | Effectuer un espionnage de cache DNS en envoyant une requete non recursive (RD=0) a un serveur de noms |
| `dns_nsec_walk` | Tenter le parcours de zone DNSSEC NSEC pour enumerer les noms de domaine dans une zone signee |
| `dns_wildcard_detect` | Detecter les configurations DNS wildcard en resolvant des sous-domaines inexistants aleatoires |
| `dns_server_fingerprint` | Identifier un serveur DNS en interrogeant les enregistrements TXT de classe CHAOS (version.bind) |
| `dns_recursive_check` | Tester si un serveur de noms est un resolveur recursif ouvert (RD=1 pour un domaine externe) |
| `dns_propagation` | Verifier la propagation DNS en interrogeant plus de 20 resolveurs publics distribues mondialement |
| `dns_split_horizon` | Detecter le DNS split-horizon (split-brain) en comparant les reponses des resolveurs internes et externes |
| `dns_ttl_analysis` | Analyser les valeurs TTL DNS a travers tous les types d'enregistrements pour un domaine |

</details>

<details>
<summary><h3>:shield: Validation DNSSEC (8)</h3></summary>

| Outil | Description |
|-------|-------------|
| `dnssec_validate` | Validation complete de la chaine de confiance DNSSEC de la racine au TLD au domaine |
| `dnssec_check_ds` | Verifier les enregistrements DS (Delegation Signer) pour un domaine |
| `dnssec_check_dnskey` | Lister tous les enregistrements DNSKEY pour un domaine |
| `dnssec_check_rrsig` | Verifier les enregistrements RRSIG (Resource Record Signature) et leur expiration |
| `dnssec_check_nsec` | Verifier les enregistrements NSEC/NSEC3 pour un domaine |
| `dnssec_algorithm_audit` | Inventorier tous les algorithmes DNSSEC utilises dans les enregistrements DS, DNSKEY et RRSIG |
| `dnssec_key_rollover` | Verifier les indicateurs de rotation des cles DNSSEC |
| `dnssec_full_audit` | Audit DNSSEC complet : les 7 verifications combinees avec un rapport unifie |

</details>

<details>
<summary><h3>:email: Securite des e-mails (9)</h3></summary>

| Outil | Description |
|-------|-------------|
| `email_check_spf` | Verifier l'enregistrement SPF (Sender Policy Framework) avec analyse des mecanismes |
| `email_check_dkim` | Verifier les enregistrements DKIM en sondant les selecteurs courants (google, selector1, dkim, etc.) |
| `email_check_dmarc` | Verifier l'enregistrement DMARC avec analyse de la politique et configuration des rapports |
| `email_check_bimi` | Verifier l'enregistrement BIMI (Brand Indicators for Message Identification) |
| `email_check_mta_sts` | Verifier la configuration MTA-STS (Mail Transfer Agent Strict Transport Security) |
| `email_check_dane` | Verifier les enregistrements DANE/TLSA pour les hotes MX d'un domaine |
| `email_check_ptr` | Verifier les enregistrements PTR et FCrDNS (Forward-Confirmed reverse DNS) pour les hotes MX |
| `email_spoofability_score` | Calculer le score d'usurpation d'e-mail (0-100) base sur SPF, DKIM, DMARC |
| `email_full_audit` | Audit complet de la securite des e-mails a travers tous les protocoles |

</details>

<details>
<summary><h3>:warning: Detournement et prise de controle (9)</h3></summary>

| Outil | Description |
|-------|-------------|
| `hijack_dangling_cname` | Detecter les enregistrements CNAME pendants pouvant permettre la prise de controle de sous-domaines |
| `hijack_dangling_ns` | Detecter les enregistrements NS pendants pouvant permettre la prise de controle complete du domaine |
| `hijack_dangling_mx` | Detecter les enregistrements MX pendants pouvant permettre le detournement d'e-mails |
| `hijack_ns_delegation` | Parcourir la chaine de delegation DNS et verifier la coherence |
| `hijack_dns_rebinding` | Detecter les candidats au DNS rebinding via les changements d'IP combines a un TTL faible |
| `hijack_registrar_security` | Verifier la posture de securite du registrar de domaine via RDAP |
| `hijack_change_monitor` | Surveiller les changements d'enregistrements DNS en comparant avec une reference stockee |
| `hijack_subdomain_takeover` | Scan complet de prise de controle de sous-domaines utilisant les journaux CT et la resolution CNAME |
| `hijack_bgp_impact` | Evaluer l'impact au niveau BGP du detournement de domaine via la recherche ASN Team Cymru |

</details>

<details>
<summary><h3>:hole: Detection de tunneling DNS (7)</h3></summary>

| Outil | Description |
|-------|-------------|
| `tunnel_entropy_analysis` | Calculer l'entropie de Shannon par label de sous-domaine pour detecter le tunneling |
| `tunnel_query_length` | Mesurer les longueurs des labels de sous-domaines et des requetes totales pour la detection d'anomalies |
| `tunnel_txt_payload` | Detecter les charges utiles encodees dans les enregistrements TXT : base64, hexadecimal, marqueurs binaires |
| `tunnel_record_anomaly` | Analyser les requetes pour detecter les modeles d'abus de types d'enregistrements utilises dans le tunneling |
| `tunnel_tool_signatures` | Comparer les modeles avec les outils connus : iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Detecter les canaux caches via l'analyse temporelle de balisage et l'analyse des modeles de labels |
| `tunnel_full_scan` | Les 6 verifications de tunnel combinees avec un score de probabilite global (0-100) |

</details>

<details>
<summary><h3>:lock: Transparence des certificats (7)</h3></summary>

| Outil | Description |
|-------|-------------|
| `ct_search` | Rechercher dans les journaux CT via crt.sh les certificats emis pour un domaine |
| `ct_wildcard_audit` | Auditer les journaux CT pour les certificats wildcard |
| `ct_unauthorized_detect` | Detecter les certificats non autorises en croisant les journaux CT avec les enregistrements CAA |
| `ct_monitor` | Surveiller les journaux CT pour les certificats recemment emis dans les N derniers jours |
| `ct_check_caa` | Verifier les enregistrements DNS CAA (Certification Authority Authorization) |
| `ct_cert_inventory` | Construire un inventaire complet des certificats a partir des journaux CT |
| `ct_expiry_monitor` | Trouver les certificats expirant dans les N prochains jours |

</details>

<details>
<summary><h3>:globe_with_meridians: Intelligence de domaine (10)</h3></summary>

| Outil | Description |
|-------|-------------|
| `domain_whois` | Interroger RDAP pour les informations WHOIS du domaine |
| `domain_age` | Determiner l'age du domaine via la date de creation RDAP |
| `domain_history` | Recuperer l'historique des evenements du domaine depuis RDAP |
| `domain_expiry_risk` | Evaluer le risque d'expiration du domaine via RDAP |
| `domain_parked_detect` | Detecter si un domaine est une page parkee/en vente |
| `domain_dga_detect` | Analyser les domaines pour les caracteristiques DGA (Domain Generation Algorithm) |
| `domain_newly_registered` | Rechercher dans les journaux CT les certificats recemment emis pour decouvrir de nouveaux domaines |
| `domain_reputation` | Verification de reputation de domaine multi-sources |
| `domain_hosting_info` | Obtenir les details de l'infrastructure d'hebergement d'un domaine |
| `domain_related` | Trouver les domaines lies via NS, MX, IP partages et co-occurrence CT |

</details>

<details>
<summary><h3>:dart: Typosquatting et protection de marque (8)</h3></summary>

| Outil | Description |
|-------|-------------|
| `typo_homoglyph` | Generer des variantes de domaine visuellement similaires (o/0, l/1, rn/m, sosies cyrilliques) |
| `typo_bitsquat` | Generer toutes les variantes a inversion d'un seul bit de chaque caractere du domaine |
| `typo_tld_variation` | Tester les confusions courantes de TLD (.com/.co/.cm/.om/.net, etc.) |
| `typo_combosquat` | Generer des combinaisons marque+mot-cle (login-, secure-, my-, -app, etc.) |
| `typo_soundsquat` | Generer des variantes phonetiquement similaires utilisant des substitutions sonores |
| `typo_idn_homograph` | Generer des variantes d'homographes IDN utilisant des caracteres cyrilliques, grecs, armeniens |
| `typo_keyboard_proximity` | Generer des fautes de frappe par proximite de clavier QWERTY : touches adjacentes, omissions, doublons, inversions |
| `typo_full_scan` | Les 7 techniques de typosquatting combinees avec verification optionnelle de l'enregistrement |

</details>

<details>
<summary><h3>:no_entry: Liste de blocage et reputation (6)</h3></summary>

| Outil | Description |
|-------|-------------|
| `bl_check_dnsbl` | Verifier une IP contre plusieurs listes de blocage basees sur le DNS (DNSBL/RBL) |
| `bl_check_surbl` | Verifier un domaine contre les listes de blocage basees sur les domaines (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Verifier un domaine pour les indicateurs de phishing via les listes de blocage et l'age du domaine |
| `bl_check_malware` | Verifier un domaine contre les listes de blocage specifiques aux malwares (abuse.ch, etc.) |
| `bl_fast_flux_detect` | Detecter le comportement DNS fast-flux via de multiples resolutions minutees |
| `bl_domain_score` | Score de risque agrege du domaine (0-100) a partir de DNSBL, age, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Securite de l'infrastructure (9)</h3></summary>

| Outil | Description |
|-------|-------------|
| `infra_open_resolver` | Tester si un serveur de noms est un resolveur ouvert acceptant les requetes recursives externes |
| `infra_amplification` | Mesurer le facteur d'amplification DNS d'un serveur de noms |
| `infra_rate_limiting` | Tester la limitation du taux de reponse (RRL) sur un serveur de noms |
| `infra_software_cve` | Identifier le logiciel du serveur DNS via CHAOS version.bind |
| `infra_edns_compliance` | Tester la conformite EDNS0 d'un serveur de noms |
| `infra_tcp_fallback` | Tester le support du repli TCP pour les reponses volumineuses |
| `infra_dns_cookie` | Tester le support des DNS Cookies (RFC 7873) |
| `infra_axfr_protection` | Tester la protection contre le transfert de zone (AXFR) |
| `infra_ns_diversity` | Analyser la diversite des serveurs de noms (nombre, distribution ASN, sous-reseaux /24) |

</details>

<details>
<summary><h3>:detective: Confidentialite DNS (6)</h3></summary>

| Outil | Description |
|-------|-------------|
| `privacy_doh_test` | Tester la connectivite et la reponse d'un point de terminaison DNS-over-HTTPS (DoH) |
| `privacy_dot_test` | Tester la connectivite et la securite d'un point de terminaison DNS-over-TLS (DoT) |
| `privacy_doq_test` | Tester le support DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | Tester la fuite EDNS Client Subnet (ECS) sur un resolveur |
| `privacy_resolver_audit` | Audit complet de confidentialite d'un resolveur DNS |
| `privacy_leak_test` | Test de fuite DNS : determiner quel(s) resolveur(s) votre systeme utilise reellement |

</details>

<details>
<summary><h3>:biohazard: DNS passif et renseignement sur les menaces (7)</h3></summary>

| Outil | Description |
|-------|-------------|
| `threat_passive_dns` | Interroger les donnees DNS passives pour un domaine |
| `threat_cohosting` | Analyser le co-hebergement de domaine via le DNS inverse et les journaux CT |
| `threat_ip_to_domains` | Resoudre une IP vers tous les domaines connus via les enregistrements PTR et les recherches dans les journaux CT |
| `threat_malicious_feed` | Verifier un domaine contre les flux de renseignement sur les menaces gratuits (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Analyser les domaines pour les indicateurs C2 : score DGA, fast-flux, TTL faible, DNSBL |
| `threat_actor_infra` | Cartographier l'infrastructure du domaine : NS, MX, IP, ASN (Team Cymru), registrar (RDAP) |
| `threat_sinkhole_check` | Verifier si un domaine resout vers des operateurs sinkhole connus (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Conformite et rapports (5)</h3></summary>

| Outil | Description |
|-------|-------------|
| `report_rfc_compliance` | Tester la conformite avec RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | Verifications de type benchmark CIS DNS : DNSSEC, authentification e-mail, diversite NS, transfert de zone, masquage de version |
| `report_full_audit` | Audit complet a travers toutes les categories avec niveaux de severite |
| `report_generate` | Audit complet avec sortie au format JSON, Markdown ou SARIF |
| `report_compare` | Comparer l'audit actuel avec une reference precedente pour detecter les derives |

</details>

---

## Configuration

### Variables d'environnement

Toutes les variables d'environnement sont **optionnelles**. Les fonctionnalites de base (103 outils) fonctionnent entierement via des requetes DNS locales sans aucun appel API externe.

```bash
# Optionnel : Resolveur DNS personnalise (par defaut : resolveur systeme)
export DNS_RESOLVER=8.8.8.8

# Optionnel : API SecurityTrails pour des donnees DNS passives enrichies
export SECURITYTRAILS_API_KEY=your-key

# Optionnel : API VirusTotal pour l'enrichissement de la reputation de domaine
export VIRUSTOTAL_API_KEY=your-key

# Optionnel : API Google Safe Browsing pour les verifications d'URL de phishing/malware
export SAFEBROWSING_API_KEY=your-key
```

| Variable | Requise | Ce qu'elle active |
|----------|---------|-------------------|
| `DNS_RESOLVER` | Non | Remplacer le resolveur DNS systeme pour toutes les requetes |
| `SECURITYTRAILS_API_KEY` | Non | Donnees enrichies de DNS passif et d'intelligence de domaine |
| `VIRUSTOTAL_API_KEY` | Non | Score de reputation de domaine via VirusTotal |
| `SAFEBROWSING_API_KEY` | Non | Verifications Google Safe Browsing pour les domaines de phishing/malware |

**Sans aucune cle API**, les 103 outils fonctionnent en utilisant les requetes DNS locales, les resolveurs DNS publics, RDAP, crt.sh (Certificate Transparency) et les listes de blocage basees sur le DNS. Les cles API ajoutent uniquement un enrichissement optionnel provenant de services tiers de renseignement sur les menaces.

---

## Utilisation en ligne de commande

```bash
# Afficher l'aide
npx dns-security-mcp --help

# Lister les 103 outils avec leurs descriptions
npx dns-security-mcp --list

# Executer n'importe quel outil directement depuis la ligne de commande
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Utilisation avec Bun (demarrage plus rapide)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Avec un resolveur DNS personnalise
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Architecture

```
src/
  index.ts                # Point d'entree CLI (--help, --list, --tool, serveur stdio)
  protocol/
    mcp-server.ts         # Configuration du serveur MCP (transport stdio)
    tools.ts              # Registre des outils — les 103 outils assembles ici
  types/
    index.ts              # Types partages (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Client DNS partage (UDP/TCP, dns-packet)
    rate-limiter.ts       # Limiteur de debit par fournisseur
    cache.ts              # Cache TTL pour les reponses DNS
  dns/                    # Outils de reconnaissance DNS (12)
  dnssec/                 # Outils de validation DNSSEC (8)
  email/                  # Outils de securite des e-mails (9)
  hijack/                 # Outils de detournement et prise de controle (9)
  tunnel/                 # Outils de detection de tunneling DNS (7)
  ct/                     # Outils de transparence des certificats (7)
  domain/                 # Outils d'intelligence de domaine (10)
  typo/                   # Outils de typosquatting et protection de marque (8)
  blocklist/              # Outils de liste de blocage et reputation (6)
  infra/                  # Outils de securite de l'infrastructure (9)
  privacy/                # Outils de confidentialite DNS (6)
  threat/                 # Outils de DNS passif et renseignement sur les menaces (7)
  report/                 # Outils de conformite et rapports (5)
  data/                   # Donnees statiques (selecteurs DKIM, listes DNSBL, signatures d'outils)
```

**Choix de conception :**

- **3 dependances, rien de plus** &mdash; `@modelcontextprotocol/sdk` pour le protocole MCP, `zod` pour la validation des entrees, `dns-packet` pour la construction de paquets DNS bruts. Pas d'arbre de dependances surcharge. Pas de modules natifs. Pas de liaisons C.
- **Coeur 100 % local** &mdash; Chaque outil fonctionne via des requetes DNS directes utilisant les sockets `dgram` (UDP) et `net` (TCP) avec `dns-packet` pour l'encodage/decodage au format fil. Aucun appel API externe requis pour les fonctionnalites de base.
- **13 fournisseurs, 1 serveur** &mdash; Chaque categorie de securite est un module independant. L'agent IA choisit les outils a utiliser en fonction du contexte de l'investigation.
- **Acces DNS brut** &mdash; Contrairement aux outils bases sur `dns.resolve()`, dns-security-mcp construit des paquets DNS bruts. Cela permet les requetes d'enregistrements DNSSEC (DS, DNSKEY, RRSIG, NSEC), les requetes de classe CHAOS (version.bind), les requetes non recursives (espionnage de cache), les tentatives AXFR (transfert de zone) et les options EDNS &mdash; rien de tout cela n'est possible avec le module DNS integre de Node.
- **Mise en cache TTL** &mdash; Les reponses DNS sont mises en cache en respectant les valeurs TTL des enregistrements. Les requetes de journaux CT sont mises en cache pendant 15 minutes. Les reponses RDAP sont mises en cache pendant 10 minutes. Cela evite les requetes redondantes lors des flux de travail multi-outils.
- **Degradation gracieuse** &mdash; Les cles API manquantes ne font jamais planter le serveur. Les outils d'enrichissement optionnels retournent des messages clairs : "Definissez SECURITYTRAILS_API_KEY pour des donnees DNS passives enrichies."
- **Formats de sortie multiples** &mdash; Les rapports peuvent etre generes en JSON (lisible par machine), Markdown (lisible par l'humain) ou SARIF (integration IDE/CI).

---

## Fait partie de la suite de securite MCP

| Projet | Domaine | Outils |
|--------|---------|--------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Tests de securite bases sur le navigateur | 39 outils |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Securite cloud (AWS/Azure/GCP) | 38 outils |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | Posture de securite GitHub | 39 outils |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Intelligence des vulnerabilites | 23 outils |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT et reconnaissance | 37 outils |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Dark web et renseignement sur les menaces | 66 outils |
| **dns-security-mcp** | **Intelligence de securite DNS** | **103 outils** |

---

## Contribuer

Les contributions sont les bienvenues. Consultez [CONTRIBUTING.md](../CONTRIBUTING.md) pour les directives.

---

<p align="center">
<b>Pour les tests et evaluations de securite autorises uniquement.</b><br>
Assurez-vous toujours d'avoir l'autorisation appropriee avant d'effectuer des tests de securite DNS sur une cible.
</p>

<p align="center">
  <a href="../LICENSE">Licence MIT</a> &bull; Construit par <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

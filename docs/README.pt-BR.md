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
  <strong>Português (Brasil)</strong> |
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

<h3 align="center">O kit de ferramentas de segurança DNS mais completo para agentes de IA.</h3>

<p align="center">
  Validação DNSSEC, detecção de subdomain takeover, análise de tunelamento DNS, typosquatting, auditoria de segurança de e-mail, monitoramento de transparência de certificados, verificação de blocklists, hardening de infraestrutura &mdash; unificados em um único servidor MCP.<br>
  <b>103 ferramentas. 13 categorias. 3 dependências. 100% local.</b> Nenhuma chamada de API externa necessária para a funcionalidade principal.
</p>

<br>

<p align="center">
  <a href="#o-problema">O Problema</a> &bull;
  <a href="#como-é-diferente">Como É Diferente</a> &bull;
  <a href="#início-rápido">Início Rápido</a> &bull;
  <a href="#o-que-a-ia-pode-fazer">O Que a IA Pode Fazer</a> &bull;
  <a href="#referência-de-ferramentas-103-ferramentas">Ferramentas (103)</a> &bull;
  <a href="#configuração">Configuração</a> &bull;
  <a href="#uso-via-cli">Uso via CLI</a> &bull;
  <a href="#arquitetura">Arquitetura</a> &bull;
  <a href="../CONTRIBUTING.md">Contribuindo</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Licença"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 Ferramentas">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 Dependências">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="Chaves de API Opcionais">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="demo do dns-security-mcp" width="800">
</p>

---

## O Problema

O DNS é a base de todo serviço de internet e é a superfície de ataque mais negligenciada. DNSSEC mal configurado, registros CNAME pendentes, SPF/DKIM/DMARC ausentes, tunelamento DNS, domínios de typosquatting, certificados expirando, resolvers abertos &mdash; os vetores de ataque estão em toda parte, mas as ferramentas para detectá-los estão fragmentadas em dezenas de utilitários especializados, cada um com sua própria sintaxe, seu próprio formato de saída e sua própria curva de aprendizado.

```
Fluxo de trabalho tradicional de segurança DNS:
  verificar registros DNS           ->  dig / nslookup (parsing manual)
  validar DNSSEC                    ->  dnsviz.net web UI + delv CLI
  auditar segurança de e-mail       ->  mxtoolbox.com + dmarcian.com (2 web UIs)
  detectar subdomain takeover       ->  subjack / nuclei + revisão manual de CNAME
  encontrar tunelamento DNS         ->  Wireshark pcap + scripts personalizados
  monitorar certificados            ->  crt.sh web UI + certspotter
  verificar typosquatting           ->  dnstwist CLI + revisão manual
  escanear blocklists               ->  multirbl.valli.org + consulta spamhaus
  testar infraestrutura             ->  múltiplas ferramentas CLI + verificadores web
  gerar relatório de conformidade   ->  copiar e colar tudo em um documento
  ─────────────────────────────────
  Total: 8+ ferramentas, 5+ web UIs, horas de correlação manual
```

**dns-security-mcp** fornece ao seu agente de IA 103 ferramentas em 13 categorias via [Model Context Protocol](https://modelcontextprotocol.io). O agente realiza reconhecimento DNS, valida cadeias DNSSEC, audita autenticação de e-mail, detecta riscos de sequestro, identifica tunelamento, monitora certificados, detecta typosquatting, verifica blocklists, fortalece a infraestrutura e gera relatórios de conformidade &mdash; tudo em uma única conversa, tudo a partir de consultas DNS locais.

```
Com dns-security-mcp:
  Você: "Execute uma auditoria de segurança completa em example.com"

  Agente: -> dns_lookup: 14 tipos de registro resolvidos, 3 nameservers encontrados
          -> dnssec_full_audit: DNSSEC assinado, cadeia válida, RRSIG expira em 12 dias
          -> email_full_audit: SPF presente (estrito), DKIM encontrado (3 seletores),
             DMARC p=reject — excelente segurança de e-mail
          -> hijack_subdomain_takeover: 2 CNAMEs pendentes detectados (staging, old-api)
          -> ct_unauthorized_detect: 1 certificado de CA não autorizada encontrado
          -> bl_domain_score: Pontuação de risco 15/100 — limpo
          -> infra_ns_diversity: 4 NS em 3 ASNs — boa diversidade
          -> report_generate: Relatório SARIF completo gerado

          "example.com possui forte postura de segurança DNS e de e-mail.
           Duas descobertas críticas: staging.example.com e old-api.example.com
           possuem registros CNAME pendentes apontando para serviços desativados —
           risco imediato de subdomain takeover. Um certificado de uma CA não
           autorizada (Let's Debug) foi encontrado nos logs CT. O RRSIG do DNSSEC
           expira em 12 dias — agende a rotação de chaves."
```

---

## Como É Diferente

A maioria das ferramentas DNS fornece registros brutos. O dns-security-mcp dá ao seu agente de IA a capacidade de **raciocinar sobre toda a superfície de ataque DNS simultaneamente**.

<table>
<thead>
<tr>
<th></th>
<th>Abordagem Tradicional</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Interface</b></td>
<td>8+ ferramentas CLI, 5+ web UIs, parsing manual</td>
<td>MCP &mdash; agente de IA chama ferramentas de forma conversacional</td>
</tr>
<tr>
<td><b>Cobertura</b></td>
<td>Uma categoria por vez</td>
<td>13 categorias, 103 ferramentas consultadas em paralelo</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net para visualização, delv para validação</td>
<td>O agente valida a cadeia de confiança completa, verifica DS/DNSKEY/RRSIG/NSEC, audita algoritmos, detecta rotação de chaves</td>
</tr>
<tr>
<td><b>Segurança de e-mail</b></td>
<td>mxtoolbox + dmarcian + verificações manuais</td>
<td>O agente verifica SPF + DKIM (12 seletores) + DMARC + BIMI + MTA-STS + DANE + PTR + pontuação de spoofability</td>
</tr>
<tr>
<td><b>Sequestro</b></td>
<td>subjack para CNAMEs, revisão manual de NS/MX</td>
<td>O agente verifica CNAME + NS + MX pendentes, cadeia de delegação, DNS rebinding, segurança do registrar, impacto BGP</td>
</tr>
<tr>
<td><b>Tunelamento</b></td>
<td>Wireshark + scripts personalizados</td>
<td>O agente executa análise de entropia, verificação de comprimento, detecção de payload TXT, assinaturas de ferramentas (iodine, dnscat2, Cobalt Strike), análise de timing de canais encobertos</td>
</tr>
<tr>
<td><b>Chaves de API</b></td>
<td>Várias, frequentemente obrigatórias</td>
<td>100% local no núcleo &mdash; chaves de API opcionais apenas para enriquecimento</td>
</tr>
<tr>
<td><b>Dependências</b></td>
<td>Dezenas de ferramentas para instalar</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 dependências, zero configuração</td>
</tr>
<tr>
<td><b>Saída</b></td>
<td>Texto bruto, correlação manual</td>
<td>Relatórios em JSON, Markdown ou SARIF &mdash; a IA correlaciona descobertas automaticamente</td>
</tr>
</tbody>
</table>

---

## Início Rápido

### Opção 1: npx (sem instalação)

```bash
npx dns-security-mcp
```

Todas as 103 ferramentas funcionam imediatamente. Nenhuma chave de API necessária para a funcionalidade principal &mdash; tudo é executado via consultas DNS locais.

### Opção 2: bunx (mais rápido)

```bash
bunx dns-security-mcp
```

### Opção 3: Clonar

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Conecte ao seu agente de IA

<details open>
<summary><b>Claude Code</b></summary>

```bash
# Com npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# Com clone local
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Adicione ao `~/Library/Application Support/Claude/claude_desktop_config.json`:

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
<summary><b>Cursor / Windsurf / outros clientes MCP</b></summary>

Mesmo formato de configuração JSON. Aponte o comando para `npx dns-security-mcp` ou o caminho da sua instalação local.

</details>

### Comece a consultar

```
Você: "Verifique se example.com possui algum problema de segurança DNS"
```

Isso é tudo. O agente executa reconhecimento, valida DNSSEC, verifica segurança de e-mail, escaneia riscos de sequestro e mais &mdash; automaticamente.

---

## O Que a IA Pode Fazer

### Auditoria de Segurança Completa

```
Você: "Execute uma auditoria de segurança DNS abrangente em target.com"

Agente: -> report_full_audit {domain: "target.com"}
        -> "Auditoria de segurança DNS completa para target.com:
           CRÍTICO: 2 CNAMEs pendentes (risco de subdomain takeover)
           ALTO: DNSSEC não habilitado — vulnerável a cache poisoning
           ALTO: Política DMARC é 'none' — spoofing de e-mail possível
           MÉDIO: MTA-STS não configurado
           BAIXO: 2 servidores NS na mesma sub-rede /24
           Pontuação: 42/100 — melhorias significativas necessárias.
           Relatório SARIF completo gerado com 8 descobertas."
```

### Avaliação de Spoofing de E-mail

```
Você: "Alguém pode falsificar e-mails do nosso domínio bigcorp.com?"

Agente: -> email_spoofability_score {domain: "bigcorp.com"}
        -> email_check_spf {domain: "bigcorp.com"}
        -> email_check_dmarc {domain: "bigcorp.com"}
        -> email_check_dkim {domain: "bigcorp.com"}
        -> "Pontuação de spoofability: 72/100 (RISCO ALTO)
           SPF: Presente mas usa ~all (softfail) em vez de -all
           DKIM: Apenas 1 seletor encontrado (google), faltam outros
           DMARC: Política é p=none sem relatório rua
           Recomendação: Altere o SPF para -all, defina DMARC p=reject,
           adicione DKIM para todos os serviços de envio."
```

### Caça a Subdomain Takeover

```
Você: "Verifique todos os subdomínios de startup.io quanto a risco de takeover"

Agente: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
        -> hijack_dangling_cname {domain: "startup.io"}
        -> hijack_dangling_ns {domain: "startup.io"}
        -> hijack_dangling_mx {domain: "startup.io"}
        -> "Encontrados 4 subdomínios em risco:
           CRÍTICO: docs.startup.io -> CNAME para ReadTheDocs (não reivindicado)
           CRÍTICO: staging.startup.io -> CNAME para Heroku (app deletado)
           ALTO: old-blog.startup.io -> CNAME para Ghost.io (expirado)
           MÉDIO: mail2.startup.io -> MX aponta para servidor desativado
           Todos os 4 podem ser reivindicados por um atacante. Ação imediata necessária."
```

### Detecção de Tunelamento DNS

```
Você: "Analise estas consultas DNS para tunelamento: [lista de consultas suspeitas]"

Agente: -> tunnel_full_scan {queries: [...], timestamps: [...]}
        -> "Probabilidade de tunelamento: 94/100 (MUITO ALTA)
           Entropia: 4,8 bits/char em média (normal é <3,5)
           Comprimento da consulta: 180+ chars em média (normal é <50)
           Assinatura de ferramenta: Corresponde ao padrão de codificação do iodine
           Canal encoberto: Beaconing detectado em intervalos de 30s
           Payloads TXT: Dados codificados em Base64 nas respostas
           Veredito: Túnel DNS ativo, provavelmente C2 baseado em iodine."
```

### Detecção de Typosquatting

```
Você: "Encontre domínios de typosquatting visando mybank.com"

Agente: -> typo_full_scan {domain: "mybank.com", check_registered: true}
        -> "Geradas 847 variantes de typosquat em 7 técnicas.
           42 estão registrados e resolvendo:
           - myb4nk.com (homoglifo) -> resolve para 185.x.x.x (suspeito)
           - mybank.co (variação de TLD) -> página estacionada
           - my-bank.com (combosquat) -> página de phishing detectada
           - mybanк.com (IDN/Cirílico 'к') -> redirecionamento para coletor de credenciais
           RISCO ALTO: 4 domínios ativamente servindo conteúdo de phishing.
           Recomendamos solicitações de takedown para mybanк.com e my-bank.com."
```

### Monitoramento de Transparência de Certificados

```
Você: "Monitore certificados emitidos para nosso domínio nos últimos 7 dias"

Agente: -> ct_monitor {domain: "company.com", days: 7}
        -> ct_unauthorized_detect {domain: "company.com"}
        -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
        -> "Atividade de certificados para company.com (últimos 7 dias):
           3 novos certificados emitidos:
           - *.company.com por Let's Encrypt (esperado)
           - api.company.com por DigiCert (esperado)
           - company.com por GoGetSSL (NÃO AUTORIZADO — não está no CAA)
           Expirando em breve: 2 certificados expiram dentro de 30 dias.
           Ação: Investigue o certificado GoGetSSL — seu registro CAA
           permite apenas Let's Encrypt e DigiCert."
```

---

## Referência de Ferramentas (103 ferramentas)

### Visão Geral por Categoria

| Categoria | Ferramentas | Descrição |
|-----------|-------------|-----------|
| :mag: [Reconhecimento DNS](#-reconhecimento-dns-12) | 12 | Consulta de registros, transferência de zona, cache snooping, NSEC walking, propagação, split-horizon |
| :shield: [Validação DNSSEC](#-validação-dnssec-8) | 8 | Cadeia de confiança, verificações DS/DNSKEY/RRSIG/NSEC, auditoria de algoritmos, rotação de chaves |
| :email: [Segurança de E-mail](#-segurança-de-e-mail-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, pontuação de spoofability |
| :warning: [Sequestro e Takeover](#-sequestro-e-takeover-9) | 9 | CNAME/NS/MX pendentes, cadeia de delegação, DNS rebinding, segurança do registrar, impacto BGP |
| :hole: [Detecção de Tunelamento DNS](#-detecção-de-tunelamento-dns-7) | 7 | Análise de entropia, verificação de comprimento, payloads TXT, assinaturas de ferramentas, canais encobertos |
| :lock: [Transparência de Certificados](#-transparência-de-certificados-7) | 7 | Busca em logs CT, auditoria de wildcard, detecção de CA não autorizada, monitoramento de expiração |
| :globe_with_meridians: [Inteligência de Domínio](#-inteligência-de-domínio-10) | 10 | WHOIS/RDAP, idade do domínio, histórico, detecção de DGA, reputação, informações de hospedagem |
| :dart: [Typosquatting e Proteção de Marca](#-typosquatting-e-proteção-de-marca-8) | 8 | Homoglifo, bitsquat, variação de TLD, combosquat, soundsquat, homógrafo IDN, proximidade de teclado |
| :no_entry: [Blocklist e Reputação](#-blocklist-e-reputação-6) | 6 | DNSBL/RBL, SURBL, listas de phishing, listas de malware, detecção de fast-flux, pontuação de risco |
| :gear: [Segurança de Infraestrutura](#-segurança-de-infraestrutura-9) | 9 | Resolver aberto, amplificação, rate limiting, CVE de software, EDNS, fallback TCP, DNS cookies |
| :detective: [Privacidade DNS](#-privacidade-dns-6) | 6 | Teste DoH, DoT, DoQ, detecção de vazamento ECS, auditoria de resolver, teste de vazamento DNS |
| :biohazard: [DNS Passivo e Inteligência de Ameaças](#-dns-passivo-e-inteligência-de-ameaças-7) | 7 | DNS passivo, co-hospedagem, IP-para-domínios, feeds maliciosos, detecção de C2, verificação de sinkhole |
| :page_facing_up: [Conformidade e Relatórios](#-conformidade-e-relatórios-5) | 5 | Conformidade RFC, benchmarks CIS, auditoria completa, relatórios SARIF/Markdown/JSON, comparação de baseline |

---

<details open>
<summary><h3>:mag: Reconhecimento DNS (12)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `dns_lookup` | Resolve todos os tipos de registros DNS para um domínio em paralelo |
| `dns_reverse` | Realiza consulta PTR (DNS reverso) com validação Forward Confirmed rDNS (FCrDNS) |
| `dns_zone_transfer` | Tenta AXFR (transferência de zona completa) contra o nameserver de um domínio via TCP |
| `dns_subdomain_enum` | Enumera subdomínios usando consultas passivas de logs CT (Certificate Transparency) via crt.sh |
| `dns_cache_snoop` | Realiza cache snooping DNS enviando consulta não recursiva (RD=0) a um nameserver |
| `dns_nsec_walk` | Tenta DNSSEC NSEC zone walking para enumerar nomes de domínio em uma zona assinada |
| `dns_wildcard_detect` | Detecta configurações de wildcard DNS resolvendo subdomínios aleatórios inexistentes |
| `dns_server_fingerprint` | Identifica um servidor DNS consultando registros TXT da classe CHAOS (version.bind) |
| `dns_recursive_check` | Testa se um nameserver é um resolver recursivo aberto (RD=1 para domínio externo) |
| `dns_propagation` | Verifica propagação DNS consultando 20+ resolvers públicos distribuídos globalmente |
| `dns_split_horizon` | Detecta DNS split-horizon (split-brain) comparando respostas de resolvers internos vs externos |
| `dns_ttl_analysis` | Analisa valores de TTL DNS em todos os tipos de registro para um domínio |

</details>

<details>
<summary><h3>:shield: Validação DNSSEC (8)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `dnssec_validate` | Validação completa da cadeia de confiança DNSSEC da raiz ao TLD ao domínio |
| `dnssec_check_ds` | Verifica registros DS (Delegation Signer) para um domínio |
| `dnssec_check_dnskey` | Lista todos os registros DNSKEY para um domínio |
| `dnssec_check_rrsig` | Verifica registros RRSIG (Resource Record Signature) e expiração |
| `dnssec_check_nsec` | Verifica registros NSEC/NSEC3 para um domínio |
| `dnssec_algorithm_audit` | Inventaria todos os algoritmos DNSSEC usados em registros DS, DNSKEY e RRSIG |
| `dnssec_key_rollover` | Verifica indicadores de rotação de chaves DNSSEC |
| `dnssec_full_audit` | Auditoria DNSSEC abrangente: todas as 7 verificações combinadas com relatório unificado |

</details>

<details>
<summary><h3>:email: Segurança de E-mail (9)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `email_check_spf` | Verifica registro SPF (Sender Policy Framework) com análise de mecanismos |
| `email_check_dkim` | Verifica registros DKIM sondando seletores comuns (google, selector1, dkim, etc.) |
| `email_check_dmarc` | Verifica registro DMARC com análise de política e configuração de relatórios |
| `email_check_bimi` | Verifica registro BIMI (Brand Indicators for Message Identification) |
| `email_check_mta_sts` | Verifica configuração MTA-STS (Mail Transfer Agent Strict Transport Security) |
| `email_check_dane` | Verifica registros DANE/TLSA para os hosts MX de um domínio |
| `email_check_ptr` | Verifica PTR e FCrDNS (Forward-Confirmed reverse DNS) para hosts MX |
| `email_spoofability_score` | Calcula pontuação de spoofability de e-mail (0-100) baseada em SPF, DKIM, DMARC |
| `email_full_audit` | Auditoria abrangente de segurança de e-mail em todos os protocolos |

</details>

<details>
<summary><h3>:warning: Sequestro e Takeover (9)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `hijack_dangling_cname` | Detecta registros CNAME pendentes que podem permitir subdomain takeover |
| `hijack_dangling_ns` | Detecta registros NS pendentes que podem permitir takeover completo do domínio |
| `hijack_dangling_mx` | Detecta registros MX pendentes que podem permitir sequestro de e-mail |
| `hijack_ns_delegation` | Percorre a cadeia de delegação DNS e verifica consistência |
| `hijack_dns_rebinding` | Detecta candidatos a DNS rebinding via mudanças de IP combinadas com TTL baixo |
| `hijack_registrar_security` | Verifica postura de segurança do registrar do domínio via RDAP |
| `hijack_change_monitor` | Monitora mudanças em registros DNS comparando com um baseline armazenado |
| `hijack_subdomain_takeover` | Scan completo de subdomain takeover usando logs CT e resolução de CNAME |
| `hijack_bgp_impact` | Avalia impacto a nível BGP do sequestro de domínio via consulta ASN do Team Cymru |

</details>

<details>
<summary><h3>:hole: Detecção de Tunelamento DNS (7)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `tunnel_entropy_analysis` | Calcula entropia de Shannon por rótulo de subdomínio para detectar tunelamento |
| `tunnel_query_length` | Mede comprimento do rótulo de subdomínio e comprimento total da consulta para detecção de anomalias |
| `tunnel_txt_payload` | Detecta payloads codificados em registros TXT: marcadores base64, hex, binários |
| `tunnel_record_anomaly` | Analisa consultas para padrões de abuso de tipos de registro usados em tunelamento |
| `tunnel_tool_signatures` | Compara padrões contra ferramentas conhecidas: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Detecta canais encobertos através de análise de timing de beaconing e análise de padrões de rótulos |
| `tunnel_full_scan` | Todas as 6 verificações de túnel combinadas com pontuação de probabilidade geral (0-100) |

</details>

<details>
<summary><h3>:lock: Transparência de Certificados (7)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `ct_search` | Busca em logs CT via crt.sh por certificados emitidos para um domínio |
| `ct_wildcard_audit` | Audita logs CT para certificados wildcard |
| `ct_unauthorized_detect` | Detecta certificados não autorizados cruzando logs CT com registros CAA |
| `ct_monitor` | Monitora logs CT para certificados emitidos recentemente dentro de N dias |
| `ct_check_caa` | Verifica registros DNS CAA (Certification Authority Authorization) |
| `ct_cert_inventory` | Constrói um inventário completo de certificados a partir dos logs CT |
| `ct_expiry_monitor` | Encontra certificados expirando dentro de N dias |

</details>

<details>
<summary><h3>:globe_with_meridians: Inteligência de Domínio (10)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `domain_whois` | Consulta RDAP para informações WHOIS do domínio |
| `domain_age` | Determina a idade do domínio via data de criação RDAP |
| `domain_history` | Recupera histórico de eventos do domínio via RDAP |
| `domain_expiry_risk` | Avalia risco de expiração do domínio via RDAP |
| `domain_parked_detect` | Detecta se um domínio é uma página estacionada/à venda |
| `domain_dga_detect` | Analisa domínios para características de DGA (Domain Generation Algorithm) |
| `domain_newly_registered` | Busca em logs CT certificados emitidos recentemente para descobrir novos domínios |
| `domain_reputation` | Verificação de reputação do domínio em múltiplas fontes |
| `domain_hosting_info` | Obtém detalhes da infraestrutura de hospedagem de um domínio |
| `domain_related` | Encontra domínios relacionados através de NS, MX, IP compartilhados e co-ocorrência em CT |

</details>

<details>
<summary><h3>:dart: Typosquatting e Proteção de Marca (8)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `typo_homoglyph` | Gera variantes de domínio visualmente similares (o/0, l/1, rn/m, lookalikes cirílicos) |
| `typo_bitsquat` | Gera todas as variantes de inversão de bit único para cada caractere no domínio |
| `typo_tld_variation` | Testa confusões comuns de TLD (.com/.co/.cm/.om/.net, etc.) |
| `typo_combosquat` | Gera combinações de marca+palavra-chave (login-, secure-, my-, -app, etc.) |
| `typo_soundsquat` | Gera variantes foneticamente similares usando substituições sonoras |
| `typo_idn_homograph` | Gera variantes de homógrafos IDN usando caracteres cirílicos, gregos e armênios |
| `typo_keyboard_proximity` | Gera typos de proximidade de teclado QWERTY: teclas adjacentes, omissões, duplicatas, trocas |
| `typo_full_scan` | Todas as 7 técnicas de typosquatting combinadas com verificação opcional de registro |

</details>

<details>
<summary><h3>:no_entry: Blocklist e Reputação (6)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `bl_check_dnsbl` | Verifica um IP em múltiplas blocklists baseadas em DNS (DNSBL/RBL) |
| `bl_check_surbl` | Verifica um domínio em blocklists baseadas em domínio (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Verifica domínio para indicadores de phishing via blocklists e idade do domínio |
| `bl_check_malware` | Verifica domínio em blocklists específicas de malware (abuse.ch, etc.) |
| `bl_fast_flux_detect` | Detecta comportamento DNS fast-flux via múltiplas resoluções cronometradas |
| `bl_domain_score` | Pontuação agregada de risco do domínio (0-100) de DNSBL, idade, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Segurança de Infraestrutura (9)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `infra_open_resolver` | Testa se um nameserver é um resolver aberto aceitando consultas recursivas externas |
| `infra_amplification` | Mede o fator de amplificação DNS de um nameserver |
| `infra_rate_limiting` | Testa Response Rate Limiting (RRL) em um nameserver |
| `infra_software_cve` | Identifica software do servidor DNS via CHAOS version.bind |
| `infra_edns_compliance` | Testa conformidade EDNS0 de um nameserver |
| `infra_tcp_fallback` | Testa suporte a fallback TCP para respostas grandes |
| `infra_dns_cookie` | Testa suporte a DNS Cookie (RFC 7873) |
| `infra_axfr_protection` | Testa proteção contra transferência de zona (AXFR) |
| `infra_ns_diversity` | Analisa diversidade de nameservers (quantidade, distribuição de ASN, sub-redes /24) |

</details>

<details>
<summary><h3>:detective: Privacidade DNS (6)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `privacy_doh_test` | Testa conectividade e resposta de endpoint DNS-over-HTTPS (DoH) |
| `privacy_dot_test` | Testa conectividade e segurança de endpoint DNS-over-TLS (DoT) |
| `privacy_doq_test` | Testa suporte a DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | Testa vazamento de EDNS Client Subnet (ECS) em um resolver |
| `privacy_resolver_audit` | Auditoria abrangente de privacidade de um resolver DNS |
| `privacy_leak_test` | Teste de vazamento DNS: determina qual(is) resolver(es) seu sistema realmente usa |

</details>

<details>
<summary><h3>:biohazard: DNS Passivo e Inteligência de Ameaças (7)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `threat_passive_dns` | Consulta dados de DNS passivo para um domínio |
| `threat_cohosting` | Analisa co-hospedagem de domínio via DNS reverso e logs CT |
| `threat_ip_to_domains` | Resolve IP para todos os domínios conhecidos via registros PTR e buscas em logs CT |
| `threat_malicious_feed` | Verifica domínio em feeds gratuitos de inteligência de ameaças (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Analisa domínios para indicadores de C2: pontuação DGA, fast-flux, TTL baixo, DNSBL |
| `threat_actor_infra` | Mapeia infraestrutura do domínio: NS, MX, IP, ASN (Team Cymru), registrar (RDAP) |
| `threat_sinkhole_check` | Verifica se um domínio resolve para operadores de sinkhole conhecidos (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Conformidade e Relatórios (5)</h3></summary>

| Ferramenta | Descrição |
|------------|-----------|
| `report_rfc_compliance` | Testa conformidade com RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | Verificações no estilo CIS DNS Benchmark: DNSSEC, autenticação de e-mail, diversidade de NS, transferência de zona, ocultação de versão |
| `report_full_audit` | Auditoria abrangente em todas as categorias com classificações de severidade |
| `report_generate` | Auditoria completa com saída em formato JSON, Markdown ou SARIF |
| `report_compare` | Compara auditoria atual com um baseline anterior para detectar desvios |

</details>

---

## Configuração

### Variáveis de Ambiente

Todas as variáveis de ambiente são **opcionais**. A funcionalidade principal (103 ferramentas) funciona inteiramente via consultas DNS locais sem nenhuma chamada de API externa.

```bash
# Opcional: Resolver DNS personalizado (padrão: resolver do sistema)
export DNS_RESOLVER=8.8.8.8

# Opcional: API SecurityTrails para dados enriquecidos de DNS passivo
export SECURITYTRAILS_API_KEY=your-key

# Opcional: API VirusTotal para enriquecimento de reputação de domínio
export VIRUSTOTAL_API_KEY=your-key

# Opcional: API Google Safe Browsing para verificação de URLs de phishing/malware
export SAFEBROWSING_API_KEY=your-key
```

| Variável | Obrigatória | O que habilita |
|----------|-------------|----------------|
| `DNS_RESOLVER` | Não | Sobrescreve o resolver DNS do sistema para todas as consultas |
| `SECURITYTRAILS_API_KEY` | Não | Dados enriquecidos de DNS passivo e inteligência de domínio |
| `VIRUSTOTAL_API_KEY` | Não | Pontuação de reputação de domínio via VirusTotal |
| `SAFEBROWSING_API_KEY` | Não | Verificações do Google Safe Browsing para domínios de phishing/malware |

**Sem nenhuma chave de API**, todas as 103 ferramentas funcionam usando consultas DNS locais, resolvers DNS públicos, RDAP, crt.sh (Transparência de Certificados) e blocklists baseadas em DNS. As chaves de API adicionam apenas enriquecimento opcional de serviços terceiros de inteligência de ameaças.

---

## Uso via CLI

```bash
# Mostrar ajuda
npx dns-security-mcp --help

# Listar todas as 103 ferramentas com descrições
npx dns-security-mcp --list

# Executar qualquer ferramenta diretamente pela linha de comando
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Usando Bun (inicialização mais rápida)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Com resolver DNS personalizado
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Arquitetura

```
src/
  index.ts                # Ponto de entrada CLI (--help, --list, --tool, servidor stdio)
  protocol/
    mcp-server.ts         # Configuração do servidor MCP (transporte stdio)
    tools.ts              # Registro de ferramentas — todas as 103 ferramentas montadas aqui
  types/
    index.ts              # Tipos compartilhados (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Cliente DNS compartilhado (UDP/TCP, dns-packet)
    rate-limiter.ts       # Rate limiter por provedor
    cache.ts              # Cache TTL para respostas DNS
  dns/                    # Ferramentas de Reconhecimento DNS (12)
  dnssec/                 # Ferramentas de Validação DNSSEC (8)
  email/                  # Ferramentas de Segurança de E-mail (9)
  hijack/                 # Ferramentas de Sequestro e Takeover (9)
  tunnel/                 # Ferramentas de Detecção de Tunelamento DNS (7)
  ct/                     # Ferramentas de Transparência de Certificados (7)
  domain/                 # Ferramentas de Inteligência de Domínio (10)
  typo/                   # Ferramentas de Typosquatting e Proteção de Marca (8)
  blocklist/              # Ferramentas de Blocklist e Reputação (6)
  infra/                  # Ferramentas de Segurança de Infraestrutura (9)
  privacy/                # Ferramentas de Privacidade DNS (6)
  threat/                 # Ferramentas de DNS Passivo e Inteligência de Ameaças (7)
  report/                 # Ferramentas de Conformidade e Relatórios (5)
  data/                   # Dados estáticos (seletores DKIM, listas DNSBL, assinaturas de ferramentas)
```

**Decisões de design:**

- **3 dependências, nada mais** &mdash; `@modelcontextprotocol/sdk` para o protocolo MCP, `zod` para validação de entrada, `dns-packet` para criação de pacotes DNS brutos. Nenhuma árvore de dependências inchada. Nenhum módulo nativo. Nenhuma binding C.
- **100% local no núcleo** &mdash; Cada ferramenta funciona via consultas DNS diretas usando sockets `dgram` (UDP) e `net` (TCP) com `dns-packet` para codificação/decodificação no formato wire. Nenhuma chamada de API externa necessária para qualquer funcionalidade principal.
- **13 provedores, 1 servidor** &mdash; Cada categoria de segurança é um módulo independente. O agente de IA escolhe quais ferramentas usar com base no contexto da investigação.
- **Acesso DNS bruto** &mdash; Diferente de ferramentas construídas sobre `dns.resolve()`, o dns-security-mcp cria pacotes DNS brutos. Isso permite consultas de registros DNSSEC (DS, DNSKEY, RRSIG, NSEC), consultas da classe CHAOS (version.bind), consultas não recursivas (cache snooping), tentativas AXFR (transferência de zona) e opções EDNS &mdash; nenhuma das quais é possível com o módulo DNS integrado do Node.
- **Cache TTL** &mdash; Respostas DNS são cacheadas respeitando os valores TTL dos registros. Consultas a logs CT cacheadas por 15 minutos. Respostas RDAP cacheadas por 10 minutos. Previne consultas redundantes durante fluxos de trabalho com múltiplas ferramentas.
- **Degradação graciosa** &mdash; Chaves de API ausentes nunca derrubam o servidor. Ferramentas de enriquecimento opcionais retornam mensagens claras: "Defina SECURITYTRAILS_API_KEY para dados enriquecidos de DNS passivo."
- **Múltiplos formatos de saída** &mdash; Relatórios podem ser gerados como JSON (legível por máquina), Markdown (legível por humanos) ou SARIF (integração com IDE/CI).

---

## Parte do MCP Security Suite

| Projeto | Domínio | Ferramentas |
|---|---|---|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Testes de segurança baseados em navegador | 39 ferramentas |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Segurança em nuvem (AWS/Azure/GCP) | 38 ferramentas |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | Postura de segurança do GitHub | 39 ferramentas |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Inteligência de vulnerabilidades | 23 ferramentas |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT e reconhecimento | 37 ferramentas |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Dark web e inteligência de ameaças | 66 ferramentas |
| **dns-security-mcp** | **Inteligência de segurança DNS** | **103 ferramentas** |

---

## Contribuindo

Contribuições são bem-vindas. Consulte [CONTRIBUTING.md](../CONTRIBUTING.md) para diretrizes.

---

<p align="center">
<b>Apenas para testes e avaliações de segurança autorizados.</b><br>
Sempre certifique-se de ter autorização adequada antes de realizar testes de segurança DNS em qualquer alvo.
</p>

<p align="center">
  <a href="../LICENSE">Licença MIT</a> &bull; Criado por <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

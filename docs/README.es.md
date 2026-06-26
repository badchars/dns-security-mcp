<p align="center">
  <a href="../README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <strong>Español</strong> |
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

<h3 align="center">El kit de herramientas de seguridad DNS más completo para agentes de IA.</h3>

<p align="center">
  Validación DNSSEC, detección de toma de subdominios, análisis de túneles DNS, typosquatting, auditoría de seguridad de correo electrónico, monitoreo de transparencia de certificados, comprobación de listas de bloqueo, fortalecimiento de infraestructura &mdash; unificados en un único servidor MCP.<br>
  <b>103 herramientas. 13 categorías. 3 dependencias. 100% local.</b> No se requieren llamadas a APIs externas para la funcionalidad principal.
</p>

<br>

<p align="center">
  <a href="#el-problema">El Problema</a> &bull;
  <a href="#en-qué-se-diferencia">En Qué Se Diferencia</a> &bull;
  <a href="#inicio-rápido">Inicio Rápido</a> &bull;
  <a href="#qué-puede-hacer-la-ia">Qué Puede Hacer la IA</a> &bull;
  <a href="#referencia-de-herramientas-103-herramientas">Herramientas (103)</a> &bull;
  <a href="#configuración">Configuración</a> &bull;
  <a href="#uso-por-línea-de-comandos">Uso por CLI</a> &bull;
  <a href="#arquitectura">Arquitectura</a> &bull;
  <a href="../CONTRIBUTING.md">Contribuir</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Licencia"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 Herramientas">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 Dependencias">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="Claves API Opcionales">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="demo de dns-security-mcp" width="800">
</p>

---

## El Problema

El DNS es la base de todo servicio de internet, y es la superficie de ataque más ignorada. DNSSEC mal configurado, registros CNAME colgantes, SPF/DKIM/DMARC ausentes, túneles DNS, dominios de typosquatting, certificados por expirar, resolvedores abiertos &mdash; los vectores de ataque están en todas partes, pero las herramientas para detectarlos están fragmentadas en docenas de utilidades especializadas, cada una con su propia sintaxis, su propio formato de salida y su propia curva de aprendizaje.

```
Flujo de trabajo tradicional de seguridad DNS:
  verificar registros DNS           ->  dig / nslookup (análisis manual)
  validar DNSSEC                    ->  interfaz web de dnsviz.net + CLI delv
  auditar seguridad de correo       ->  mxtoolbox.com + dmarcian.com (2 interfaces web)
  detectar toma de subdominios      ->  subjack / nuclei + revisión manual de CNAME
  encontrar túneles DNS             ->  pcap de Wireshark + scripts personalizados
  monitorear certificados           ->  interfaz web de crt.sh + certspotter
  verificar typosquatting           ->  CLI dnstwist + revisión manual
  escanear listas de bloqueo        ->  multirbl.valli.org + consulta a Spamhaus
  probar infraestructura            ->  múltiples herramientas CLI + verificadores web
  generar informe de cumplimiento   ->  copiar y pegar todo en un documento
  ─────────────────────────────────
  Total: 8+ herramientas, 5+ interfaces web, horas de correlación manual
```

**dns-security-mcp** le da a tu agente de IA 103 herramientas en 13 categorías a través del [Model Context Protocol](https://modelcontextprotocol.io). El agente realiza reconocimiento DNS, valida cadenas DNSSEC, audita la autenticación de correo electrónico, detecta riesgos de secuestro, identifica túneles, monitorea certificados, detecta typosquatting, verifica listas de bloqueo, fortalece la infraestructura y genera informes de cumplimiento &mdash; todo en una sola conversación, todo desde consultas DNS locales.

```
Con dns-security-mcp:
  Tú: "Ejecuta una auditoría de seguridad completa en example.com"

  Agente: -> dns_lookup: 14 tipos de registro resueltos, 3 servidores de nombres encontrados
          -> dnssec_full_audit: DNSSEC firmado, cadena válida, RRSIG expira en 12 días
          -> email_full_audit: SPF presente (estricto), DKIM encontrado (3 selectores),
             DMARC p=reject — excelente seguridad de correo
          -> hijack_subdomain_takeover: 2 CNAMEs colgantes detectados (staging, old-api)
          -> ct_unauthorized_detect: 1 certificado de CA no autorizada encontrado
          -> bl_domain_score: Puntuación de riesgo 15/100 — limpio
          -> infra_ns_diversity: 4 NS en 3 ASNs — buena diversidad
          -> report_generate: Informe SARIF completo generado

          "example.com tiene una postura sólida de seguridad DNS y de correo.
           Dos hallazgos críticos: staging.example.com y old-api.example.com
           tienen registros CNAME colgantes apuntando a servicios desmantelados —
           riesgo inmediato de toma de subdominios. Se encontró un certificado de una
           CA no autorizada (Let's Debug) en los registros CT. El RRSIG de DNSSEC
           expira en 12 días — programe la rotación de claves."
```

---

## En Qué Se Diferencia

La mayoría de las herramientas DNS te dan registros en bruto. dns-security-mcp le da a tu agente de IA la capacidad de **razonar sobre toda la superficie de ataque DNS simultáneamente**.

<table>
<thead>
<tr>
<th></th>
<th>Enfoque Tradicional</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Interfaz</b></td>
<td>8+ herramientas CLI, 5+ interfaces web, análisis manual</td>
<td>MCP &mdash; el agente de IA llama herramientas de forma conversacional</td>
</tr>
<tr>
<td><b>Cobertura</b></td>
<td>Una categoría a la vez</td>
<td>13 categorías, 103 herramientas consultadas en paralelo</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.net para visualización, delv para validación</td>
<td>El agente valida la cadena de confianza completa, verifica DS/DNSKEY/RRSIG/NSEC, audita algoritmos, detecta rotación de claves</td>
</tr>
<tr>
<td><b>Seguridad de correo</b></td>
<td>mxtoolbox + dmarcian + verificaciones manuales</td>
<td>El agente verifica SPF + DKIM (12 selectores) + DMARC + BIMI + MTA-STS + DANE + PTR + puntuación de suplantabilidad</td>
</tr>
<tr>
<td><b>Secuestro</b></td>
<td>subjack para CNAMEs, revisión manual de NS/MX</td>
<td>El agente verifica CNAME + NS + MX colgantes, cadena de delegación, DNS rebinding, seguridad del registrador, impacto BGP</td>
</tr>
<tr>
<td><b>Túneles</b></td>
<td>Wireshark + scripts personalizados</td>
<td>El agente ejecuta análisis de entropía, verificación de longitud, detección de payload TXT, firmas de herramientas (iodine, dnscat2, Cobalt Strike), análisis de temporización de canales encubiertos</td>
</tr>
<tr>
<td><b>Claves API</b></td>
<td>Varias, frecuentemente requeridas</td>
<td>Núcleo 100% local &mdash; claves API opcionales solo para enriquecimiento</td>
</tr>
<tr>
<td><b>Dependencias</b></td>
<td>Docenas de herramientas por instalar</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 dependencias, cero configuración</td>
</tr>
<tr>
<td><b>Salida</b></td>
<td>Texto en bruto, correlación manual</td>
<td>Informes en JSON, Markdown o SARIF &mdash; la IA correlaciona hallazgos automáticamente</td>
</tr>
</tbody>
</table>

---

## Inicio Rápido

### Opción 1: npx (sin instalación)

```bash
npx dns-security-mcp
```

Las 103 herramientas funcionan inmediatamente. No se requieren claves API para la funcionalidad principal &mdash; todo se ejecuta mediante consultas DNS locales.

### Opción 2: bunx (más rápido)

```bash
bunx dns-security-mcp
```

### Opción 3: Clonar

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Conectar a tu agente de IA

<details open>
<summary><b>Claude Code</b></summary>

```bash
# Con npx
claude mcp add dns-security-mcp -- npx dns-security-mcp

# Con clon local
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

Agregar a `~/Library/Application Support/Claude/claude_desktop_config.json`:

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
<summary><b>Cursor / Windsurf / otros clientes MCP</b></summary>

Mismo formato de configuración JSON. Apunta el comando a `npx dns-security-mcp` o a la ruta de tu instalación local.

</details>

### Comenzar a consultar

```
Tú: "Verifica si example.com tiene algún problema de seguridad DNS"
```

Eso es todo. El agente ejecuta reconocimiento, valida DNSSEC, verifica la seguridad del correo, escanea riesgos de secuestro y más &mdash; automáticamente.

---

## Qué Puede Hacer la IA

### Auditoría de Seguridad Completa

```
Tú: "Ejecuta una auditoría de seguridad DNS completa en target.com"

Agente: -> report_full_audit {domain: "target.com"}
        -> "Auditoría completa de seguridad DNS para target.com:
           CRÍTICO: 2 CNAMEs colgantes (riesgo de toma de subdominios)
           ALTO: DNSSEC no habilitado — vulnerable a envenenamiento de caché
           ALTO: La política DMARC es 'none' — posible suplantación de correo
           MEDIO: MTA-STS no configurado
           BAJO: 2 servidores NS en la misma subred /24
           Puntuación: 42/100 — se necesitan mejoras significativas.
           Informe SARIF completo generado con 8 hallazgos."
```

### Evaluación de Suplantación de Correo

```
Tú: "¿Alguien puede suplantar correos de nuestro dominio bigcorp.com?"

Agente: -> email_spoofability_score {domain: "bigcorp.com"}
        -> email_check_spf {domain: "bigcorp.com"}
        -> email_check_dmarc {domain: "bigcorp.com"}
        -> email_check_dkim {domain: "bigcorp.com"}
        -> "Puntuación de suplantabilidad: 72/100 (RIESGO ALTO)
           SPF: Presente pero usa ~all (softfail) en lugar de -all
           DKIM: Solo se encontró 1 selector (google), faltan otros
           DMARC: La política es p=none sin informes rua
           Recomendación: Cambiar SPF a -all, establecer DMARC p=reject,
           agregar DKIM para todos los servicios de envío."
```

### Búsqueda de Toma de Subdominios

```
Tú: "Verifica todos los subdominios de startup.io en busca de riesgo de toma"

Agente: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
        -> hijack_dangling_cname {domain: "startup.io"}
        -> hijack_dangling_ns {domain: "startup.io"}
        -> hijack_dangling_mx {domain: "startup.io"}
        -> "Se encontraron 4 subdominios en riesgo:
           CRÍTICO: docs.startup.io -> CNAME a ReadTheDocs (no reclamado)
           CRÍTICO: staging.startup.io -> CNAME a Heroku (app eliminada)
           ALTO: old-blog.startup.io -> CNAME a Ghost.io (expirado)
           MEDIO: mail2.startup.io -> MX apunta a servidor desmantelado
           Los 4 pueden ser reclamados por un atacante. Acción inmediata requerida."
```

### Detección de Túneles DNS

```
Tú: "Analiza estas consultas DNS en busca de túneles: [lista de consultas sospechosas]"

Agente: -> tunnel_full_scan {queries: [...], timestamps: [...]}
        -> "Probabilidad de túnel: 94/100 (MUY ALTA)
           Entropía: 4.8 bits/carácter promedio (lo normal es <3.5)
           Longitud de consulta: promedio de 180+ caracteres (lo normal es <50)
           Firma de herramienta: Coincide con patrón de codificación de iodine
           Canal encubierto: Beaconing detectado a intervalos de 30s
           Payloads TXT: Datos codificados en Base64 en las respuestas
           Veredicto: Túnel DNS activo, probablemente C2 basado en iodine."
```

### Detección de Typosquatting

```
Tú: "Encuentra dominios de typosquatting dirigidos a mybank.com"

Agente: -> typo_full_scan {domain: "mybank.com", check_registered: true}
        -> "Se generaron 847 variantes de typosquat con 7 técnicas.
           42 están registradas y resolviendo:
           - myb4nk.com (homoglifo) -> resuelve a 185.x.x.x (sospechoso)
           - mybank.co (variación de TLD) -> página estacionada
           - my-bank.com (combosquat) -> página de phishing detectada
           - mybanк.com (IDN/Cirílico 'к') -> redirige a recolector de credenciales
           ALTO RIESGO: 4 dominios sirviendo activamente contenido de phishing.
           Se recomienda solicitar la eliminación de mybanк.com y my-bank.com."
```

### Monitoreo de Transparencia de Certificados

```
Tú: "Monitorea los certificados emitidos para nuestro dominio en los últimos 7 días"

Agente: -> ct_monitor {domain: "company.com", days: 7}
        -> ct_unauthorized_detect {domain: "company.com"}
        -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
        -> "Actividad de certificados para company.com (últimos 7 días):
           3 nuevos certificados emitidos:
           - *.company.com por Let's Encrypt (esperado)
           - api.company.com por DigiCert (esperado)
           - company.com por GoGetSSL (NO AUTORIZADO — no está en CAA)
           Por expirar pronto: 2 certificados expiran en los próximos 30 días.
           Acción: Investigar el certificado de GoGetSSL — tu registro CAA
           solo permite Let's Encrypt y DigiCert."
```

---

## Referencia de Herramientas (103 herramientas)

### Resumen por Categoría

| Categoría | Herramientas | Descripción |
|-----------|-------------|-------------|
| :mag: [Reconocimiento DNS](#-reconocimiento-dns-12) | 12 | Consulta de registros, transferencia de zona, espionaje de caché, recorrido NSEC, propagación, split-horizon |
| :shield: [Validación DNSSEC](#-validación-dnssec-8) | 8 | Cadena de confianza, verificaciones DS/DNSKEY/RRSIG/NSEC, auditoría de algoritmos, rotación de claves |
| :email: [Seguridad de Correo](#-seguridad-de-correo-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, puntuación de suplantabilidad |
| :warning: [Secuestro y Toma](#-secuestro-y-toma-9) | 9 | CNAME/NS/MX colgantes, cadena de delegación, DNS rebinding, seguridad del registrador, impacto BGP |
| :hole: [Detección de Túneles DNS](#-detección-de-túneles-dns-7) | 7 | Análisis de entropía, verificación de longitud, payloads TXT, firmas de herramientas, canales encubiertos |
| :lock: [Transparencia de Certificados](#-transparencia-de-certificados-7) | 7 | Búsqueda en registros CT, auditoría de wildcards, detección de CA no autorizada, monitoreo de expiración |
| :globe_with_meridians: [Inteligencia de Dominios](#-inteligencia-de-dominios-10) | 10 | WHOIS/RDAP, antigüedad del dominio, historial, detección de DGA, reputación, información de hosting |
| :dart: [Typosquatting y Protección de Marca](#-typosquatting-y-protección-de-marca-8) | 8 | Homoglifo, bitsquat, variación de TLD, combosquat, soundsquat, homógrafo IDN, proximidad de teclado |
| :no_entry: [Listas de Bloqueo y Reputación](#-listas-de-bloqueo-y-reputación-6) | 6 | DNSBL/RBL, SURBL, listas de phishing, listas de malware, detección de fast-flux, puntuación de riesgo |
| :gear: [Seguridad de Infraestructura](#-seguridad-de-infraestructura-9) | 9 | Resolvedor abierto, amplificación, limitación de tasa, CVE de software, EDNS, fallback TCP, cookies DNS |
| :detective: [Privacidad DNS](#-privacidad-dns-6) | 6 | Pruebas de DoH, DoT, DoQ, detección de fuga ECS, auditoría de resolvedor, prueba de fuga DNS |
| :biohazard: [DNS Pasivo e Inteligencia de Amenazas](#-dns-pasivo-e-inteligencia-de-amenazas-7) | 7 | DNS pasivo, co-hosting, IP a dominios, feeds maliciosos, detección de C2, verificación de sinkhole |
| :page_facing_up: [Cumplimiento e Informes](#-cumplimiento-e-informes-5) | 5 | Cumplimiento RFC, benchmarks CIS, auditoría completa, informes SARIF/Markdown/JSON, comparación de línea base |

---

<details open>
<summary><h3>:mag: Reconocimiento DNS (12)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `dns_lookup` | Resuelve todos los tipos de registro DNS para un dominio en paralelo |
| `dns_reverse` | Realiza búsqueda PTR (DNS inverso) con validación de rDNS confirmado hacia adelante (FCrDNS) |
| `dns_zone_transfer` | Intenta AXFR (transferencia completa de zona) contra el servidor de nombres de un dominio vía TCP |
| `dns_subdomain_enum` | Enumera subdominios usando búsquedas pasivas en registros CT (Transparencia de Certificados) vía crt.sh |
| `dns_cache_snoop` | Realiza espionaje de caché DNS enviando consulta no recursiva (RD=0) a un servidor de nombres |
| `dns_nsec_walk` | Intenta recorrido de zona DNSSEC NSEC para enumerar nombres de dominio en una zona firmada |
| `dns_wildcard_detect` | Detecta configuraciones DNS wildcard resolviendo subdominios aleatorios inexistentes |
| `dns_server_fingerprint` | Identifica un servidor DNS consultando registros TXT de clase CHAOS (version.bind) |
| `dns_recursive_check` | Prueba si un servidor de nombres es un resolvedor recursivo abierto (RD=1 para dominio externo) |
| `dns_propagation` | Verifica la propagación DNS consultando más de 20 resolvedores públicos distribuidos globalmente |
| `dns_split_horizon` | Detecta DNS split-horizon (split-brain) comparando respuestas de resolvedores internos vs externos |
| `dns_ttl_analysis` | Analiza valores TTL de DNS en todos los tipos de registro para un dominio |

</details>

<details>
<summary><h3>:shield: Validación DNSSEC (8)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `dnssec_validate` | Validación completa de cadena de confianza DNSSEC desde la raíz al TLD al dominio |
| `dnssec_check_ds` | Verifica registros DS (Delegation Signer) para un dominio |
| `dnssec_check_dnskey` | Lista todos los registros DNSKEY para un dominio |
| `dnssec_check_rrsig` | Verifica registros RRSIG (Resource Record Signature) y su expiración |
| `dnssec_check_nsec` | Verifica registros NSEC/NSEC3 para un dominio |
| `dnssec_algorithm_audit` | Inventaría todos los algoritmos DNSSEC usados en registros DS, DNSKEY y RRSIG |
| `dnssec_key_rollover` | Verifica indicadores de rotación de claves DNSSEC |
| `dnssec_full_audit` | Auditoría DNSSEC completa: las 7 verificaciones combinadas con informe unificado |

</details>

<details>
<summary><h3>:email: Seguridad de Correo (9)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `email_check_spf` | Verifica registro SPF (Sender Policy Framework) con análisis de mecanismos |
| `email_check_dkim` | Verifica registros DKIM probando selectores comunes (google, selector1, dkim, etc.) |
| `email_check_dmarc` | Verifica registro DMARC con análisis de política y configuración de informes |
| `email_check_bimi` | Verifica registro BIMI (Brand Indicators for Message Identification) |
| `email_check_mta_sts` | Verifica configuración MTA-STS (Mail Transfer Agent Strict Transport Security) |
| `email_check_dane` | Verifica registros DANE/TLSA para los hosts MX de un dominio |
| `email_check_ptr` | Verifica PTR y FCrDNS (DNS inverso confirmado hacia adelante) para hosts MX |
| `email_spoofability_score` | Calcula puntuación de suplantabilidad de correo (0-100) basada en SPF, DKIM, DMARC |
| `email_full_audit` | Auditoría completa de seguridad de correo electrónico en todos los protocolos |

</details>

<details>
<summary><h3>:warning: Secuestro y Toma (9)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `hijack_dangling_cname` | Detecta registros CNAME colgantes que podrían permitir la toma de subdominios |
| `hijack_dangling_ns` | Detecta registros NS colgantes que podrían permitir la toma completa del dominio |
| `hijack_dangling_mx` | Detecta registros MX colgantes que podrían permitir el secuestro de correo |
| `hijack_ns_delegation` | Recorre la cadena de delegación DNS y verifica la consistencia |
| `hijack_dns_rebinding` | Detecta candidatos a DNS rebinding mediante cambios de IP combinados con TTL bajo |
| `hijack_registrar_security` | Verifica la postura de seguridad del registrador del dominio vía RDAP |
| `hijack_change_monitor` | Monitorea cambios en registros DNS comparándolos contra una línea base almacenada |
| `hijack_subdomain_takeover` | Escaneo completo de toma de subdominios usando registros CT y resolución de CNAME |
| `hijack_bgp_impact` | Evalúa el impacto a nivel BGP del secuestro de dominio vía consulta ASN de Team Cymru |

</details>

<details>
<summary><h3>:hole: Detección de Túneles DNS (7)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `tunnel_entropy_analysis` | Calcula la entropía de Shannon por etiqueta de subdominio para detectar túneles |
| `tunnel_query_length` | Mide longitudes de etiqueta de subdominio y consulta total para detección de anomalías |
| `tunnel_txt_payload` | Detecta payloads codificados en registros TXT: base64, hex, marcadores binarios |
| `tunnel_record_anomaly` | Analiza consultas en busca de patrones de abuso de tipos de registro usados en túneles |
| `tunnel_tool_signatures` | Compara patrones contra herramientas conocidas: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Detecta canales encubiertos mediante análisis de temporización de beaconing y análisis de patrones de etiquetas |
| `tunnel_full_scan` | Las 6 verificaciones de túnel combinadas con puntuación de probabilidad general (0-100) |

</details>

<details>
<summary><h3>:lock: Transparencia de Certificados (7)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `ct_search` | Busca en registros CT vía crt.sh certificados emitidos para un dominio |
| `ct_wildcard_audit` | Audita registros CT en busca de certificados wildcard |
| `ct_unauthorized_detect` | Detecta certificados no autorizados cruzando registros CT con registros CAA |
| `ct_monitor` | Monitorea registros CT en busca de certificados emitidos recientemente en N días |
| `ct_check_caa` | Verifica registros DNS CAA (Certification Authority Authorization) |
| `ct_cert_inventory` | Construye un inventario completo de certificados desde registros CT |
| `ct_expiry_monitor` | Encuentra certificados que expiran en los próximos N días |

</details>

<details>
<summary><h3>:globe_with_meridians: Inteligencia de Dominios (10)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `domain_whois` | Consulta RDAP para información WHOIS del dominio |
| `domain_age` | Determina la antigüedad del dominio vía fecha de creación en RDAP |
| `domain_history` | Recupera el historial de eventos del dominio desde RDAP |
| `domain_expiry_risk` | Evalúa el riesgo de expiración del dominio vía RDAP |
| `domain_parked_detect` | Detecta si un dominio es una página estacionada/en venta |
| `domain_dga_detect` | Analiza dominios en busca de características de DGA (Algoritmo de Generación de Dominios) |
| `domain_newly_registered` | Busca en registros CT certificados emitidos recientemente para descubrir nuevos dominios |
| `domain_reputation` | Verificación de reputación de dominio desde múltiples fuentes |
| `domain_hosting_info` | Obtiene detalles de infraestructura de hosting para un dominio |
| `domain_related` | Encuentra dominios relacionados a través de NS, MX, IP compartidos y co-ocurrencia en CT |

</details>

<details>
<summary><h3>:dart: Typosquatting y Protección de Marca (8)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `typo_homoglyph` | Genera variantes de dominio visualmente similares (o/0, l/1, rn/m, similares en Cirílico) |
| `typo_bitsquat` | Genera todas las variantes de inversión de un solo bit para cada carácter del dominio |
| `typo_tld_variation` | Prueba confusiones comunes de TLD (.com/.co/.cm/.om/.net, etc.) |
| `typo_combosquat` | Genera combinaciones de marca+palabra clave (login-, secure-, my-, -app, etc.) |
| `typo_soundsquat` | Genera variantes fonéticamente similares usando sustituciones de sonido |
| `typo_idn_homograph` | Genera variantes de homógrafo IDN usando caracteres Cirílicos, Griegos y Armenios |
| `typo_keyboard_proximity` | Genera errores de proximidad de teclado QWERTY: teclas adyacentes, omisiones, duplicaciones, intercambios |
| `typo_full_scan` | Las 7 técnicas de typosquatting combinadas con verificación opcional de registro |

</details>

<details>
<summary><h3>:no_entry: Listas de Bloqueo y Reputación (6)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `bl_check_dnsbl` | Verifica una IP contra múltiples listas de bloqueo basadas en DNS (DNSBL/RBL) |
| `bl_check_surbl` | Verifica un dominio contra listas de bloqueo basadas en dominio (SURBL, Spamhaus DBL, URIBL) |
| `bl_check_phishing` | Verifica dominio en busca de indicadores de phishing vía listas de bloqueo y antigüedad del dominio |
| `bl_check_malware` | Verifica dominio contra listas de bloqueo específicas de malware (abuse.ch, etc.) |
| `bl_fast_flux_detect` | Detecta comportamiento DNS fast-flux mediante múltiples resoluciones cronometradas |
| `bl_domain_score` | Puntuación agregada de riesgo de dominio (0-100) desde DNSBL, antigüedad, DNSSEC, SPF/DMARC |

</details>

<details>
<summary><h3>:gear: Seguridad de Infraestructura (9)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `infra_open_resolver` | Prueba si un servidor de nombres es un resolvedor abierto que acepta consultas recursivas externas |
| `infra_amplification` | Mide el factor de amplificación DNS de un servidor de nombres |
| `infra_rate_limiting` | Prueba la Limitación de Tasa de Respuesta (RRL) en un servidor de nombres |
| `infra_software_cve` | Identifica software de servidor DNS vía CHAOS version.bind |
| `infra_edns_compliance` | Prueba el cumplimiento de EDNS0 de un servidor de nombres |
| `infra_tcp_fallback` | Prueba el soporte de fallback TCP para respuestas grandes |
| `infra_dns_cookie` | Prueba el soporte de DNS Cookie (RFC 7873) |
| `infra_axfr_protection` | Prueba la protección contra transferencia de zona (AXFR) |
| `infra_ns_diversity` | Analiza la diversidad de servidores de nombres (cantidad, distribución de ASN, subredes /24) |

</details>

<details>
<summary><h3>:detective: Privacidad DNS (6)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `privacy_doh_test` | Prueba la conectividad y respuesta del endpoint DNS-over-HTTPS (DoH) |
| `privacy_dot_test` | Prueba la conectividad y seguridad del endpoint DNS-over-TLS (DoT) |
| `privacy_doq_test` | Prueba el soporte de DNS-over-QUIC (DoQ) |
| `privacy_ecs_leak` | Prueba la fuga de EDNS Client Subnet (ECS) en un resolvedor |
| `privacy_resolver_audit` | Auditoría completa de privacidad de un resolvedor DNS |
| `privacy_leak_test` | Prueba de fuga DNS: determina qué resolvedor(es) usa realmente tu sistema |

</details>

<details>
<summary><h3>:biohazard: DNS Pasivo e Inteligencia de Amenazas (7)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `threat_passive_dns` | Consulta datos de DNS pasivo para un dominio |
| `threat_cohosting` | Analiza el co-hosting de dominio vía DNS inverso y registros CT |
| `threat_ip_to_domains` | Resuelve IP a todos los dominios conocidos vía registros PTR y búsquedas en registros CT |
| `threat_malicious_feed` | Verifica dominio contra feeds gratuitos de inteligencia de amenazas (Spamhaus, SURBL, URLhaus) |
| `threat_c2_detect` | Analiza dominios en busca de indicadores C2: puntuación DGA, fast-flux, TTL bajo, DNSBL |
| `threat_actor_infra` | Mapea la infraestructura del dominio: NS, MX, IP, ASN (Team Cymru), registrador (RDAP) |
| `threat_sinkhole_check` | Verifica si un dominio resuelve a operadores de sinkhole conocidos (Microsoft, Shadowserver, abuse.ch) |

</details>

<details>
<summary><h3>:page_facing_up: Cumplimiento e Informes (5)</h3></summary>

| Herramienta | Descripción |
|-------------|-------------|
| `report_rfc_compliance` | Prueba el cumplimiento con RFC 1035, 4034, 6891, 7208, 7489 |
| `report_best_practice` | Verificaciones al estilo CIS DNS Benchmark: DNSSEC, autenticación de correo, diversidad de NS, transferencia de zona, ocultamiento de versión |
| `report_full_audit` | Auditoría completa en todas las categorías con clasificaciones de severidad |
| `report_generate` | Auditoría completa con salida en formato JSON, Markdown o SARIF |
| `report_compare` | Compara la auditoría actual contra una línea base anterior para detectar desviaciones |

</details>

---

## Configuración

### Variables de Entorno

Todas las variables de entorno son **opcionales**. La funcionalidad principal (103 herramientas) funciona completamente mediante consultas DNS locales sin ninguna llamada a API externa.

```bash
# Opcional: Resolvedor DNS personalizado (por defecto: resolvedor del sistema)
export DNS_RESOLVER=8.8.8.8

# Opcional: API de SecurityTrails para datos enriquecidos de DNS pasivo
export SECURITYTRAILS_API_KEY=your-key

# Opcional: API de VirusTotal para enriquecimiento de reputación de dominio
export VIRUSTOTAL_API_KEY=your-key

# Opcional: API de Google Safe Browsing para verificaciones de URLs de phishing/malware
export SAFEBROWSING_API_KEY=your-key
```

| Variable | Requerida | Qué habilita |
|----------|-----------|--------------|
| `DNS_RESOLVER` | No | Sobrescribe el resolvedor DNS del sistema para todas las consultas |
| `SECURITYTRAILS_API_KEY` | No | Datos enriquecidos de DNS pasivo e inteligencia de dominios |
| `VIRUSTOTAL_API_KEY` | No | Puntuación de reputación de dominio vía VirusTotal |
| `SAFEBROWSING_API_KEY` | No | Verificaciones de Google Safe Browsing para dominios de phishing/malware |

**Sin ninguna clave API**, las 103 herramientas funcionan usando consultas DNS locales, resolvedores DNS públicos, RDAP, crt.sh (Transparencia de Certificados) y listas de bloqueo basadas en DNS. Las claves API solo agregan enriquecimiento opcional de servicios de inteligencia de amenazas de terceros.

---

## Uso por Línea de Comandos

```bash
# Mostrar ayuda
npx dns-security-mcp --help

# Listar las 103 herramientas con descripciones
npx dns-security-mcp --list

# Ejecutar cualquier herramienta directamente desde la línea de comandos
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Usando Bun (inicio más rápido)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Con resolvedor DNS personalizado
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Arquitectura

```
src/
  index.ts                # Punto de entrada CLI (--help, --list, --tool, servidor stdio)
  protocol/
    mcp-server.ts         # Configuración del servidor MCP (transporte stdio)
    tools.ts              # Registro de herramientas — las 103 herramientas ensambladas aquí
  types/
    index.ts              # Tipos compartidos (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Cliente DNS compartido (UDP/TCP, dns-packet)
    rate-limiter.ts       # Limitador de tasa por proveedor
    cache.ts              # Caché TTL para respuestas DNS
  dns/                    # Herramientas de Reconocimiento DNS (12)
  dnssec/                 # Herramientas de Validación DNSSEC (8)
  email/                  # Herramientas de Seguridad de Correo (9)
  hijack/                 # Herramientas de Secuestro y Toma (9)
  tunnel/                 # Herramientas de Detección de Túneles DNS (7)
  ct/                     # Herramientas de Transparencia de Certificados (7)
  domain/                 # Herramientas de Inteligencia de Dominios (10)
  typo/                   # Herramientas de Typosquatting y Protección de Marca (8)
  blocklist/              # Herramientas de Listas de Bloqueo y Reputación (6)
  infra/                  # Herramientas de Seguridad de Infraestructura (9)
  privacy/                # Herramientas de Privacidad DNS (6)
  threat/                 # Herramientas de DNS Pasivo e Inteligencia de Amenazas (7)
  report/                 # Herramientas de Cumplimiento e Informes (5)
  data/                   # Datos estáticos (selectores DKIM, listas DNSBL, firmas de herramientas)
```

**Decisiones de diseño:**

- **3 dependencias, nada más** &mdash; `@modelcontextprotocol/sdk` para el protocolo MCP, `zod` para validación de entrada, `dns-packet` para la creación de paquetes DNS en bruto. Sin árboles de dependencias inflados. Sin módulos nativos. Sin bindings de C.
- **Núcleo 100% local** &mdash; Cada herramienta funciona mediante consultas DNS directas usando sockets `dgram` (UDP) y `net` (TCP) con `dns-packet` para codificación/decodificación en formato de cable. No se requieren llamadas a API externas para ninguna funcionalidad principal.
- **13 proveedores, 1 servidor** &mdash; Cada categoría de seguridad es un módulo independiente. El agente de IA elige qué herramientas usar según el contexto de la investigación.
- **Acceso DNS en bruto** &mdash; A diferencia de herramientas construidas sobre `dns.resolve()`, dns-security-mcp crea paquetes DNS en bruto. Esto permite consultas de registros DNSSEC (DS, DNSKEY, RRSIG, NSEC), consultas de clase CHAOS (version.bind), consultas no recursivas (espionaje de caché), intentos de AXFR (transferencia de zona) y opciones EDNS &mdash; nada de lo cual es posible con el módulo DNS nativo de Node.
- **Caché TTL** &mdash; Las respuestas DNS se almacenan en caché respetando los valores TTL de los registros. Las consultas a registros CT se almacenan en caché durante 15 minutos. Las respuestas RDAP se almacenan en caché durante 10 minutos. Previene consultas redundantes durante flujos de trabajo con múltiples herramientas.
- **Degradación elegante** &mdash; Las claves API faltantes nunca hacen fallar el servidor. Las herramientas de enriquecimiento opcionales devuelven mensajes claros: "Set SECURITYTRAILS_API_KEY for enriched passive DNS data."
- **Múltiples formatos de salida** &mdash; Los informes pueden generarse como JSON (legible por máquinas), Markdown (legible por humanos) o SARIF (integración con IDE/CI).

---

## Parte del Suite de Seguridad MCP

| Proyecto | Dominio | Herramientas |
|----------|---------|-------------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Pruebas de seguridad basadas en navegador | 39 herramientas |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Seguridad en la nube (AWS/Azure/GCP) | 38 herramientas |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | Postura de seguridad de GitHub | 39 herramientas |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Inteligencia de vulnerabilidades | 23 herramientas |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT y reconocimiento | 37 herramientas |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Dark web e inteligencia de amenazas | 66 herramientas |
| **dns-security-mcp** | **Inteligencia de seguridad DNS** | **103 herramientas** |

---

## Contribuir

Las contribuciones son bienvenidas. Consulta [CONTRIBUTING.md](../CONTRIBUTING.md) para las directrices.

---

<p align="center">
<b>Solo para pruebas y evaluaciones de seguridad autorizadas.</b><br>
Siempre asegúrate de tener la autorización adecuada antes de realizar pruebas de seguridad DNS en cualquier objetivo.
</p>

<p align="center">
  <a href="../LICENSE">Licencia MIT</a> &bull; Creado por <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

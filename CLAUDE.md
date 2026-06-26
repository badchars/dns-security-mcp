# dns-security-mcp — DNS Security Intelligence MCP Server

## Overview
103-tool MCP server for DNS security intelligence: DNSSEC validation, hijacking detection, DNS tunneling analysis, typosquatting, email security (SPF/DKIM/DMARC), certificate transparency, blocklist checking, infrastructure audit, DNS privacy testing.

## Architecture
- **Runtime:** Bun 1.3.9+ (dev), Node.js (publish)
- **Dependencies:** @modelcontextprotocol/sdk, zod, dns-packet
- **Transport:** stdio only
- **Pattern:** Each category in own directory under src/, tools registered in src/protocol/tools.ts

## Key Rules
- TypeScript strict mode, English code/comments
- Node.js built-ins: `node:dns/promises`, `node:tls`, `node:https`, `node:net`, `node:dgram`, `node:crypto`
- `dns-packet` for raw DNS wire-format encoding/decoding (AXFR, DNSSEC, custom queries)
- Every tool schema field must have `.describe()`
- API keys always optional — graceful fallback when missing
- Rate limiter + TTL cache for external API calls
- Import paths use `.js` extension (ESM)
- Free APIs only: crt.sh (CT logs), RDAP (WHOIS), DNSBL via DNS, URLhaus
- Optional: SECURITYTRAILS_API_KEY, VIRUSTOTAL_API_KEY, SAFEBROWSING_API_KEY

## Categories (13)
dns (12), dnssec (8), email (9), hijack (9), tunnel (7), ct (7), domain (10), typo (8), blocklist (6), infra (9), privacy (6), threat (7), report (5)

## Commands
```bash
bun install          # Install deps
bun run dev          # Dev mode (watch)
bun run build        # Build for npm
bun run src/index.ts --help   # CLI help
bun run src/index.ts --list   # List all tools
bun run src/index.ts --tool <name> '<json>'  # Run single tool
```

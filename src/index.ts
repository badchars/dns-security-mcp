#!/usr/bin/env node

import type { ToolContext } from "./types/index.js";
import { startMcpStdio } from "./protocol/mcp-server.js";
import { allTools } from "./protocol/tools.js";

// ─── Build ToolContext from Environment ───

function buildToolContext(): ToolContext {
  return {
    config: {
      securitytrailsApiKey: process.env.SECURITYTRAILS_API_KEY,
      virustotalApiKey: process.env.VIRUSTOTAL_API_KEY,
      safebrowsingApiKey: process.env.SAFEBROWSING_API_KEY,
      customResolver: process.env.DNS_RESOLVER,
    },
  };
}

// ─── Tool Categories for --list display ───

const TOOL_CATEGORIES: { category: string; prefix: string }[] = [
  { category: "DNS Reconnaissance", prefix: "dns_" },
  { category: "DNSSEC Validation", prefix: "dnssec_" },
  { category: "Email Security", prefix: "email_" },
  { category: "Hijacking & Takeover", prefix: "hijack_" },
  { category: "DNS Tunneling Detection", prefix: "tunnel_" },
  { category: "Certificate Transparency", prefix: "ct_" },
  { category: "Domain Intelligence", prefix: "domain_" },
  { category: "Typosquatting & Brand Protection", prefix: "typo_" },
  { category: "Blocklist & Reputation", prefix: "bl_" },
  { category: "Infrastructure Security", prefix: "infra_" },
  { category: "DNS Privacy", prefix: "privacy_" },
  { category: "Passive DNS & Threat Intel", prefix: "threat_" },
  { category: "Compliance & Reporting", prefix: "report_" },
];

function categorize(toolName: string): string {
  for (const { category, prefix } of TOOL_CATEGORIES) {
    if (toolName.startsWith(prefix)) return category;
  }
  return "Other";
}

// ─── CLI: --help ───

function printHelp(): void {
  console.log(`dns-security-mcp — DNS Security Intelligence MCP Server

USAGE:
  dns-security-mcp                          Start MCP server on stdio
  dns-security-mcp --help                   Show this help message
  dns-security-mcp --list                   List all ${allTools.length} tools grouped by category
  dns-security-mcp --tool <name> '<json>'   Run a single tool with JSON args

ENVIRONMENT VARIABLES:
  SECURITYTRAILS_API_KEY    SecurityTrails API key (passive DNS, threat intel)
  VIRUSTOTAL_API_KEY        VirusTotal API key (domain reputation)
  SAFEBROWSING_API_KEY      Google Safe Browsing API key (phishing/malware check)
  DNS_RESOLVER              Custom DNS resolver IP (default: system resolver)

EXAMPLES:
  dns-security-mcp --tool dns_lookup '{"domain":"example.com"}'
  dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
  dns-security-mcp --tool email_check_spf '{"domain":"google.com"}'
  dns-security-mcp --tool hijack_dangling_cname '{"domain":"example.com"}'
  dns-security-mcp --tool ct_search '{"domain":"example.com"}'
  dns-security-mcp --tool typo_homoglyph '{"domain":"google.com"}'
  dns-security-mcp --tool bl_check_dnsbl '{"ip":"8.8.8.8"}'
  dns-security-mcp --tool infra_open_resolver '{"nameserver":"8.8.8.8"}'
  dns-security-mcp --tool report_best_practice '{"domain":"example.com"}'

CLAUDE DESKTOP (claude_desktop_config.json):
  {
    "mcpServers": {
      "dns-security": {
        "command": "npx",
        "args": ["-y", "dns-security-mcp"]
      }
    }
  }
`);
}

// ─── CLI: --list ───

function printToolList(): void {
  const grouped = new Map<string, typeof allTools>();

  for (const tool of allTools) {
    const cat = categorize(tool.name);
    if (!grouped.has(cat)) grouped.set(cat, []);
    grouped.get(cat)!.push(tool);
  }

  console.log(`\ndns-security-mcp — ${allTools.length} tools\n`);

  grouped.forEach((tools, category) => {
    console.log(`━━━ ${category} (${tools.length}) ━━━`);
    for (const tool of tools) {
      const schemaKeys = Object.keys(tool.schema);
      const params = schemaKeys.length > 0 ? `(${schemaKeys.join(", ")})` : "()";
      console.log(`  ${tool.name}${params}`);
      console.log(`    ${tool.description.split(".")[0]}.`);
    }
    console.log();
  });
}

// ─── CLI: --tool <name> '<json>' ───

async function runSingleTool(name: string, argsJson: string): Promise<void> {
  const tool = allTools.find((t) => t.name === name);
  if (!tool) {
    console.error(`Error: Unknown tool "${name}"`);
    console.error(`Run --list to see all ${allTools.length} available tools.`);
    process.exit(1);
  }

  let args: Record<string, unknown>;
  try {
    args = JSON.parse(argsJson);
  } catch {
    console.error(`Error: Invalid JSON arguments: ${argsJson}`);
    process.exit(1);
  }

  const ctx = buildToolContext();
  const result = await tool.execute(args, ctx);

  for (const item of result.content) {
    if (item.type === "text") {
      console.log(item.text);
    }
  }
}

// ─── Main ───

async function main(): Promise<void> {
  const args = process.argv.slice(2);

  if (args.includes("--help") || args.includes("-h")) {
    printHelp();
    return;
  }

  if (args.includes("--list") || args.includes("-l")) {
    printToolList();
    return;
  }

  const toolIdx = args.indexOf("--tool");
  if (toolIdx !== -1) {
    const toolName = args[toolIdx + 1];
    const toolArgs = args[toolIdx + 2] ?? "{}";
    if (!toolName) {
      console.error("Error: --tool requires a tool name");
      process.exit(1);
    }
    await runSingleTool(toolName, toolArgs);
    return;
  }

  // Default: start MCP server on stdio
  const ctx = buildToolContext();
  await startMcpStdio(ctx);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});

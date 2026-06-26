import * as dns from "node:dns/promises";
import * as dgram from "node:dgram";
import * as net from "node:net";
import * as tls from "node:tls";
import * as https from "node:https";
import * as dnsPacket from "dns-packet";
import type { DnsRecord, DnsFlags } from "../types/index.js";

// ─── Resolver Helpers ───

const DEFAULT_TIMEOUT = 5000;

export function createResolver(server?: string): dns.Resolver {
  const resolver = new dns.Resolver();
  if (server) resolver.setServers([server]);
  return resolver;
}

export async function resolveAll(
  domain: string,
  types: string[] = ["A", "AAAA", "MX", "TXT", "NS", "SOA", "CNAME", "SRV", "CAA"],
  server?: string,
): Promise<DnsRecord[]> {
  const resolver = createResolver(server);
  const records: DnsRecord[] = [];

  const tasks = types.map(async (type) => {
    try {
      switch (type.toUpperCase()) {
        case "A": {
          const res = await resolver.resolve4(domain, { ttl: true });
          for (const r of res) records.push({ name: domain, type: "A", ttl: r.ttl, data: r.address });
          break;
        }
        case "AAAA": {
          const res = await resolver.resolve6(domain, { ttl: true });
          for (const r of res) records.push({ name: domain, type: "AAAA", ttl: r.ttl, data: r.address });
          break;
        }
        case "MX": {
          const res = await resolver.resolveMx(domain);
          for (const r of res) records.push({ name: domain, type: "MX", ttl: 0, data: `${r.priority} ${r.exchange}` });
          break;
        }
        case "TXT": {
          const res = await resolver.resolveTxt(domain);
          for (const r of res) records.push({ name: domain, type: "TXT", ttl: 0, data: r.join("") });
          break;
        }
        case "NS": {
          const res = await resolver.resolveNs(domain);
          for (const r of res) records.push({ name: domain, type: "NS", ttl: 0, data: r });
          break;
        }
        case "SOA": {
          const r = await resolver.resolveSoa(domain);
          records.push({ name: domain, type: "SOA", ttl: 0, data: `${r.nsname} ${r.hostmaster} ${r.serial} ${r.refresh} ${r.retry} ${r.expire} ${r.minttl}` });
          break;
        }
        case "CNAME": {
          const res = await resolver.resolveCname(domain);
          for (const r of res) records.push({ name: domain, type: "CNAME", ttl: 0, data: r });
          break;
        }
        case "SRV": {
          const res = await resolver.resolveSrv(domain);
          for (const r of res) records.push({ name: domain, type: "SRV", ttl: 0, data: `${r.priority} ${r.weight} ${r.port} ${r.name}` });
          break;
        }
        case "CAA": {
          const res = await resolver.resolveCaa(domain);
          for (const r of res) records.push({ name: domain, type: "CAA", ttl: 0, data: `${r.critical ? "128" : "0"} ${r.contactemail ?? r.contactphone ?? r.issue ?? r.issuewild ?? r.iodef ?? ""}` });
          break;
        }
        case "PTR": {
          const res = await resolver.resolvePtr(domain);
          for (const r of res) records.push({ name: domain, type: "PTR", ttl: 0, data: r });
          break;
        }
        case "NAPTR": {
          const res = await resolver.resolveNaptr(domain);
          for (const r of res) records.push({ name: domain, type: "NAPTR", ttl: 0, data: `${r.order} ${r.preference} "${r.flags}" "${r.service}" "${r.regexp}" ${r.replacement}` });
          break;
        }
      }
    } catch {
      // Record type not found — skip
    }
  });

  await Promise.allSettled(tasks);
  return records;
}

// ─── Raw DNS Queries via dns-packet + UDP ───

export async function queryRaw(
  domain: string,
  type: string,
  server: string,
  port = 53,
  opts?: { rd?: boolean; cd?: boolean; dnssec?: boolean },
): Promise<{ answers: dnsPacket.Answer[]; authorities: dnsPacket.Answer[]; additionals: dnsPacket.Answer[]; flags: DnsFlags; rcode: string }> {
  const rd = opts?.rd ?? true;
  const cd = opts?.cd ?? false;

  const question: dnsPacket.Question = {
    type: type as any,
    name: domain,
    class: "IN",
  };

  const additionals: dnsPacket.Answer[] = [];
  if (opts?.dnssec) {
    additionals.push({
      type: "OPT",
      name: ".",
      udpPayloadSize: 4096,
      flags: dnsPacket.DNSSEC_OK,
      options: [],
    } as any);
  }

  const buf = dnsPacket.encode({
    type: "query",
    id: Math.floor(Math.random() * 65535),
    flags: (rd ? dnsPacket.RECURSION_DESIRED : 0) | (cd ? dnsPacket.CHECKING_DISABLED : 0),
    questions: [question],
    additionals: additionals.length > 0 ? (additionals as any) : undefined,
  });

  return new Promise((resolve, reject) => {
    const socket = dgram.createSocket("udp4");
    const timer = setTimeout(() => {
      socket.close();
      reject(new Error(`DNS query timeout: ${domain} ${type} @${server}`));
    }, DEFAULT_TIMEOUT);

    socket.on("message", (msg) => {
      clearTimeout(timer);
      socket.close();
      try {
        const res = dnsPacket.decode(msg);
        resolve({
          answers: (res.answers ?? []) as dnsPacket.Answer[],
          authorities: (res.authorities ?? []) as dnsPacket.Answer[],
          additionals: (res.additionals ?? []) as dnsPacket.Answer[],
          rcode: rcodeToString(res.rcode ?? "NOERROR"),
          flags: {
            authoritative: !!(res.flags! & dnsPacket.AUTHORITATIVE_ANSWER),
            truncated: !!(res.flags! & dnsPacket.TRUNCATED_RESPONSE),
            recursionDesired: !!(res.flags! & dnsPacket.RECURSION_DESIRED),
            recursionAvailable: !!(res.flags! & dnsPacket.RECURSION_AVAILABLE),
            authenticatedData: !!(res.flags! & dnsPacket.AUTHENTIC_DATA),
            checkingDisabled: !!(res.flags! & dnsPacket.CHECKING_DISABLED),
          },
        });
      } catch (err) {
        reject(err);
      }
    });

    socket.on("error", (err) => {
      clearTimeout(timer);
      socket.close();
      reject(err);
    });

    socket.send(buf, 0, buf.length, port, server);
  });
}

// ─── TCP DNS Query (for AXFR, large responses) ───

export async function queryTcp(
  domain: string,
  type: string,
  server: string,
  port = 53,
): Promise<dnsPacket.Answer[]> {
  const buf = dnsPacket.encode({
    type: "query",
    id: Math.floor(Math.random() * 65535),
    flags: 0,
    questions: [{ type: type as any, name: domain, class: "IN" }],
  });

  // TCP DNS: 2-byte length prefix
  const lenBuf = Buffer.alloc(2);
  lenBuf.writeUInt16BE(buf.length, 0);

  return new Promise((resolve, reject) => {
    const socket = net.createConnection(port, server);
    const chunks: Buffer[] = [];
    const timer = setTimeout(() => {
      socket.destroy();
      reject(new Error(`TCP DNS timeout: ${domain} ${type} @${server}`));
    }, DEFAULT_TIMEOUT * 2);

    socket.on("connect", () => {
      socket.write(lenBuf);
      socket.write(buf);
    });

    socket.on("data", (chunk) => {
      chunks.push(chunk);
    });

    socket.on("end", () => {
      clearTimeout(timer);
      try {
        const data = Buffer.concat(chunks);
        const allAnswers: dnsPacket.Answer[] = [];
        let offset = 0;
        while (offset + 2 < data.length) {
          const len = data.readUInt16BE(offset);
          offset += 2;
          if (offset + len > data.length) break;
          const msg = data.subarray(offset, offset + len);
          offset += len;
          const res = dnsPacket.decode(msg);
          if (res.answers) allAnswers.push(...(res.answers as dnsPacket.Answer[]));
        }
        resolve(allAnswers);
      } catch (err) {
        reject(err);
      }
    });

    socket.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

// ─── DNS-over-HTTPS (DoH) ───

export async function queryDoH(
  domain: string,
  type: string,
  dohServer = "https://cloudflare-dns.com/dns-query",
): Promise<{ answers: Array<{ name: string; type: number; TTL: number; data: string }> }> {
  const url = `${dohServer}?name=${encodeURIComponent(domain)}&type=${encodeURIComponent(type)}`;
  const res = await fetch(url, {
    headers: { Accept: "application/dns-json" },
    signal: AbortSignal.timeout(DEFAULT_TIMEOUT),
  });
  if (!res.ok) throw new Error(`DoH error: ${res.status} ${res.statusText}`);
  return res.json() as any;
}

// ─── DNS-over-TLS (DoT) ───

export async function queryDoT(
  domain: string,
  type: string,
  dotServer: string,
  port = 853,
): Promise<dnsPacket.Answer[]> {
  const buf = dnsPacket.encode({
    type: "query",
    id: Math.floor(Math.random() * 65535),
    flags: dnsPacket.RECURSION_DESIRED,
    questions: [{ type: type as any, name: domain, class: "IN" }],
  });

  const lenBuf = Buffer.alloc(2);
  lenBuf.writeUInt16BE(buf.length, 0);

  return new Promise((resolve, reject) => {
    const socket = tls.connect(port, dotServer, { servername: dotServer });
    const chunks: Buffer[] = [];
    const timer = setTimeout(() => {
      socket.destroy();
      reject(new Error(`DoT timeout: ${domain} ${type} @${dotServer}`));
    }, DEFAULT_TIMEOUT);

    socket.on("secureConnect", () => {
      socket.write(lenBuf);
      socket.write(buf);
    });

    socket.on("data", (chunk) => {
      chunks.push(chunk);
    });

    socket.on("end", () => {
      clearTimeout(timer);
      try {
        const data = Buffer.concat(chunks);
        if (data.length < 2) { resolve([]); return; }
        const len = data.readUInt16BE(0);
        const msg = data.subarray(2, 2 + len);
        const res = dnsPacket.decode(msg);
        resolve((res.answers ?? []) as dnsPacket.Answer[]);
      } catch (err) {
        reject(err);
      }
    });

    socket.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

// ─── Utility Helpers ───

export function reverseIp(ip: string): string {
  return ip.split(".").reverse().join(".");
}

export function isValidDomain(domain: string): boolean {
  return /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/.test(domain);
}

export function isValidIp(ip: string): boolean {
  return /^(\d{1,3}\.){3}\d{1,3}$/.test(ip) && ip.split(".").every((o) => parseInt(o) <= 255);
}

export function shannonEntropy(str: string): number {
  if (str.length === 0) return 0;
  const freq = new Map<string, number>();
  for (const ch of str) freq.set(ch, (freq.get(ch) ?? 0) + 1);
  let entropy = 0;
  for (const count of freq.values()) {
    const p = count / str.length;
    entropy -= p * Math.log2(p);
  }
  return entropy;
}

function rcodeToString(rcode: string | number): string {
  if (typeof rcode === "string") return rcode;
  const codes: Record<number, string> = {
    0: "NOERROR", 1: "FORMERR", 2: "SERVFAIL", 3: "NXDOMAIN",
    4: "NOTIMP", 5: "REFUSED", 6: "YXDOMAIN", 7: "YXRRSET",
    8: "NXRRSET", 9: "NOTAUTH", 10: "NOTZONE",
  };
  return codes[rcode] ?? `RCODE_${rcode}`;
}

// ─── Public DNS Resolvers ───

export const PUBLIC_RESOLVERS: { name: string; ip: string; location: string }[] = [
  { name: "Google", ip: "8.8.8.8", location: "US" },
  { name: "Google Secondary", ip: "8.8.4.4", location: "US" },
  { name: "Cloudflare", ip: "1.1.1.1", location: "US" },
  { name: "Cloudflare Secondary", ip: "1.0.0.1", location: "US" },
  { name: "Quad9", ip: "9.9.9.9", location: "US" },
  { name: "OpenDNS", ip: "208.67.222.222", location: "US" },
  { name: "OpenDNS Secondary", ip: "208.67.220.220", location: "US" },
  { name: "Comodo", ip: "8.26.56.26", location: "US" },
  { name: "CleanBrowsing", ip: "185.228.168.9", location: "EU" },
  { name: "AdGuard", ip: "94.140.14.14", location: "EU" },
  { name: "Yandex", ip: "77.88.8.8", location: "RU" },
  { name: "Ali DNS", ip: "223.5.5.5", location: "CN" },
  { name: "114DNS", ip: "114.114.114.114", location: "CN" },
  { name: "Verisign", ip: "64.6.64.6", location: "US" },
  { name: "Hurricane Electric", ip: "74.82.42.42", location: "US" },
  { name: "Freenom World", ip: "80.80.80.80", location: "EU" },
  { name: "UncensoredDNS", ip: "91.239.100.100", location: "DK" },
  { name: "DNS.WATCH", ip: "84.200.69.80", location: "DE" },
  { name: "SafeDNS", ip: "195.46.39.39", location: "RU" },
  { name: "CIRA Shield", ip: "149.112.121.10", location: "CA" },
];

// ─── Common subdomain wordlist (top 200) ───

export const SUBDOMAIN_WORDLIST = [
  "www", "mail", "ftp", "localhost", "webmail", "smtp", "pop", "ns1", "ns2",
  "ns3", "ns4", "dns", "dns1", "dns2", "api", "dev", "staging", "stg",
  "test", "beta", "alpha", "demo", "app", "apps", "admin", "portal",
  "blog", "shop", "store", "m", "mobile", "static", "assets", "cdn",
  "media", "img", "images", "video", "vpn", "remote", "gateway", "gw",
  "proxy", "cache", "web", "web1", "web2", "server", "server1", "server2",
  "db", "database", "mysql", "postgres", "redis", "mongo", "elastic",
  "search", "elasticsearch", "kibana", "grafana", "prometheus", "monitor",
  "monitoring", "status", "health", "docs", "doc", "wiki", "help",
  "support", "forum", "community", "git", "gitlab", "github", "bitbucket",
  "ci", "cd", "jenkins", "travis", "drone", "auth", "login", "sso",
  "oauth", "id", "identity", "accounts", "account", "dashboard", "panel",
  "cp", "cpanel", "whm", "plesk", "cloud", "aws", "s3", "storage",
  "backup", "bak", "old", "new", "v1", "v2", "api2", "rest", "graphql",
  "ws", "wss", "socket", "realtime", "chat", "irc", "xmpp", "calendar",
  "crm", "erp", "hr", "finance", "pay", "payment", "billing", "invoice",
  "secure", "ssl", "tls", "https", "mx", "mx1", "mx2", "relay",
  "outbound", "inbound", "internal", "private", "public", "ext",
  "external", "partner", "client", "customer", "vendor", "corp",
  "corporate", "office", "exchange", "autodiscover", "lyncdiscover",
  "sip", "meet", "conference", "webex", "zoom", "teams", "slack",
  "jira", "confluence", "notion", "trello", "asana", "redmine",
  "bugzilla", "mantis", "nagios", "zabbix", "prtg", "splunk",
  "siem", "log", "logs", "syslog", "audit", "analytics",
  "tracking", "pixel", "ads", "ad", "marketing", "email",
  "newsletter", "list", "lists", "subscribe", "unsubscribe",
  "report", "reports", "data", "bigdata", "spark", "hadoop",
  "kafka", "rabbit", "mq", "queue", "worker", "job", "jobs",
  "cron", "scheduler", "task", "tasks", "sandbox", "lab",
  "stage", "uat", "qa", "prod", "production", "live",
];

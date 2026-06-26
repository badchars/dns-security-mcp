export interface TunnelSignature {
  tool: string;
  pattern: RegExp;
  description: string;
  indicators: string[];
}

export const TUNNEL_SIGNATURES: TunnelSignature[] = [
  {
    tool: "iodine",
    pattern: /^[a-z0-9]{50,}\./,
    description: "iodine base32/base64/base128 encoded subdomain labels",
    indicators: ["long base32 labels", "55-63 char labels", "NULL/CNAME record type"],
  },
  {
    tool: "dns2tcp",
    pattern: /^[A-Za-z0-9+/=]{20,}\./,
    description: "dns2tcp base64 encoded labels",
    indicators: ["base64 encoded labels", "TXT record responses", "KEY record type"],
  },
  {
    tool: "dnscat2",
    pattern: /^dnscat\./,
    description: "dnscat2 default prefix pattern",
    indicators: ["'dnscat.' prefix", "TXT/CNAME/MX record types", "hex-encoded data after prefix"],
  },
  {
    tool: "Cobalt Strike DNS Beacon",
    pattern: /^[a-f0-9]{2,}\./,
    description: "Cobalt Strike DNS beacon hex encoding",
    indicators: ["short hex-encoded labels", "A/AAAA record types", "regular beacon intervals"],
  },
  {
    tool: "OzymanDNS",
    pattern: /^[A-Za-z0-9+/]{30,}\./,
    description: "OzymanDNS base64-like encoding",
    indicators: ["base64 encoded labels", "CNAME record type", "SSH-over-DNS patterns"],
  },
  {
    tool: "DNSExfiltrator",
    pattern: /^[a-f0-9]{8,}\./,
    description: "DNSExfiltrator hex-encoded data exfiltration",
    indicators: ["hex-encoded labels", "TXT record type", "sequential numbering"],
  },
  {
    tool: "Heyoka",
    pattern: /^[a-z0-9]{40,}\./,
    description: "Heyoka DNS tunnel encoded data",
    indicators: ["long encoded labels", "ICMP+DNS combo", "bidirectional tunnel"],
  },
  {
    tool: "NSTX",
    pattern: /^[a-z0-9]{20,}\./,
    description: "NSTX IP-over-DNS tunnel encoding",
    indicators: ["encoded labels", "TXT record type", "IP packet encapsulation"],
  },
  {
    tool: "DeNiSe",
    pattern: /^[a-z]{30,}\./,
    description: "DeNiSe DNS tunnel all-alpha encoding",
    indicators: ["all-alphabetic labels", "unusual length", "CNAME record type"],
  },
  {
    tool: "DNSStager",
    pattern: /^[a-f0-9]{16,}\./,
    description: "DNSStager payload delivery via DNS",
    indicators: ["hex-encoded shellcode chunks", "TXT/AAAA record types", "sequential chunk IDs"],
  },
  {
    tool: "Sliver C2 DNS",
    pattern: /^[a-z0-9]{32,}\./,
    description: "Sliver C2 framework DNS implant communication",
    indicators: ["base32-encoded labels", "multiple record types", "session ID prefixes"],
  },
  {
    tool: "Generic Data Exfiltration",
    pattern: /^[a-f0-9]{32,}\./,
    description: "Generic hex-encoded data exfiltration via DNS",
    indicators: ["hex-only labels", "high query volume", "consistent label lengths"],
  },
];

// ─── Tunneling Detection Thresholds ───

export const TUNNEL_THRESHOLDS = {
  maxLabelLength: 40,
  maxTotalLength: 200,
  maxLabelCount: 5,
  highEntropy: 4.0,
  normalEntropy: 3.5,
  suspiciousQueryRate: 100, // queries per minute
  beaconVariance: 0.05, // 5% timing variance = beaconing
};

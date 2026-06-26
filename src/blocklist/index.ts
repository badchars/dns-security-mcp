import { z } from "zod";
import type { ToolDef } from "../types/index.js";
import { text, json } from "../types/index.js";
import { reverseIp, createResolver, resolveAll, shannonEntropy } from "../utils/dns-client.js";
import { DNSBL_LISTS } from "../data/dnsbl-lists.js";
import * as dns from "node:dns/promises";

// ─── Helpers ───

interface DnsblResult {
  list: string;
  domain: string;
  category: string;
  listed: boolean;
  returnCode?: string;
  reason?: string;
}

async function queryDnsbl(
  query: string,
  listName: string,
  listDomain: string,
  category: string,
  resolver: dns.Resolver,
): Promise<DnsblResult> {
  try {
    const addresses = await resolver.resolve4(query);
    let reason: string | undefined;
    try {
      const txtRecords = await resolver.resolveTxt(query);
      reason = txtRecords.map((r) => r.join("")).join("; ");
    } catch {
      // TXT record not available
    }
    return {
      list: listName,
      domain: listDomain,
      category,
      listed: true,
      returnCode: addresses[0] ?? undefined,
      reason,
    };
  } catch {
    // NXDOMAIN or SERVFAIL means NOT listed
    return {
      list: listName,
      domain: listDomain,
      category,
      listed: false,
    };
  }
}

async function fetchRdapDomainAge(domain: string): Promise<{ age_days: number; registration_date: string } | null> {
  try {
    const res = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, {
      signal: AbortSignal.timeout(5000),
      headers: { Accept: "application/rdap+json" },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Record<string, unknown>;
    const events = data.events as Array<{ eventAction: string; eventDate: string }> | undefined;
    if (!events) return null;
    const regEvent = events.find((e) => e.eventAction === "registration");
    if (!regEvent) return null;
    const regDate = new Date(regEvent.eventDate);
    const now = new Date();
    const ageDays = Math.floor((now.getTime() - regDate.getTime()) / (1000 * 60 * 60 * 24));
    return { age_days: ageDays, registration_date: regEvent.eventDate };
  } catch {
    return null;
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getSubnet16(ip: string): string {
  const parts = ip.split(".");
  return `${parts[0]}.${parts[1]}`;
}

// ─── Tool 1: bl_check_dnsbl ───

const blCheckDnsbl: ToolDef = {
  name: "bl_check_dnsbl",
  description:
    "Check an IP address against multiple DNS-based blocklists (DNSBL/RBL). Reverses the IP and queries each blocklist in parallel. Returns per-list result with listing status and reason.",
  schema: {
    ip: z.string().describe("IPv4 address to check against blocklists (e.g. '192.168.1.1')"),
    lists: z
      .array(z.string())
      .optional()
      .describe("Specific DNSBL list domains to check. If omitted, checks all known IP-based blocklists."),
  },
  async execute(args) {
    const ip = args.ip as string;
    const customLists = args.lists as string[] | undefined;
    const resolver = createResolver();
    const reversedIp = reverseIp(ip);

    // Filter to IP-type lists, optionally filtered by custom list
    let listsToCheck = DNSBL_LISTS.filter((l) => l.type === "ip");
    if (customLists && customLists.length > 0) {
      listsToCheck = listsToCheck.filter((l) => customLists.includes(l.domain));
      // Also add any custom domains not in our built-in list
      for (const customDomain of customLists) {
        if (!listsToCheck.find((l) => l.domain === customDomain)) {
          listsToCheck.push({ name: customDomain, domain: customDomain, type: "ip", category: "custom" });
        }
      }
    }

    const tasks = listsToCheck.map((list) => {
      const query = `${reversedIp}.${list.domain}`;
      return queryDnsbl(query, list.name, list.domain, list.category, resolver);
    });

    const results = await Promise.all(tasks);
    const listed = results.filter((r) => r.listed);

    return json({
      ip,
      reversed_ip: reversedIp,
      total_lists_checked: results.length,
      listed_count: listed.length,
      listed_on: listed,
      all_results: results,
    });
  },
};

// ─── Tool 2: bl_check_surbl ───

const blCheckSurbl: ToolDef = {
  name: "bl_check_surbl",
  description:
    "Check a domain against domain-based blocklists (SURBL, Spamhaus DBL, URIBL, etc.). Returns listed/not listed per list with category.",
  schema: {
    domain: z.string().describe("Domain to check against domain-based blocklists (e.g. 'example.com')"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const resolver = createResolver();

    const domainLists = DNSBL_LISTS.filter((l) => l.type === "domain");

    const tasks = domainLists.map((list) => {
      const query = `${domain}.${list.domain}`;
      return queryDnsbl(query, list.name, list.domain, list.category, resolver);
    });

    const results = await Promise.all(tasks);
    const listed = results.filter((r) => r.listed);

    return json({
      domain,
      total_lists_checked: results.length,
      listed_count: listed.length,
      listed_on: listed,
      all_results: results,
    });
  },
};

// ─── Tool 3: bl_check_phishing ───

const blCheckPhishing: ToolDef = {
  name: "bl_check_phishing",
  description:
    "Check a domain for phishing indicators by querying Spamhaus DBL, SURBL phishing list, and checking domain age via RDAP. Returns phishing indicators and confidence level (0-100).",
  schema: {
    domain: z.string().describe("Domain to check for phishing indicators (e.g. 'suspicious-login-page.com')"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const resolver = createResolver();
    const indicators: Array<{ source: string; detail: string; weight: number }> = [];
    let confidence = 0;

    // Check Spamhaus DBL
    try {
      const dblQuery = `${domain}.dbl.spamhaus.org`;
      const addresses = await resolver.resolve4(dblQuery);
      if (addresses.length > 0) {
        indicators.push({ source: "Spamhaus DBL", detail: `Listed: ${addresses[0]}`, weight: 30 });
        confidence += 30;
      }
    } catch {
      // Not listed
    }

    // Check SURBL Phishing
    try {
      const surblQuery = `${domain}.phishing.surbl.org`;
      const addresses = await resolver.resolve4(surblQuery);
      if (addresses.length > 0) {
        indicators.push({ source: "SURBL Phishing", detail: `Listed: ${addresses[0]}`, weight: 35 });
        confidence += 35;
      }
    } catch {
      // Not listed
    }

    // Check SURBL Multi
    try {
      const surblMultiQuery = `${domain}.multi.surbl.org`;
      const addresses = await resolver.resolve4(surblMultiQuery);
      if (addresses.length > 0) {
        indicators.push({ source: "SURBL Multi", detail: `Listed: ${addresses[0]}`, weight: 15 });
        confidence += 15;
      }
    } catch {
      // Not listed
    }

    // Check domain age via RDAP
    const ageInfo = await fetchRdapDomainAge(domain);
    if (ageInfo) {
      if (ageInfo.age_days < 30) {
        indicators.push({
          source: "Domain Age",
          detail: `Registered ${ageInfo.age_days} days ago (${ageInfo.registration_date})`,
          weight: 20,
        });
        confidence += 20;
      } else if (ageInfo.age_days < 90) {
        indicators.push({
          source: "Domain Age",
          detail: `Registered ${ageInfo.age_days} days ago (${ageInfo.registration_date})`,
          weight: 10,
        });
        confidence += 10;
      }
    } else {
      indicators.push({
        source: "Domain Age",
        detail: "Could not determine domain age via RDAP",
        weight: 0,
      });
    }

    // Check Shannon entropy of domain name (high entropy = suspicious)
    const namePart = domain.split(".")[0];
    const entropy = shannonEntropy(namePart);
    if (entropy > 3.5) {
      indicators.push({
        source: "Entropy Analysis",
        detail: `High entropy: ${entropy.toFixed(2)} (threshold: 3.5)`,
        weight: 10,
      });
      confidence += 10;
    }

    // Cap confidence at 100
    confidence = Math.min(confidence, 100);

    let verdict: string;
    if (confidence >= 70) verdict = "high_risk";
    else if (confidence >= 40) verdict = "suspicious";
    else if (confidence >= 15) verdict = "low_risk";
    else verdict = "clean";

    return json({
      domain,
      phishing_confidence: confidence,
      verdict,
      indicators,
      domain_age: ageInfo ?? null,
    });
  },
};

// ─── Tool 4: bl_check_malware ───

const blCheckMalware: ToolDef = {
  name: "bl_check_malware",
  description:
    "Check a domain against malware-specific blocklists: abuse.ch URLhaus, Spamhaus DBL, SURBL malware category. Returns whether malware association was found and the source.",
  schema: {
    domain: z.string().describe("Domain to check for malware associations (e.g. 'malware-host.com')"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const resolver = createResolver();

    const malwareLists = [
      { name: "abuse.ch URLhaus", query: `${domain}.urlhaus.abuse.ch` },
      { name: "Spamhaus DBL", query: `${domain}.dbl.spamhaus.org` },
      { name: "SURBL Malware", query: `${domain}.malware.surbl.org` },
      { name: "SURBL Cracked", query: `${domain}.cr.surbl.org` },
    ];

    const results: Array<{ source: string; listed: boolean; returnCode?: string; reason?: string }> = [];

    const tasks = malwareLists.map(async (list) => {
      try {
        const addresses = await resolver.resolve4(list.query);
        let reason: string | undefined;
        try {
          const txtRecords = await resolver.resolveTxt(list.query);
          reason = txtRecords.map((r) => r.join("")).join("; ");
        } catch {
          // No TXT record
        }
        results.push({
          source: list.name,
          listed: true,
          returnCode: addresses[0],
          reason,
        });
      } catch {
        results.push({ source: list.name, listed: false });
      }
    });

    await Promise.all(tasks);

    const listed = results.filter((r) => r.listed);
    const malwareFound = listed.length > 0;

    return json({
      domain,
      malware_associated: malwareFound,
      sources_flagged: listed.length,
      total_sources_checked: results.length,
      flagged_sources: listed,
      all_results: results,
    });
  },
};

// ─── Tool 5: bl_fast_flux_detect ───

const blFastFluxDetect: ToolDef = {
  name: "bl_fast_flux_detect",
  description:
    "Detect fast-flux DNS behavior by resolving a domain multiple times with intervals. Fast-flux indicators: rapidly changing IPs, very low TTL (<300), multiple IPs per query, IPs in different /16 subnets. Returns flux score 0-100.",
  schema: {
    domain: z.string().describe("Domain to check for fast-flux behavior (e.g. 'suspicious-domain.com')"),
    samples: z
      .number()
      .optional()
      .describe("Number of DNS resolution samples to take (default: 5)"),
    interval_ms: z
      .number()
      .optional()
      .describe("Interval between DNS samples in milliseconds (default: 2000)"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const samples = (args.samples as number | undefined) ?? 5;
    const intervalMs = (args.interval_ms as number | undefined) ?? 2000;
    const resolver = createResolver();

    const sampleResults: Array<{
      sample: number;
      ips: string[];
      ttls: number[];
      timestamp: string;
    }> = [];

    for (let i = 0; i < samples; i++) {
      try {
        const records = await resolver.resolve4(domain, { ttl: true });
        sampleResults.push({
          sample: i + 1,
          ips: records.map((r) => r.address),
          ttls: records.map((r) => r.ttl),
          timestamp: new Date().toISOString(),
        });
      } catch {
        sampleResults.push({
          sample: i + 1,
          ips: [],
          ttls: [],
          timestamp: new Date().toISOString(),
        });
      }
      if (i < samples - 1) {
        await sleep(intervalMs);
      }
    }

    // Analyze results
    const allIps = new Set<string>();
    const allTtls: number[] = [];
    const ipChanges: number[] = [];
    let prevIpSet = new Set<string>();

    for (const sample of sampleResults) {
      for (const ip of sample.ips) allIps.add(ip);
      allTtls.push(...sample.ttls);

      const currentIpSet = new Set(sample.ips);
      if (prevIpSet.size > 0) {
        // Count IPs that changed
        let changed = 0;
        for (const ip of currentIpSet) {
          if (!prevIpSet.has(ip)) changed++;
        }
        for (const ip of prevIpSet) {
          if (!currentIpSet.has(ip)) changed++;
        }
        ipChanges.push(changed);
      }
      prevIpSet = currentIpSet;
    }

    const uniqueIpCount = allIps.size;
    const avgTtl = allTtls.length > 0 ? allTtls.reduce((a, b) => a + b, 0) / allTtls.length : 0;
    const minTtl = allTtls.length > 0 ? Math.min(...allTtls) : 0;
    const totalIpChanges = ipChanges.reduce((a, b) => a + b, 0);

    // Count unique /16 subnets
    const subnets = new Set<string>();
    for (const ip of allIps) subnets.add(getSubnet16(ip));
    const uniqueSubnets = subnets.size;

    // Average IPs per query
    const validSamples = sampleResults.filter((s) => s.ips.length > 0);
    const avgIpsPerQuery = validSamples.length > 0
      ? validSamples.reduce((a, s) => a + s.ips.length, 0) / validSamples.length
      : 0;

    // Calculate flux score (0-100)
    let fluxScore = 0;

    // IP change rate (max 30 points)
    if (samples > 1) {
      const changeRate = totalIpChanges / (samples - 1);
      fluxScore += Math.min(changeRate * 10, 30);
    }

    // Low TTL (max 25 points)
    if (minTtl > 0 && minTtl < 300) {
      fluxScore += Math.min(25, Math.round((300 - minTtl) / 12));
    }

    // Multiple unique IPs (max 25 points)
    if (uniqueIpCount > 1) {
      fluxScore += Math.min((uniqueIpCount - 1) * 5, 25);
    }

    // Multiple /16 subnets (max 20 points)
    if (uniqueSubnets > 1) {
      fluxScore += Math.min((uniqueSubnets - 1) * 10, 20);
    }

    fluxScore = Math.min(Math.round(fluxScore), 100);

    let verdict: string;
    if (fluxScore >= 70) verdict = "fast_flux_detected";
    else if (fluxScore >= 40) verdict = "suspicious_flux";
    else if (fluxScore >= 15) verdict = "minor_variation";
    else verdict = "stable";

    return json({
      domain,
      flux_score: fluxScore,
      verdict,
      analysis: {
        total_samples: samples,
        successful_samples: validSamples.length,
        unique_ips: uniqueIpCount,
        unique_subnets: uniqueSubnets,
        total_ip_changes: totalIpChanges,
        avg_ips_per_query: Math.round(avgIpsPerQuery * 100) / 100,
        min_ttl: minTtl,
        avg_ttl: Math.round(avgTtl),
        all_ips: [...allIps],
        all_subnets: [...subnets],
      },
      samples: sampleResults,
    });
  },
};

// ─── Tool 6: bl_domain_score ───

const blDomainScore: ToolDef = {
  name: "bl_domain_score",
  description:
    "Calculate an aggregated domain risk score (0-100) from multiple sources: DNSBL listings, domain age, DNSSEC presence, SPF/DMARC configuration. Returns score, contributing factors, and verdict.",
  schema: {
    domain: z.string().describe("Domain to calculate risk score for (e.g. 'example.com')"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const resolver = createResolver();
    let score = 0;
    const factors: Array<{ factor: string; detail: string; points: number }> = [];

    // 1. Check domain-based DNSBLs (max 60 points, +20 per listing, capped at 3)
    const domainLists = DNSBL_LISTS.filter((l) => l.type === "domain");
    let dnsblListings = 0;

    const dnsblTasks = domainLists.map(async (list) => {
      try {
        await resolver.resolve4(`${domain}.${list.domain}`);
        return { listed: true, name: list.name };
      } catch {
        return { listed: false, name: list.name };
      }
    });

    const dnsblResults = await Promise.all(dnsblTasks);
    const listedOn: string[] = [];

    for (const result of dnsblResults) {
      if (result.listed) {
        dnsblListings++;
        listedOn.push(result.name);
        if (dnsblListings <= 3) {
          const points = 20;
          score += points;
          factors.push({
            factor: "DNSBL Listing",
            detail: `Listed on ${result.name}`,
            points,
          });
        }
      }
    }

    // 2. Check domain age via RDAP (+15 if < 30 days)
    const ageInfo = await fetchRdapDomainAge(domain);
    if (ageInfo && ageInfo.age_days < 30) {
      const points = 15;
      score += points;
      factors.push({
        factor: "Domain Age",
        detail: `Domain is ${ageInfo.age_days} days old (registered ${ageInfo.registration_date})`,
        points,
      });
    }

    // 3. Check DNSSEC (+5 if missing)
    let hasDnssec = false;
    try {
      // Query DNSKEY for the domain — if present, DNSSEC is configured
      const records = await resolveAll(domain, ["DNSKEY" as any], undefined);
      if (records && records.length > 0) {
        hasDnssec = true;
      }
    } catch {
      // No DNSSEC
    }

    // Fallback: check via DoH for DS record
    if (!hasDnssec) {
      try {
        const dohRes = await fetch(
          `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=DS`,
          { headers: { Accept: "application/dns-json" }, signal: AbortSignal.timeout(5000) },
        );
        if (dohRes.ok) {
          const dohData = (await dohRes.json()) as { Answer?: unknown[] };
          if (dohData.Answer && dohData.Answer.length > 0) {
            hasDnssec = true;
          }
        }
      } catch {
        // Unable to check
      }
    }

    if (!hasDnssec) {
      const points = 5;
      score += points;
      factors.push({
        factor: "No DNSSEC",
        detail: "Domain does not have DNSSEC configured",
        points,
      });
    }

    // 4. Check SPF (+10 if missing)
    let hasSpf = false;
    try {
      const txtRecords = await resolver.resolveTxt(domain);
      for (const record of txtRecords) {
        const txt = record.join("");
        if (txt.startsWith("v=spf1")) {
          hasSpf = true;
          break;
        }
      }
    } catch {
      // No TXT records
    }

    if (!hasSpf) {
      const points = 10;
      score += points;
      factors.push({
        factor: "No SPF",
        detail: "Domain does not have an SPF record configured",
        points,
      });
    }

    // 5. Check DMARC (+10 if missing)
    let hasDmarc = false;
    try {
      const dmarcRecords = await resolver.resolveTxt(`_dmarc.${domain}`);
      for (const record of dmarcRecords) {
        const txt = record.join("");
        if (txt.startsWith("v=DMARC1")) {
          hasDmarc = true;
          break;
        }
      }
    } catch {
      // No DMARC record
    }

    if (!hasDmarc) {
      const points = 10;
      score += points;
      factors.push({
        factor: "No DMARC",
        detail: "Domain does not have a DMARC record configured",
        points,
      });
    }

    // Cap score at 100
    score = Math.min(score, 100);

    let verdict: string;
    if (score >= 70) verdict = "high_risk";
    else if (score >= 40) verdict = "medium_risk";
    else if (score >= 15) verdict = "low_risk";
    else verdict = "clean";

    return json({
      domain,
      risk_score: score,
      verdict,
      factors,
      summary: {
        dnsbl_listings: dnsblListings,
        dnsbl_listed_on: listedOn,
        domain_age: ageInfo ?? null,
        has_dnssec: hasDnssec,
        has_spf: hasSpf,
        has_dmarc: hasDmarc,
      },
    });
  },
};

// ─── Export ───

export const blocklistTools: ToolDef[] = [
  blCheckDnsbl,
  blCheckSurbl,
  blCheckPhishing,
  blCheckMalware,
  blFastFluxDetect,
  blDomainScore,
];

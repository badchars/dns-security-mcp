import { z } from "zod";
import type { ToolDef } from "../types/index.js";
import { text, json } from "../types/index.js";
import { createResolver, resolveAll } from "../utils/dns-client.js";
import { TTLCache } from "../utils/cache.js";
import { RateLimiter } from "../utils/rate-limiter.js";

// ─── Constants ───

const CRT_SH_BASE = "https://crt.sh";
const FETCH_TIMEOUT = 10_000;

// ─── Rate Limiter & Cache ───

const crtshLimiter = new RateLimiter(1000);
const ctCache = new TTLCache<unknown>(5 * 60 * 1000); // 5 min

// ─── Helpers ───

interface CrtShEntry {
  id: number;
  issuer_ca_id: number;
  issuer_name: string;
  common_name: string;
  name_value: string;
  serial_number: string;
  not_before: string;
  not_after: string;
  entry_timestamp: string;
}

async function queryCrtSh(query: string): Promise<CrtShEntry[]> {
  await crtshLimiter.acquire();
  const url = `${CRT_SH_BASE}/?q=${encodeURIComponent(query)}&output=json`;
  const res = await fetch(url, {
    signal: AbortSignal.timeout(FETCH_TIMEOUT),
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`crt.sh error: ${res.status} ${res.statusText}`);
  const data = await res.json();
  return (data as CrtShEntry[]) ?? [];
}

function parseCaName(issuerName: string): string {
  const match = issuerName.match(/O=([^,]+)/);
  return match ? match[1].trim() : issuerName;
}

function daysBetween(a: Date, b: Date): number {
  return Math.floor((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}

// ─── Tool 1: ct_search ───

const ctSearch: ToolDef = {
  name: "ct_search",
  description:
    "Search Certificate Transparency logs via crt.sh for certificates issued for a domain. " +
    "Returns issuer, validity dates, serial number, and common name.",
  schema: {
    domain: z.string().describe("The domain to search certificates for (e.g. 'example.com')"),
    include_subdomains: z
      .boolean()
      .optional()
      .describe("Include subdomain certificates by prepending wildcard to query. Default false."),
    limit: z
      .number()
      .optional()
      .describe("Maximum number of certificate entries to return. Default 100."),
  },
  async execute(args) {
    const domain = args.domain as string;
    const includeSubdomains = (args.include_subdomains as boolean) ?? false;
    const limit = (args.limit as number) ?? 100;

    const query = includeSubdomains ? `%.${domain}` : domain;
    const cacheKey = `ct_search:${query}:${limit}`;

    const cached = ctCache.get(cacheKey);
    if (cached) return json(cached);

    try {
      const entries = await queryCrtSh(query);

      const results = entries.slice(0, limit).map((e) => ({
        common_name: e.common_name,
        issuer: parseCaName(e.issuer_name),
        not_before: e.not_before,
        not_after: e.not_after,
        serial: e.serial_number,
        name_value: e.name_value,
      }));

      const result = {
        domain,
        include_subdomains: includeSubdomains,
        total_found: entries.length,
        returned: results.length,
        certificates: results,
      };

      ctCache.set(cacheKey, result);
      return json(result);
    } catch (err) {
      return text(`Error searching CT logs for ${domain}: ${(err as Error).message}`);
    }
  },
};

// ─── Tool 2: ct_wildcard_audit ───

const ctWildcardAudit: ToolDef = {
  name: "ct_wildcard_audit",
  description:
    "Audit Certificate Transparency logs for wildcard certificates (*.domain). " +
    "Reports number of wildcards, issuing CAs, date ranges, and flags multiple wildcards from different CAs.",
  schema: {
    domain: z.string().describe("The domain to audit for wildcard certificates (e.g. 'example.com')"),
  },
  async execute(args) {
    const domain = args.domain as string;
    const cacheKey = `ct_wildcard_audit:${domain}`;

    const cached = ctCache.get(cacheKey);
    if (cached) return json(cached);

    try {
      const entries = await queryCrtSh(`*.${domain}`);

      const wildcards = entries.filter(
        (e) => e.common_name.startsWith("*.") || e.name_value.includes("*."),
      );

      const issuers = new Map<string, number>();
      let earliestDate: string | null = null;
      let latestDate: string | null = null;

      for (const w of wildcards) {
        const ca = parseCaName(w.issuer_name);
        issuers.set(ca, (issuers.get(ca) ?? 0) + 1);

        if (!earliestDate || w.not_before < earliestDate) earliestDate = w.not_before;
        if (!latestDate || w.not_after > latestDate) latestDate = w.not_after;
      }

      const issuerDistribution = Array.from(issuers.entries())
        .map(([ca, count]) => ({ ca, count }))
        .sort((a, b) => b.count - a.count);

      const flags: string[] = [];
      if (issuers.size > 1) {
        flags.push(
          `Multiple CAs (${issuers.size}) have issued wildcard certificates — potential security concern`,
        );
      }
      if (wildcards.length > 10) {
        flags.push(
          `High number of wildcard certificates (${wildcards.length}) — review if all are necessary`,
        );
      }
      if (wildcards.length === 0) {
        flags.push("No wildcard certificates found — good practice for security");
      }

      const result = {
        domain,
        wildcard_count: wildcards.length,
        unique_issuers: issuers.size,
        date_range: {
          earliest: earliestDate,
          latest: latestDate,
        },
        issuer_distribution: issuerDistribution,
        flags,
      };

      ctCache.set(cacheKey, result);
      return json(result);
    } catch (err) {
      return text(`Error auditing wildcards for ${domain}: ${(err as Error).message}`);
    }
  },
};

// ─── Tool 3: ct_unauthorized_detect ───

const ctUnauthorizedDetect: ToolDef = {
  name: "ct_unauthorized_detect",
  description:
    "Detect potentially unauthorized certificates by cross-referencing CT logs with CAA DNS records. " +
    "Flags certificates issued by CAs not authorized in the domain's CAA record.",
  schema: {
    domain: z.string().describe("The domain to check for unauthorized certificates (e.g. 'example.com')"),
    allowed_cas: z
      .array(z.string())
      .optional()
      .describe("Optional explicit list of allowed CA names to override CAA-based detection"),
  },
  async execute(args) {
    const domain = args.domain as string;
    const allowedCasArg = (args.allowed_cas as string[] | undefined) ?? [];

    try {
      // Fetch CAA records
      const caaRecords = await resolveAll(domain, ["CAA"]);
      const caaIssuers: string[] = [];
      for (const r of caaRecords) {
        // CAA data format: "0 issue letsencrypt.org" or similar
        const parts = r.data.split(/\s+/);
        if (parts.length >= 3 && (parts[1] === "issue" || parts[1] === "issuewild")) {
          caaIssuers.push(parts.slice(2).join(" ").replace(/"/g, "").toLowerCase());
        }
      }

      const allowedCas = allowedCasArg.length > 0
        ? allowedCasArg.map((ca) => ca.toLowerCase())
        : caaIssuers;

      // Fetch CT log entries
      const entries = await queryCrtSh(`%.${domain}`);

      // Group by CA
      const caGroups = new Map<string, CrtShEntry[]>();
      for (const e of entries) {
        const ca = parseCaName(e.issuer_name);
        const group = caGroups.get(ca) ?? [];
        group.push(e);
        caGroups.set(ca, group);
      }

      // Detect unauthorized
      const unauthorized: Array<{
        ca: string;
        cert_count: number;
        common_names: string[];
        reason: string;
      }> = [];

      const authorized: Array<{ ca: string; cert_count: number }> = [];

      for (const [ca, certs] of caGroups) {
        const caLower = ca.toLowerCase();
        const isAllowed =
          allowedCas.length === 0 ||
          allowedCas.some(
            (allowed) => caLower.includes(allowed) || allowed.includes(caLower),
          );

        if (isAllowed) {
          authorized.push({ ca, cert_count: certs.length });
        } else {
          const commonNames = [...new Set(certs.map((c) => c.common_name))].slice(0, 10);
          unauthorized.push({
            ca,
            cert_count: certs.length,
            common_names: commonNames,
            reason:
              allowedCasArg.length > 0
                ? "Not in provided allowed CA list"
                : caaIssuers.length > 0
                  ? "Not authorized by CAA record"
                  : "No CAA record exists — any CA could issue",
          });
        }
      }

      const result = {
        domain,
        caa_records: caaRecords.map((r) => r.data),
        caa_authorized_issuers: caaIssuers,
        has_caa: caaIssuers.length > 0,
        total_cas_found: caGroups.size,
        authorized_cas: authorized,
        unauthorized_cas: unauthorized,
        risk_level:
          unauthorized.length === 0
            ? "low"
            : caaIssuers.length === 0
              ? "medium"
              : "high",
      };

      return json(result);
    } catch (err) {
      return text(`Error detecting unauthorized certs for ${domain}: ${(err as Error).message}`);
    }
  },
};

// ─── Tool 4: ct_monitor ───

const ctMonitor: ToolDef = {
  name: "ct_monitor",
  description:
    "Monitor Certificate Transparency logs for recently issued certificates. " +
    "Returns certificates issued within the last N days for a given domain.",
  schema: {
    domain: z.string().describe("The domain to monitor for new certificates (e.g. 'example.com')"),
    days: z
      .number()
      .optional()
      .describe("Number of days to look back for new certificates. Default 7."),
  },
  async execute(args) {
    const domain = args.domain as string;
    const days = (args.days as number) ?? 7;

    try {
      const entries = await queryCrtSh(`%.${domain}`);
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - days);

      const recentCerts = entries.filter((e) => {
        const notBefore = new Date(e.not_before);
        return notBefore >= cutoff;
      });

      // Deduplicate by serial
      const seen = new Set<string>();
      const uniqueCerts = recentCerts.filter((e) => {
        if (seen.has(e.serial_number)) return false;
        seen.add(e.serial_number);
        return true;
      });

      // Extract unique subdomains
      const subdomains = new Set<string>();
      for (const c of uniqueCerts) {
        const names = c.name_value.split("\n");
        for (const n of names) {
          const trimmed = n.trim();
          if (trimmed) subdomains.add(trimmed);
        }
      }

      const certificates = uniqueCerts.map((c) => ({
        common_name: c.common_name,
        issuer: parseCaName(c.issuer_name),
        not_before: c.not_before,
        not_after: c.not_after,
        serial: c.serial_number,
        type: c.common_name.startsWith("*.") ? "wildcard" : "specific",
        names: c.name_value.split("\n").map((n) => n.trim()).filter(Boolean),
      }));

      return json({
        domain,
        monitoring_period_days: days,
        cutoff_date: cutoff.toISOString(),
        new_certificates_count: certificates.length,
        unique_subdomains: [...subdomains].sort(),
        certificates,
      });
    } catch (err) {
      return text(`Error monitoring CT logs for ${domain}: ${(err as Error).message}`);
    }
  },
};

// ─── Tool 5: ct_check_caa ───

const ctCheckCaa: ToolDef = {
  name: "ct_check_caa",
  description:
    "Check CAA (Certification Authority Authorization) DNS records for a domain and its parents. " +
    "Analyzes issue, issuewild, and iodef tags. Flags missing CAA, unrestricted wildcards, and missing iodef.",
  schema: {
    domain: z.string().describe("The domain to check CAA records for (e.g. 'sub.example.com')"),
  },
  async execute(args) {
    const domain = args.domain as string;

    try {
      // Check CAA at domain level and parent levels
      const parts = domain.split(".");
      const levels: string[] = [];
      for (let i = 0; i < parts.length - 1; i++) {
        levels.push(parts.slice(i).join("."));
      }

      const caaResults: Array<{
        domain: string;
        records: Array<{ tag: string; value: string; critical: boolean }>;
      }> = [];

      for (const level of levels) {
        try {
          const records = await resolveAll(level, ["CAA"]);
          if (records.length > 0) {
            const parsed = records.map((r) => {
              const parts = r.data.split(/\s+/);
              const critical = parts[0] === "128";
              const tag = parts[1] ?? "unknown";
              const value = parts.slice(2).join(" ").replace(/"/g, "");
              return { tag, value, critical };
            });
            caaResults.push({ domain: level, records: parsed });
          }
        } catch {
          // Skip resolution errors at parent levels
        }
      }

      // Analyze findings
      const flags: string[] = [];
      const allRecords = caaResults.flatMap((r) => r.records);

      const issueRecords = allRecords.filter((r) => r.tag === "issue");
      const issuewildRecords = allRecords.filter((r) => r.tag === "issuewild");
      const iodefRecords = allRecords.filter((r) => r.tag === "iodef");

      if (caaResults.length === 0) {
        flags.push("CRITICAL: No CAA records found at any level — any CA can issue certificates for this domain");
      }
      if (issueRecords.length === 0 && caaResults.length > 0) {
        flags.push("WARNING: No 'issue' tag found — certificate issuance policy is not explicitly defined");
      }
      if (issuewildRecords.length === 0 && caaResults.length > 0) {
        flags.push("WARNING: No 'issuewild' tag — wildcard certificate issuance is not restricted separately");
      }
      if (iodefRecords.length === 0 && caaResults.length > 0) {
        flags.push("INFO: No 'iodef' tag — CA violation reports will not be sent to domain owner");
      }
      if (issueRecords.some((r) => r.value === ";")) {
        flags.push("INFO: 'issue ;' found — explicitly prohibiting certificate issuance");
      }

      const allowedCas = issueRecords
        .filter((r) => r.value !== ";")
        .map((r) => r.value);

      const allowedWildcardCas = issuewildRecords
        .filter((r) => r.value !== ";")
        .map((r) => r.value);

      const reportingUrls = iodefRecords.map((r) => r.value);

      return json({
        domain,
        levels_checked: levels,
        caa_found: caaResults.length > 0,
        caa_records: caaResults,
        analysis: {
          allowed_cas: allowedCas,
          allowed_wildcard_cas: allowedWildcardCas.length > 0 ? allowedWildcardCas : allowedCas,
          reporting_urls: reportingUrls,
          wildcard_restricted: issuewildRecords.length > 0,
          has_reporting: iodefRecords.length > 0,
        },
        flags,
      });
    } catch (err) {
      return text(`Error checking CAA for ${domain}: ${(err as Error).message}`);
    }
  },
};

// ─── Tool 6: ct_cert_inventory ───

const ctCertInventory: ToolDef = {
  name: "ct_cert_inventory",
  description:
    "Build a full certificate inventory from CT logs for a domain. Groups by active/expired, " +
    "wildcard/specific, and CA. Returns total count, active count, unique subdomains, and CA distribution.",
  schema: {
    domain: z.string().describe("The domain to inventory certificates for (e.g. 'example.com')"),
  },
  async execute(args) {
    const domain = args.domain as string;
    const cacheKey = `ct_cert_inventory:${domain}`;

    const cached = ctCache.get(cacheKey);
    if (cached) return json(cached);

    try {
      const entries = await queryCrtSh(`%.${domain}`);

      // Deduplicate by serial
      const seen = new Set<string>();
      const unique = entries.filter((e) => {
        if (seen.has(e.serial_number)) return false;
        seen.add(e.serial_number);
        return true;
      });

      const now = new Date();
      let activeCount = 0;
      let expiredCount = 0;
      let wildcardCount = 0;
      let specificCount = 0;
      const caDistribution = new Map<string, number>();
      const subdomains = new Set<string>();

      for (const cert of unique) {
        const notAfter = new Date(cert.not_after);
        const notBefore = new Date(cert.not_before);
        const isActive = notAfter >= now && notBefore <= now;

        if (isActive) activeCount++;
        else expiredCount++;

        if (cert.common_name.startsWith("*.")) wildcardCount++;
        else specificCount++;

        const ca = parseCaName(cert.issuer_name);
        caDistribution.set(ca, (caDistribution.get(ca) ?? 0) + 1);

        const names = cert.name_value.split("\n");
        for (const n of names) {
          const trimmed = n.trim();
          if (trimmed && !trimmed.startsWith("*.")) subdomains.add(trimmed);
        }
      }

      const sortedCaDistribution = Array.from(caDistribution.entries())
        .map(([ca, count]) => ({ ca, count }))
        .sort((a, b) => b.count - a.count);

      const result = {
        domain,
        total_certificates: unique.length,
        active: activeCount,
        expired: expiredCount,
        wildcard: wildcardCount,
        specific: specificCount,
        unique_subdomains_count: subdomains.size,
        unique_subdomains: [...subdomains].sort().slice(0, 200),
        ca_distribution: sortedCaDistribution,
        summary: {
          wildcard_ratio: unique.length > 0 ? (wildcardCount / unique.length * 100).toFixed(1) + "%" : "0%",
          active_ratio: unique.length > 0 ? (activeCount / unique.length * 100).toFixed(1) + "%" : "0%",
          top_ca: sortedCaDistribution[0]?.ca ?? "N/A",
        },
      };

      ctCache.set(cacheKey, result);
      return json(result);
    } catch (err) {
      return text(`Error building cert inventory for ${domain}: ${(err as Error).message}`);
    }
  },
};

// ─── Tool 7: ct_expiry_monitor ───

const ctExpiryMonitor: ToolDef = {
  name: "ct_expiry_monitor",
  description:
    "Find certificates expiring within N days for a domain. Returns expiring certificates with subject, " +
    "issuer, expiry date, and days remaining.",
  schema: {
    domain: z.string().describe("The domain to check for expiring certificates (e.g. 'example.com')"),
    days_threshold: z
      .number()
      .optional()
      .describe("Number of days threshold for expiry warning. Default 30."),
  },
  async execute(args) {
    const domain = args.domain as string;
    const daysThreshold = (args.days_threshold as number) ?? 30;

    try {
      const entries = await queryCrtSh(`%.${domain}`);

      const now = new Date();
      const threshold = new Date();
      threshold.setDate(threshold.getDate() + daysThreshold);

      // Deduplicate by serial
      const seen = new Set<string>();
      const unique = entries.filter((e) => {
        if (seen.has(e.serial_number)) return false;
        seen.add(e.serial_number);
        return true;
      });

      // Filter active certs expiring within threshold
      const expiring = unique
        .filter((e) => {
          const notAfter = new Date(e.not_after);
          const notBefore = new Date(e.not_before);
          return notBefore <= now && notAfter >= now && notAfter <= threshold;
        })
        .map((e) => {
          const notAfter = new Date(e.not_after);
          const daysRemaining = daysBetween(now, notAfter);
          return {
            common_name: e.common_name,
            issuer: parseCaName(e.issuer_name),
            not_before: e.not_before,
            not_after: e.not_after,
            serial: e.serial_number,
            days_remaining: daysRemaining,
            urgency:
              daysRemaining <= 7
                ? "critical"
                : daysRemaining <= 14
                  ? "high"
                  : daysRemaining <= 21
                    ? "medium"
                    : "low",
            names: e.name_value.split("\n").map((n) => n.trim()).filter(Boolean),
          };
        })
        .sort((a, b) => a.days_remaining - b.days_remaining);

      return json({
        domain,
        days_threshold: daysThreshold,
        check_date: now.toISOString(),
        threshold_date: threshold.toISOString(),
        expiring_count: expiring.length,
        critical_count: expiring.filter((e) => e.urgency === "critical").length,
        high_count: expiring.filter((e) => e.urgency === "high").length,
        certificates: expiring,
      });
    } catch (err) {
      return text(`Error checking cert expiry for ${domain}: ${(err as Error).message}`);
    }
  },
};

// ─── Export All CT Tools ───

export const ctTools: ToolDef[] = [
  ctSearch,
  ctWildcardAudit,
  ctUnauthorizedDetect,
  ctMonitor,
  ctCheckCaa,
  ctCertInventory,
  ctExpiryMonitor,
];

import { z } from "zod";
import type { ToolDef } from "../types/index.js";
import { text, json } from "../types/index.js";
import { createResolver } from "../utils/dns-client.js";
import * as dns from "node:dns/promises";

// ─── Constants ───

const MAX_DNS_CHECKS = 50;

// ─── Helpers ───

function splitDomain(domain: string): { name: string; tld: string } {
  const parts = domain.split(".");
  if (parts.length < 2) return { name: domain, tld: "" };
  const tld = parts.slice(-1)[0];
  const name = parts.slice(0, -1).join(".");
  return { name, tld };
}

async function checkRegistered(
  variant: string,
  resolver: dns.Resolver,
): Promise<{ registered: boolean; ips: string[] }> {
  try {
    const ips = await resolver.resolve4(variant);
    return { registered: true, ips };
  } catch {
    return { registered: false, ips: [] };
  }
}

async function batchCheckRegistration(
  variants: string[],
  resolver: dns.Resolver,
  limit = MAX_DNS_CHECKS,
): Promise<Map<string, { registered: boolean; ips: string[] }>> {
  const results = new Map<string, { registered: boolean; ips: string[] }>();
  const toCheck = variants.slice(0, limit);
  const tasks = toCheck.map(async (v) => {
    const result = await checkRegistered(v, resolver);
    results.set(v, result);
  });
  await Promise.allSettled(tasks);
  return results;
}

// ─── Homoglyph Substitutions ───

const LATIN_HOMOGLYPHS: Record<string, string[]> = {
  o: ["0"],
  l: ["1", "i"],
  i: ["1", "l"],
  "0": ["o"],
  "1": ["l", "i"],
  rn: ["m"],
  m: ["rn"],
  cl: ["d"],
  d: ["cl"],
  vv: ["w"],
  w: ["vv"],
  n: ["nn"],
  nn: ["n"],
};

const CYRILLIC_HOMOGLYPHS: Record<string, string> = {
  a: "\u0430", // Cyrillic а
  e: "\u0435", // Cyrillic е
  o: "\u043e", // Cyrillic о
  c: "\u0441", // Cyrillic с
  p: "\u0440", // Cyrillic р
  y: "\u0443", // Cyrillic у
  x: "\u0445", // Cyrillic х
};

function generateHomoglyphs(name: string): string[] {
  const variants = new Set<string>();

  // Single-character substitutions
  for (let i = 0; i < name.length; i++) {
    const ch = name[i];
    const subs = LATIN_HOMOGLYPHS[ch];
    if (subs) {
      for (const sub of subs) {
        variants.add(name.slice(0, i) + sub + name.slice(i + 1));
      }
    }
  }

  // Multi-character substitutions (bigram)
  for (let i = 0; i < name.length - 1; i++) {
    const bigram = name.slice(i, i + 2);
    const subs = LATIN_HOMOGLYPHS[bigram];
    if (subs) {
      for (const sub of subs) {
        variants.add(name.slice(0, i) + sub + name.slice(i + 2));
      }
    }
  }

  // Cyrillic lookalikes (one char at a time)
  for (let i = 0; i < name.length; i++) {
    const ch = name[i];
    const cyrillic = CYRILLIC_HOMOGLYPHS[ch];
    if (cyrillic) {
      variants.add(name.slice(0, i) + cyrillic + name.slice(i + 1));
    }
  }

  return [...variants];
}

// ─── Bitsquat Generation ───

function generateBitsquats(name: string): string[] {
  const variants = new Set<string>();
  const validChars = /^[a-z0-9-]$/;

  for (let i = 0; i < name.length; i++) {
    const charCode = name.charCodeAt(i);
    for (let bit = 0; bit < 8; bit++) {
      const flipped = charCode ^ (1 << bit);
      const ch = String.fromCharCode(flipped);
      if (ch !== name[i] && validChars.test(ch)) {
        variants.add(name.slice(0, i) + ch + name.slice(i + 1));
      }
    }
  }

  return [...variants];
}

// ─── TLD Variations ───

const TLD_ALTERNATIVES = [
  "com", "co", "cm", "om", "net", "org", "io", "biz", "info",
  "xyz", "app", "dev", "me", "cc", "tv", "us", "uk",
];

function generateTldVariations(name: string, originalTld: string): string[] {
  const variants: string[] = [];
  for (const tld of TLD_ALTERNATIVES) {
    if (tld !== originalTld) {
      variants.push(`${name}.${tld}`);
    }
  }
  return variants;
}

// ─── Combosquat Generation ───

const DEFAULT_COMBO_KEYWORDS = [
  "login", "secure", "verify", "support", "account",
  "update", "confirm", "alert", "service", "help",
];

function generateCombosquats(name: string, tld: string, keywords: string[]): string[] {
  const variants = new Set<string>();
  for (const kw of keywords) {
    variants.add(`${name}-${kw}.${tld}`);
    variants.add(`${kw}-${name}.${tld}`);
  }
  // Also add common prefixes
  for (const prefix of ["my", "get"]) {
    variants.add(`${prefix}-${name}.${tld}`);
  }
  // Also add common suffixes
  for (const suffix of ["app", "api", "mail", "pay"]) {
    variants.add(`${name}-${suffix}.${tld}`);
  }
  return [...variants];
}

// ─── Soundsquat Generation ───

const SOUND_SUBSTITUTIONS: [string, string][] = [
  ["ph", "f"], ["f", "ph"],
  ["ck", "k"], ["k", "ck"],
  ["x", "ks"], ["z", "s"], ["s", "z"],
  ["ee", "ea"], ["ea", "ee"],
  ["oo", "u"], ["ou", "ow"], ["ow", "ou"],
  ["ie", "y"], ["y", "ie"],
];

function generateSoundsquats(name: string): string[] {
  const variants = new Set<string>();

  for (const [from, to] of SOUND_SUBSTITUTIONS) {
    let idx = 0;
    while (idx <= name.length - from.length) {
      const found = name.indexOf(from, idx);
      if (found === -1) break;
      variants.add(name.slice(0, found) + to + name.slice(found + from.length));
      idx = found + 1;
    }
  }

  return [...variants];
}

// ─── IDN Homograph Generation ───

const IDN_CHAR_MAP: Record<string, string[]> = {
  a: ["\u0430", "\u03b1", "\u0561"],           // Cyrillic а, Greek α, Armenian ա
  c: ["\u0441", "\u03f2"],                      // Cyrillic с, Greek ϲ
  d: ["\u0501"],                                // Cyrillic ԁ
  e: ["\u0435", "\u03b5"],                      // Cyrillic е, Greek ε
  g: ["\u0261"],                                // Latin ɡ
  h: ["\u04bb"],                                // Cyrillic һ
  i: ["\u0456", "\u03b9"],                      // Cyrillic і, Greek ι
  j: ["\u0458"],                                // Cyrillic ј
  k: ["\u03ba"],                                // Greek κ
  l: ["\u04cf"],                                // Cyrillic ӏ
  n: ["\u0578"],                                // Armenian ո
  o: ["\u043e", "\u03bf", "\u0585"],            // Cyrillic о, Greek ο, Armenian օ
  p: ["\u0440", "\u03c1"],                      // Cyrillic р, Greek ρ
  q: ["\u0566"],                                // Armenian զ
  s: ["\u0455"],                                // Cyrillic ѕ
  u: ["\u057d"],                                // Armenian ս
  v: ["\u0475"],                                // Cyrillic ѵ
  w: ["\u051d"],                                // Cyrillic ԝ
  x: ["\u0445", "\u03c7"],                      // Cyrillic х, Greek χ
  y: ["\u0443", "\u03b3"],                      // Cyrillic у, Greek γ
};

function generateIdnHomographs(name: string, tld: string): Array<{ visual: string; punycode: string }> {
  const variants: Array<{ visual: string; punycode: string }> = [];
  const seen = new Set<string>();

  // Single character substitution for each position
  for (let i = 0; i < name.length; i++) {
    const ch = name[i];
    const subs = IDN_CHAR_MAP[ch];
    if (!subs) continue;
    for (const sub of subs) {
      const visual = name.slice(0, i) + sub + name.slice(i + 1) + "." + tld;
      try {
        const url = new URL(`http://${visual}`);
        const punycode = url.hostname;
        if (!seen.has(punycode)) {
          seen.add(punycode);
          variants.push({ visual, punycode });
        }
      } catch {
        // Invalid IDN — skip
      }
    }
  }

  return variants;
}

// ─── Keyboard Proximity ───

const QWERTY_ADJACENT: Record<string, string[]> = {
  q: ["w", "a"],
  w: ["q", "e", "s"],
  e: ["w", "r", "d"],
  r: ["e", "t", "f"],
  t: ["r", "y", "g"],
  y: ["t", "u", "h"],
  u: ["y", "i", "j"],
  i: ["u", "o", "k"],
  o: ["i", "p", "l"],
  p: ["o", "l"],
  a: ["q", "w", "s", "z"],
  s: ["a", "w", "e", "d", "z", "x"],
  d: ["s", "e", "r", "f", "x", "c"],
  f: ["d", "r", "t", "g", "c", "v"],
  g: ["f", "t", "y", "h", "v", "b"],
  h: ["g", "y", "u", "j", "b", "n"],
  j: ["h", "u", "i", "k", "n", "m"],
  k: ["j", "i", "o", "l", "m"],
  l: ["k", "o", "p"],
  z: ["a", "s", "x"],
  x: ["z", "s", "d", "c"],
  c: ["x", "d", "f", "v"],
  v: ["c", "f", "g", "b"],
  b: ["v", "g", "h", "n"],
  n: ["b", "h", "j", "m"],
  m: ["n", "j", "k"],
};

function generateKeyboardProximity(name: string): string[] {
  const variants = new Set<string>();
  const validChars = /^[a-z0-9-]$/;

  // Adjacent key substitution
  for (let i = 0; i < name.length; i++) {
    const ch = name[i];
    const adjacent = QWERTY_ADJACENT[ch];
    if (adjacent) {
      for (const adj of adjacent) {
        variants.add(name.slice(0, i) + adj + name.slice(i + 1));
      }
    }
  }

  // Character omission
  for (let i = 0; i < name.length; i++) {
    const omitted = name.slice(0, i) + name.slice(i + 1);
    if (omitted.length > 0) {
      variants.add(omitted);
    }
  }

  // Character doubling
  for (let i = 0; i < name.length; i++) {
    if (validChars.test(name[i])) {
      variants.add(name.slice(0, i) + name[i] + name[i] + name.slice(i + 1));
    }
  }

  // Adjacent character swap
  for (let i = 0; i < name.length - 1; i++) {
    variants.add(name.slice(0, i) + name[i + 1] + name[i] + name.slice(i + 2));
  }

  return [...variants];
}

// ─── Tool 1: typo_homoglyph ───

const typoHomoglyph: ToolDef = {
  name: "typo_homoglyph",
  description:
    "Generate visually similar (homoglyph) domain variants using confusable characters like o/0, l/1, rn/m, cl/d, vv/w plus Cyrillic lookalikes. Checks DNS registration for each variant.",
  schema: {
    domain: z.string().describe("Target domain to generate homoglyph variants for (e.g. 'example.com')"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const { name, tld } = splitDomain(domain);
    const resolver = createResolver();

    const homoglyphs = generateHomoglyphs(name);
    const variants = homoglyphs.map((h) => `${h}.${tld}`);
    const registrationMap = await batchCheckRegistration(variants, resolver);

    const results = variants.map((v) => {
      const reg = registrationMap.get(v);
      return {
        variant: v,
        registered: reg?.registered ?? false,
        ips: reg?.ips ?? [],
      };
    });

    const registered = results.filter((r) => r.registered);

    return json({
      original: domain,
      technique: "homoglyph",
      total_variants: variants.length,
      checked: Math.min(variants.length, MAX_DNS_CHECKS),
      registered_count: registered.length,
      registered_variants: registered,
      all_variants: results,
    });
  },
};

// ─── Tool 2: typo_bitsquat ───

const typoBitsquat: ToolDef = {
  name: "typo_bitsquat",
  description:
    "Generate all single-bit-flip variants of each character in the domain name. Filters to valid domain characters [a-z0-9-] and checks DNS registration.",
  schema: {
    domain: z.string().describe("Target domain to generate bitsquat variants for (e.g. 'example.com')"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const { name, tld } = splitDomain(domain);
    const resolver = createResolver();

    const bitsquats = generateBitsquats(name);
    const variants = bitsquats.map((b) => `${b}.${tld}`);
    const registrationMap = await batchCheckRegistration(variants, resolver);

    const results = variants.map((v) => {
      const reg = registrationMap.get(v);
      return {
        variant: v,
        registered: reg?.registered ?? false,
        ips: reg?.ips ?? [],
      };
    });

    const registered = results.filter((r) => r.registered);

    return json({
      original: domain,
      technique: "bitsquat",
      total_variants: variants.length,
      checked: Math.min(variants.length, MAX_DNS_CHECKS),
      registered_count: registered.length,
      registered_variants: registered,
      all_variants: results,
    });
  },
};

// ─── Tool 3: typo_tld_variation ───

const typoTldVariation: ToolDef = {
  name: "typo_tld_variation",
  description:
    "Test common TLD confusions for a domain (e.g. .com to .co, .cm, .om, .net, .org, .io, etc.). Resolves each and reports registered ones with IPs.",
  schema: {
    domain: z.string().describe("Target domain to test TLD variations for (e.g. 'example.com')"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const { name, tld } = splitDomain(domain);
    const resolver = createResolver();

    const variants = generateTldVariations(name, tld);
    const registrationMap = await batchCheckRegistration(variants, resolver);

    const results = variants.map((v) => {
      const reg = registrationMap.get(v);
      return {
        variant: v,
        registered: reg?.registered ?? false,
        ips: reg?.ips ?? [],
      };
    });

    const registered = results.filter((r) => r.registered);

    return json({
      original: domain,
      technique: "tld_variation",
      total_variants: variants.length,
      registered_count: registered.length,
      registered_variants: registered,
      all_variants: results,
    });
  },
};

// ─── Tool 4: typo_combosquat ───

const typoCombosquat: ToolDef = {
  name: "typo_combosquat",
  description:
    "Generate brand+keyword combination domains (e.g. domain-login, domain-secure, my-domain). Uses default or custom keywords. Checks DNS registration.",
  schema: {
    domain: z.string().describe("Target domain to generate combosquat variants for (e.g. 'example.com')"),
    keywords: z
      .array(z.string())
      .optional()
      .describe("Custom keywords to combine with the domain name. Defaults: login, secure, verify, support, account, update, confirm, alert, service, help"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const { name, tld } = splitDomain(domain);
    const keywords = (args.keywords as string[] | undefined) ?? DEFAULT_COMBO_KEYWORDS;
    const resolver = createResolver();

    const variants = generateCombosquats(name, tld, keywords);
    const registrationMap = await batchCheckRegistration(variants, resolver);

    const results = variants.map((v) => {
      const reg = registrationMap.get(v);
      return {
        variant: v,
        registered: reg?.registered ?? false,
        ips: reg?.ips ?? [],
      };
    });

    const registered = results.filter((r) => r.registered);

    return json({
      original: domain,
      technique: "combosquat",
      keywords_used: keywords,
      total_variants: variants.length,
      checked: Math.min(variants.length, MAX_DNS_CHECKS),
      registered_count: registered.length,
      registered_variants: registered,
      all_variants: results,
    });
  },
};

// ─── Tool 5: typo_soundsquat ───

const typoSoundsquat: ToolDef = {
  name: "typo_soundsquat",
  description:
    "Generate phonetically similar domain variants using sound substitutions (e.g. ph/f, ck/k, ee/ea, oo/u). Checks DNS registration.",
  schema: {
    domain: z.string().describe("Target domain to generate soundsquat variants for (e.g. 'facebook.com')"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const { name, tld } = splitDomain(domain);
    const resolver = createResolver();

    const soundsquats = generateSoundsquats(name);
    const variants = soundsquats.map((s) => `${s}.${tld}`);
    const registrationMap = await batchCheckRegistration(variants, resolver);

    const results = variants.map((v) => {
      const reg = registrationMap.get(v);
      return {
        variant: v,
        registered: reg?.registered ?? false,
        ips: reg?.ips ?? [],
      };
    });

    const registered = results.filter((r) => r.registered);

    return json({
      original: domain,
      technique: "soundsquat",
      total_variants: variants.length,
      checked: Math.min(variants.length, MAX_DNS_CHECKS),
      registered_count: registered.length,
      registered_variants: registered,
      all_variants: results,
    });
  },
};

// ─── Tool 6: typo_idn_homograph ───

const typoIdnHomograph: ToolDef = {
  name: "typo_idn_homograph",
  description:
    "Generate IDN homograph attack variants using Cyrillic, Greek, and Armenian characters that look identical to Latin. Reports visual rendering, punycode form, and DNS registration status.",
  schema: {
    domain: z.string().describe("Target domain to generate IDN homograph variants for (e.g. 'apple.com')"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const { name, tld } = splitDomain(domain);
    const resolver = createResolver();

    const idnVariants = generateIdnHomographs(name, tld);
    const punyDomains = idnVariants.map((v) => v.punycode);
    const registrationMap = await batchCheckRegistration(punyDomains, resolver);

    const results = idnVariants.map((v) => {
      const reg = registrationMap.get(v.punycode);
      return {
        visual: v.visual,
        punycode: v.punycode,
        registered: reg?.registered ?? false,
        ips: reg?.ips ?? [],
      };
    });

    const registered = results.filter((r) => r.registered);

    return json({
      original: domain,
      technique: "idn_homograph",
      total_variants: idnVariants.length,
      checked: Math.min(idnVariants.length, MAX_DNS_CHECKS),
      registered_count: registered.length,
      registered_variants: registered,
      all_variants: results,
    });
  },
};

// ─── Tool 7: typo_keyboard_proximity ───

const typoKeyboardProximity: ToolDef = {
  name: "typo_keyboard_proximity",
  description:
    "Generate QWERTY keyboard proximity typosquat variants: adjacent key substitution, character omission, character doubling, and adjacent character swap. Checks DNS registration.",
  schema: {
    domain: z.string().describe("Target domain to generate keyboard proximity variants for (e.g. 'google.com')"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const { name, tld } = splitDomain(domain);
    const resolver = createResolver();

    const proximityVariants = generateKeyboardProximity(name);
    const variants = proximityVariants
      .filter((v) => v.length > 0 && /^[a-z0-9-]+$/.test(v))
      .map((v) => `${v}.${tld}`);
    const registrationMap = await batchCheckRegistration(variants, resolver);

    const results = variants.map((v) => {
      const reg = registrationMap.get(v);
      return {
        variant: v,
        registered: reg?.registered ?? false,
        ips: reg?.ips ?? [],
      };
    });

    const registered = results.filter((r) => r.registered);

    return json({
      original: domain,
      technique: "keyboard_proximity",
      total_variants: variants.length,
      checked: Math.min(variants.length, MAX_DNS_CHECKS),
      registered_count: registered.length,
      registered_variants: registered,
      all_variants: results,
    });
  },
};

// ─── Tool 8: typo_full_scan ───

const typoFullScan: ToolDef = {
  name: "typo_full_scan",
  description:
    "Run all 7 typosquatting detection techniques (homoglyph, bitsquat, TLD variation, combosquat, soundsquat, IDN homograph, keyboard proximity). Deduplicates across techniques. Optionally resolves each variant to report only registered domains.",
  schema: {
    domain: z.string().describe("Target domain to run full typosquat scan on (e.g. 'example.com')"),
    check_registered: z
      .boolean()
      .optional()
      .describe("Whether to resolve each variant via DNS to check registration (default: true)"),
  },
  async execute(args) {
    const domain = (args.domain as string).toLowerCase().trim();
    const checkRegistered = (args.check_registered as boolean | undefined) ?? true;
    const { name, tld } = splitDomain(domain);
    const resolver = createResolver();

    // Generate all variants per technique
    const techniques: Record<string, string[]> = {};

    // Homoglyph
    const homoglyphs = generateHomoglyphs(name).map((h) => `${h}.${tld}`);
    techniques.homoglyph = homoglyphs;

    // Bitsquat
    const bitsquats = generateBitsquats(name).map((b) => `${b}.${tld}`);
    techniques.bitsquat = bitsquats;

    // TLD variation
    const tldVars = generateTldVariations(name, tld);
    techniques.tld_variation = tldVars;

    // Combosquat
    const combos = generateCombosquats(name, tld, DEFAULT_COMBO_KEYWORDS);
    techniques.combosquat = combos;

    // Soundsquat
    const sounds = generateSoundsquats(name).map((s) => `${s}.${tld}`);
    techniques.soundsquat = sounds;

    // IDN Homograph
    const idnVariants = generateIdnHomographs(name, tld);
    techniques.idn_homograph = idnVariants.map((v) => v.punycode);

    // Keyboard proximity
    const kbVariants = generateKeyboardProximity(name)
      .filter((v) => v.length > 0 && /^[a-z0-9-]+$/.test(v))
      .map((v) => `${v}.${tld}`);
    techniques.keyboard_proximity = kbVariants;

    // Deduplicate across all techniques
    const allUnique = new Set<string>();
    const techniqueBreakdown: Record<string, { total: number; unique: string[] }> = {};

    for (const [technique, variants] of Object.entries(techniques)) {
      const unique: string[] = [];
      for (const v of variants) {
        if (!allUnique.has(v) && v !== domain) {
          allUnique.add(v);
          unique.push(v);
        }
      }
      techniqueBreakdown[technique] = { total: variants.length, unique };
    }

    const allVariants = [...allUnique];

    if (!checkRegistered) {
      return json({
        original: domain,
        technique: "full_scan",
        total_unique_variants: allVariants.length,
        check_registered: false,
        per_technique: Object.fromEntries(
          Object.entries(techniqueBreakdown).map(([k, v]) => [k, { total: v.total, unique_count: v.unique.length }]),
        ),
        all_variants: allVariants,
      });
    }

    // DNS check (limited to MAX_DNS_CHECKS)
    const registrationMap = await batchCheckRegistration(allVariants, resolver);

    const registeredVariants: Array<{ variant: string; ips: string[]; techniques: string[] }> = [];

    for (const [variant, reg] of registrationMap) {
      if (reg.registered) {
        // Find which techniques generated this variant
        const fromTechniques: string[] = [];
        for (const [technique, breakdown] of Object.entries(techniqueBreakdown)) {
          if (breakdown.unique.includes(variant)) {
            fromTechniques.push(technique);
          }
        }
        registeredVariants.push({
          variant,
          ips: reg.ips,
          techniques: fromTechniques,
        });
      }
    }

    return json({
      original: domain,
      technique: "full_scan",
      total_unique_variants: allVariants.length,
      checked: Math.min(allVariants.length, MAX_DNS_CHECKS),
      registered_count: registeredVariants.length,
      registered_variants: registeredVariants,
      per_technique: Object.fromEntries(
        Object.entries(techniqueBreakdown).map(([k, v]) => [k, { total: v.total, unique_count: v.unique.length }]),
      ),
    });
  },
};

// ─── Export ───

export const typoTools: ToolDef[] = [
  typoHomoglyph,
  typoBitsquat,
  typoTldVariation,
  typoCombosquat,
  typoSoundsquat,
  typoIdnHomograph,
  typoKeyboardProximity,
  typoFullScan,
];

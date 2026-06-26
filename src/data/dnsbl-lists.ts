export interface DnsblEntry {
  name: string;
  domain: string;
  type: "ip" | "domain";
  category: string;
}

export const DNSBL_LISTS: DnsblEntry[] = [
  // ─── IP-based Blocklists ───
  { name: "Spamhaus ZEN", domain: "zen.spamhaus.org", type: "ip", category: "spam" },
  { name: "Spamhaus SBL", domain: "sbl.spamhaus.org", type: "ip", category: "spam" },
  { name: "Spamhaus XBL", domain: "xbl.spamhaus.org", type: "ip", category: "exploit" },
  { name: "Spamhaus PBL", domain: "pbl.spamhaus.org", type: "ip", category: "policy" },
  { name: "Spamhaus CSS", domain: "sbl-xbl.spamhaus.org", type: "ip", category: "spam" },
  { name: "Barracuda RBL", domain: "b.barracudacentral.org", type: "ip", category: "spam" },
  { name: "SpamCop", domain: "bl.spamcop.net", type: "ip", category: "spam" },
  { name: "CBL", domain: "cbl.abuseat.org", type: "ip", category: "exploit" },
  { name: "SORBS Spam", domain: "spam.dnsbl.sorbs.net", type: "ip", category: "spam" },
  { name: "SORBS Recent", domain: "recent.spam.dnsbl.sorbs.net", type: "ip", category: "spam" },
  { name: "SORBS Web", domain: "web.dnsbl.sorbs.net", type: "ip", category: "exploit" },
  { name: "SORBS DUHL", domain: "duhl.dnsbl.sorbs.net", type: "ip", category: "dynamic" },
  { name: "SORBS Zombie", domain: "zombie.dnsbl.sorbs.net", type: "ip", category: "botnet" },
  { name: "SORBS HTTP", domain: "http.dnsbl.sorbs.net", type: "ip", category: "proxy" },
  { name: "SORBS SOCKS", domain: "socks.dnsbl.sorbs.net", type: "ip", category: "proxy" },
  { name: "SORBS Misc", domain: "misc.dnsbl.sorbs.net", type: "ip", category: "misc" },
  { name: "NJABL", domain: "combined.njabl.org", type: "ip", category: "spam" },
  { name: "UCEPROTECT-1", domain: "dnsbl-1.uceprotect.net", type: "ip", category: "spam" },
  { name: "UCEPROTECT-2", domain: "dnsbl-2.uceprotect.net", type: "ip", category: "spam" },
  { name: "UCEPROTECT-3", domain: "dnsbl-3.uceprotect.net", type: "ip", category: "spam" },
  { name: "PSBL", domain: "psbl.surriel.com", type: "ip", category: "spam" },
  { name: "WPBL", domain: "db.wpbl.info", type: "ip", category: "spam" },
  { name: "Truncate", domain: "truncate.gbudb.net", type: "ip", category: "spam" },
  { name: "DroneBL", domain: "dnsbl.dronebl.org", type: "ip", category: "botnet" },
  { name: "EFnet RBL", domain: "rbl.efnetrbl.org", type: "ip", category: "abuse" },
  { name: "Abuse.ch SSLBL", domain: "sslbl.abuse.ch", type: "ip", category: "malware" },
  { name: "JustSpam", domain: "dnsbl.justspam.org", type: "ip", category: "spam" },
  { name: "BlockList.de", domain: "all.bl.blocklist.de", type: "ip", category: "abuse" },
  { name: "Mailspike BL", domain: "bl.mailspike.net", type: "ip", category: "spam" },
  { name: "NiX Spam", domain: "ix.dnsbl.manitu.net", type: "ip", category: "spam" },
  { name: "UCEProtect Level 1", domain: "dnsbl-1.uceprotect.net", type: "ip", category: "spam" },
  { name: "DNSBL.info", domain: "dnsbl.info", type: "ip", category: "spam" },
  { name: "Invaluement ivmSIP", domain: "sip.invaluement.com", type: "ip", category: "spam" },
  { name: "S5H.net", domain: "all.s5h.net", type: "ip", category: "spam" },
  { name: "Backscatterer", domain: "ips.backscatterer.org", type: "ip", category: "backscatter" },

  // ─── Domain-based Blocklists ───
  { name: "Spamhaus DBL", domain: "dbl.spamhaus.org", type: "domain", category: "spam" },
  { name: "SURBL Multi", domain: "multi.surbl.org", type: "domain", category: "spam" },
  { name: "URIBL", domain: "multi.uribl.com", type: "domain", category: "spam" },
  { name: "Spamhaus ZRD", domain: "zrd.spamhaus.org", type: "domain", category: "newly-registered" },
  { name: "SURBL Phishing", domain: "phishing.surbl.org", type: "domain", category: "phishing" },
  { name: "SURBL Malware", domain: "malware.surbl.org", type: "domain", category: "malware" },
  { name: "SURBL Cracked", domain: "cr.surbl.org", type: "domain", category: "compromised" },
  { name: "SURBL Abuse", domain: "abuse.surbl.org", type: "domain", category: "abuse" },
  { name: "SEM Fresh", domain: "fresh.spameatingmonkey.net", type: "domain", category: "newly-registered" },
  { name: "SEM URI", domain: "uribl.spameatingmonkey.net", type: "domain", category: "spam" },
  { name: "SEM URIRED", domain: "urired.spameatingmonkey.net", type: "domain", category: "spam" },
  { name: "ivmURI", domain: "sip24.invaluement.com", type: "domain", category: "spam" },
  { name: "0Spam DBL", domain: "dbl.0spam.org", type: "domain", category: "spam" },
  { name: "abuse.ch URLhaus", domain: "urlhaus.abuse.ch", type: "domain", category: "malware" },
];

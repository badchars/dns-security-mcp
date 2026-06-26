# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] — 2025-06-25

### Added

Initial release with **103 tools** across **13 categories** for comprehensive DNS security analysis.

#### DNS Recon (12 tools)

- `dns_lookup` — Multi-type DNS record lookup (A, AAAA, MX, NS, TXT, CNAME, SOA, SRV, CAA, PTR, NAPTR, TLSA)
- `dns_reverse` — Reverse DNS lookup for IP addresses with PTR record resolution
- `dns_zone_transfer` — Attempt AXFR zone transfer against domain nameservers
- `dns_subdomain_enum` — Subdomain enumeration via DNS brute-force with configurable wordlist
- `dns_cache_snoop` — DNS cache snooping to detect cached records on remote resolvers
- `dns_nsec_walk` — NSEC/NSEC3 zone walking to enumerate DNSSEC-signed zones
- `dns_wildcard_detect` — Detect wildcard DNS records and analyze their scope
- `dns_server_fingerprint` — Fingerprint DNS server software via response characteristics
- `dns_recursive_check` — Test if a DNS server allows recursive queries from external sources
- `dns_propagation` — Check DNS record propagation across multiple global resolvers
- `dns_split_horizon` — Detect split-horizon DNS by comparing responses from internal vs external resolvers
- `dns_ttl_analysis` — Analyze TTL values across record types for security and performance insights

#### DNSSEC Validation (8 tools)

- `dnssec_validate` — Full DNSSEC validation chain from root to domain
- `dnssec_check_ds` — Verify DS records match DNSKEY records at parent zone
- `dnssec_check_dnskey` — Analyze DNSKEY records for algorithm strength and key properties
- `dnssec_check_rrsig` — Validate RRSIG signatures and check expiration dates
- `dnssec_check_nsec` — Analyze NSEC/NSEC3 records for authenticated denial of existence
- `dnssec_algorithm_audit` — Audit DNSSEC algorithms for deprecated or weak choices
- `dnssec_key_rollover` — Detect ongoing DNSSEC key rollovers and validate transition state
- `dnssec_full_audit` — Comprehensive DNSSEC audit combining all validation checks

#### Email Security (9 tools)

- `email_check_spf` — Parse and validate SPF records with mechanism analysis
- `email_check_dkim` — Check DKIM records for configured selectors with key analysis
- `email_check_dmarc` — Analyze DMARC policy, reporting URIs, and alignment settings
- `email_check_bimi` — Verify BIMI records and VMC certificate references
- `email_check_mta_sts` — Validate MTA-STS policy and TLS enforcement configuration
- `email_check_dane` — Check DANE TLSA records for email server certificate pinning
- `email_check_ptr` — Verify PTR records for mail server IP addresses (FCrDNS)
- `email_spoofability_score` — Calculate email spoofability risk score based on SPF/DKIM/DMARC
- `email_full_audit` — Comprehensive email security audit across all protocols

#### Hijacking Detection (9 tools)

- `hijack_dangling_cname` — Detect dangling CNAME records pointing to unregistered or deprovisioned services
- `hijack_dangling_ns` — Detect dangling NS delegations to non-authoritative nameservers
- `hijack_dangling_mx` — Detect dangling MX records pointing to non-existent mail servers
- `hijack_ns_delegation` — Audit NS delegation chain for lame delegations and inconsistencies
- `hijack_dns_rebinding` — Test for DNS rebinding vulnerability via rapid TTL and IP switching
- `hijack_registrar_security` — Check domain registrar lock status and transfer protection
- `hijack_change_monitor` — Monitor DNS records for unexpected changes over time
- `hijack_subdomain_takeover` — Check subdomains against known takeover fingerprints for cloud services
- `hijack_bgp_impact` — Assess BGP hijack impact on DNS infrastructure

#### Tunneling Detection (7 tools)

- `tunnel_entropy_analysis` — Analyze Shannon entropy of DNS query labels to detect encoded data
- `tunnel_query_length` — Detect abnormally long DNS queries indicative of data exfiltration
- `tunnel_txt_payload` — Analyze TXT record responses for encoded tunnel payloads
- `tunnel_record_anomaly` — Detect anomalous DNS record type usage patterns
- `tunnel_tool_signatures` — Match DNS traffic patterns against known tunneling tool signatures
- `tunnel_covert_channel` — Detect covert channels using DNS timing and record patterns
- `tunnel_full_scan` — Comprehensive DNS tunneling analysis combining all detection methods

#### Certificate Transparency (7 tools)

- `ct_search` — Search Certificate Transparency logs for certificates issued to a domain
- `ct_wildcard_audit` — Audit wildcard certificates in CT logs for over-scoped issuance
- `ct_unauthorized_detect` — Detect potentially unauthorized certificate issuances
- `ct_monitor` — Set up monitoring for new certificate issuances via CT logs
- `ct_check_caa` — Verify CAA records restrict certificate issuance to authorized CAs
- `ct_cert_inventory` — Build a complete certificate inventory from CT logs
- `ct_expiry_monitor` — Monitor certificate expiration dates from CT log data

#### Domain Intelligence (10 tools)

- `domain_whois` — WHOIS lookup with parsed registrar, dates, and contact fields
- `domain_age` — Calculate domain age and analyze registration timeline
- `domain_history` — Retrieve historical DNS records and WHOIS changes
- `domain_expiry_risk` — Assess domain expiration risk and renewal status
- `domain_parked_detect` — Detect parked, for-sale, or placeholder domains
- `domain_dga_detect` — Detect algorithmically generated domain names (DGA)
- `domain_newly_registered` — Check if a domain was recently registered (potential phishing)
- `domain_reputation` — Multi-source domain reputation scoring
- `domain_hosting_info` — Identify hosting provider, ASN, and infrastructure details
- `domain_related` — Find related domains via shared infrastructure and registration patterns

#### Typosquatting Detection (8 tools)

- `typo_homoglyph` — Generate and check homoglyph variations (visual lookalike characters)
- `typo_bitsquat` — Generate and check bit-flip domain variations (bitsquatting)
- `typo_tld_variation` — Check domain across alternative TLD registrations
- `typo_combosquat` — Generate and check combosquatting variations with common prefixes/suffixes
- `typo_soundsquat` — Generate and check phonetically similar domain variations
- `typo_idn_homograph` — Detect IDN homograph attacks using Unicode confusables
- `typo_keyboard_proximity` — Generate and check keyboard-proximity typo variations
- `typo_full_scan` — Comprehensive typosquatting scan combining all detection methods

#### Blocklist & Reputation (6 tools)

- `bl_check_dnsbl` — Check IP/domain against DNS-based blocklists (DNSBL)
- `bl_check_surbl` — Check domain against URI/SURBL spam blocklists
- `bl_check_phishing` — Check domain against known phishing feed databases
- `bl_check_malware` — Check domain against malware distribution blocklists
- `bl_fast_flux_detect` — Detect fast-flux DNS networks via rapid IP rotation analysis
- `bl_domain_score` — Calculate composite domain threat score from multiple blocklists

#### Infrastructure Security (9 tools)

- `infra_open_resolver` — Test if a DNS server is an open resolver accessible to the public
- `infra_amplification` — Assess DNS amplification attack potential via response-to-query ratio
- `infra_rate_limiting` — Test DNS server rate limiting and response throttling
- `infra_software_cve` — Check DNS server software version against known CVEs
- `infra_edns_compliance` — Test EDNS(0) compliance and extension support
- `infra_tcp_fallback` — Verify DNS TCP fallback works for large responses
- `infra_dns_cookie` — Test DNS cookie (RFC 7873) support for spoofing protection
- `infra_axfr_protection` — Verify zone transfer restrictions are properly configured
- `infra_ns_diversity` — Analyze nameserver diversity across networks, ASNs, and providers

#### DNS Privacy (6 tools)

- `privacy_doh_test` — Test DNS-over-HTTPS (DoH) endpoint availability and compliance
- `privacy_dot_test` — Test DNS-over-TLS (DoT) endpoint availability and certificate validation
- `privacy_doq_test` — Test DNS-over-QUIC (DoQ) endpoint availability
- `privacy_ecs_leak` — Test for EDNS Client Subnet (ECS) privacy leakage
- `privacy_resolver_audit` — Audit resolver privacy practices and data handling policies
- `privacy_leak_test` — Test for DNS query leakage across resolver boundaries

#### Threat Intelligence (7 tools)

- `threat_passive_dns` — Query passive DNS databases for historical resolution data
- `threat_cohosting` — Discover domains co-hosted on the same IP infrastructure
- `threat_ip_to_domains` — Reverse-map IP addresses to all associated domain names
- `threat_malicious_feed` — Check domain/IP against curated threat intelligence feeds
- `threat_c2_detect` — Detect command-and-control (C2) communication patterns in DNS
- `threat_actor_infra` — Map threat actor infrastructure via DNS pivot analysis
- `threat_sinkhole_check` — Check if a domain resolves to a known DNS sinkhole

#### Reporting & Compliance (5 tools)

- `report_rfc_compliance` — Check DNS configuration against relevant RFC standards
- `report_best_practice` — Evaluate DNS setup against industry best practices
- `report_full_audit` — Generate a comprehensive DNS security audit report
- `report_generate` — Generate formatted reports from previous tool results
- `report_compare` — Compare DNS security posture between two domains or over time

### Infrastructure

- MCP server with stdio transport via `@modelcontextprotocol/sdk`
- TypeScript strict mode with ESM modules
- Zod-based input validation with descriptive schemas
- Raw DNS wire-format support via `dns-packet`
- Node.js built-in DNS, TLS, HTTPS, Net, Dgram, Crypto modules
- Per-provider rate limiting and TTL caching
- CLI mode with `--list`, `--tool`, and `--help` flags
- Graceful degradation when optional API keys are missing

[0.1.0]: https://github.com/orhanyildirim/dns-security-mcp/releases/tag/v0.1.0

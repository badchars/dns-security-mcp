<p align="center">
  <a href="../README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  <strong>한국어</strong> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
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

<h3 align="center">AI 에이전트를 위한 가장 포괄적인 DNS 보안 도구 모음.</h3>

<p align="center">
  DNSSEC 유효성 검사, 서브도메인 탈취 탐지, DNS 터널링 분석, 타이포스쿼팅, 이메일 보안 감사, 인증서 투명성 모니터링, 차단 목록 검사, 인프라 보안 강화 &mdash; 하나의 MCP 서버로 통합.<br>
  <b>103개 도구. 13개 카테고리. 3개 의존성. 100% 로컬.</b> 핵심 기능에 외부 API 호출이 필요하지 않습니다.
</p>

<br>

<p align="center">
  <a href="#문제점">문제점</a> &bull;
  <a href="#차별점">차별점</a> &bull;
  <a href="#빠른-시작">빠른 시작</a> &bull;
  <a href="#ai가-할-수-있는-것">AI가 할 수 있는 것</a> &bull;
  <a href="#도구-레퍼런스-103개-도구">도구 (103)</a> &bull;
  <a href="#설정">설정</a> &bull;
  <a href="#cli-사용법">CLI 사용법</a> &bull;
  <a href="#아키텍처">아키텍처</a> &bull;
  <a href="../CONTRIBUTING.md">기여하기</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 Tools">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 Dependencies">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API Keys Optional">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp 데모" width="800">
</p>

---

## 문제점

DNS는 모든 인터넷 서비스의 기반이며, 가장 간과되는 공격 표면입니다. 잘못 구성된 DNSSEC, 잔존하는 CNAME 레코드, 누락된 SPF/DKIM/DMARC, DNS 터널링, 타이포스쿼팅 도메인, 만료되는 인증서, 오픈 리졸버 &mdash; 공격 벡터는 어디에나 있지만 이를 탐지하는 도구는 수십 개의 전문 유틸리티에 분산되어 있으며, 각각 고유한 문법, 고유한 출력 형식, 고유한 학습 곡선을 가지고 있습니다.

```
기존 DNS 보안 워크플로:
  DNS 레코드 확인                  ->  dig / nslookup (수동 파싱)
  DNSSEC 유효성 검사               ->  dnsviz.net 웹 UI + delv CLI
  이메일 보안 감사                  ->  mxtoolbox.com + dmarcian.com (2개 웹 UI)
  서브도메인 탈취 탐지              ->  subjack / nuclei + 수동 CNAME 검토
  DNS 터널링 탐지                  ->  Wireshark pcap + 커스텀 스크립트
  인증서 모니터링                   ->  crt.sh 웹 UI + certspotter
  타이포스쿼팅 검사                 ->  dnstwist CLI + 수동 검토
  차단 목록 스캔                   ->  multirbl.valli.org + spamhaus 조회
  인프라 테스트                    ->  여러 CLI 도구 + 웹 검사기
  컴플라이언스 보고서 생성           ->  모든 것을 문서에 복사-붙여넣기
  ─────────────────────────────────
  합계: 8개 이상의 도구, 5개 이상의 웹 UI, 수 시간의 수동 상관 분석
```

**dns-security-mcp**는 [Model Context Protocol](https://modelcontextprotocol.io)을 통해 AI 에이전트에 13개 카테고리에 걸친 103개 도구를 제공합니다. 에이전트는 DNS 정찰 수행, DNSSEC 체인 검증, 이메일 인증 감사, 하이재킹 위험 탐지, 터널링 식별, 인증서 모니터링, 타이포스쿼팅 포착, 차단 목록 검사, 인프라 보안 강화, 컴플라이언스 보고서 생성을 수행합니다 &mdash; 모두 단일 대화에서, 모두 로컬 DNS 쿼리로.

```
dns-security-mcp 사용 시:
  사용자: "example.com에 대한 전체 보안 감사를 실행해줘"

  에이전트: -> dns_lookup: 14개 레코드 유형 확인, 3개 네임서버 발견
           -> dnssec_full_audit: DNSSEC 서명됨, 체인 유효, RRSIG 12일 후 만료
           -> email_full_audit: SPF 존재 (엄격), DKIM 발견 (3개 셀렉터),
              DMARC p=reject — 우수한 이메일 보안
           -> hijack_subdomain_takeover: 2개의 잔존 CNAME 탐지 (staging, old-api)
           -> ct_unauthorized_detect: 비인가 CA로부터 발급된 인증서 1개 발견
           -> bl_domain_score: 위험 점수 15/100 — 안전
           -> infra_ns_diversity: 3개 ASN에 4개 NS — 우수한 다양성
           -> report_generate: 전체 SARIF 보고서 생성됨

           "example.com은 강력한 DNS 및 이메일 보안 체계를 갖추고 있습니다.
            두 가지 중요 발견 사항: staging.example.com과 old-api.example.com이
            폐기된 서비스를 가리키는 잔존 CNAME 레코드를 보유하고 있습니다 —
            즉각적인 서브도메인 탈취 위험이 있습니다. CT 로그에서 비인가
            CA(Let's Debug)로부터 발급된 인증서 1개가 발견되었습니다. DNSSEC RRSIG가
            12일 후 만료됩니다 — 키 순환을 예약하세요."
```

---

## 차별점

대부분의 DNS 도구는 원시 레코드만 제공합니다. dns-security-mcp는 AI 에이전트에게 **전체 DNS 공격 표면을 동시에 분석할 수 있는 능력**을 부여합니다.

<table>
<thead>
<tr>
<th></th>
<th>기존 접근 방식</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>인터페이스</b></td>
<td>8개 이상의 CLI 도구, 5개 이상의 웹 UI, 수동 파싱</td>
<td>MCP &mdash; AI 에이전트가 대화형으로 도구를 호출</td>
</tr>
<tr>
<td><b>범위</b></td>
<td>한 번에 하나의 카테고리</td>
<td>13개 카테고리, 103개 도구를 병렬로 쿼리</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>시각화는 dnsviz.net, 유효성 검사는 delv</td>
<td>에이전트가 전체 신뢰 체인을 검증하고, DS/DNSKEY/RRSIG/NSEC를 확인하며, 알고리즘을 감사하고, 키 순환을 탐지</td>
</tr>
<tr>
<td><b>이메일 보안</b></td>
<td>mxtoolbox + dmarcian + 수동 검사</td>
<td>에이전트가 SPF + DKIM (12개 셀렉터) + DMARC + BIMI + MTA-STS + DANE + PTR + 스푸핑 가능성 점수를 확인</td>
</tr>
<tr>
<td><b>하이재킹</b></td>
<td>CNAME은 subjack, NS/MX는 수동 검토</td>
<td>에이전트가 잔존 CNAME + NS + MX, 위임 체인, DNS 리바인딩, 등록 기관 보안, BGP 영향을 확인</td>
</tr>
<tr>
<td><b>터널링</b></td>
<td>Wireshark + 커스텀 스크립트</td>
<td>에이전트가 엔트로피 분석, 길이 검사, TXT 페이로드 탐지, 도구 시그니처(iodine, dnscat2, Cobalt Strike), 은닉 채널 타이밍 분석을 수행</td>
</tr>
<tr>
<td><b>API 키</b></td>
<td>다양하며, 대부분 필수</td>
<td>100% 로컬 핵심 &mdash; API 키는 보강용으로만 선택 사항</td>
</tr>
<tr>
<td><b>의존성</b></td>
<td>수십 개의 도구 설치 필요</td>
<td><code>npx dns-security-mcp</code> &mdash; 3개 의존성, 설정 불필요</td>
</tr>
<tr>
<td><b>출력</b></td>
<td>원시 텍스트, 수동 상관 분석</td>
<td>JSON, Markdown 또는 SARIF 보고서 &mdash; AI가 자동으로 결과를 상관 분석</td>
</tr>
</tbody>
</table>

---

## 빠른 시작

### 옵션 1: npx (설치 불필요)

```bash
npx dns-security-mcp
```

103개 도구가 모두 즉시 작동합니다. 핵심 기능에 API 키가 필요하지 않습니다 &mdash; 모든 것이 로컬 DNS 쿼리로 실행됩니다.

### 옵션 2: bunx (더 빠름)

```bash
bunx dns-security-mcp
```

### 옵션 3: 클론

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### AI 에이전트에 연결

<details open>
<summary><b>Claude Code</b></summary>

```bash
# npx 사용 시
claude mcp add dns-security-mcp -- npx dns-security-mcp

# 로컬 클론 사용 시
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

`~/Library/Application Support/Claude/claude_desktop_config.json`에 추가:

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
<summary><b>Cursor / Windsurf / 기타 MCP 클라이언트</b></summary>

동일한 JSON 설정 형식입니다. 명령어를 `npx dns-security-mcp` 또는 로컬 설치 경로로 지정하세요.

</details>

### 쿼리 시작

```
사용자: "example.com에 DNS 보안 문제가 있는지 확인해줘"
```

이것이 전부입니다. 에이전트가 정찰 수행, DNSSEC 유효성 검사, 이메일 보안 검사, 하이재킹 위험 스캔 등을 자동으로 실행합니다.

---

## AI가 할 수 있는 것

### 전체 보안 감사

```
사용자: "target.com에 대한 종합 DNS 보안 감사를 실행해줘"

에이전트: -> report_full_audit {domain: "target.com"}
         -> "target.com 종합 DNS 보안 감사 결과:
            심각: 2개의 잔존 CNAME (서브도메인 탈취 위험)
            높음: DNSSEC 미활성 — 캐시 포이즈닝에 취약
            높음: DMARC 정책이 'none' — 이메일 스푸핑 가능
            중간: MTA-STS 미설정
            낮음: 2개의 NS 서버가 동일한 /24 서브넷에 위치
            점수: 42/100 — 상당한 개선이 필요합니다.
            8개 발견 사항이 포함된 전체 SARIF 보고서가 생성되었습니다."
```

### 이메일 스푸핑 평가

```
사용자: "누군가 bigcorp.com 도메인에서 이메일을 위조할 수 있나요?"

에이전트: -> email_spoofability_score {domain: "bigcorp.com"}
         -> email_check_spf {domain: "bigcorp.com"}
         -> email_check_dmarc {domain: "bigcorp.com"}
         -> email_check_dkim {domain: "bigcorp.com"}
         -> "스푸핑 가능성 점수: 72/100 (높은 위험)
            SPF: 존재하지만 -all 대신 ~all (softfail) 사용
            DKIM: 1개 셀렉터만 발견됨 (google), 나머지 누락
            DMARC: 정책이 p=none이며 rua 보고 없음
            권장 사항: SPF를 -all로 변경, DMARC p=reject 설정,
            모든 발신 서비스에 DKIM을 추가하세요."
```

### 서브도메인 탈취 탐색

```
사용자: "startup.io의 모든 서브도메인에 대한 탈취 위험을 확인해줘"

에이전트: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
         -> hijack_dangling_cname {domain: "startup.io"}
         -> hijack_dangling_ns {domain: "startup.io"}
         -> hijack_dangling_mx {domain: "startup.io"}
         -> "위험한 서브도메인 4개 발견:
            심각: docs.startup.io -> ReadTheDocs CNAME (미등록)
            심각: staging.startup.io -> Heroku CNAME (앱 삭제됨)
            높음: old-blog.startup.io -> Ghost.io CNAME (만료됨)
            중간: mail2.startup.io -> MX가 폐기된 서버를 가리킴
            4개 모두 공격자가 탈취할 수 있습니다. 즉각적인 조치가 필요합니다."
```

### DNS 터널링 탐지

```
사용자: "이 DNS 쿼리에서 터널링을 분석해줘: [의심스러운 쿼리 목록]"

에이전트: -> tunnel_full_scan {queries: [...], timestamps: [...]}
         -> "터널링 확률: 94/100 (매우 높음)
            엔트로피: 문자당 평균 4.8비트 (정상은 <3.5)
            쿼리 길이: 평균 180자 이상 (정상은 <50)
            도구 시그니처: iodine 인코딩 패턴과 일치
            은닉 채널: 30초 간격으로 비커닝 탐지됨
            TXT 페이로드: 응답에 Base64 인코딩된 데이터
            판정: 활성 DNS 터널, iodine 기반 C2로 추정됨."
```

### 타이포스쿼팅 탐지

```
사용자: "mybank.com을 타겟으로 한 타이포스쿼팅 도메인을 찾아줘"

에이전트: -> typo_full_scan {domain: "mybank.com", check_registered: true}
         -> "7가지 기법으로 847개 타이포스쿼트 변형을 생성했습니다.
            42개가 등록되어 있으며 확인 중:
            - myb4nk.com (호모글리프) -> 185.x.x.x로 확인됨 (의심스러움)
            - mybank.co (TLD 변형) -> 파킹 페이지
            - my-bank.com (콤보스쿼트) -> 피싱 페이지 탐지됨
            - mybanк.com (IDN/키릴 문자 'к') -> 자격 증명 수집기로 리다이렉트
            높은 위험: 4개 도메인이 활발히 피싱 콘텐츠를 제공 중.
            mybanк.com 및 my-bank.com에 대한 삭제 요청을 권장합니다."
```

### 인증서 투명성 모니터링

```
사용자: "지난 7일간 우리 도메인에 발급된 인증서를 모니터링해줘"

에이전트: -> ct_monitor {domain: "company.com", days: 7}
         -> ct_unauthorized_detect {domain: "company.com"}
         -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
         -> "company.com 인증서 활동 (지난 7일):
            3개의 새 인증서 발급:
            - *.company.com, Let's Encrypt 발급 (예상됨)
            - api.company.com, DigiCert 발급 (예상됨)
            - company.com, GoGetSSL 발급 (비인가 — CAA에 없음)
            곧 만료: 2개 인증서가 30일 이내 만료됩니다.
            조치: GoGetSSL 인증서를 조사하세요 — 귀하의 CAA
            레코드는 Let's Encrypt와 DigiCert만 허용합니다."
```

---

## 도구 레퍼런스 (103개 도구)

### 카테고리 개요

| 카테고리 | 도구 수 | 설명 |
|----------|---------|------|
| :mag: [DNS 정찰](#-dns-정찰-12) | 12 | 레코드 조회, 영역 전송, 캐시 스누핑, NSEC 워킹, 전파, 스플릿 호라이즌 |
| :shield: [DNSSEC 유효성 검사](#-dnssec-유효성-검사-8) | 8 | 신뢰 체인, DS/DNSKEY/RRSIG/NSEC 검사, 알고리즘 감사, 키 순환 |
| :email: [이메일 보안](#-이메일-보안-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, 스푸핑 가능성 점수 |
| :warning: [하이재킹 & 탈취](#-하이재킹--탈취-9) | 9 | 잔존 CNAME/NS/MX, 위임 체인, DNS 리바인딩, 등록 기관 보안, BGP 영향 |
| :hole: [DNS 터널링 탐지](#-dns-터널링-탐지-7) | 7 | 엔트로피 분석, 길이 검사, TXT 페이로드, 도구 시그니처, 은닉 채널 |
| :lock: [인증서 투명성](#-인증서-투명성-7) | 7 | CT 로그 검색, 와일드카드 감사, 비인가 CA 탐지, 만료 모니터링 |
| :globe_with_meridians: [도메인 인텔리전스](#-도메인-인텔리전스-10) | 10 | WHOIS/RDAP, 도메인 연령, 이력, DGA 탐지, 평판, 호스팅 정보 |
| :dart: [타이포스쿼팅 & 브랜드 보호](#-타이포스쿼팅--브랜드-보호-8) | 8 | 호모글리프, 비트스쿼트, TLD 변형, 콤보스쿼트, 사운드스쿼트, IDN 호모그래프, 키보드 근접 |
| :no_entry: [차단 목록 & 평판](#-차단-목록--평판-6) | 6 | DNSBL/RBL, SURBL, 피싱 목록, 악성코드 목록, 패스트 플럭스 탐지, 위험 점수 |
| :gear: [인프라 보안](#-인프라-보안-9) | 9 | 오픈 리졸버, 증폭, 속도 제한, 소프트웨어 CVE, EDNS, TCP 폴백, DNS 쿠키 |
| :detective: [DNS 프라이버시](#-dns-프라이버시-6) | 6 | DoH, DoT, DoQ 테스트, ECS 누출 탐지, 리졸버 감사, DNS 누출 테스트 |
| :biohazard: [패시브 DNS & 위협 인텔리전스](#-패시브-dns--위협-인텔리전스-7) | 7 | 패시브 DNS, 공동 호스팅, IP-도메인 매핑, 악성 피드, C2 탐지, 싱크홀 검사 |
| :page_facing_up: [컴플라이언스 & 보고](#-컴플라이언스--보고-5) | 5 | RFC 준수, CIS 벤치마크, 전체 감사, SARIF/Markdown/JSON 보고서, 베이스라인 비교 |

---

<details open>
<summary><h3>:mag: DNS 정찰 (12)</h3></summary>

| 도구 | 설명 |
|------|------|
| `dns_lookup` | 도메인의 모든 DNS 레코드 유형을 병렬로 확인 |
| `dns_reverse` | Forward Confirmed rDNS (FCrDNS) 검증을 포함한 PTR (역방향 DNS) 조회 수행 |
| `dns_zone_transfer` | TCP를 통해 도메인 네임서버에 AXFR (전체 영역 전송) 시도 |
| `dns_subdomain_enum` | crt.sh를 통한 패시브 CT (인증서 투명성) 로그 조회로 서브도메인 열거 |
| `dns_cache_snoop` | 네임서버에 비재귀 쿼리(RD=0)를 전송하여 DNS 캐시 스누핑 수행 |
| `dns_nsec_walk` | 서명된 영역의 도메인 이름을 열거하기 위해 DNSSEC NSEC 영역 워킹 시도 |
| `dns_wildcard_detect` | 존재하지 않는 임의의 서브도메인을 확인하여 와일드카드 DNS 구성 탐지 |
| `dns_server_fingerprint` | CHAOS 클래스 TXT 레코드(version.bind) 쿼리로 DNS 서버 핑거프린팅 |
| `dns_recursive_check` | 네임서버가 오픈 재귀 리졸버인지 테스트 (외부 도메인에 대해 RD=1) |
| `dns_propagation` | 전 세계 20개 이상의 공개 리졸버에 쿼리하여 DNS 전파 상태 확인 |
| `dns_split_horizon` | 내부 vs 외부 리졸버 응답을 비교하여 스플릿 호라이즌(스플릿 브레인) DNS 탐지 |
| `dns_ttl_analysis` | 도메인의 모든 레코드 유형에 대한 DNS TTL 값 분석 |

</details>

<details>
<summary><h3>:shield: DNSSEC 유효성 검사 (8)</h3></summary>

| 도구 | 설명 |
|------|------|
| `dnssec_validate` | 루트에서 TLD, 도메인까지의 전체 DNSSEC 신뢰 체인 검증 |
| `dnssec_check_ds` | 도메인의 DS (Delegation Signer) 레코드 확인 |
| `dnssec_check_dnskey` | 도메인의 모든 DNSKEY 레코드 나열 |
| `dnssec_check_rrsig` | RRSIG (Resource Record Signature) 레코드 및 만료 확인 |
| `dnssec_check_nsec` | 도메인의 NSEC/NSEC3 레코드 확인 |
| `dnssec_algorithm_audit` | DS, DNSKEY, RRSIG 레코드에 사용된 모든 DNSSEC 알고리즘 인벤토리 |
| `dnssec_key_rollover` | DNSSEC 키 순환 지표 확인 |
| `dnssec_full_audit` | 종합 DNSSEC 감사: 7가지 검사를 통합 보고서로 결합 |

</details>

<details>
<summary><h3>:email: 이메일 보안 (9)</h3></summary>

| 도구 | 설명 |
|------|------|
| `email_check_spf` | 메커니즘 분석을 포함한 SPF (Sender Policy Framework) 레코드 확인 |
| `email_check_dkim` | 일반 셀렉터(google, selector1, dkim 등)를 프로빙하여 DKIM 레코드 확인 |
| `email_check_dmarc` | 정책 분석 및 보고 구성을 포함한 DMARC 레코드 확인 |
| `email_check_bimi` | BIMI (Brand Indicators for Message Identification) 레코드 확인 |
| `email_check_mta_sts` | MTA-STS (Mail Transfer Agent Strict Transport Security) 구성 확인 |
| `email_check_dane` | 도메인 MX 호스트의 DANE/TLSA 레코드 확인 |
| `email_check_ptr` | MX 호스트의 PTR 및 FCrDNS (Forward-Confirmed reverse DNS) 확인 |
| `email_spoofability_score` | SPF, DKIM, DMARC 기반 이메일 스푸핑 가능성 점수 (0-100) 계산 |
| `email_full_audit` | 모든 프로토콜에 걸친 종합 이메일 보안 감사 |

</details>

<details>
<summary><h3>:warning: 하이재킹 & 탈취 (9)</h3></summary>

| 도구 | 설명 |
|------|------|
| `hijack_dangling_cname` | 서브도메인 탈취를 허용할 수 있는 잔존 CNAME 레코드 탐지 |
| `hijack_dangling_ns` | 전체 도메인 탈취를 허용할 수 있는 잔존 NS 레코드 탐지 |
| `hijack_dangling_mx` | 이메일 하이재킹을 허용할 수 있는 잔존 MX 레코드 탐지 |
| `hijack_ns_delegation` | DNS 위임 체인을 추적하고 일관성을 검증 |
| `hijack_dns_rebinding` | 낮은 TTL과 결합된 IP 변경을 통해 DNS 리바인딩 후보 탐지 |
| `hijack_registrar_security` | RDAP를 통해 도메인 등록 기관 보안 상태 확인 |
| `hijack_change_monitor` | 저장된 베이스라인과 비교하여 DNS 레코드 변경 모니터링 |
| `hijack_subdomain_takeover` | CT 로그 및 CNAME 확인을 사용한 전체 서브도메인 탈취 스캔 |
| `hijack_bgp_impact` | Team Cymru ASN 조회를 통해 도메인 하이재킹의 BGP 수준 영향 평가 |

</details>

<details>
<summary><h3>:hole: DNS 터널링 탐지 (7)</h3></summary>

| 도구 | 설명 |
|------|------|
| `tunnel_entropy_analysis` | 터널링 탐지를 위해 서브도메인 레이블별 섀넌 엔트로피 계산 |
| `tunnel_query_length` | 이상 탐지를 위해 서브도메인 레이블 및 전체 쿼리 길이 측정 |
| `tunnel_txt_payload` | TXT 레코드에서 인코딩된 페이로드 탐지: base64, hex, 바이너리 마커 |
| `tunnel_record_anomaly` | 터널링에 사용되는 레코드 유형 남용 패턴 분석 |
| `tunnel_tool_signatures` | 알려진 도구와의 패턴 매칭: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | 비커닝 타이밍 분석 및 레이블 패턴 분석을 통해 은닉 채널 탐지 |
| `tunnel_full_scan` | 6가지 터널 검사를 전체 확률 점수(0-100)와 결합 |

</details>

<details>
<summary><h3>:lock: 인증서 투명성 (7)</h3></summary>

| 도구 | 설명 |
|------|------|
| `ct_search` | crt.sh를 통해 도메인에 발급된 인증서에 대한 CT 로그 검색 |
| `ct_wildcard_audit` | CT 로그에서 와일드카드 인증서 감사 |
| `ct_unauthorized_detect` | CT 로그와 CAA 레코드를 교차 참조하여 비인가 인증서 탐지 |
| `ct_monitor` | N일 이내에 최근 발급된 인증서에 대한 CT 로그 모니터링 |
| `ct_check_caa` | CAA (Certification Authority Authorization) DNS 레코드 확인 |
| `ct_cert_inventory` | CT 로그에서 전체 인증서 인벤토리 구축 |
| `ct_expiry_monitor` | N일 이내에 만료되는 인증서 검색 |

</details>

<details>
<summary><h3>:globe_with_meridians: 도메인 인텔리전스 (10)</h3></summary>

| 도구 | 설명 |
|------|------|
| `domain_whois` | RDAP를 통한 도메인 WHOIS 정보 쿼리 |
| `domain_age` | RDAP 생성일을 통한 도메인 연령 확인 |
| `domain_history` | RDAP에서 도메인 이벤트 이력 조회 |
| `domain_expiry_risk` | RDAP를 통한 도메인 만료 위험 평가 |
| `domain_parked_detect` | 도메인이 파킹/판매 페이지인지 탐지 |
| `domain_dga_detect` | DGA (Domain Generation Algorithm) 특성에 대한 도메인 분석 |
| `domain_newly_registered` | 최근 발급된 인증서에 대한 CT 로그 검색으로 새 도메인 발견 |
| `domain_reputation` | 다중 소스 도메인 평판 검사 |
| `domain_hosting_info` | 도메인의 호스팅 인프라 세부 정보 조회 |
| `domain_related` | 공유 NS, MX, IP 및 CT 동시 출현을 통한 관련 도메인 검색 |

</details>

<details>
<summary><h3>:dart: 타이포스쿼팅 & 브랜드 보호 (8)</h3></summary>

| 도구 | 설명 |
|------|------|
| `typo_homoglyph` | 시각적으로 유사한 도메인 변형 생성 (o/0, l/1, rn/m, 키릴 문자 유사어) |
| `typo_bitsquat` | 도메인 각 문자의 단일 비트 플립 변형을 모두 생성 |
| `typo_tld_variation` | 일반적인 TLD 혼동 테스트 (.com/.co/.cm/.om/.net 등) |
| `typo_combosquat` | 브랜드+키워드 조합 생성 (login-, secure-, my-, -app 등) |
| `typo_soundsquat` | 음향 대체를 사용한 음성적으로 유사한 변형 생성 |
| `typo_idn_homograph` | 키릴 문자, 그리스 문자, 아르메니아 문자를 사용한 IDN 호모그래프 변형 생성 |
| `typo_keyboard_proximity` | QWERTY 키보드 근접 오타 생성: 인접 키, 누락, 중복, 교환 |
| `typo_full_scan` | 7가지 타이포스쿼팅 기법을 선택적 등록 확인과 결합 |

</details>

<details>
<summary><h3>:no_entry: 차단 목록 & 평판 (6)</h3></summary>

| 도구 | 설명 |
|------|------|
| `bl_check_dnsbl` | 여러 DNS 기반 차단 목록(DNSBL/RBL)에 대해 IP 확인 |
| `bl_check_surbl` | 도메인 기반 차단 목록(SURBL, Spamhaus DBL, URIBL)에 대해 도메인 확인 |
| `bl_check_phishing` | 차단 목록 및 도메인 연령을 통한 피싱 지표 확인 |
| `bl_check_malware` | 악성코드 전용 차단 목록(abuse.ch 등)에 대해 도메인 확인 |
| `bl_fast_flux_detect` | 여러 시점의 확인을 통한 패스트 플럭스 DNS 동작 탐지 |
| `bl_domain_score` | DNSBL, 연령, DNSSEC, SPF/DMARC 기반 종합 도메인 위험 점수 (0-100) |

</details>

<details>
<summary><h3>:gear: 인프라 보안 (9)</h3></summary>

| 도구 | 설명 |
|------|------|
| `infra_open_resolver` | 네임서버가 외부 재귀 쿼리를 수락하는 오픈 리졸버인지 테스트 |
| `infra_amplification` | 네임서버의 DNS 증폭 계수 측정 |
| `infra_rate_limiting` | 네임서버의 응답 속도 제한(RRL) 테스트 |
| `infra_software_cve` | CHAOS version.bind를 통한 DNS 서버 소프트웨어 핑거프린팅 |
| `infra_edns_compliance` | 네임서버의 EDNS0 준수 테스트 |
| `infra_tcp_fallback` | 대용량 응답에 대한 TCP 폴백 지원 테스트 |
| `infra_dns_cookie` | DNS 쿠키 지원 테스트 (RFC 7873) |
| `infra_axfr_protection` | 영역 전송(AXFR) 보호 테스트 |
| `infra_ns_diversity` | 네임서버 다양성 분석 (수량, ASN 분포, /24 서브넷) |

</details>

<details>
<summary><h3>:detective: DNS 프라이버시 (6)</h3></summary>

| 도구 | 설명 |
|------|------|
| `privacy_doh_test` | DNS-over-HTTPS (DoH) 엔드포인트 연결 및 응답 테스트 |
| `privacy_dot_test` | DNS-over-TLS (DoT) 엔드포인트 연결 및 보안 테스트 |
| `privacy_doq_test` | DNS-over-QUIC (DoQ) 지원 테스트 |
| `privacy_ecs_leak` | 리졸버의 EDNS Client Subnet (ECS) 누출 테스트 |
| `privacy_resolver_audit` | DNS 리졸버의 종합 프라이버시 감사 |
| `privacy_leak_test` | DNS 누출 테스트: 시스템이 실제로 사용하는 리졸버 확인 |

</details>

<details>
<summary><h3>:biohazard: 패시브 DNS & 위협 인텔리전스 (7)</h3></summary>

| 도구 | 설명 |
|------|------|
| `threat_passive_dns` | 도메인의 패시브 DNS 데이터 쿼리 |
| `threat_cohosting` | 역방향 DNS 및 CT 로그를 통한 도메인 공동 호스팅 분석 |
| `threat_ip_to_domains` | PTR 레코드 및 CT 로그 검색을 통해 IP에서 모든 알려진 도메인으로 확인 |
| `threat_malicious_feed` | 무료 위협 인텔리전스 피드(Spamhaus, SURBL, URLhaus)에 대해 도메인 확인 |
| `threat_c2_detect` | C2 지표에 대한 도메인 분석: DGA 점수, 패스트 플럭스, 낮은 TTL, DNSBL |
| `threat_actor_infra` | 도메인 인프라 매핑: NS, MX, IP, ASN (Team Cymru), 등록 기관 (RDAP) |
| `threat_sinkhole_check` | 도메인이 알려진 싱크홀 운영자(Microsoft, Shadowserver, abuse.ch)로 확인되는지 검사 |

</details>

<details>
<summary><h3>:page_facing_up: 컴플라이언스 & 보고 (5)</h3></summary>

| 도구 | 설명 |
|------|------|
| `report_rfc_compliance` | RFC 1035, 4034, 6891, 7208, 7489 준수 테스트 |
| `report_best_practice` | CIS DNS 벤치마크 스타일 검사: DNSSEC, 이메일 인증, NS 다양성, 영역 전송, 버전 숨김 |
| `report_full_audit` | 심각도 등급을 포함한 모든 카테고리에 걸친 종합 감사 |
| `report_generate` | JSON, Markdown 또는 SARIF 형식으로 출력하는 전체 감사 |
| `report_compare` | 이전 베이스라인과 현재 감사를 비교하여 변동 탐지 |

</details>

---

## 설정

### 환경 변수

모든 환경 변수는 **선택 사항**입니다. 핵심 기능(103개 도구)은 외부 API 호출 없이 전적으로 로컬 DNS 쿼리를 통해 작동합니다.

```bash
# 선택 사항: 커스텀 DNS 리졸버 (기본값: 시스템 리졸버)
export DNS_RESOLVER=8.8.8.8

# 선택 사항: 강화된 패시브 DNS 데이터를 위한 SecurityTrails API
export SECURITYTRAILS_API_KEY=your-key

# 선택 사항: 도메인 평판 강화를 위한 VirusTotal API
export VIRUSTOTAL_API_KEY=your-key

# 선택 사항: 피싱/악성코드 URL 검사를 위한 Google Safe Browsing API
export SAFEBROWSING_API_KEY=your-key
```

| 변수 | 필수 | 활성화되는 기능 |
|------|------|----------------|
| `DNS_RESOLVER` | 아니오 | 모든 쿼리에 대한 시스템 DNS 리졸버 재정의 |
| `SECURITYTRAILS_API_KEY` | 아니오 | 강화된 패시브 DNS 및 도메인 인텔리전스 데이터 |
| `VIRUSTOTAL_API_KEY` | 아니오 | VirusTotal을 통한 도메인 평판 점수 |
| `SAFEBROWSING_API_KEY` | 아니오 | 피싱/악성코드 도메인에 대한 Google Safe Browsing 검사 |

**API 키 없이도** 103개 도구가 모두 로컬 DNS 쿼리, 공개 DNS 리졸버, RDAP, crt.sh (인증서 투명성), DNS 기반 차단 목록을 사용하여 작동합니다. API 키는 서드파티 위협 인텔리전스 서비스에서 선택적 보강만을 추가합니다.

---

## CLI 사용법

```bash
# 도움말 표시
npx dns-security-mcp --help

# 설명과 함께 103개 도구 모두 나열
npx dns-security-mcp --list

# 명령줄에서 직접 도구 실행
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Bun 사용 (더 빠른 시작)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# 커스텀 DNS 리졸버 사용
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## 아키텍처

```
src/
  index.ts                # CLI 진입점 (--help, --list, --tool, stdio 서버)
  protocol/
    mcp-server.ts         # MCP 서버 설정 (stdio 전송)
    tools.ts              # 도구 레지스트리 — 103개 도구가 여기에 조립됨
  types/
    index.ts              # 공유 타입 (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # 공유 DNS 쿼리 클라이언트 (UDP/TCP, dns-packet)
    rate-limiter.ts       # 프로바이더별 속도 제한기
    cache.ts              # DNS 응답용 TTL 캐시
  dns/                    # DNS 정찰 도구 (12)
  dnssec/                 # DNSSEC 유효성 검사 도구 (8)
  email/                  # 이메일 보안 도구 (9)
  hijack/                 # 하이재킹 & 탈취 도구 (9)
  tunnel/                 # DNS 터널링 탐지 도구 (7)
  ct/                     # 인증서 투명성 도구 (7)
  domain/                 # 도메인 인텔리전스 도구 (10)
  typo/                   # 타이포스쿼팅 & 브랜드 보호 도구 (8)
  blocklist/              # 차단 목록 & 평판 도구 (6)
  infra/                  # 인프라 보안 도구 (9)
  privacy/                # DNS 프라이버시 도구 (6)
  threat/                 # 패시브 DNS & 위협 인텔리전스 도구 (7)
  report/                 # 컴플라이언스 & 보고 도구 (5)
  data/                   # 정적 데이터 (DKIM 셀렉터, DNSBL 목록, 도구 시그니처)
```

**설계 결정:**

- **3개 의존성, 그 외 없음** &mdash; MCP 프로토콜을 위한 `@modelcontextprotocol/sdk`, 입력 유효성 검사를 위한 `zod`, 원시 DNS 패킷 생성을 위한 `dns-packet`. 비대한 의존성 트리 없음. 네이티브 모듈 없음. C 바인딩 없음.
- **100% 로컬 핵심** &mdash; 모든 도구가 `dgram` (UDP) 및 `net` (TCP) 소켓과 `dns-packet`을 사용한 와이어 형식 인코딩/디코딩으로 직접 DNS 쿼리를 수행합니다. 핵심 기능에 외부 API 호출이 필요하지 않습니다.
- **13개 프로바이더, 1개 서버** &mdash; 각 보안 카테고리는 독립적인 모듈입니다. AI 에이전트가 조사 컨텍스트에 따라 사용할 도구를 선택합니다.
- **원시 DNS 접근** &mdash; `dns.resolve()` 기반 도구와 달리 dns-security-mcp는 원시 DNS 패킷을 생성합니다. 이를 통해 DNSSEC 레코드 쿼리(DS, DNSKEY, RRSIG, NSEC), CHAOS 클래스 쿼리(version.bind), 비재귀 쿼리(캐시 스누핑), AXFR 시도(영역 전송), EDNS 옵션이 가능합니다 &mdash; 이 중 어느 것도 Node의 내장 DNS 모듈로는 불가능합니다.
- **TTL 캐싱** &mdash; DNS 응답은 레코드 TTL 값을 존중하여 캐시됩니다. CT 로그 쿼리는 15분간 캐시됩니다. RDAP 응답은 10분간 캐시됩니다. 다중 도구 워크플로 중 불필요한 쿼리를 방지합니다.
- **우아한 저하** &mdash; API 키 누락은 서버를 충돌시키지 않습니다. 선택적 보강 도구는 명확한 메시지를 반환합니다: "강화된 패시브 DNS 데이터를 위해 SECURITYTRAILS_API_KEY를 설정하세요."
- **다중 출력 형식** &mdash; 보고서를 JSON(기계 판독용), Markdown(사람 판독용) 또는 SARIF(IDE/CI 통합) 형식으로 생성할 수 있습니다.

---

## MCP 보안 스위트의 일부

| 프로젝트 | 분야 | 도구 수 |
|----------|------|---------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | 브라우저 기반 보안 테스트 | 39개 도구 |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | 클라우드 보안 (AWS/Azure/GCP) | 38개 도구 |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | GitHub 보안 상태 | 39개 도구 |
| [cve-mcp](https://github.com/badchars/cve-mcp) | 취약점 인텔리전스 | 23개 도구 |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT & 정찰 | 37개 도구 |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | 다크웹 & 위협 인텔리전스 | 66개 도구 |
| **dns-security-mcp** | **DNS 보안 인텔리전스** | **103개 도구** |

---

## 기여하기

기여를 환영합니다. 가이드라인은 [CONTRIBUTING.md](../CONTRIBUTING.md)를 참조하세요.

---

<p align="center">
<b>인가된 보안 테스트 및 평가 목적으로만 사용하세요.</b><br>
대상에 대한 DNS 보안 테스트를 수행하기 전에 반드시 적절한 권한을 확보하세요.
</p>

<p align="center">
  <a href="../LICENSE">MIT License</a> &bull; Built by <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> &bull; TypeScript + Bun
</p>

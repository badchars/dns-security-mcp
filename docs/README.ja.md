<p align="center">
  <a href="../README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zh-TW.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <a href="README.it.md">Italiano</a> |
  <a href="README.da.md">Dansk</a> |
  <strong>日本語</strong> |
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

<h3 align="center">AIエージェントのための最も包括的なDNSセキュリティツールキット</h3>

<p align="center">
  DNSSEC検証、サブドメインテイクオーバー検出、DNSトンネリング分析、タイポスクワッティング、メールセキュリティ監査、証明書透過性監視、ブロックリスト確認、インフラ強化 &mdash; すべてを単一のMCPサーバーに統合。<br>
  <b>103ツール。13カテゴリ。依存関係3つ。100%ローカル動作。</b> コア機能に外部APIコールは不要です。
</p>

<br>

<p align="center">
  <a href="#問題点">問題点</a> &bull;
  <a href="#何が違うのか">何が違うのか</a> &bull;
  <a href="#クイックスタート">クイックスタート</a> &bull;
  <a href="#aiにできること">AIにできること</a> &bull;
  <a href="#ツールリファレンス103ツール">ツール (103)</a> &bull;
  <a href="#設定">設定</a> &bull;
  <a href="#cliの使い方">CLIの使い方</a> &bull;
  <a href="#アーキテクチャ">アーキテクチャ</a> &bull;
  <a href="../CONTRIBUTING.md">コントリビューション</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="ライセンス"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103ツール">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="依存関係3つ">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="APIキーはオプション">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp デモ" width="800">
</p>

---

## 問題点

DNSはすべてのインターネットサービスの基盤であり、最も見過ごされている攻撃対象領域です。DNSSEC設定ミス、放置されたCNAMEレコード、SPF/DKIM/DMARCの未設定、DNSトンネリング、タイポスクワッティングドメイン、期限切れの証明書、オープンリゾルバ &mdash; 攻撃ベクトルはあらゆる場所に存在しますが、それらを検出するツールは、それぞれ独自の構文、出力形式、学習コストを持つ数十の専門ユーティリティに分散しています。

```
従来のDNSセキュリティワークフロー:
  DNSレコード確認                 ->  dig / nslookup (手動解析)
  DNSSEC検証                     ->  dnsviz.net Web UI + delv CLI
  メールセキュリティ監査           ->  mxtoolbox.com + dmarcian.com (2つのWeb UI)
  サブドメインテイクオーバー検出    ->  subjack / nuclei + 手動CNAME確認
  DNSトンネリング検出             ->  Wireshark pcap + カスタムスクリプト
  証明書監視                     ->  crt.sh Web UI + certspotter
  タイポスクワッティング確認       ->  dnstwist CLI + 手動確認
  ブロックリストスキャン           ->  multirbl.valli.org + spamhaus lookup
  インフラテスト                  ->  複数のCLIツール + Webチェッカー
  コンプライアンスレポート生成     ->  すべてをドキュメントにコピー＆ペースト
  ─────────────────────────────────
  合計: 8以上のツール、5以上のWeb UI、何時間もの手動相関分析
```

**dns-security-mcp** は、[Model Context Protocol](https://modelcontextprotocol.io)を通じて、AIエージェントに13カテゴリにわたる103のツールを提供します。エージェントはDNS偵察、DNSSECチェーン検証、メール認証監査、ハイジャックリスク検出、トンネリング特定、証明書監視、タイポスクワッティング検出、ブロックリスト確認、インフラ強化、コンプライアンスレポート生成を実行します &mdash; すべて単一の会話内で、すべてローカルDNSクエリから。

```
dns-security-mcpを使用した場合:
  あなた: "example.comの完全なセキュリティ監査を実行して"

  エージェント: -> dns_lookup: 14のレコードタイプを解決、3つのネームサーバーを検出
               -> dnssec_full_audit: DNSSEC署名済み、チェーン有効、RRSIGは12日後に期限切れ
               -> email_full_audit: SPFあり(厳格)、DKIM検出(3セレクタ)、
                  DMARC p=reject — 優秀なメールセキュリティ
               -> hijack_subdomain_takeover: 2つの放置CNAMEを検出(staging, old-api)
               -> ct_unauthorized_detect: 未認可CAからの証明書を1件検出
               -> bl_domain_score: リスクスコア 15/100 — クリーン
               -> infra_ns_diversity: 4つのNSが3つのASNに分散 — 良好な多様性
               -> report_generate: 完全なSARIFレポートを生成

               "example.comは強固なDNSおよびメールセキュリティ態勢を有しています。
                重大な発見が2件: staging.example.comとold-api.example.comに
                廃止されたサービスを指す放置CNAMEレコードがあります —
                即座にサブドメインテイクオーバーのリスクがあります。CTログで
                非認可CA(Let's Debug)からの証明書が1件見つかりました。
                DNSSEC RRSIGが12日後に期限切れとなります — 鍵のローテーションを
                スケジュールしてください。"
```

---

## 何が違うのか

ほとんどのDNSツールは生のレコードを返すだけです。dns-security-mcpは、AIエージェントに**DNS攻撃対象領域全体を同時に分析・推論する能力**を与えます。

<table>
<thead>
<tr>
<th></th>
<th>従来のアプローチ</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>インターフェース</b></td>
<td>8以上のCLIツール、5以上のWeb UI、手動解析</td>
<td>MCP &mdash; AIエージェントが会話形式でツールを呼び出す</td>
</tr>
<tr>
<td><b>カバレッジ</b></td>
<td>一度に1カテゴリずつ</td>
<td>13カテゴリ、103ツールを並列クエリ</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>dnsviz.netで可視化、delvで検証</td>
<td>エージェントが完全な信頼チェーンを検証、DS/DNSKEY/RRSIG/NSECを確認、アルゴリズムを監査、鍵のローテーションを検出</td>
</tr>
<tr>
<td><b>メールセキュリティ</b></td>
<td>mxtoolbox + dmarcian + 手動チェック</td>
<td>エージェントがSPF + DKIM(12セレクタ) + DMARC + BIMI + MTA-STS + DANE + PTR + なりすましスコアを確認</td>
</tr>
<tr>
<td><b>ハイジャック</b></td>
<td>subjackでCNAME確認、手動でNS/MXレビュー</td>
<td>エージェントが放置CNAME + NS + MX、委任チェーン、DNSリバインディング、レジストラセキュリティ、BGP影響を確認</td>
</tr>
<tr>
<td><b>トンネリング</b></td>
<td>Wireshark + カスタムスクリプト</td>
<td>エージェントがエントロピー分析、長さチェック、TXTペイロード検出、ツールシグネチャ(iodine, dnscat2, Cobalt Strike)、隠蔽チャネルタイミング分析を実行</td>
</tr>
<tr>
<td><b>APIキー</b></td>
<td>様々、多くは必須</td>
<td>100%ローカルコア &mdash; APIキーはエンリッチメント用にのみオプション</td>
</tr>
<tr>
<td><b>依存関係</b></td>
<td>数十のツールをインストール</td>
<td><code>npx dns-security-mcp</code> &mdash; 依存関係3つ、設定不要</td>
</tr>
<tr>
<td><b>出力</b></td>
<td>生テキスト、手動相関分析</td>
<td>JSON、Markdown、またはSARIFレポート &mdash; AIが自動的に発見事項を相関分析</td>
</tr>
</tbody>
</table>

---

## クイックスタート

### オプション1: npx (インストール不要)

```bash
npx dns-security-mcp
```

103のツールすべてが即座に動作します。コア機能にAPIキーは不要です &mdash; すべてローカルDNSクエリで実行されます。

### オプション2: bunx (より高速)

```bash
bunx dns-security-mcp
```

### オプション3: クローン

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### AIエージェントへの接続

<details open>
<summary><b>Claude Code</b></summary>

```bash
# npxを使用
claude mcp add dns-security-mcp -- npx dns-security-mcp

# ローカルクローンを使用
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

`~/Library/Application Support/Claude/claude_desktop_config.json` に追加:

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
<summary><b>Cursor / Windsurf / その他のMCPクライアント</b></summary>

同じJSON設定形式です。コマンドを `npx dns-security-mcp` またはローカルのインストールパスに指定してください。

</details>

### クエリの開始

```
あなた: "example.comにDNSセキュリティの問題がないか確認して"
```

これだけです。エージェントが偵察、DNSSEC検証、メールセキュリティ確認、ハイジャックリスクのスキャンなどを自動的に実行します。

---

## AIにできること

### 完全なセキュリティ監査

```
あなた: "target.comの包括的なDNSセキュリティ監査を実行して"

エージェント: -> report_full_audit {domain: "target.com"}
             -> "target.comの完全なDNSセキュリティ監査:
                重大: 2つの放置CNAME(サブドメインテイクオーバーリスク)
                高: DNSSECが未有効化 — キャッシュポイズニングに脆弱
                高: DMARCポリシーが'none' — メールなりすましが可能
                中: MTA-STSが未設定
                低: 2つのNSサーバーが同じ/24サブネットに存在
                スコア: 42/100 — 大幅な改善が必要。
                8件の発見事項を含む完全なSARIFレポートを生成。"
```

### メールなりすまし評価

```
あなた: "誰かがbigcorp.comのメールをなりすませますか?"

エージェント: -> email_spoofability_score {domain: "bigcorp.com"}
             -> email_check_spf {domain: "bigcorp.com"}
             -> email_check_dmarc {domain: "bigcorp.com"}
             -> email_check_dkim {domain: "bigcorp.com"}
             -> "なりすましスコア: 72/100 (高リスク)
                SPF: 存在するが-allの代わりに~all(ソフトフェイル)を使用
                DKIM: 1つのセレクタのみ検出(google)、他が不足
                DMARC: ポリシーがp=noneでruaレポーティングなし
                推奨: SPFを-allに変更、DMARCをp=rejectに設定、
                すべての送信サービスにDKIMを追加。"
```

### サブドメインテイクオーバー調査

```
あなた: "startup.ioの全サブドメインをテイクオーバーリスクについて確認して"

エージェント: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
             -> hijack_dangling_cname {domain: "startup.io"}
             -> hijack_dangling_ns {domain: "startup.io"}
             -> hijack_dangling_mx {domain: "startup.io"}
             -> "リスクのある4つのサブドメインを検出:
                重大: docs.startup.io -> ReadTheDocsへのCNAME(未登録)
                重大: staging.startup.io -> HerokuへのCNAME(アプリ削除済み)
                高: old-blog.startup.io -> Ghost.ioへのCNAME(期限切れ)
                中: mail2.startup.io -> MXが廃止されたサーバーを指定
                4つすべてが攻撃者に取得される可能性があります。即座の対応が必要です。"
```

### DNSトンネリング検出

```
あなた: "これらのDNSクエリをトンネリングについて分析して: [不審なクエリのリスト]"

エージェント: -> tunnel_full_scan {queries: [...], timestamps: [...]}
             -> "トンネリング確率: 94/100 (非常に高い)
                エントロピー: 平均4.8ビット/文字(正常値は<3.5)
                クエリ長: 平均180文字以上(正常値は<50)
                ツールシグネチャ: iodineエンコーディングパターンに一致
                隠蔽チャネル: 30秒間隔のビーコニングを検出
                TXTペイロード: レスポンスにBase64エンコードデータ
                判定: アクティブなDNSトンネル、iodineベースのC2の可能性が高い。"
```

### タイポスクワッティング検出

```
あなた: "mybank.comを標的としたタイポスクワッティングドメインを見つけて"

エージェント: -> typo_full_scan {domain: "mybank.com", check_registered: true}
             -> "7つの手法で847のタイポスクワット亜種を生成。
                42件が登録済みで名前解決可能:
                - myb4nk.com (ホモグリフ) -> 185.x.x.xに解決(不審)
                - mybank.co (TLDバリエーション) -> パークページ
                - my-bank.com (コンボスクワット) -> フィッシングページを検出
                - mybanк.com (IDN/キリル文字 'к') -> 資格情報窃取サイトへリダイレクト
                高リスク: 4つのドメインがアクティブにフィッシングコンテンツを配信中。
                mybanк.comとmy-bank.comのテイクダウン要請を推奨。"
```

### 証明書透過性監視

```
あなた: "過去7日間に当社ドメインに発行された証明書を監視して"

エージェント: -> ct_monitor {domain: "company.com", days: 7}
             -> ct_unauthorized_detect {domain: "company.com"}
             -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
             -> "company.comの証明書アクティビティ(過去7日間):
                3つの新規証明書が発行:
                - *.company.com Let's Encrypt発行(想定内)
                - api.company.com DigiCert発行(想定内)
                - company.com GoGetSSL発行(未認可 — CAAに未登録)
                まもなく期限切れ: 30日以内に期限切れの証明書が2件。
                対応: GoGetSSL証明書を調査してください — CAAレコードは
                Let's EncryptとDigiCertのみを許可しています。"
```

---

## ツールリファレンス(103ツール)

### カテゴリ概要

| カテゴリ | ツール数 | 説明 |
|----------|---------|------|
| :mag: [DNS偵察](#-dns偵察-12) | 12 | レコード検索、ゾーン転送、キャッシュスヌーピング、NSECウォーキング、伝播確認、スプリットホライズン |
| :shield: [DNSSEC検証](#-dnssec検証-8) | 8 | 信頼チェーン、DS/DNSKEY/RRSIG/NSECチェック、アルゴリズム監査、鍵のローテーション |
| :email: [メールセキュリティ](#-メールセキュリティ-9) | 9 | SPF、DKIM、DMARC、BIMI、MTA-STS、DANE、PTR、なりすましスコアリング |
| :warning: [ハイジャック＆テイクオーバー](#-ハイジャックテイクオーバー-9) | 9 | 放置CNAME/NS/MX、委任チェーン、DNSリバインディング、レジストラセキュリティ、BGP影響 |
| :hole: [DNSトンネリング検出](#-dnsトンネリング検出-7) | 7 | エントロピー分析、長さチェック、TXTペイロード、ツールシグネチャ、隠蔽チャネル |
| :lock: [証明書透過性](#-証明書透過性-7) | 7 | CTログ検索、ワイルドカード監査、未認可CA検出、期限切れ監視 |
| :globe_with_meridians: [ドメインインテリジェンス](#-ドメインインテリジェンス-10) | 10 | WHOIS/RDAP、ドメイン年齢、履歴、DGA検出、レピュテーション、ホスティング情報 |
| :dart: [タイポスクワッティング＆ブランド保護](#-タイポスクワッティングブランド保護-8) | 8 | ホモグリフ、ビットスクワット、TLDバリエーション、コンボスクワット、サウンドスクワット、IDNホモグラフ、キーボード近接 |
| :no_entry: [ブロックリスト＆レピュテーション](#-ブロックリストレピュテーション-6) | 6 | DNSBL/RBL、SURBL、フィッシングリスト、マルウェアリスト、ファストフラックス検出、リスクスコアリング |
| :gear: [インフラセキュリティ](#-インフラセキュリティ-9) | 9 | オープンリゾルバ、増幅攻撃、レート制限、ソフトウェアCVE、EDNS、TCPフォールバック、DNSクッキー |
| :detective: [DNSプライバシー](#-dnsプライバシー-6) | 6 | DoH、DoT、DoQテスト、ECSリーク検出、リゾルバ監査、DNSリークテスト |
| :biohazard: [パッシブDNS＆脅威インテリジェンス](#-パッシブdns脅威インテリジェンス-7) | 7 | パッシブDNS、コホスティング、IPからドメイン、悪意あるフィード、C2検出、シンクホール確認 |
| :page_facing_up: [コンプライアンス＆レポーティング](#-コンプライアンスレポーティング-5) | 5 | RFC準拠、CISベンチマーク、完全監査、SARIF/Markdown/JSONレポート、ベースライン比較 |

---

<details open>
<summary><h3>:mag: DNS偵察 (12)</h3></summary>

| ツール | 説明 |
|--------|------|
| `dns_lookup` | ドメインのすべてのDNSレコードタイプを並列で解決する |
| `dns_reverse` | Forward Confirmed rDNS(FCrDNS)検証付きPTR(逆引きDNS)ルックアップを実行する |
| `dns_zone_transfer` | ドメインのネームサーバーに対してTCP経由でAXFR(完全ゾーン転送)を試行する |
| `dns_subdomain_enum` | crt.sh経由のパッシブCT(証明書透過性)ログ検索によりサブドメインを列挙する |
| `dns_cache_snoop` | ネームサーバーに非再帰クエリ(RD=0)を送信してDNSキャッシュスヌーピングを実行する |
| `dns_nsec_walk` | 署名済みゾーン内のドメイン名を列挙するためにDNSSEC NSECゾーンウォーキングを試行する |
| `dns_wildcard_detect` | ランダムな存在しないサブドメインを解決してワイルドカードDNS設定を検出する |
| `dns_server_fingerprint` | CHAOSクラスのTXTレコード(version.bind)をクエリしてDNSサーバーをフィンガープリントする |
| `dns_recursive_check` | ネームサーバーがオープン再帰リゾルバかどうかをテストする(外部ドメインに対してRD=1) |
| `dns_propagation` | 20以上のグローバルに分散した公開リゾルバにクエリしてDNS伝播を確認する |
| `dns_split_horizon` | 内部と外部のリゾルバ応答を比較してスプリットホライズン(スプリットブレイン)DNSを検出する |
| `dns_ttl_analysis` | ドメインのすべてのレコードタイプにわたるDNS TTL値を分析する |

</details>

<details>
<summary><h3>:shield: DNSSEC検証 (8)</h3></summary>

| ツール | 説明 |
|--------|------|
| `dnssec_validate` | ルートからTLD、ドメインまでの完全なDNSSEC信頼チェーン検証 |
| `dnssec_check_ds` | ドメインのDS(Delegation Signer)レコードを確認する |
| `dnssec_check_dnskey` | ドメインのすべてのDNSKEYレコードを一覧表示する |
| `dnssec_check_rrsig` | RRSIG(Resource Record Signature)レコードと有効期限を確認する |
| `dnssec_check_nsec` | ドメインのNSEC/NSEC3レコードを確認する |
| `dnssec_algorithm_audit` | DS、DNSKEY、RRSIGレコードで使用されているすべてのDNSSECアルゴリズムを棚卸しする |
| `dnssec_key_rollover` | DNSSECの鍵ローテーション指標を確認する |
| `dnssec_full_audit` | 包括的なDNSSEC監査: 7つのチェックすべてを統合レポートで結合 |

</details>

<details>
<summary><h3>:email: メールセキュリティ (9)</h3></summary>

| ツール | 説明 |
|--------|------|
| `email_check_spf` | メカニズム分析付きSPF(Sender Policy Framework)レコードを確認する |
| `email_check_dkim` | 一般的なセレクタ(google, selector1, dkim等)をプローブしてDKIMレコードを確認する |
| `email_check_dmarc` | ポリシー分析とレポーティング設定付きDMARCレコードを確認する |
| `email_check_bimi` | BIMI(Brand Indicators for Message Identification)レコードを確認する |
| `email_check_mta_sts` | MTA-STS(Mail Transfer Agent Strict Transport Security)設定を確認する |
| `email_check_dane` | ドメインのMXホストのDANE/TLSAレコードを確認する |
| `email_check_ptr` | MXホストのPTRおよびFCrDNS(Forward-Confirmed reverse DNS)を確認する |
| `email_spoofability_score` | SPF、DKIM、DMARCに基づくメールなりすましスコア(0-100)を算出する |
| `email_full_audit` | すべてのプロトコルにわたる包括的なメールセキュリティ監査 |

</details>

<details>
<summary><h3>:warning: ハイジャック＆テイクオーバー (9)</h3></summary>

| ツール | 説明 |
|--------|------|
| `hijack_dangling_cname` | サブドメインテイクオーバーを可能にする放置CNAMEレコードを検出する |
| `hijack_dangling_ns` | 完全なドメインテイクオーバーを可能にする放置NSレコードを検出する |
| `hijack_dangling_mx` | メールハイジャックを可能にする放置MXレコードを検出する |
| `hijack_ns_delegation` | DNS委任チェーンをウォークして整合性を検証する |
| `hijack_dns_rebinding` | IP変更と低TTLの組み合わせによるDNSリバインディング候補を検出する |
| `hijack_registrar_security` | RDAP経由でドメインレジストラのセキュリティ態勢を確認する |
| `hijack_change_monitor` | 保存されたベースラインと比較してDNSレコードの変更を監視する |
| `hijack_subdomain_takeover` | CTログとCNAME解決を使用した完全なサブドメインテイクオーバースキャン |
| `hijack_bgp_impact` | Team Cymru ASNルックアップ経由でドメインハイジャックのBGPレベル影響を評価する |

</details>

<details>
<summary><h3>:hole: DNSトンネリング検出 (7)</h3></summary>

| ツール | 説明 |
|--------|------|
| `tunnel_entropy_analysis` | トンネリングを検出するためにサブドメインラベルごとのシャノンエントロピーを計算する |
| `tunnel_query_length` | 異常検出のためにサブドメインラベルと総クエリ長を測定する |
| `tunnel_txt_payload` | TXTレコード内のエンコードされたペイロードを検出: base64、hex、バイナリマーカー |
| `tunnel_record_anomaly` | トンネリングで使用されるレコードタイプの悪用パターンについてクエリを分析する |
| `tunnel_tool_signatures` | 既知ツールとのパターンマッチング: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | ビーコニングタイミング分析とラベルパターン分析による隠蔽チャネルを検出する |
| `tunnel_full_scan` | 6つのトンネルチェックすべてを総合確率スコア(0-100)で結合 |

</details>

<details>
<summary><h3>:lock: 証明書透過性 (7)</h3></summary>

| ツール | 説明 |
|--------|------|
| `ct_search` | crt.sh経由でドメインに発行された証明書のCTログを検索する |
| `ct_wildcard_audit` | ワイルドカード証明書についてCTログを監査する |
| `ct_unauthorized_detect` | CTログとCAAレコードを照合して未認可証明書を検出する |
| `ct_monitor` | N日以内に発行された最近の証明書についてCTログを監視する |
| `ct_check_caa` | CAA(Certification Authority Authorization)DNSレコードを確認する |
| `ct_cert_inventory` | CTログから完全な証明書インベントリを構築する |
| `ct_expiry_monitor` | N日以内に期限切れとなる証明書を検出する |

</details>

<details>
<summary><h3>:globe_with_meridians: ドメインインテリジェンス (10)</h3></summary>

| ツール | 説明 |
|--------|------|
| `domain_whois` | ドメインのWHOIS情報をRDAP経由でクエリする |
| `domain_age` | RDAPの作成日からドメインの年齢を判定する |
| `domain_history` | RDAPからドメインのイベント履歴を取得する |
| `domain_expiry_risk` | RDAP経由でドメインの期限切れリスクを評価する |
| `domain_parked_detect` | ドメインがパーク/販売ページかどうかを検出する |
| `domain_dga_detect` | DGA(Domain Generation Algorithm)特性についてドメインを分析する |
| `domain_newly_registered` | 最近発行された証明書のCTログを検索して新しいドメインを発見する |
| `domain_reputation` | マルチソースのドメインレピュテーションチェック |
| `domain_hosting_info` | ドメインのホスティングインフラ詳細を取得する |
| `domain_related` | 共有NS、MX、IP、CTの共起を通じて関連ドメインを検出する |

</details>

<details>
<summary><h3>:dart: タイポスクワッティング＆ブランド保護 (8)</h3></summary>

| ツール | 説明 |
|--------|------|
| `typo_homoglyph` | 視覚的に類似したドメイン亜種を生成する(o/0, l/1, rn/m, キリル文字類似) |
| `typo_bitsquat` | ドメイン内の各文字のすべてのシングルビットフリップ亜種を生成する |
| `typo_tld_variation` | 一般的なTLD混同をテストする(.com/.co/.cm/.om/.net等) |
| `typo_combosquat` | ブランド+キーワードの組み合わせを生成する(login-, secure-, my-, -app等) |
| `typo_soundsquat` | 音声置換を使用して音声的に類似した亜種を生成する |
| `typo_idn_homograph` | キリル文字、ギリシャ文字、アルメニア文字を使用してIDNホモグラフ亜種を生成する |
| `typo_keyboard_proximity` | QWERTYキーボード近接タイポを生成する: 隣接キー、省略、重複、入れ替え |
| `typo_full_scan` | 7つのタイポスクワッティング手法すべてをオプションの登録確認付きで結合 |

</details>

<details>
<summary><h3>:no_entry: ブロックリスト＆レピュテーション (6)</h3></summary>

| ツール | 説明 |
|--------|------|
| `bl_check_dnsbl` | 複数のDNSベースブロックリスト(DNSBL/RBL)に対してIPを確認する |
| `bl_check_surbl` | ドメインベースブロックリスト(SURBL, Spamhaus DBL, URIBL)に対してドメインを確認する |
| `bl_check_phishing` | ブロックリストとドメイン年齢を通じてドメインのフィッシング指標を確認する |
| `bl_check_malware` | マルウェア専用ブロックリスト(abuse.ch等)に対してドメインを確認する |
| `bl_fast_flux_detect` | 複数回のタイミング付き解決によりファストフラックスDNS動作を検出する |
| `bl_domain_score` | DNSBL、年齢、DNSSEC、SPF/DMARCからの集約ドメインリスクスコア(0-100) |

</details>

<details>
<summary><h3>:gear: インフラセキュリティ (9)</h3></summary>

| ツール | 説明 |
|--------|------|
| `infra_open_resolver` | ネームサーバーが外部の再帰クエリを受け付けるオープンリゾルバかどうかをテストする |
| `infra_amplification` | ネームサーバーのDNS増幅係数を測定する |
| `infra_rate_limiting` | ネームサーバーのResponse Rate Limiting(RRL)をテストする |
| `infra_software_cve` | CHAOS version.bind経由でDNSサーバーソフトウェアをフィンガープリントする |
| `infra_edns_compliance` | ネームサーバーのEDNS0準拠をテストする |
| `infra_tcp_fallback` | 大きなレスポンスに対するTCPフォールバックサポートをテストする |
| `infra_dns_cookie` | DNSクッキーサポート(RFC 7873)をテストする |
| `infra_axfr_protection` | ゾーン転送(AXFR)保護をテストする |
| `infra_ns_diversity` | ネームサーバーの多様性を分析する(数、ASN分布、/24サブネット) |

</details>

<details>
<summary><h3>:detective: DNSプライバシー (6)</h3></summary>

| ツール | 説明 |
|--------|------|
| `privacy_doh_test` | DNS-over-HTTPS(DoH)エンドポイントの接続性とレスポンスをテストする |
| `privacy_dot_test` | DNS-over-TLS(DoT)エンドポイントの接続性とセキュリティをテストする |
| `privacy_doq_test` | DNS-over-QUIC(DoQ)サポートをテストする |
| `privacy_ecs_leak` | リゾルバでのEDNS Client Subnet(ECS)リークをテストする |
| `privacy_resolver_audit` | DNSリゾルバの包括的なプライバシー監査 |
| `privacy_leak_test` | DNSリークテスト: システムが実際に使用しているリゾルバを判定する |

</details>

<details>
<summary><h3>:biohazard: パッシブDNS＆脅威インテリジェンス (7)</h3></summary>

| ツール | 説明 |
|--------|------|
| `threat_passive_dns` | ドメインのパッシブDNSデータをクエリする |
| `threat_cohosting` | 逆引きDNSとCTログ経由でドメインのコホスティングを分析する |
| `threat_ip_to_domains` | PTRレコードとCTログ検索経由でIPを既知のすべてのドメインに解決する |
| `threat_malicious_feed` | 無料の脅威インテリジェンスフィード(Spamhaus, SURBL, URLhaus)に対してドメインを確認する |
| `threat_c2_detect` | C2指標についてドメインを分析する: DGAスコア、ファストフラックス、低TTL、DNSBL |
| `threat_actor_infra` | ドメインインフラをマッピングする: NS、MX、IP、ASN(Team Cymru)、レジストラ(RDAP) |
| `threat_sinkhole_check` | ドメインが既知のシンクホールオペレーター(Microsoft, Shadowserver, abuse.ch)に解決するか確認する |

</details>

<details>
<summary><h3>:page_facing_up: コンプライアンス＆レポーティング (5)</h3></summary>

| ツール | 説明 |
|--------|------|
| `report_rfc_compliance` | RFC 1035、4034、6891、7208、7489への準拠をテストする |
| `report_best_practice` | CIS DNSベンチマークスタイルのチェック: DNSSEC、メール認証、NS多様性、ゾーン転送、バージョン非表示 |
| `report_full_audit` | 重大度評価付きのすべてのカテゴリにわたる包括的な監査 |
| `report_generate` | JSON、Markdown、またはSARIF形式での出力付き完全監査 |
| `report_compare` | ドリフトを検出するために現在の監査を以前のベースラインと比較する |

</details>

---

## 設定

### 環境変数

すべての環境変数は**オプション**です。コア機能(103ツール)は、外部APIコールなしのローカルDNSクエリのみで完全に動作します。

```bash
# オプション: カスタムDNSリゾルバ(デフォルト: システムリゾルバ)
export DNS_RESOLVER=8.8.8.8

# オプション: エンリッチされたパッシブDNSデータのためのSecurityTrails API
export SECURITYTRAILS_API_KEY=your-key

# オプション: ドメインレピュテーションエンリッチメントのためのVirusTotal API
export VIRUSTOTAL_API_KEY=your-key

# オプション: フィッシング/マルウェアURLチェックのためのGoogle Safe Browsing API
export SAFEBROWSING_API_KEY=your-key
```

| 変数 | 必須 | 有効にする機能 |
|------|------|----------------|
| `DNS_RESOLVER` | いいえ | すべてのクエリでシステムDNSリゾルバを上書き |
| `SECURITYTRAILS_API_KEY` | いいえ | エンリッチされたパッシブDNSおよびドメインインテリジェンスデータ |
| `VIRUSTOTAL_API_KEY` | いいえ | VirusTotal経由のドメインレピュテーションスコアリング |
| `SAFEBROWSING_API_KEY` | いいえ | フィッシング/マルウェアドメインのGoogle Safe Browsingチェック |

**APIキーなし**でも、103のツールすべてがローカルDNSクエリ、公開DNSリゾルバ、RDAP、crt.sh(証明書透過性)、DNSベースブロックリストを使用して機能します。APIキーは、サードパーティの脅威インテリジェンスサービスからのオプションのエンリッチメントを追加するだけです。

---

## CLIの使い方

```bash
# ヘルプを表示
npx dns-security-mcp --help

# 103のツールすべてを説明付きで一覧表示
npx dns-security-mcp --list

# コマンドラインから任意のツールを直接実行
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Bunを使用(起動が高速)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# カスタムDNSリゾルバを指定
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## アーキテクチャ

```
src/
  index.ts                # CLIエントリポイント (--help, --list, --tool, stdioサーバー)
  protocol/
    mcp-server.ts         # MCPサーバーセットアップ (stdioトランスポート)
    tools.ts              # ツールレジストリ — 103のツールすべてをここで組み立て
  types/
    index.ts              # 共有型 (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # 共有DNSクエリクライアント (UDP/TCP, dns-packet)
    rate-limiter.ts       # プロバイダーごとのレートリミッター
    cache.ts              # DNSレスポンスのTTLキャッシュ
  dns/                    # DNS偵察ツール (12)
  dnssec/                 # DNSSEC検証ツール (8)
  email/                  # メールセキュリティツール (9)
  hijack/                 # ハイジャック＆テイクオーバーツール (9)
  tunnel/                 # DNSトンネリング検出ツール (7)
  ct/                     # 証明書透過性ツール (7)
  domain/                 # ドメインインテリジェンスツール (10)
  typo/                   # タイポスクワッティング＆ブランド保護ツール (8)
  blocklist/              # ブロックリスト＆レピュテーションツール (6)
  infra/                  # インフラセキュリティツール (9)
  privacy/                # DNSプライバシーツール (6)
  threat/                 # パッシブDNS＆脅威インテリジェンスツール (7)
  report/                 # コンプライアンス＆レポーティングツール (5)
  data/                   # 静的データ (DKIMセレクタ、DNSBLリスト、ツールシグネチャ)
```

**設計方針:**

- **依存関係3つのみ** &mdash; MCPプロトコル用の `@modelcontextprotocol/sdk`、入力検証用の `zod`、生のDNSパケット生成用の `dns-packet`。肥大化した依存関係ツリーなし。ネイティブモジュールなし。Cバインディングなし。
- **100%ローカルコア** &mdash; すべてのツールが `dgram`(UDP)と `net`(TCP)ソケットを `dns-packet` のワイヤーフォーマットエンコーディング/デコーディングと共に使用した直接DNSクエリで動作。コア機能に外部APIコールは不要。
- **13プロバイダー、1サーバー** &mdash; 各セキュリティカテゴリは独立したモジュール。AIエージェントが調査コンテキストに基づいて使用するツールを選択。
- **生のDNSアクセス** &mdash; `dns.resolve()` 上に構築されたツールとは異なり、dns-security-mcpは生のDNSパケットを生成。これにより、DNSSECレコードクエリ(DS, DNSKEY, RRSIG, NSEC)、CHAOSクラスクエリ(version.bind)、非再帰クエリ(キャッシュスヌーピング)、AXFR試行(ゾーン転送)、EDNSオプションが可能 &mdash; これらはいずれもNodeの組み込みDNSモジュールでは不可能。
- **TTLキャッシュ** &mdash; DNSレスポンスはレコードのTTL値を尊重してキャッシュ。CTログクエリは15分間キャッシュ。RDAPレスポンスは10分間キャッシュ。マルチツールワークフロー中の冗長なクエリを防止。
- **グレースフルデグラデーション** &mdash; APIキーの欠如がサーバーをクラッシュさせることはない。オプションのエンリッチメントツールは明確なメッセージを返す: 「エンリッチされたパッシブDNSデータのためにSECURITYTRAILS_API_KEYを設定してください。」
- **複数の出力フォーマット** &mdash; レポートはJSON(機械可読)、Markdown(人間可読)、またはSARIF(IDE/CI統合)として生成可能。

---

## MCPセキュリティスイートの一部

| プロジェクト | 領域 | ツール数 |
|---|---|---|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | ブラウザベースのセキュリティテスト | 39ツール |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | クラウドセキュリティ (AWS/Azure/GCP) | 38ツール |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | GitHubセキュリティ態勢 | 39ツール |
| [cve-mcp](https://github.com/badchars/cve-mcp) | 脆弱性インテリジェンス | 23ツール |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT＆偵察 | 37ツール |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | ダークウェブ＆脅威インテリジェンス | 66ツール |
| **dns-security-mcp** | **DNSセキュリティインテリジェンス** | **103ツール** |

---

## コントリビューション

コントリビューションを歓迎します。ガイドラインについては [CONTRIBUTING.md](../CONTRIBUTING.md) を参照してください。

---

<p align="center">
<b>認可されたセキュリティテストおよび評価のみを目的としています。</b><br>
いかなる対象に対してもDNSセキュリティテストを実施する前に、必ず適切な認可を得てください。
</p>

<p align="center">
  <a href="../LICENSE">MITライセンス</a> &bull; <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> 開発 &bull; TypeScript + Bun
</p>

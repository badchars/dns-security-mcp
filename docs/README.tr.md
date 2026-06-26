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
  <a href="README.ja.md">日本語</a> |
  <a href="README.pl.md">Polski</a> |
  <a href="README.ru.md">Русский</a> |
  <a href="README.bs.md">Bosanski</a> |
  <a href="README.ar.md">العربية</a> |
  <a href="README.no.md">Norsk</a> |
  <a href="README.pt-BR.md">Português (Brasil)</a> |
  <a href="README.th.md">ไทย</a> |
  <strong>Türkçe</strong> |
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

<h3 align="center">Yapay zeka ajanları için en kapsamlı DNS güvenlik araç seti.</h3>

<p align="center">
  DNSSEC doğrulama, subdomain ele geçirme tespiti, DNS tünelleme analizi, typosquatting, e-posta güvenlik denetimi, sertifika şeffaflığı izleme, kara liste kontrolü, altyapı güçlendirme &mdash; tek bir MCP sunucusunda birleştirildi.<br>
  <b>103 araç. 13 kategori. 3 bağımlılık. %100 yerel.</b> Temel işlevsellik için harici API çağrısı gerekmez.
</p>

<br>

<p align="center">
  <a href="#sorun">Sorun</a> &bull;
  <a href="#farkı-ne">Farkı Ne</a> &bull;
  <a href="#hızlı-başlangıç">Hızlı Başlangıç</a> &bull;
  <a href="#yapay-zeka-neler-yapabilir">Yapay Zeka Neler Yapabilir</a> &bull;
  <a href="#araç-referansı-103-araç">Araçlar (103)</a> &bull;
  <a href="#yapılandırma">Yapılandırma</a> &bull;
  <a href="#cli-kullanımı">CLI Kullanımı</a> &bull;
  <a href="#mimari">Mimari</a> &bull;
  <a href="../CONTRIBUTING.md">Katkıda Bulunma</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dns-security-mcp"><img src="https://img.shields.io/npm/v/dns-security-mcp.svg" alt="npm"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Lisans"></a>
  <img src="https://img.shields.io/badge/tools-103-ef4444" alt="103 Araç">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript">
  <img src="https://img.shields.io/badge/protocol-MCP-8b5cf6" alt="MCP">
  <img src="https://img.shields.io/badge/dependencies-3-22c55e" alt="3 Bağımlılık">
  <img src="https://img.shields.io/badge/API%20keys-optional-f59e0b" alt="API Anahtarları İsteğe Bağlı">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/badchars/dns-security-mcp/main/docs/demo.gif" alt="dns-security-mcp demo" width="800">
</p>

---

## Sorun

DNS, her internet hizmetinin temelidir ve en çok göz ardı edilen saldırı yüzeyidir. Yanlış yapılandırılmış DNSSEC, sahipsiz CNAME kayıtları, eksik SPF/DKIM/DMARC, DNS tünelleme, typosquatting alan adları, süresi dolan sertifikalar, açık resolver'lar &mdash; saldırı vektörleri her yerdedir, ancak bunları tespit edecek araçlar her biri kendi söz dizimine, kendi çıktı formatına ve kendi öğrenme eğrisine sahip düzinelerce özel araca dağılmış durumdadır.

```
Geleneksel DNS güvenlik iş akışı:
  DNS kayıtlarını kontrol et         ->  dig / nslookup (manuel ayrıştırma)
  DNSSEC doğrula                     ->  dnsviz.net web arayüzü + delv CLI
  e-posta güvenliğini denetle        ->  mxtoolbox.com + dmarcian.com (2 web arayüzü)
  subdomain ele geçirme tespit et    ->  subjack / nuclei + manuel CNAME incelemesi
  DNS tünelleme bul                  ->  Wireshark pcap + özel betikler
  sertifikaları izle                 ->  crt.sh web arayüzü + certspotter
  typosquatting kontrol et           ->  dnstwist CLI + manuel inceleme
  kara listeleri tara                ->  multirbl.valli.org + spamhaus sorgusu
  altyapıyı test et                  ->  birden fazla CLI aracı + web denetleyicileri
  uyumluluk raporu oluştur           ->  her şeyi kopyala-yapıştır ile belgeye aktar
  ─────────────────────────────────
  Toplam: 8+ araç, 5+ web arayüzü, saatlerce manuel korelasyon
```

**dns-security-mcp**, yapay zeka ajanınıza [Model Context Protocol](https://modelcontextprotocol.io) aracılığıyla 13 kategoride 103 araç sunar. Ajan DNS keşfi yapar, DNSSEC zincirlerini doğrular, e-posta kimlik doğrulamasını denetler, ele geçirme risklerini tespit eder, tünellemeyi belirler, sertifikaları izler, typosquatting yakalar, kara listeleri kontrol eder, altyapıyı güçlendirir ve uyumluluk raporları oluşturur &mdash; hepsi tek bir konuşmada, hepsi yerel DNS sorgularıyla.

```
dns-security-mcp ile:
  Siz: "example.com üzerinde tam bir güvenlik denetimi çalıştır"

  Ajan: -> dns_lookup: 14 kayıt türü çözümlendi, 3 ad sunucusu bulundu
        -> dnssec_full_audit: DNSSEC imzalı, zincir geçerli, RRSIG 12 gün içinde sona eriyor
        -> email_full_audit: SPF mevcut (katı), DKIM bulundu (3 seçici),
           DMARC p=reject — mükemmel e-posta güvenliği
        -> hijack_subdomain_takeover: 2 sahipsiz CNAME tespit edildi (staging, old-api)
        -> ct_unauthorized_detect: Yetkisiz CA'dan 1 sertifika bulundu
        -> bl_domain_score: Risk puanı 15/100 — temiz
        -> infra_ns_diversity: 3 ASN'de 4 NS — iyi çeşitlilik
        -> report_generate: Tam SARIF raporu oluşturuldu

        "example.com güçlü DNS ve e-posta güvenlik duruşuna sahip.
         İki kritik bulgu: staging.example.com ve old-api.example.com
         hizmet dışı bırakılmış servislere yönlenen sahipsiz CNAME
         kayıtlarına sahip — anlık subdomain ele geçirme riski. CT
         loglarında yetkisiz bir CA'dan (Let's Debug) bir sertifika
         bulundu. DNSSEC RRSIG 12 gün içinde sona eriyor — anahtar
         rotasyonu planlayın."
```

---

## Farkı Ne

Çoğu DNS aracı size ham kayıtlar verir. dns-security-mcp, yapay zeka ajanınıza **tüm DNS saldırı yüzeyini eş zamanlı olarak analiz etme** yeteneği kazandırır.

<table>
<thead>
<tr>
<th></th>
<th>Geleneksel Yaklaşım</th>
<th>dns-security-mcp</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Arayüz</b></td>
<td>8+ CLI aracı, 5+ web arayüzü, manuel ayrıştırma</td>
<td>MCP &mdash; Yapay zeka ajanı araçları konuşarak çağırır</td>
</tr>
<tr>
<td><b>Kapsam</b></td>
<td>Bir seferde tek kategori</td>
<td>13 kategori, 103 araç paralel olarak sorgulanır</td>
</tr>
<tr>
<td><b>DNSSEC</b></td>
<td>Görselleştirme için dnsviz.net, doğrulama için delv</td>
<td>Ajan tam güven zincirini doğrular, DS/DNSKEY/RRSIG/NSEC kontrol eder, algoritmaları denetler, anahtar devir teslimini tespit eder</td>
</tr>
<tr>
<td><b>E-posta güvenliği</b></td>
<td>mxtoolbox + dmarcian + manuel kontroller</td>
<td>Ajan SPF + DKIM (12 seçici) + DMARC + BIMI + MTA-STS + DANE + PTR + sahtecilik puanı kontrol eder</td>
</tr>
<tr>
<td><b>Ele geçirme</b></td>
<td>CNAME'ler için subjack, manuel NS/MX inceleme</td>
<td>Ajan sahipsiz CNAME + NS + MX, delege zinciri, DNS yeniden bağlama, kayıt kuruluşu güvenliği, BGP etkisi kontrol eder</td>
</tr>
<tr>
<td><b>Tünelleme</b></td>
<td>Wireshark + özel betikler</td>
<td>Ajan entropi analizi, uzunluk kontrolleri, TXT yük tespiti, araç imzaları (iodine, dnscat2, Cobalt Strike), gizli kanal zamanlama analizi çalıştırır</td>
</tr>
<tr>
<td><b>API anahtarları</b></td>
<td>Çeşitli, genellikle zorunlu</td>
<td>%100 yerel çekirdek &mdash; API anahtarları yalnızca zenginleştirme için isteğe bağlı</td>
</tr>
<tr>
<td><b>Bağımlılıklar</b></td>
<td>Kurulacak düzinelerce araç</td>
<td><code>npx dns-security-mcp</code> &mdash; 3 bağımlılık, sıfır yapılandırma</td>
</tr>
<tr>
<td><b>Çıktı</b></td>
<td>Ham metin, manuel korelasyon</td>
<td>JSON, Markdown veya SARIF raporları &mdash; Yapay zeka bulguları otomatik olarak ilişkilendirir</td>
</tr>
</tbody>
</table>

---

## Hızlı Başlangıç

### Seçenek 1: npx (kurulum gerektirmez)

```bash
npx dns-security-mcp
```

103 aracın tamamı hemen çalışır. Temel işlevsellik için API anahtarı gerekmez &mdash; her şey yerel DNS sorguları ile çalışır.

### Seçenek 2: bunx (daha hızlı)

```bash
bunx dns-security-mcp
```

### Seçenek 3: Klonlama

```bash
git clone https://github.com/badchars/dns-security-mcp.git
cd dns-security-mcp
bun install
```

### Yapay zeka ajanınıza bağlayın

<details open>
<summary><b>Claude Code</b></summary>

```bash
# npx ile
claude mcp add dns-security-mcp -- npx dns-security-mcp

# Yerel klon ile
claude mcp add dns-security-mcp -- bun run /path/to/dns-security-mcp/src/index.ts
```

</details>

<details>
<summary><b>Claude Desktop</b></summary>

`~/Library/Application Support/Claude/claude_desktop_config.json` dosyasına ekleyin:

```json
{
  "mcpServers": {
    "dns-security": {
      "command": "npx",
      "args": ["-y", "dns-security-mcp"],
      "env": {
        "SECURITYTRAILS_API_KEY": "isteğe bağlı",
        "VIRUSTOTAL_API_KEY": "isteğe bağlı",
        "SAFEBROWSING_API_KEY": "isteğe bağlı",
        "DNS_RESOLVER": "isteğe bağlı"
      }
    }
  }
}
```

</details>

<details>
<summary><b>Cursor / Windsurf / diğer MCP istemcileri</b></summary>

Aynı JSON yapılandırma formatı. Komutu `npx dns-security-mcp` veya yerel kurulum yolunuza yönlendirin.

</details>

### Sorgulamaya başlayın

```
Siz: "example.com'da herhangi bir DNS güvenlik sorunu olup olmadığını kontrol et"
```

Hepsi bu kadar. Ajan keşif yapar, DNSSEC'i doğrular, e-posta güvenliğini kontrol eder, ele geçirme risklerini tarar ve daha fazlasını &mdash; otomatik olarak yapar.

---

## Yapay Zeka Neler Yapabilir

### Tam Güvenlik Denetimi

```
Siz: "target.com üzerinde kapsamlı bir DNS güvenlik denetimi çalıştır"

Ajan: -> report_full_audit {domain: "target.com"}
      -> "target.com için eksiksiz DNS güvenlik denetimi:
         KRİTİK: 2 sahipsiz CNAME (subdomain ele geçirme riski)
         YÜKSEK: DNSSEC etkin değil — önbellek zehirlemeye açık
         YÜKSEK: DMARC politikası 'none' — e-posta sahteciliği mümkün
         ORTA: MTA-STS yapılandırılmamış
         DÜŞÜK: Aynı /24 alt ağında 2 NS sunucusu
         Puan: 42/100 — önemli iyileştirmeler gerekli.
         8 bulgu içeren tam SARIF raporu oluşturuldu."
```

### E-posta Sahteciliği Değerlendirmesi

```
Siz: "Birisi bigcorp.com alan adımızdan sahte e-posta gönderebilir mi?"

Ajan: -> email_spoofability_score {domain: "bigcorp.com"}
      -> email_check_spf {domain: "bigcorp.com"}
      -> email_check_dmarc {domain: "bigcorp.com"}
      -> email_check_dkim {domain: "bigcorp.com"}
      -> "Sahtecilik puanı: 72/100 (YÜKSEK RİSK)
         SPF: Mevcut ancak -all yerine ~all (softfail) kullanıyor
         DKIM: Yalnızca 1 seçici bulundu (google), diğerleri eksik
         DMARC: Politika p=none, rua raporlaması yok
         Öneri: SPF'yi -all olarak değiştirin, DMARC p=reject ayarlayın,
         tüm gönderim servisleri için DKIM ekleyin."
```

### Subdomain Ele Geçirme Taraması

```
Siz: "startup.io'nun tüm alt alan adlarını ele geçirme riski açısından kontrol et"

Ajan: -> hijack_subdomain_takeover {domain: "startup.io", use_ct: true}
      -> hijack_dangling_cname {domain: "startup.io"}
      -> hijack_dangling_ns {domain: "startup.io"}
      -> hijack_dangling_mx {domain: "startup.io"}
      -> "Risk altında 4 alt alan adı bulundu:
         KRİTİK: docs.startup.io -> ReadTheDocs'a CNAME (talep edilmemiş)
         KRİTİK: staging.startup.io -> Heroku'ya CNAME (uygulama silinmiş)
         YÜKSEK: old-blog.startup.io -> Ghost.io'ya CNAME (süresi dolmuş)
         ORTA: mail2.startup.io -> MX hizmet dışı bırakılmış sunucuya yönleniyor
         4'ünün tamamı bir saldırgan tarafından talep edilebilir. Acil müdahale gerekli."
```

### DNS Tünelleme Tespiti

```
Siz: "Bu DNS sorgularını tünelleme açısından analiz et: [şüpheli sorgular listesi]"

Ajan: -> tunnel_full_scan {queries: [...], timestamps: [...]}
      -> "Tünelleme olasılığı: 94/100 (ÇOK YÜKSEK)
         Entropi: Ortalama 4,8 bit/karakter (normal <3,5)
         Sorgu uzunluğu: Ortalama 180+ karakter (normal <50)
         Araç imzası: iodine kodlama kalıbıyla eşleşiyor
         Gizli kanal: 30 saniyelik aralıklarla sinyal tespiti
         TXT yükleri: Yanıtlarda Base64 kodlu veri
         Sonuç: Aktif DNS tüneli, muhtemelen iodine tabanlı C2."
```

### Typosquatting Tespiti

```
Siz: "mybank.com'u hedefleyen typosquatting alan adlarını bul"

Ajan: -> typo_full_scan {domain: "mybank.com", check_registered: true}
      -> "7 teknik kullanılarak 847 typosquat varyantı oluşturuldu.
         42 tanesi kayıtlı ve çözümleniyor:
         - myb4nk.com (homoglif) -> 185.x.x.x'e çözümleniyor (şüpheli)
         - mybank.co (TLD varyasyonu) -> park sayfası
         - my-bank.com (combosquat) -> oltalama sayfası tespit edildi
         - mybanк.com (IDN/Kiril 'к') -> kimlik bilgisi toplayıcıya yönlendirme
         YÜKSEK RİSK: 4 alan adı aktif olarak oltalama içeriği sunuyor.
         mybanк.com ve my-bank.com için kaldırma talepleri önerilir."
```

### Sertifika Şeffaflığı İzleme

```
Siz: "Son 7 günde alan adımız için verilen sertifikaları izle"

Ajan: -> ct_monitor {domain: "company.com", days: 7}
      -> ct_unauthorized_detect {domain: "company.com"}
      -> ct_expiry_monitor {domain: "company.com", days_threshold: 30}
      -> "company.com için sertifika etkinliği (son 7 gün):
         3 yeni sertifika verildi:
         - *.company.com, Let's Encrypt tarafından (beklenen)
         - api.company.com, DigiCert tarafından (beklenen)
         - company.com, GoGetSSL tarafından (YETKİSİZ — CAA'da yok)
         Yakında sona erecek: 30 gün içinde 2 sertifikanın süresi doluyor.
         Eylem: GoGetSSL sertifikasını araştırın — CAA kaydınız
         yalnızca Let's Encrypt ve DigiCert'e izin veriyor."
```

---

## Araç Referansı (103 araç)

### Kategori Genel Bakışı

| Kategori | Araçlar | Açıklama |
|----------|---------|----------|
| :mag: [DNS Keşfi](#-dns-keşfi-12) | 12 | Kayıt sorgusu, bölge transferi, önbellek dinleme, NSEC yürüyüşü, yayılım, bölünmüş ufuk |
| :shield: [DNSSEC Doğrulama](#-dnssec-doğrulama-8) | 8 | Güven zinciri, DS/DNSKEY/RRSIG/NSEC kontrolleri, algoritma denetimi, anahtar devir teslimi |
| :email: [E-posta Güvenliği](#-e-posta-güvenliği-9) | 9 | SPF, DKIM, DMARC, BIMI, MTA-STS, DANE, PTR, sahtecilik puanlaması |
| :warning: [Ele Geçirme](#-ele-geçirme-9) | 9 | Sahipsiz CNAME/NS/MX, delege zinciri, DNS yeniden bağlama, kayıt kuruluşu güvenliği, BGP etkisi |
| :hole: [DNS Tünelleme Tespiti](#-dns-tünelleme-tespiti-7) | 7 | Entropi analizi, uzunluk kontrolleri, TXT yükleri, araç imzaları, gizli kanallar |
| :lock: [Sertifika Şeffaflığı](#-sertifika-şeffaflığı-7) | 7 | CT log arama, joker karakter denetimi, yetkisiz CA tespiti, süre dolumu izleme |
| :globe_with_meridians: [Alan Adı İstihbaratı](#-alan-adı-i̇stihbaratı-10) | 10 | WHOIS/RDAP, alan adı yaşı, geçmiş, DGA tespiti, itibar, barındırma bilgisi |
| :dart: [Typosquatting ve Marka Koruma](#-typosquatting-ve-marka-koruma-8) | 8 | Homoglif, bitsquat, TLD varyasyonu, combosquat, soundsquat, IDN homograf, klavye yakınlığı |
| :no_entry: [Kara Liste ve İtibar](#-kara-liste-ve-i̇tibar-6) | 6 | DNSBL/RBL, SURBL, oltalama listeleri, zararlı yazılım listeleri, fast-flux tespiti, risk puanlaması |
| :gear: [Altyapı Güvenliği](#-altyapı-güvenliği-9) | 9 | Açık resolver, amplifikasyon, hız sınırlama, yazılım CVE, EDNS, TCP geri dönüş, DNS cookie |
| :detective: [DNS Gizliliği](#-dns-gizliliği-6) | 6 | DoH, DoT, DoQ testi, ECS sızıntı tespiti, resolver denetimi, DNS sızıntı testi |
| :biohazard: [Pasif DNS ve Tehdit İstihbaratı](#-pasif-dns-ve-tehdit-i̇stihbaratı-7) | 7 | Pasif DNS, ortak barındırma, IP-alan adı eşleme, zararlı beslemeler, C2 tespiti, sinkhole kontrolü |
| :page_facing_up: [Uyumluluk ve Raporlama](#-uyumluluk-ve-raporlama-5) | 5 | RFC uyumluluğu, CIS kıyaslamaları, tam denetim, SARIF/Markdown/JSON raporları, temel hat karşılaştırması |

---

<details open>
<summary><h3>:mag: DNS Keşfi (12)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `dns_lookup` | Bir alan adı için tüm DNS kayıt türlerini paralel olarak çözümle |
| `dns_reverse` | İleri Onaylı rDNS (FCrDNS) doğrulaması ile PTR (ters DNS) sorgusu yap |
| `dns_zone_transfer` | TCP üzerinden bir alan adının ad sunucusuna karşı AXFR (tam bölge transferi) dene |
| `dns_subdomain_enum` | crt.sh üzerinden pasif CT (Sertifika Şeffaflığı) log sorgularıyla alt alan adlarını listele |
| `dns_cache_snoop` | Bir ad sunucusuna yinelemesiz sorgu (RD=0) göndererek DNS önbellek dinleme yap |
| `dns_nsec_walk` | İmzalı bir bölgedeki alan adlarını listelemek için DNSSEC NSEC bölge yürüyüşü dene |
| `dns_wildcard_detect` | Rastgele var olmayan alt alan adlarını çözümleyerek joker karakter DNS yapılandırmasını tespit et |
| `dns_server_fingerprint` | CHAOS sınıfı TXT kayıtlarını (version.bind) sorgulayarak DNS sunucusunun parmak izini al |
| `dns_recursive_check` | Bir ad sunucusunun açık yinelemeli resolver olup olmadığını test et (harici alan adı için RD=1) |
| `dns_propagation` | 20+ küresel olarak dağıtılmış genel resolver'ı sorgulayarak DNS yayılımını kontrol et |
| `dns_split_horizon` | Dahili ve harici resolver yanıtlarını karşılaştırarak bölünmüş ufuk (split-brain) DNS tespit et |
| `dns_ttl_analysis` | Bir alan adı için tüm kayıt türlerinde DNS TTL değerlerini analiz et |

</details>

<details>
<summary><h3>:shield: DNSSEC Doğrulama (8)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `dnssec_validate` | Kökten TLD'ye ve alan adına tam DNSSEC güven zinciri doğrulaması |
| `dnssec_check_ds` | Bir alan adı için DS (Delegation Signer) kayıtlarını kontrol et |
| `dnssec_check_dnskey` | Bir alan adı için tüm DNSKEY kayıtlarını listele |
| `dnssec_check_rrsig` | RRSIG (Kaynak Kaydı İmzası) kayıtlarını ve süre dolumunu kontrol et |
| `dnssec_check_nsec` | Bir alan adı için NSEC/NSEC3 kayıtlarını kontrol et |
| `dnssec_algorithm_audit` | DS, DNSKEY ve RRSIG kayıtlarında kullanılan tüm DNSSEC algoritmalarını envantere al |
| `dnssec_key_rollover` | DNSSEC anahtar devir teslim göstergelerini kontrol et |
| `dnssec_full_audit` | Kapsamlı DNSSEC denetimi: tüm 7 kontrol birleşik raporla |

</details>

<details>
<summary><h3>:email: E-posta Güvenliği (9)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `email_check_spf` | Mekanizma analizi ile SPF (Sender Policy Framework) kaydını kontrol et |
| `email_check_dkim` | Yaygın seçicileri (google, selector1, dkim, vb.) sorgulayarak DKIM kayıtlarını kontrol et |
| `email_check_dmarc` | Politika analizi ve raporlama yapılandırması ile DMARC kaydını kontrol et |
| `email_check_bimi` | BIMI (Brand Indicators for Message Identification) kaydını kontrol et |
| `email_check_mta_sts` | MTA-STS (Mail Transfer Agent Strict Transport Security) yapılandırmasını kontrol et |
| `email_check_dane` | Bir alan adının MX sunucuları için DANE/TLSA kayıtlarını kontrol et |
| `email_check_ptr` | MX sunucuları için PTR ve FCrDNS (İleri Onaylı Ters DNS) kontrol et |
| `email_spoofability_score` | SPF, DKIM, DMARC'a dayalı e-posta sahtecilik puanı (0-100) hesapla |
| `email_full_audit` | Tüm protokoller üzerinde kapsamlı e-posta güvenlik denetimi |

</details>

<details>
<summary><h3>:warning: Ele Geçirme (9)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `hijack_dangling_cname` | Subdomain ele geçirmeye izin verebilecek sahipsiz CNAME kayıtlarını tespit et |
| `hijack_dangling_ns` | Tam alan adı ele geçirmeye izin verebilecek sahipsiz NS kayıtlarını tespit et |
| `hijack_dangling_mx` | E-posta ele geçirmeye izin verebilecek sahipsiz MX kayıtlarını tespit et |
| `hijack_ns_delegation` | DNS delege zincirini yürü ve tutarlılığı doğrula |
| `hijack_dns_rebinding` | Düşük TTL ile IP değişiklikleri aracılığıyla DNS yeniden bağlama adaylarını tespit et |
| `hijack_registrar_security` | RDAP üzerinden alan adı kayıt kuruluşu güvenlik duruşunu kontrol et |
| `hijack_change_monitor` | Saklanan bir temel hatla karşılaştırarak DNS kayıt değişikliklerini izle |
| `hijack_subdomain_takeover` | CT logları ve CNAME çözümlemesi kullanarak tam subdomain ele geçirme taraması |
| `hijack_bgp_impact` | Team Cymru ASN sorgusu aracılığıyla alan adı ele geçirmenin BGP düzeyinde etkisini değerlendir |

</details>

<details>
<summary><h3>:hole: DNS Tünelleme Tespiti (7)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `tunnel_entropy_analysis` | Tünellemeyi tespit etmek için alt alan adı etiketi başına Shannon entropisini hesapla |
| `tunnel_query_length` | Anomali tespiti için alt alan adı etiketi ve toplam sorgu uzunluklarını ölç |
| `tunnel_txt_payload` | TXT kayıtlarındaki kodlanmış yükleri tespit et: base64, hex, ikili işaretler |
| `tunnel_record_anomaly` | Tünellemede kullanılan kayıt türü kötüye kullanım kalıpları için sorguları analiz et |
| `tunnel_tool_signatures` | Bilinen araçlara karşı kalıp eşleştirmesi: iodine, dns2tcp, dnscat2, Cobalt Strike, Sliver C2, DNSStager |
| `tunnel_covert_channel` | Sinyal zamanlama analizi ve etiket kalıp analizi ile gizli kanalları tespit et |
| `tunnel_full_scan` | Genel olasılık puanıyla (0-100) birlikte tüm 6 tünel kontrolü |

</details>

<details>
<summary><h3>:lock: Sertifika Şeffaflığı (7)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `ct_search` | Bir alan adına verilen sertifikalar için crt.sh üzerinden CT loglarını ara |
| `ct_wildcard_audit` | Joker karakter sertifikaları için CT loglarını denetle |
| `ct_unauthorized_detect` | CT loglarını CAA kayıtlarıyla çapraz referanslayarak yetkisiz sertifikaları tespit et |
| `ct_monitor` | Son N gün içinde verilen sertifikalar için CT loglarını izle |
| `ct_check_caa` | CAA (Sertifika Yetkilisi Yetkilendirme) DNS kayıtlarını kontrol et |
| `ct_cert_inventory` | CT loglarından tam sertifika envanteri oluştur |
| `ct_expiry_monitor` | N gün içinde süresi dolacak sertifikaları bul |

</details>

<details>
<summary><h3>:globe_with_meridians: Alan Adı İstihbaratı (10)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `domain_whois` | RDAP üzerinden alan adı WHOIS bilgisini sorgula |
| `domain_age` | RDAP oluşturma tarihi üzerinden alan adı yaşını belirle |
| `domain_history` | RDAP'tan alan adı olay geçmişini al |
| `domain_expiry_risk` | RDAP üzerinden alan adı süre dolumu riskini değerlendir |
| `domain_parked_detect` | Bir alan adının park edilmiş/satılık sayfa olup olmadığını tespit et |
| `domain_dga_detect` | Alan adlarını DGA (Alan Adı Oluşturma Algoritması) özellikleri açısından analiz et |
| `domain_newly_registered` | Yeni alan adlarını keşfetmek için yakın zamanda verilen sertifikaları CT loglarında ara |
| `domain_reputation` | Çoklu kaynaklı alan adı itibar kontrolü |
| `domain_hosting_info` | Bir alan adı için barındırma altyapı detaylarını al |
| `domain_related` | Paylaşılan NS, MX, IP ve CT birlikte oluşum üzerinden ilişkili alan adlarını bul |

</details>

<details>
<summary><h3>:dart: Typosquatting ve Marka Koruma (8)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `typo_homoglyph` | Görsel olarak benzer alan adı varyantları oluştur (o/0, l/1, rn/m, Kiril benzerleri) |
| `typo_bitsquat` | Alan adındaki her karakter için tüm tek-bit-çevirme varyantlarını oluştur |
| `typo_tld_variation` | Yaygın TLD karışıklıklarını test et (.com/.co/.cm/.om/.net, vb.) |
| `typo_combosquat` | Marka+anahtar kelime kombinasyonları oluştur (login-, secure-, my-, -app, vb.) |
| `typo_soundsquat` | Ses ikamelerini kullanarak fonetik olarak benzer varyantlar oluştur |
| `typo_idn_homograph` | Kiril, Yunan, Ermeni karakterleri kullanarak IDN homograf varyantları oluştur |
| `typo_keyboard_proximity` | QWERTY klavye yakınlık yazım hataları oluştur: komşu tuşlar, atlamalar, çiftlemeler, yer değiştirmeler |
| `typo_full_scan` | İsteğe bağlı kayıt kontrolü ile tüm 7 typosquatting tekniği birlikte |

</details>

<details>
<summary><h3>:no_entry: Kara Liste ve İtibar (6)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `bl_check_dnsbl` | Bir IP'yi birden fazla DNS tabanlı kara listeye (DNSBL/RBL) karşı kontrol et |
| `bl_check_surbl` | Bir alan adını alan adı tabanlı kara listelere (SURBL, Spamhaus DBL, URIBL) karşı kontrol et |
| `bl_check_phishing` | Kara listeler ve alan adı yaşı üzerinden oltalama göstergeleri için alan adını kontrol et |
| `bl_check_malware` | Alan adını zararlı yazılıma özel kara listelere (abuse.ch, vb.) karşı kontrol et |
| `bl_fast_flux_detect` | Birden fazla zamanlanmış çözümleme ile fast-flux DNS davranışını tespit et |
| `bl_domain_score` | DNSBL, yaş, DNSSEC, SPF/DMARC'tan toplu alan adı risk puanı (0-100) |

</details>

<details>
<summary><h3>:gear: Altyapı Güvenliği (9)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `infra_open_resolver` | Bir ad sunucusunun harici yinelemeli sorguları kabul eden açık resolver olup olmadığını test et |
| `infra_amplification` | Bir ad sunucusunun DNS amplifikasyon faktörünü ölç |
| `infra_rate_limiting` | Bir ad sunucusunda Yanıt Hız Sınırlama (RRL) testini yap |
| `infra_software_cve` | CHAOS version.bind üzerinden DNS sunucu yazılımının parmak izini al |
| `infra_edns_compliance` | Bir ad sunucusunun EDNS0 uyumluluğunu test et |
| `infra_tcp_fallback` | Büyük yanıtlar için TCP geri dönüş desteğini test et |
| `infra_dns_cookie` | DNS Cookie desteğini (RFC 7873) test et |
| `infra_axfr_protection` | Bölge transferi (AXFR) korumasını test et |
| `infra_ns_diversity` | Ad sunucusu çeşitliliğini analiz et (sayı, ASN dağılımı, /24 alt ağları) |

</details>

<details>
<summary><h3>:detective: DNS Gizliliği (6)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `privacy_doh_test` | DNS-over-HTTPS (DoH) uç nokta bağlantısını ve yanıtını test et |
| `privacy_dot_test` | DNS-over-TLS (DoT) uç nokta bağlantısını ve güvenliğini test et |
| `privacy_doq_test` | DNS-over-QUIC (DoQ) desteğini test et |
| `privacy_ecs_leak` | Bir resolver'da EDNS Client Subnet (ECS) sızıntısını test et |
| `privacy_resolver_audit` | Bir DNS resolver'ın kapsamlı gizlilik denetimi |
| `privacy_leak_test` | DNS sızıntı testi: sisteminizin gerçekte hangi resolver'ları kullandığını belirle |

</details>

<details>
<summary><h3>:biohazard: Pasif DNS ve Tehdit İstihbaratı (7)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `threat_passive_dns` | Bir alan adı için pasif DNS verilerini sorgula |
| `threat_cohosting` | Ters DNS ve CT logları aracılığıyla alan adı ortak barındırmasını analiz et |
| `threat_ip_to_domains` | PTR kayıtları ve CT log aramaları aracılığıyla IP'yi bilinen tüm alan adlarına çözümle |
| `threat_malicious_feed` | Alan adını ücretsiz tehdit istihbaratı beslemelerine (Spamhaus, SURBL, URLhaus) karşı kontrol et |
| `threat_c2_detect` | C2 göstergeleri için alan adlarını analiz et: DGA puanı, fast-flux, düşük TTL, DNSBL |
| `threat_actor_infra` | Alan adı altyapısını haritalandır: NS, MX, IP, ASN (Team Cymru), kayıt kuruluşu (RDAP) |
| `threat_sinkhole_check` | Bir alan adının bilinen sinkhole operatörlerine (Microsoft, Shadowserver, abuse.ch) çözümlenip çözümlenmediğini kontrol et |

</details>

<details>
<summary><h3>:page_facing_up: Uyumluluk ve Raporlama (5)</h3></summary>

| Araç | Açıklama |
|------|----------|
| `report_rfc_compliance` | RFC 1035, 4034, 6891, 7208, 7489 uyumluluğunu test et |
| `report_best_practice` | CIS DNS Kıyaslama tarzı kontroller: DNSSEC, e-posta kimlik doğrulama, NS çeşitliliği, bölge transferi, sürüm gizleme |
| `report_full_audit` | Önem derecelendirmesiyle tüm kategorilerde kapsamlı denetim |
| `report_generate` | JSON, Markdown veya SARIF formatında çıktılı tam denetim |
| `report_compare` | Sapma tespiti için mevcut denetimi önceki temel hatla karşılaştır |

</details>

---

## Yapılandırma

### Ortam Değişkenleri

Tüm ortam değişkenleri **isteğe bağlıdır**. Temel işlevsellik (103 araç) tamamen yerel DNS sorguları ile sıfır harici API çağrısıyla çalışır.

```bash
# İsteğe bağlı: Özel DNS resolver (varsayılan: sistem resolver'ı)
export DNS_RESOLVER=8.8.8.8

# İsteğe bağlı: Zenginleştirilmiş pasif DNS verisi için SecurityTrails API
export SECURITYTRAILS_API_KEY=your-key

# İsteğe bağlı: Alan adı itibar zenginleştirmesi için VirusTotal API
export VIRUSTOTAL_API_KEY=your-key

# İsteğe bağlı: Oltalama/zararlı yazılım URL kontrolleri için Google Safe Browsing API
export SAFEBROWSING_API_KEY=your-key
```

| Değişken | Zorunlu | Ne sağlar |
|----------|---------|-----------|
| `DNS_RESOLVER` | Hayır | Tüm sorgular için sistem DNS resolver'ını geçersiz kıl |
| `SECURITYTRAILS_API_KEY` | Hayır | Zenginleştirilmiş pasif DNS ve alan adı istihbarat verisi |
| `VIRUSTOTAL_API_KEY` | Hayır | VirusTotal üzerinden alan adı itibar puanlaması |
| `SAFEBROWSING_API_KEY` | Hayır | Oltalama/zararlı yazılım alan adları için Google Safe Browsing kontrolleri |

**Herhangi bir API anahtarı olmadan**, 103 aracın tamamı yerel DNS sorguları, genel DNS resolver'lar, RDAP, crt.sh (Sertifika Şeffaflığı) ve DNS tabanlı kara listeler kullanarak çalışır. API anahtarları yalnızca üçüncü taraf tehdit istihbaratı servislerinden isteğe bağlı zenginleştirme ekler.

---

## CLI Kullanımı

```bash
# Yardımı göster
npx dns-security-mcp --help

# Açıklamalarıyla birlikte tüm 103 aracı listele
npx dns-security-mcp --list

# Komut satırından herhangi bir aracı doğrudan çalıştır
npx dns-security-mcp --tool dns_lookup '{"domain":"example.com","types":["A","AAAA","MX","TXT"]}'
npx dns-security-mcp --tool dnssec_validate '{"domain":"cloudflare.com"}'
npx dns-security-mcp --tool email_spoofability_score '{"domain":"google.com"}'
npx dns-security-mcp --tool hijack_subdomain_takeover '{"domain":"target.com","use_ct":true}'
npx dns-security-mcp --tool tunnel_full_scan '{"queries":["aGVsbG8.tunnel.evil.com","d29ybGQ.tunnel.evil.com"]}'
npx dns-security-mcp --tool typo_full_scan '{"domain":"mybank.com","check_registered":true}'
npx dns-security-mcp --tool report_generate '{"domain":"example.com","format":"sarif"}'

# Bun kullanarak (daha hızlı başlatma)
bunx dns-security-mcp --tool bl_domain_score '{"domain":"suspicious-site.xyz"}'

# Özel DNS resolver ile
DNS_RESOLVER=1.1.1.1 npx dns-security-mcp --tool dns_propagation '{"domain":"example.com"}'
```

---

## Mimari

```
src/
  index.ts                # CLI giriş noktası (--help, --list, --tool, stdio sunucu)
  protocol/
    mcp-server.ts         # MCP sunucu kurulumu (stdio aktarımı)
    tools.ts              # Araç kaydı — tüm 103 araç burada derlenir
  types/
    index.ts              # Paylaşılan tipler (ToolDef, ToolContext, ToolResult)
  utils/
    dns-client.ts         # Paylaşılan DNS sorgu istemcisi (UDP/TCP, dns-packet)
    rate-limiter.ts       # Sağlayıcı başına hız sınırlayıcı
    cache.ts              # DNS yanıtları için TTL önbelleği
  dns/                    # DNS Keşif araçları (12)
  dnssec/                 # DNSSEC Doğrulama araçları (8)
  email/                  # E-posta Güvenliği araçları (9)
  hijack/                 # Ele Geçirme araçları (9)
  tunnel/                 # DNS Tünelleme Tespiti araçları (7)
  ct/                     # Sertifika Şeffaflığı araçları (7)
  domain/                 # Alan Adı İstihbaratı araçları (10)
  typo/                   # Typosquatting ve Marka Koruma araçları (8)
  blocklist/              # Kara Liste ve İtibar araçları (6)
  infra/                  # Altyapı Güvenliği araçları (9)
  privacy/                # DNS Gizliliği araçları (6)
  threat/                 # Pasif DNS ve Tehdit İstihbaratı araçları (7)
  report/                 # Uyumluluk ve Raporlama araçları (5)
  data/                   # Statik veri (DKIM seçicileri, DNSBL listeleri, araç imzaları)
```

**Tasarım kararları:**

- **3 bağımlılık, başka bir şey yok** &mdash; MCP protokolü için `@modelcontextprotocol/sdk`, girdi doğrulama için `zod`, ham DNS paket oluşturma için `dns-packet`. Şişirilmiş bağımlılık ağacı yok. Yerel modül yok. C bağlaması yok.
- **%100 yerel çekirdek** &mdash; Her araç `dgram` (UDP) ve `net` (TCP) soketlerini `dns-packet` ile kablo formatı kodlama/kod çözme için kullanarak doğrudan DNS sorguları ile çalışır. Herhangi bir temel işlevsellik için harici API çağrısı gerekmez.
- **13 sağlayıcı, 1 sunucu** &mdash; Her güvenlik kategorisi bağımsız bir modüldür. Yapay zeka ajanı araştırma bağlamına göre hangi araçları kullanacağını seçer.
- **Ham DNS erişimi** &mdash; `dns.resolve()` üzerine kurulu araçların aksine, dns-security-mcp ham DNS paketleri oluşturur. Bu, DNSSEC kayıt sorguları (DS, DNSKEY, RRSIG, NSEC), CHAOS sınıfı sorguları (version.bind), yinelemesiz sorgular (önbellek dinleme), AXFR denemeleri (bölge transferi) ve EDNS seçeneklerini mümkün kılar &mdash; bunların hiçbiri Node'un yerleşik DNS modülü ile yapılamaz.
- **TTL önbellekleme** &mdash; DNS yanıtları kayıt TTL değerlerine uygun şekilde önbelleğe alınır. CT log sorguları 15 dakika önbelleğe alınır. RDAP yanıtları 10 dakika önbelleğe alınır. Çoklu araç iş akışları sırasında gereksiz sorguları önler.
- **Zarif bozulma** &mdash; Eksik API anahtarları sunucuyu asla çökertmez. İsteğe bağlı zenginleştirme araçları net mesajlar döndürür: "Zenginleştirilmiş pasif DNS verisi için SECURITYTRAILS_API_KEY ayarlayın."
- **Birden fazla çıktı formatı** &mdash; Raporlar JSON (makine tarafından okunabilir), Markdown (insan tarafından okunabilir) veya SARIF (IDE/CI entegrasyonu) olarak oluşturulabilir.

---

## MCP Güvenlik Paketinin Parçası

| Proje | Alan | Araçlar |
|-------|------|---------|
| [hackbrowser-mcp](https://github.com/badchars/hackbrowser-mcp) | Tarayıcı tabanlı güvenlik testi | 39 araç |
| [cloud-audit-mcp](https://github.com/badchars/cloud-audit-mcp) | Bulut güvenliği (AWS/Azure/GCP) | 38 araç |
| [github-security-mcp](https://github.com/badchars/github-security-mcp) | GitHub güvenlik duruşu | 39 araç |
| [cve-mcp](https://github.com/badchars/cve-mcp) | Güvenlik açığı istihbaratı | 23 araç |
| [osint-mcp-server](https://github.com/badchars/osint-mcp-server) | OSINT ve keşif | 37 araç |
| [darknet-mcp-server](https://github.com/badchars/darknet-mcp-server) | Karanlık web ve tehdit istihbaratı | 66 araç |
| **dns-security-mcp** | **DNS güvenlik istihbaratı** | **103 araç** |

---

## Katkıda Bulunma

Katkılar memnuniyetle karşılanır. Kurallar için [CONTRIBUTING.md](../CONTRIBUTING.md) dosyasına bakın.

---

<p align="center">
<b>Yalnızca yetkili güvenlik testi ve değerlendirmesi için.</b><br>
Herhangi bir hedef üzerinde DNS güvenlik testi gerçekleştirmeden önce her zaman uygun yetkiye sahip olduğunuzdan emin olun.
</p>

<p align="center">
  <a href="../LICENSE">MIT Lisansı</a> &bull; <a href="https://github.com/orhanyildirim">Orhan Yildirim</a> tarafından geliştirildi &bull; TypeScript + Bun
</p>

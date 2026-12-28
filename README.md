# MRSTRANGER — mrstranger.site

Bağımsız güvenlik araştırmacısı **MrStranger** için elle yazılmış, tek sayfalık dijital dosya.
Kamu malı bir arşiv portresi, mürekkep/kâğıt dokusu ve tek bir sinyal kırmızısı etrafında kurulu;
neon yeşil “Matrix” klişelerinden uzak, editoryal bir hacker kimliği.

> **Canlı adres:** [mrstranger.site](https://mrstranger.site)
> **Kaynak:** [github.com/ByFieber/mrstranger-site](https://github.com/ByFieber/mrstranger-site)

## Neler var?

| Bölüm | İçerik |
|---|---|
| **00 — Kapak** | `MR` / `STRANGER.` tipografisi, kamu malı 1900 portresi, sansür şeridi (üzerine gelince / dokununca gözler açılır), kanıt kartı |
| **01 — Kimlik** | Manifesto, yapmadıklarım listesi, üç ilke ve tıklanınca açılan **3 redaksiyon** (sayaçlı) |
| **02 — Yöntem** | Keşif / Deneme / Savunma / Anlatı; erişilebilir akordeon |
| **03 — Ayna** | Tarayıcının o an paylaştığı gerçek veriler; cihazda kalan, **hiçbir yere gönderilmeyen** canlı okuma + telemetriden üretilen kontur haritası |
| **04 — Kayıtlar** | Dört iki dilli saha notu; kâğıt okuyucu katmanında açılır |
| **05 — Sinyal** | Taslak oluşturucu: mesajı panoya kopyalar veya e-posta uygulamasında açar. Form hiçbir veriyi sunucuya göndermez |
| **Komut paleti** | `Ctrl/⌘ + K`: bölümler, notlar, eylemler; `whoami`, `sudo`, `izin`, `help` komutları |
| **Ekstra** | TR/EN dil geçişi (localStorage), mobil menü, 404 sayfası, paylaşım kartı, manifest, sitemap, robots |

## Teknik

- **Sıfır framework, sıfır derleme adımı, sıfır bağımlılık.** HTML + CSS + vanilla JS.
- **Sıfır üçüncü taraf isteği:** fontlar, görseller ve koddar kendi alan adından gelir. Çerez, analitik, izleyici yoktur.
- **Kendi fontlarımız:** Archivo (değişken, 83 KB), Newsreader Italic (31 KB), IBM Plex Mono (2 × 12 KB).
  Toplam font ağırlığı ~138 KB; hepsi Türkçe karakterleri kapsar.
- **Portre:** JPEG'den üretilmiş, kayıpsız WebP noktalama (dither) — 50 KB.
- **Kontur haritası:** Çalışma anında, tarayıcı verilerinden türetilen bir tohumla canvas'a çizilir;
  Ayna bölümü görüş alanına yaklaşmadan **çalıştırılmaz**. Tek seferlik çizim, sürekli animasyon yok.
- **Animasyon disiplini:** Ağırlıklı olarak `transform`/`opacity`; `prefers-reduced-motion` tamamen desteklenir;
  ticker görünür değilken duraklar; mobilde gölge/blur yükü yoktur.
- **Erişilebilirlik:** Semantik başlıklar, klavye ile tam kullanım, odak yönetimi, `aria-expanded` / `aria-current`,
  görünür odak halkaları, 4.5:1 metin kontrastı, native `<dialog>` katmanları, `inert` kapalı paneller.
  axe-core (WCAG 2.1 A/AA + best practice) taraması: **TR 0 ihlal, EN 0 ihlal**.
- **Yumuşak geri dönüş:** JS kapalıyken içerik ve bağlantılar yine görünür/çalışır; gelişmiş katmanlar sessizce devre dışı kalır.

## Dosya yapısı

```
.
├── index.html                 # tüm bölümler, TR varsayılan + data-en çevirileri
├── 404.html
├── assets/
│   ├── css/fonts.css          # @font-face tanımları
│   ├── css/style.css          # tüm tasarım ve responsive kurallar
│   ├── js/notes.js            # 4 saha notu × TR/EN
│   ├── js/app.js              # dil, palet, okuyucu, telemetri, kontur, form
│   ├── fonts/                 # subset woff2 + OFL lisans metinleri
│   └── img/                   # portre, OG kartı, marka, ikonlar, grain
├── site.webmanifest, robots.txt, sitemap.xml, CNAME, humans.txt
└── README.md
```

## Düzenleme rehberi

### 1. E-posta adresi

Şu an görünen adres **`merhaba@mrstranger.site`** (yer tutucu). Bu adresin gerçekten çalışması için
GoDaddy’den e-posta/forwarding kurun **veya** iki yerde değiştirin:

- `assets/js/app.js` → en üstte `SITE.email`
- `index.html` içindeki `data-email` bağlantıları ve `mailto:` adresleri (JS, `SITE.email` değerini zaten yazar; kaynakta da güncel tutmak iyi olur)

Form bir backend kullanmaz; “Taslağı kopyala” panoya yazar, “E-posta ile aç” ziyaretçinin e-posta uygulamasını açar.

### 2. Metinler

- Ana sayfa: `index.html` içinde `data-tr="..."` / `data-en="..."` (zengin metinler için `data-tr-html` / `data-en-html`).
- Saha notları: `assets/js/notes.js` → `tr` ve `en` nesneleri.
- Komut paleti, form mesajları, telemetri etiketleri: `assets/js/app.js` → `DYN`.

### 3. Portre

`assets/img/portrait.webp` dosyasını **800 × 1056** oranında aynı adla değiştirin.
Göz sansürü şeridi `.filecard__eyes` sınıfının yüzde konumlarına bağlıdır; farklı bir portre kullanırsanız
`style.css` içindeki `left/top/width/height` değerlerini yeni göz hizasına göre ayarlayın.
Arşiv portresi: **Fortepan 75919**, bağışçı Péchy László, kamu malı.

### 4. Renk ve tipografi

`assets/css/style.css` → `:root` değişkenleri (`--ink`, `--paper`, `--red`, font aileleri, boşluklar).
Sinyal kırmızısı dışında ikinci bir vurgu rengi eklemekten kaçının; kartın gücü bu disiplinden geliyor.

### 5. Not eklemek

`notes.js` içine yeni bir anahtar ekleyin, ardından `index.html` → `.notes__list` içine aynı `data-note` değeriyle
yeni bir `<button class="note">` satırı kopyalayın. Palet notları otomatik listeler.

## Yayınlama

Bu sürüm **GitHub Pages** üzerinde yayınlanır; DNS GoDaddy’de yönetilir.

### GitHub Pages

- Depo: `ByFieber/mrstranger-site` (public)
- Kaynak: `main` dalı, kök dizin
- Özel alan adı: `mrstranger.site` (`CNAME` dosyası ve Pages ayarları)
- HTTPS: GitHub Pages sertifikası (Let’s Encrypt) — “Enforce HTTPS” açık

> 28 Aralık 2026 itibarıyla yayın doğrulandı: sertifika `approved`, `https_enforced: true`,
> `mrstranger.site` ve `www.mrstranger.site` sertifikaya dahil. `www` adresi HTTPS’te kök alan adına yönlenir.

### GoDaddy DNS

`mrstranger.site` için GoDaddy DNS kayıtları:

| Tür | Ad | Değer |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `ByFieber.github.io` |

Park halindeki eski A kaydı (`Parked`) kaldırılmalıdır. Yayılım 5 dakika ile birkaç saat sürebilir.
GitHub Pages, alan adı doğrulaması isterse verilen `_github-pages-challenge-*` TXT kaydını GoDaddy’ye ekleyin.

### Başka bir statik sunucuya taşımak

Klasörün tamamını ( `_work` hariç) herhangi bir statik hostinge yükleyin. `CNAME` yalnızca GitHub Pages içindir;
diğer sağlayıcılarda zararsızdır, istenirse silinir. Build adımı yoktur.

## Test notları

- Masaüstü 1440×900, 1280×800, 1920×1080; mobil 390×844, 768×1024; ara genişlikler 900/901, 1024, 1120.
- Akışlar: komut paleti (klavye + fare), not arama, okuyucu, menüden bölüme atlama, redaksiyon sayacı,
  akordeon, iz yenileme, form doğrulama + panoya kopyalama, TR/EN geçişi ve kalıcılık, `Esc`/dışarı tıklama,
  odak geri dönüşü.
- Dil geçişinde redaksiyonların açık/kapalı durumu korunur; açık redaksiyon metinleri de çevrilir.
- Toplam sayfa ağırlığı (gzip, ilk yükleme): ~245 KB; 15 istek; ~615 DOM düğümü; 0 dış istek.

## Krediler

- **Tasarım & kod:** MrStranger için sıfırdan, elle.
- **Portre:** *Man, hat, moustache, portrait*, Fortepan 75919 (1900), bağışçı Péchy László — kamu malı.
  Wikimedia Commons: <https://commons.wikimedia.org/wiki/File:Man,_hat,_moustache,_portrait_Fortepan_75919.jpg>
- **Tipografi:** Archivo (Omnibus-Type), Newsreader (Production Type), IBM Plex Mono (IBM) — SIL Open Font License 1.1.
  Lisans metinleri `assets/fonts/` içindedir.
- **İkonografi:** Marka monogramı, barkod, sinyal çizgileri ve kontur haritası bu proje için üretildi.

## Notlar

- Bu site bir güvenlik simülasyonu ya da CTF değildir; gerçek hizmetleri ve düşünme biçimini anlatır.
  “Ayna” bölümü yalnızca tarayıcının istemci tarafında paylaştığı verileri gösterir; hiçbir veri kaydedilmez veya gönderilmez.
- Aynı masaüstündeki eski `sitem` klasöründeki NULLBYTE denemesi bu projeye dahil edilmedi; olduğu gibi bırakıldı.

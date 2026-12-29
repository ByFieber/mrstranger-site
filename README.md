# MRSTRANGER — mrstranger.site

Bağımsız güvenlik araştırmacısı **MrStranger** için elle yazılmış, tek sayfalık saha dosyası.
Kamu malı arşiv portresi, editoryal tipografi ve **Saha Panosu** adlı camgöbeği komuta masası
etrafında kurulu; koyu bir operasyon merkezi estetiğini “Matrix” klişelerine sapmadan kullanır.

> **Canlı adres:** [mrstranger.site](https://mrstranger.site)
>
> **Kaynak:** [github.com/ByFieber/mrstranger-site](https://github.com/ByFieber/mrstranger-site)
>
> **Sürüm:** 2.0 — Aralık 2026

## Neler var?

| Bölüm | İçerik |
|---|---|
| **00 — Kapak** | `MR` / `STRANGER.` tipografisi, kamu malı 1900 portresi, sansür şeridi (üzerine gelince / dokununca gözler açılır), dosya kartı, canlı saat, konsol teaser’ı ve dosya istatistikleri |
| **01 — Kimlik** | Manifesto, yapmadıklarım listesi, üç ilke ve tıklanınca açılan **3 redaksiyon** (sayaçlı) |
| **02 — Yüzey / Saha Panosu** | Noktalı dünya haritası üzerinde **6 katman**, **18 kontrol**, hareketli hedef nişangâhı, katman listesi, sistem göstergeleri ve seçilen katmanın saha brifingi |
| **Arşiv — Kanıt 002→004** | NASA/JPL-Caltech ve NASA/JSC’nin kamu malı kontrol odası kareleri; noktalama dokusu ve kâğıt çerçevelerle üçlü arşiv şeridi |
| **03 — Yöntem** | Keşif / Deneme / Savunma / Anlatı; erişilebilir akordeon + **20 araçlık Field Kit** (5 kategori, filtreli) |
| **04 — Ayna** | Tarayıcının o an paylaştığı gerçek veriler; cihazda kalan, hiçbir yere gönderilmeyen canlı okuma ve telemetriden üretilen kontur haritası |
| **05 — Sızıntı** | Tamamen tarayıcıda çalışan **16 desenli** kural motoru: AWS, GitHub, GitLab, Stripe, Google, Slack, JWT, Bearer, IBAN, kripto cüzdanları, özel anahtar, parola ataması, URL kimlik bilgisi, e-posta, IPv4. Risk puanı, önem dağılımı, maskeli bulgular, kopyalanabilir özet |
| **06 — Kayıtlar** | Altı iki dilli saha notu; kâğıt okuyucu katmanında açılır. Okuma ilerlemesi, önceki/sonraki gezinme, bağlantı kopyalama ve `#not-<id>` derin bağlantıları |
| **07 — Sinyal** | Konu seçilebilen taslak oluşturucu: mesajı panoya kopyalar veya e-posta uygulamasında açar. Form hiçbir veriyi sunucuya göndermez. Altında **6 soruluk SSS** |
| **Komut paleti** | `Ctrl/⌘ + K`: 7 bölüm, 6 not ve 6 eylem; `whoami`, `sudo`, `izin`, `help` gibi komutlar |
| **Saha Konsolu** | Başlıktaki `>_ Konsol` düğmesi, kapak teaser’ı, mobil menü ve altbilgiden açılır. `help`, `ls`, `open`, `read`, `leak`, `trace`, `lang`, `whoami`, `status`, `contact`, `echo`, `date`, `history`, `clear`, `banner`, `sudo`, `izin`, `exit` |
| **Ekstra** | TR/EN dil geçişi (localStorage), mobil menü, 404 sayfası, yeni paylaşım kartı, manifest, sitemap, robots, `humans.txt` |

### Bölüm sayıları

- **7** numaralı bölüm + arşiv şeridi
- **6** yüzey katmanı / **18** kontrol
- **20** araç (4’erli 5 kategori)
- **16** sızıntı deseni
- **6** saha notu (TR + EN)
- **6** SSS maddesi
- **6** komut paleti eylemi

## Teknik

- **Sıfır framework, sıfır derleme adımı, sıfır bağımlılık.** HTML + CSS + vanilla JS.
- **Sıfır üçüncü taraf isteği:** fontlar, görseller ve kod kendi alan adından gelir. Çerez, analitik, izleyici yoktur. Tek istemci depolaması dil tercihidir.
- **Kendi fontlarımız:** Archivo (değişken, 83 KB), Newsreader Italic (31 KB), IBM Plex Mono (2 × 12 KB). Toplam font ağırlığı ~138 KB; hepsi Türkçe karakterleri kapsar.
- **Portre:** JPEG’den üretilmiş, kayıpsız WebP noktalama (dither) — 50 KB.
- **Dünya haritası:** Natural Earth 1:110m sınırlarından üretilmiş, saydam zeminli 1400 × 560 noktalı PNG; 24 renge indirgenmiş hâli **15 KB**.
- **NASA arşivi:** Üç dither WebP toplamı ~143 KB; hepsi `loading="lazy"` ve `decoding="async"`.
- **Kontur haritası:** Çalışma anında, tarayıcı verilerinden türetilen bir tohumla canvas’a çizilir; Ayna görüş alanına girmeden çalıştırılmaz. Tek seferlik çizim, sürekli animasyon yok.
- **Saha Panosu:** Noktalı harita üzerinde 6 seçilebilir katman; seçim nişangâhı ve katman brifingini günceller. Tarama çizgisi yalnızca `transform` ile hareket eder; `IntersectionObserver` ile panodan çıkınca duraklar. `prefers-reduced-motion` altında hareket tamamen kapanır.
- **Sızıntı tarayıcı:** Girdi ağa isteği yapmaz, `localStorage`’a yazmaz. Regex motoru 60.000 karakter ve 80 bulguyla sınırlıdır; önizleme 4.200 karakterde kesilir, bulgular önem sırasına göre listelenir. Örnek yükteki 10 bulgu (4 kritik, 4 yüksek, 1 orta, 1 düşük) ham değerleri DOM’a veya panoya sızdırmaz.
- **Erişilebilirlik:** Semantik başlıklar, atlama bağlantısı, klavye ile tam kullanım, odak yönetimi ve geri dönüşü, `aria-expanded` / `aria-current` / `aria-pressed`, görünür odak halkaları, native `<dialog>` katmanları, `inert` kapalı paneller, 4.5:1 metin kontrastı.
- **Yumuşak geri dönüş:** JS kapalıyken içerik ve bağlantılar görünür/çalışır; gelişmiş katmanlar sessizce devre dışı kalır.

### Ağırlık

Yerel ölçüm (sıkıştırma kapalıyken) ve GitHub Pages’in gzip’iyle tahmini:

| Durum | İstek | Ham | Gzip tahmini |
|---|---|---|---|
| İlk yükleme (kapak + fontlar + CSS/JS) | 13 | ~556 KB | ~276 KB |
| Tüm sayfa (lazy görseller dahil) | 17 | ~714 KB | ~434 KB |

Harici istek yoktur; tüm kaynaklar aynı kaynaktan gelir. DOM düğümü sayısı ~1.300’dür.

## Dosya yapısı

```
.
├── index.html                 # tüm bölümler, TR varsayılan + data-en çevirileri
├── 404.html
├── assets/
│   ├── css/fonts.css          # @font-face tanımları
│   ├── css/style.css          # tasarım, Saha Panosu, responsive kurallar
│   ├── js/notes.js            # 6 saha notu × TR/EN
│   ├── js/app.js              # dil, palet, konsol, okuyucu, sızıntı, telemetri, kontur, form
│   ├── fonts/                 # subset woff2 + OFL lisans metinleri
│   └── img/                   # portre, dünya haritası, NASA arşivi, OG kartı, marka, ikonlar, grain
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
- Yüzey katmanları: `assets/js/app.js` → `SURFACE` (başlık, etiket, açıklama, kontrol maddeleri).
- Sızıntı kuralları ve örnek yük: `assets/js/app.js` → `LEAK_RULES` / `LEAK_SAMPLE`.
- Komut paleti, form mesajları, konsol ipuçları: `assets/js/app.js` → `DYN`.
- Panel katman düğmeleri `index.html` → `.surface__layers`; yeni katman eklerseniz `SURFACE` ve harita üzerindeki `data-surface-mark` işaretini de ekleyin.
- Araç kartları `index.html` → `#kitGrid`; filtre düğmeleri `data-kit-filter` değerleriyle eşleşir.

### 3. Not eklemek

`notes.js` içine yeni bir anahtar ekleyin, ardından `index.html` → `.notes__list` içine aynı `data-note` değeriyle
yeni bir `<button class="note">` satırı kopyalayın ve sıra numaralarını güncelleyin. Palet notları otomatik listeler.
Okuyucu, ilerleme çubuğu, önceki/sonraki gezinme ve `#not-<id>` bağlantıları anahtar sırasından türetilir.

### 4. Komut eklemek

`assets/js/app.js` içinde `CONSOLE_COMMANDS`, `CONSOLE_SECTIONS`, `consoleHelpText()` ve `runConsoleCommand()`
bölümlerini birlikte güncelleyin. Yeni bölüm eklediğinizde `SECTION_ITEMS`, üst menü, altbilgi dizini, mobil menü
ve `#kimlik` gibi ilgili `data-nav`/`data-menu-link` bağlantılarını da güncelleyin.

### 5. Renk, tipografi ve HUD

`assets/css/style.css` → `:root` değişkenleri:

- `--ink`, `--ink-2`, `--ink-3`: abis zeminler
- `--paper`, `--paper-2`, `--bone`: soğuk kâğıt ve mürekkep
- `--red` / `--red-deep`: **eski adıyla** sinyal vurgusu; artık sinyal camgöbeği. Bileşenler bu iki değişkeni kullanır.
- `--alert` / `--alert-deep`, `--warn`, `--ok`: sızıntı önem düzeyleri ve hata durumları. Kritik bulgular camgöbeği değil, sıcak kırmızı-turuncu kalır.
- `--cyan-glow`: camgöbeği ışıma.

Saha Panosu’nun kendi renkleri `rgba(69, 230, 225, ...)` biçiminde doğrudan HUD bloklarında tanımlanır.
Tipografi `--font-sans` (Archivo), `--font-serif` (Newsreader), `--font-mono` (IBM Plex Mono) değişkenlerinden gelir.

### 6. Portre

`assets/img/portrait.webp` dosyasını **800 × 1056** oranında aynı adla değiştirin.
Göz sansürü şeridi `.filecard__eyes` sınıfının yüzde konumlarına bağlıdır; farklı bir portre kullanırsanız
`style.css` içindeki `left/top/width/height` değerlerini yeni göz hizasına göre ayarlayın.
Arşiv portresi: **Fortepan 75919**, bağışçı Péchy László, kamu malı.

### 7. Dünya haritası ve arşiv görselleri

- Dünya haritası `assets/img/world-dots.png`: 1400 × 560, saydam zeminli, 24 renkli noktalı matris.
  Haritayı değiştirirseniz `.surface__marker` ve `.surface__target` yüzdelerini yeni görsele göre ayarlayın.
- Arşiv görselleri `assets/img/archive-*.webp`: üçü de dither’lı siyah-beyaz karedir. Yeni bir kare eklerken
  kaynak/kredi bilgisini `figcaption` içindeki `.archive__credit` satırına ve `humans.txt`’e ekleyin.
- Portre ve arşiv görsellerinin orijinalleri kamu malıdır; lisans/atıf bilgileri `humans.txt` içindedir.

### 8. Paylaşım kartı

`assets/img/og.jpg` 1200 × 630’dur. Kapak, başlık veya slogan değiştiğinde yeni bir 1200 × 630 kart üretip
aynı adla değiştirin; `index.html` içindeki `og:image:alt` metnini de güncelleyin.

## Yayınlama

Bu sürüm **GitHub Pages** üzerinde yayınlanır; DNS GoDaddy’de yönetilir.

### GitHub Pages

- Depo: `ByFieber/mrstranger-site` (public)
- Kaynak: `main` dalı, kök dizin
- Özel alan adı: `mrstranger.site` (`CNAME` dosyası ve Pages ayarları)
- HTTPS: GitHub Pages sertifikası (Let’s Encrypt) — “Enforce HTTPS” açık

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

Klasörün tamamını (`_work` hariç) herhangi bir statik hostinge yükleyin. `CNAME` yalnızca GitHub Pages içindir;
diğer sağlayıcılarda zararsızdır, istenirse silinir. Build adımı yoktur.

### Yerel önizleme

```powershell
D:\python.exe -m http.server 8105 --bind 127.0.0.1
# http://127.0.0.1:8105/
```

## Test notları

- Masaüstü 1440×960, 1920×1080, 1024×768; mobil 390×844, 768×1024; ara genişlikler 900/901, 1120, 1240.
- Akışlar: komut paleti (klavye + fare), bölüm/not/eylem aramaları, saha konsolu komutları + geçmiş + Tab tamamlama,
  Saha Panosu katman seçimi, araç filtreleri, sızıntı örneği/temizleme/kopyalama, okuyucu ilerlemesi + gezinme + bağlantı,
  SSS, form doğrulama + konu etiketleri + panoya kopyalama, TR/EN geçişi ve kalıcılık, `Esc`/dışarı tıklama,
  odak geri dönüşü, menüden konsol/reader geçişleri.
- Sızıntı örneği: 10 bulgu; ham AWS/GitHub/DB parola/IBAN/JWT değerleri DOM metninde ve panoda yok.
- `node --check assets/js/app.js` ve `node --check assets/js/notes.js` hatasız.
- axe-core (WCAG 2.1 A/AA + best practice) taraması: **TR 0 ihlal, EN 0 ihlal**; konsol, okuyucu, palet ve açık SSS durumlarında da 0 ihlal.
- 0 konsol hatası, 0 başarısız istek, 0 dış alan adı isteği.
- Harita ve arşiv görselleri lazy yüklenir; kaydırma sonrası tümü `naturalWidth > 0`.

## Krediler

- **Tasarım & kod:** MrStranger için sıfırdan, elle.
- **Portre:** *Man, hat, moustache, portrait*, Fortepan 75919 (1900), bağışçı Péchy László — kamu malı.
  Wikimedia Commons: <https://commons.wikimedia.org/wiki/File:Man,_hat,_moustache,_portrait_Fortepan_75919.jpg>
- **NASA arşivi:**
  - NASA/JPL-Caltech, *Mission Control, 1964*, PIA21120 — <https://photojournal.jpl.nasa.gov/catalog/PIA21120>
  - NASA/JSC, *View of Mission Control during Apollo 9 earth orbital mission*, S69-26301 — <https://images.nasa.gov/details/S69-26301>
  - NASA/JPL-Caltech, *Goldstone Tracking the Echo Satelloon*, PIA21114 — <https://photojournal.jpl.nasa.gov/catalog/PIA21114>
- **Dünya haritası:** Natural Earth 1:110m (kamu malı) sınırlarından üretildi — <https://www.naturalearthdata.com/>
- **Tipografi:** Archivo (Omnibus-Type), Newsreader (Production Type), IBM Plex Mono (IBM) — SIL Open Font License 1.1.
  Lisans metinleri `assets/fonts/` içindedir.
- **İkonografi:** Marka monogramı, barkod, sinyal çizgileri, Saha Panosu HUD’ı ve kontur haritası bu proje için üretildi.

## Notlar

- Bu site bir güvenlik simülasyonu ya da CTF değildir; gerçek hizmetleri ve düşünme biçimini anlatır.
  “Ayna” bölümü yalnızca tarayıcının istemci tarafında paylaştığı verileri gösterir; hiçbir veri kaydedilmez veya gönderilmez.
- **Saha Panosu’ndaki dünya haritası ve katmanlar temsilîdir.** Gerçek bir hedefin taranması, izlenmesi veya canlı tehdit akışı değildir.
  Sayılar sitedeki içeriği özetler (6 katman, 18 kontrol, 0 istek, 0 çerez).
- **Sızıntı tarayıcı bir kural motorudur, sızıntı garantisi vermez.** Bağlam ve insan gözü hâlâ gerekir.
- Aynı masaüstündeki eski `sitem` klasöründeki NULLBYTE denemesi bu projeye dahil edilmedi; olduğu gibi bırakıldı.

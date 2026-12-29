/* =========================================================
   MRSTRANGER — app.js
   Vanilla JS. No dependencies. No network calls. No cookies.
   ---------------------------------------------------------
   Quick edits:
   • E-mail address ........ SITE.email below
   • Interface strings ..... DYN
   • Notes ................. assets/js/notes.js
   ========================================================= */
(function () {
  "use strict";

  var SITE = {
    email: "merhaba@mrstranger.site"
  };

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  };
  var mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var mqHover = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;
  var reduceMotion = !!(mqReduce && mqReduce.matches);
  var canHover = !!(mqHover && mqHover.matches);
  var isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || "");

  function prefersReduced() {
    return !!(mqReduce && mqReduce.matches);
  }

  /* ---------- dynamic copy (both languages) ---------- */
  var DYN = {
    meta: {
      title: {
        tr: "MrStranger — Güvenlik araştırmacısı & saha dosyası",
        en: "MrStranger — Security researcher & field dossier"
      },
      description: {
        tr: "MrStranger: izinli sızma testleri, OSINT ve savunma. Saha panosu, yerel sızıntı tarayıcı, araç kemeri, saha konsolu ve notlar. Çerez yok, izleyici yok.",
        en: "MrStranger: authorized penetration testing, OSINT and defense. Ops deck, local leak scanner, field kit, console and notes. No cookies, no trackers."
      }
    },
    palette: {
      groups: {
        section: { tr: "Bölümler", en: "Sections" },
        note: { tr: "Kayıtlar", en: "Notes" },
        action: { tr: "Eylemler", en: "Actions" }
      },
      kinds: {
        go: { tr: "Git", en: "Go" },
        read: { tr: "Oku", en: "Read" },
        run: { tr: "Çalıştır", en: "Run" }
      },
      hintIdle: { tr: "İpucu: whoami yaz.", en: "Tip: type whoami." },
      hintFilter: { tr: "↵ ile aç · Esc kapat.", en: "↵ to open · Esc to close." },
      hintResult: { tr: "Esc ile kapat.", en: "Esc to close." },
      empty: { tr: "Eşleşme yok. whoami ya da help dene.", en: "No matches. Try whoami or help." },
      actions: {
        lang: { tr: "Dili değiştir: English", en: "Switch language: Türkçe" },
        trace: { tr: "İzi yenile ve Ayna’ya git", en: "Refresh trace and open Mirror" },
        leak: { tr: "Sızıntı tarayıcıyı aç", en: "Open leak scanner" },
        console: { tr: "Saha konsolunu aç", en: "Open field console" },
        email: { tr: "E-posta adresini kopyala", en: "Copy e-mail address" },
        top: { tr: "Başa dön", en: "Back to top" }
      },
      commands: {
        help: {
          tr: "Bir bölüm adı yaz ve ↵ ile aç.\nwhoami, sudo, izin de çalışır. Esc kapatır.",
          en: "Type a section name and press ↵ to open.\nwhoami, sudo and izin work too. Esc closes."
        },
        whoami: {
          tr: "mrstranger — bağımsız güvenlik araştırmacısı.\nİzin olmadan dokunmaz.",
          en: "mrstranger — independent security researcher.\nDoesn’t touch without permission."
        },
        sudo: {
          tr: "Burada root yok. Sadece merak var.",
          en: "No root here. Just curiosity."
        },
        izin: {
          tr: "İzin olmadan dokunmam. Kapsam yazılıdır.",
          en: "I don’t touch without permission. Scope is in writing."
        }
      }
    },
    form: {
      empty: { tr: "Önce birkaç kelime yaz.", en: "Write a few words first." },
      badEmail: { tr: "Dönüş adresi geçerli görünmüyor.", en: "That reply address doesn’t look valid." },
      copied: { tr: "Taslak panoya kopyalandı.", en: "Draft copied to clipboard." },
      copyFail: { tr: "Panoya erişemedim. Metni seçip elle kopyalayabilirsin.", en: "I couldn’t reach the clipboard. Select the text and copy it manually." },
      mailOpening: { tr: "E-posta uygulaması açılıyor…", en: "Opening your email app…" },
      subject: { tr: "Sinyal — mrstranger.site", en: "Signal — mrstranger.site" },
      fromUnset: { tr: "Belirtilmedi", en: "Not provided" },
      copyFooter: { tr: "— mrstranger.site üzerinden", en: "— via mrstranger.site" },
      topicLine: { tr: "Konu", en: "Topic" },
      topics: {
        pentest: { tr: "Sızma testi", en: "Penetration testing" },
        osint: { tr: "OSINT", en: "OSINT" },
        defense: { tr: "Savunma", en: "Defense" },
        tooling: { tr: "Araç / otomasyon", en: "Tooling / automation" },
        hello: { tr: "Sadece merhaba", en: "Just hello" }
      }
    },
    toast: {
      emailCopied: { tr: "E-posta adresi kopyalandı.", en: "E-mail address copied." },
      emailFail: { tr: "Kopyalanamadı. Adres: " + SITE.email, en: "Couldn’t copy. Address: " + SITE.email },
      linkCopied: { tr: "Kayıt bağlantısı kopyalandı.", en: "Note link copied." },
      linkFail: { tr: "Bağlantı kopyalanamadı.", en: "Couldn’t copy the link." }
    },
    reader: {
      prefix: { tr: "KAYIT", en: "NOTE" }
    },
    kit: {
      status: { one: { tr: "araç", en: "tool" }, many: { tr: "araç", en: "tools" } }
    },
    leak: {
      sev: {
        critical: { tr: "Kritik", en: "Critical" },
        high: { tr: "Yüksek", en: "High" },
        medium: { tr: "Orta", en: "Medium" },
        low: { tr: "Düşük", en: "Low" }
      },
      verdicts: {
        clean: { tr: "Temiz görünüyor", en: "Looks clean" },
        low: { tr: "Düşük risk", en: "Low risk" },
        mid: { tr: "Dikkat", en: "Caution" },
        high: { tr: "Yüksek risk", en: "High risk" },
        critical: { tr: "Ciddi sızıntı", en: "Critical exposure" }
      },
      risk: { tr: "RİSK SKORU", en: "RISK SCORE" },
      findings: { tr: "BULGULAR", en: "FINDINGS" },
      preview: { tr: "MASKELENMİŞ ÖNİZLEME", en: "MASKED PREVIEW" },
      copySummary: { tr: "Özeti kopyala", en: "Copy summary" },
      emptyInput: { tr: "Önce bir metin yapıştır ya da örneği yükle.", en: "Paste some text or load the sample first." },
      sampleLoaded: { tr: "Örnek yüklendi. İçindeki tüm değerler sahtedir.", en: "Sample loaded. Every value inside is fake." },
      scanDone: { tr: "Tarama tamamlandı.", en: "Scan complete." },
      cleared: { tr: "Alan temizlendi.", en: "Field cleared." },
      cleanTitle: { tr: "Belirgin bir sır bulamadım.", en: "No obvious secrets found." },
      cleanDesc: { tr: "Bu bir garanti değil: bağlam, dosya meta verisi veya alışılmadık bir desen gözden kaçmış olabilir.", en: "This isn’t a guarantee: context, file metadata or an unfamiliar pattern may have slipped through." },
      truncated: { tr: "Önizleme kısaltıldı.", en: "Preview truncated." },
      copied: { tr: "Tarama özeti panoya kopyalandı.", en: "Scan summary copied to clipboard." },
      copyFail: { tr: "Özet kopyalanamadı.", en: "Couldn’t copy the summary." },
      noSensitive: { tr: "Gizli görünen bir şey yok.", en: "Nothing here looks secret." },
      idleTitle: { tr: "Sonuç bekleniyor", en: "Awaiting input" },
      idleDesc: { tr: "Metni yapıştır, örneği dene ya da kendi notlarından bir parça at. Kural motoru kalanını yapar.", en: "Paste some text, try the sample, or drop in a piece of your own notes. The rule engine does the rest." }
    }
  };

  function L(pair) { return pair ? (pair[lang] || pair.tr) : ""; }

  /* ---------- attack-surface map content ---------- */
  var SURFACE = {
    dns: {
      no: "01",
      title: { tr: "DNS & Alan Adları", en: "DNS & Domains" },
      tag: { tr: "İLK TEMAS", en: "FIRST CONTACT" },
      desc: { tr: "Alan adı bir kapıdır; alt alan adları çoğu zaman unutulmuş odalardır.", en: "A domain is a door; subdomains are often rooms someone forgot." },
      points: {
        tr: ["Eski ve sahipsiz alt alan adları", "Sertifika şeffaflık kayıtları", "Marka taklidi ve benzer alan adları"],
        en: ["Old and unclaimed subdomains", "Certificate transparency logs", "Brand impersonation and lookalike domains"]
      }
    },
    edge: {
      no: "02",
      title: { tr: "Sınır & Edge", en: "Edge & CDN" },
      tag: { tr: "GÖRÜNEN YÜZEY", en: "VISIBLE SURFACE" },
      desc: { tr: "İnternete açılan ilk milimetre; burada yapılan hata herkes tarafından görülür.", en: "The first millimetre exposed to the internet; a mistake here is visible to everyone." },
      points: {
        tr: ["CDN/WAF arkasındaki gerçek origin", "Açık portlar ve servis parmak izleri", "TLS, başlık ve önbellek yapılandırması"],
        en: ["The real origin behind CDN/WAF", "Open ports and service fingerprints", "TLS, header and cache configuration"]
      }
    },
    app: {
      no: "03",
      title: { tr: "Web & API", en: "Web & API" },
      tag: { tr: "MANTIK KATMANI", en: "LOGIC LAYER" },
      desc: { tr: "Kodun değil, mantığın sınandığı yer. Yetki sınırları çoğu zaman kapıdan değil, pencereden kaçar.", en: "Where logic, not code, is tested. Authorization boundaries often leave through a window, not the door." },
      points: {
        tr: ["Yetki sınırları ve oturum yönetimi", "API’lerde nesne düzeyi erişim", "İş mantığı ve yarış koşulları"],
        en: ["Authorization boundaries and sessions", "Object-level access in APIs", "Business logic and race conditions"]
      }
    },
    mail: {
      no: "04",
      title: { tr: "Posta & İnsan", en: "Mail & People" },
      tag: { tr: "ESKİ PROTOKOL", en: "OLD PROTOCOL" },
      desc: { tr: "En eski ağ protokolü hâlâ en çok yanlış yapılanı. Bir e-posta hem kapı hem kimlik olabilir.", en: "The oldest network protocol is still the most misconfigured. An email can be a door and an identity at once." },
      points: {
        tr: ["SPF, DKIM ve DMARC yapılandırması", "Başlıklarda kalan bilgi izleri", "Parola sıfırlama ve hesap akışları"],
        en: ["SPF, DKIM and DMARC configuration", "Information left in headers", "Password-reset and account flows"]
      }
    },
    cloud: {
      no: "05",
      title: { tr: "Bulut & SaaS", en: "Cloud & SaaS" },
      tag: { tr: "SİZİN OLMAYAN MAKİNE", en: "SOMEONE ELSE’S MACHINE" },
      desc: { tr: "Sizin sunucunuz olmayan ama verinizi tutan yer. Sorumluluk paylaşılır; unutulan kısım genelde sizde kalır.", en: "Someone else’s machine, holding your data. Responsibility is shared; the forgotten part is usually yours." },
      points: {
        tr: ["Açık depolama kovaları", "Aşırı yetkili servis hesapları", "Entegrasyon token’ları ve webhook’lar"],
        en: ["Exposed storage buckets", "Over-privileged service accounts", "Integration tokens and webhooks"]
      }
    },
    people: {
      no: "06",
      title: { tr: "İnsan & Arşiv", en: "People & Archive" },
      tag: { tr: "EN ESKİ SÜRÜM", en: "OLDEST VERSION" },
      desc: { tr: "Sistemlerin en eski sürümü: insan. Unutulmayan bir yorum, eski bir ekran görüntüsü, açık bir profil.", en: "The oldest version of every system: people. A comment nobody deleted, an old screenshot, a public profile." },
      points: {
        tr: ["Herkese açık profiller ve meta veri", "Sızmış kimlik bilgileri", "Sosyal mühendislik yüzeyi"],
        en: ["Public profiles and metadata", "Leaked credentials", "Social-engineering surface"]
      }
    }
  };

  /* ---------- local leak-linter rules (pattern based, nothing leaves the page) ---------- */
  var LEAK_RULES = [
    {
      id: "private-key", weight: 35, sev: "critical", mask: "private",
      label: { tr: "Özel anahtar bloğu", en: "Private key block" },
      hint: { tr: "Bu bloğu hemen kaldır; anahtar sızmış sayılmalı ve döndürülmeli.", en: "Remove this block now; treat the key as leaked and rotate it." },
      re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----[\s\S]*?-----END (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/g
    },
    {
      id: "aws", weight: 35, sev: "critical", mask: "key",
      label: { tr: "AWS erişim anahtarı", en: "AWS access key" },
      hint: { tr: "Anahtarı iptal et, erişim kayıtlarını incele.", en: "Revoke the key and review access logs." },
      re: /\b(?:AKIA|ASIA|AIDA|AROA)[A-Z0-9]{16}\b/g
    },
    {
      id: "github", weight: 30, sev: "critical", mask: "key",
      label: { tr: "GitHub token’ı", en: "GitHub token" },
      hint: { tr: "Token’ı iptal et; hangi repolara eriştiğine bak.", en: "Revoke the token and check which repositories it reached." },
      re: /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{20,})\b/g
    },
    {
      id: "gitlab", weight: 30, sev: "critical", mask: "key",
      label: { tr: "GitLab token’ı", en: "GitLab token" },
      hint: { tr: "Token’ı iptal et ve erişim kapsamını daralt.", en: "Revoke the token and narrow its scope." },
      re: /\bglpat-[A-Za-z0-9_-]{20,}\b/g
    },
    {
      id: "stripe", weight: 30, sev: "critical", mask: "key",
      label: { tr: "Stripe canlı anahtarı", en: "Stripe live key" },
      hint: { tr: "Canlı anahtarı hemen döndür; ödeme akışını izle.", en: "Rotate the live key immediately and watch payment activity." },
      re: /\b(?:sk|rk)_live_[0-9A-Za-z]{16,}\b/g
    },
    {
      id: "google", weight: 22, sev: "high", mask: "key",
      label: { tr: "Google API anahtarı", en: "Google API key" },
      hint: { tr: "Anahtarı kısıtla veya döndür; kullanımını kontrol et.", en: "Restrict or rotate the key; check how it was used." },
      re: /\bAIza[0-9A-Za-z_-]{35}\b/g
    },
    {
      id: "slack", weight: 22, sev: "high", mask: "key",
      label: { tr: "Slack token’ı", en: "Slack token" },
      hint: { tr: "Token’ı iptal et ve uygulama izinlerini gözden geçir.", en: "Revoke the token and review app permissions." },
      re: /\bxox[baprs]-[0-9A-Za-z-]{10,}\b/g
    },
    {
      id: "jwt", weight: 20, sev: "high", mask: "jwt",
      label: { tr: "JWT", en: "JWT" },
      hint: { tr: "İmza doğrulanmıyorsa veya süresi uzunsa token’ı yenile.", en: "If the signature isn’t verified or the lifetime is long, reissue the token." },
      re: /\beyJ[A-Za-z0-9_-]{6,}\.[A-Za-z0-9_-]{6,}\.[A-Za-z0-9_-]{6,}\b/g
    },
    {
      id: "bearer", weight: 15, sev: "high", mask: "bearer",
      label: { tr: "Bearer token", en: "Bearer token" },
      hint: { tr: "Yetkilendirme başlığını loglardan ve mesajlardan çıkar.", en: "Keep authorization headers out of logs and messages." },
      re: /\bBearer\s+[A-Za-z0-9\-._~+/]{16,}=*/g
    },
    {
      id: "iban", weight: 18, sev: "high", mask: "iban",
      label: { tr: "IBAN", en: "IBAN" },
      hint: { tr: "Finansal hesap numarasını herkese açık paylaşma.", en: "Don’t share financial account numbers publicly." },
      re: /\bTR\d{24}\b/g
    },
    {
      id: "eth", weight: 18, sev: "high", mask: "wallet",
      label: { tr: "Ethereum cüzdan adresi", en: "Ethereum wallet address" },
      hint: { tr: "Bu adresle ilişkili kimliğini ifşa etmediğinden emin ol.", en: "Make sure you aren’t linking this address to your identity." },
      re: /\b0x[a-fA-F0-9]{40}\b/g
    },
    {
      id: "btc", weight: 18, sev: "high", mask: "wallet",
      label: { tr: "Bitcoin cüzdan adresi", en: "Bitcoin wallet address" },
      hint: { tr: "Cüzdan adresini kimlik bilgilerinle aynı yerde paylaşma.", en: "Don’t publish this wallet alongside identifying details." },
      re: /\b(?:bc1[a-z0-9]{11,71}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})\b/g
    },
    {
      id: "secret-assign", weight: 15, sev: "high", mask: "assign",
      label: { tr: "Olası parola / anahtar ataması", en: "Possible password / key assignment" },
      hint: { tr: "Değeri ortam değişkenine taşı; koda ve mesaja yazma.", en: "Move the value to an environment variable; keep it out of code and messages." },
      re: /(?:^|[\s,;{(["'])([A-Za-z0-9_.-]*(?:password|passwd|pwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret)[A-Za-z0-9_.-]*)\s*[:=]\s*["']?([^\s"'`,;{}]{6,})/gim
    },
    {
      id: "url-cred", weight: 14, sev: "high", mask: "url",
      label: { tr: "URL içinde kimlik bilgisi", en: "Credential inside a URL" },
      hint: { tr: "URL’ler loglara ve tarayıcı geçmişine düşer; kimlik bilgisini çıkar.", en: "URLs end up in logs and browser history; remove the credential." },
      re: /\bhttps?:\/\/[^\s:@/]+:[^\s@/]+@[^\s]+/g
    },
    {
      id: "email", weight: 8, sev: "medium", mask: "email",
      label: { tr: "E-posta adresi", en: "E-mail address" },
      hint: { tr: "Bağlama göre tekil veri olabilir; gereksiz yere paylaşma.", en: "May be personal data depending on context; don’t share it needlessly." },
      re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g
    },
    {
      id: "ipv4", weight: 6, sev: "low", mask: "ip",
      label: { tr: "IPv4 adresi", en: "IPv4 address" },
      hint: { tr: "İç ağ adresleri iç yapıyı sızdırır; dışa dönük paylaşımda maskele.", en: "Internal addresses leak structure; mask them in public output." },
      re: /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g
    }
  ];

  /* Fake payload for the demo. Sensitive-looking literals are assembled from
     fragments at runtime so a repository secret scanner does not mistake this
     deliberately invalid demo data for a live credential. */
  var LEAK_SAMPLE = (function () {
    var aws = "AKIA" + "IOSFODNN7EXAMPLE";
    var github = "ghp_" + "1234567890abcdefghijklmnopqrstuvwxyz";
    var stripe = "sk_" + "live_" + "51ExampleExampleExampleExample";
    var jwt = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." + "eyJzdWIiOiJ0ZXN0IiwiaWF0IjoxfQ." + "invalid_signature_example";
    var iban = "TR33" + "0006100519786457841326";
    var wallet = "0x5290" + "8400098527886E0F7030069857D2E4169EE7";
    var key = "-----BEGIN " + "RSA PRIVATE KEY-----\n" +
      "MIIEowIBAAKCAQEA0Z3VS5JJcds3xfn/ygWyF8PbnGy0AHB7M7S2f0aExampleFakeKey\n" +
      "-----END " + "RSA PRIVATE KEY-----\n";
    function build(a, b, stripeLabel, walletLabel) {
      return [
        a, "",
        b,
        "AWS_ACCESS_KEY_ID=" + aws,
        "DB_PASSWORD=" + "super-" + "secret-example-42",
        "GITHUB_TOKEN=" + github,
        stripeLabel + stripe,
        "JWT: " + jwt,
        "IBAN: " + iban,
        walletLabel + wallet,
        "",
        key
      ].join("\n");
    }
    return {
      tr: build(
        "Aşağıdaki metin tamamen sahtedir — örnek yükü.",
        "Merhaba, test notu: sunucu 203.0.113.42, hesap stranger@example.com.",
        "Stripe anahtarı: ", "Cüzdan: "
      ),
      en: build(
        "Everything below is fake — a sample payload.",
        "Hello, test note: server 203.0.113.42, account stranger@example.com.",
        "Stripe key: ", "Wallet: "
      )
    };
  })();

  /* ---------- language state ---------- */
  var lang = "tr";
  try {
    var saved = localStorage.getItem("ms-lang");
    if (saved === "tr" || saved === "en") lang = saved;
  } catch (e) {}

  /* ---------- element refs ---------- */
  var htmlEl = document.documentElement;
  var header = $("#siteHead");
  var scrollProgress = $("#scrollProgress");
  var menuTrigger = $("[data-open-menu]");
  var menuDialog = $("#menuDialog");
  var paletteDialog = $("#paletteDialog");
  var paletteInput = $("#paletteInput");
  var paletteList = $("#paletteList");
  var paletteResult = $("#paletteResult");
  var paletteEmpty = $("#paletteEmpty");
  var paletteHint = $("#paletteHint");
  var readerDialog = $("#readerDialog");
  var readerLabel = $("#readerLabel");
  var readerDate = $("#readerDate");
  var readerTitle = $("#readerTitle");
  var readerDek = $("#readerDek");
  var readerBody = $("#readerBody");
  var readerRead = $("#readerRead");
  var readerScroll = $(".reader__scroll", readerDialog);
  var readerProgress = $("#readerProgress");
  var readerProgressWrap = $(".reader__progress", readerDialog);
  var readerPrev = $("#readerPrev");
  var readerNext = $("#readerNext");
  var readerPrevTitle = $("#readerPrevTitle");
  var readerNextTitle = $("#readerNextTitle");
  var readerCopy = $("#readerCopy");
  var consoleDialog = $("#consoleDialog");
  var consoleLog = $("#consoleLog");
  var consoleInput = $("#consoleInput");
  var consoleHint = $("#consoleHint");
  var surfaceRoot = $("#surfaceMap");
  var surfacePanel = $("#surfacePanel");
  var kitGrid = $("#kitGrid");
  var kitStatus = $("#kitStatus");
  var leakInput = $("#leakInput");
  var leakResult = $("#leakResult");
  var leakStatus = $("#leakStatus");
  var leakCharCount = $("#leakCharCount");
  var eyeToggle = $("#eyeToggle");
  var filecard = $("#filecard");
  var form = $("#signalForm");
  var messageField = $("#message");
  var fromField = $("#fromName");
  var replyField = $("#replyTo");
  var charCount = $("#charCount");
  var formStatus = $("#formStatus");
  var traceCanvas = $("#traceCanvas");
  var traceFrame = $(".trace__frame");
  var traceRefresh = $("#traceRefresh");
  var ledger = $("#ledger");
  var redactCount = $("#redactCount");
  var redactTotal = $("#redactTotal");
  var redactDone = $("#redactDone");
  var liveRegion = $("#liveRegion");
  var allDialogs = [menuDialog, paletteDialog, consoleDialog, readerDialog].filter(Boolean);

  /* ---------- state ---------- */
  var menuOpener = null;
  var skipMenuRestore = false;
  var paletteOpener = null;
  var skipPaletteRestore = false;
  var readerOpener = null;
  var currentNote = null;
  var paletteState = { items: [], active: 0, mode: "list" };
  var formStatusTimer = null;
  var toastEl = null;
  var toastTimer = null;
  var traceSalt = Math.floor(Math.random() * 1000000000);
  var traceScanSeen = false;
  var traceScanTimer = null;
  var traceState = { id: "", seed: 0, drawn: false };
  var consoleOpener = null;
  var skipConsoleRestore = false;
  var consoleHistory = [];
  var consoleHistoryIndex = -1;
  var consoleBooted = false;
  var currentSurface = "dns";
  var currentKit = "all";
  var leakState = { findings: null, score: 0, verdict: "clean", scanned: false };
  var hashBeforeReader = "";

  /* =========================================================
     DIALOG HELPERS
     ========================================================= */
  function syncDialogs() {
    var anyOpen = allDialogs.some(function (d) { return d && d.open; });
    htmlEl.classList.toggle("dialog-open", anyOpen);
  }

  function closeDialogNow(d) {
    if (d && d.open) d.close();
    syncDialogs();
  }

  function isUsable(el) {
    if (!el || !el.isConnected || !el.getClientRects) return false;
    return el.getClientRects().length > 0;
  }

  function visiblePaletteTrigger() {
    var triggers = $$("[data-open-palette]");
    for (var i = 0; i < triggers.length; i++) {
      if (isUsable(triggers[i])) return triggers[i];
    }
    return menuTrigger;
  }

  function restoreFocus(el) {
    if (isUsable(el)) {
      try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
      return;
    }
    var fb = visiblePaletteTrigger() || menuTrigger;
    if (isUsable(fb)) {
      try { fb.focus({ preventScroll: true }); } catch (e) { fb.focus(); }
    }
  }

  function closeButtonsInit() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-close-dialog]") : null;
      if (!btn) return;
      var d = btn.closest("dialog");
      if (d) {
        e.preventDefault();
        closeDialogNow(d);
      }
    });
    allDialogs.forEach(function (d) {
      d.addEventListener("click", function (e) {
        if (e.target === d) closeDialogNow(d);
      });
    });
  }

  /* =========================================================
     LANGUAGE
     ========================================================= */
  function applyLang(next, initial) {
    var openIdx = [];
    if (!initial) {
      $$("[data-redact]").forEach(function (el, i) {
        if (el.getAttribute("aria-expanded") === "true") openIdx.push(i);
      });
    }

    lang = next === "en" ? "en" : "tr";
    htmlEl.lang = lang;
    document.title = DYN.meta.title[lang];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", DYN.meta.description[lang]);

    /* The HTML is authored in Turkish, so the very first Turkish paint
       doesn't need to rewrite the DOM. Saved-English visits do. */
    if (!(initial && lang === "tr")) {
      $$("[data-tr-html]").forEach(function (el) {
        var v = el.getAttribute("data-" + lang + "-html");
        if (v !== null) el.innerHTML = v;
      });
      $$("[data-tr]").forEach(function (el) {
        var v = el.getAttribute("data-" + lang);
        if (v !== null) el.textContent = v;
      });
      $$("[data-tr-ph]").forEach(function (el) {
        var v = el.getAttribute("data-" + lang + "-ph");
        if (v !== null) el.setAttribute("placeholder", v);
      });
      $$("[data-tr-label]").forEach(function (el) {
        var v = el.getAttribute("data-" + lang + "-label");
        if (v !== null) el.setAttribute("aria-label", v);
      });
      $$("[data-tr-aria]").forEach(function (el) {
        var v = el.getAttribute("data-" + lang + "-aria");
        if (v !== null) el.setAttribute("aria-label", v);
      });
      $$("[data-tr-alt]").forEach(function (el) {
        var v = el.getAttribute("data-" + lang + "-alt");
        if (v !== null) el.setAttribute("alt", v);
      });
      $$("[data-lang]").forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
      });

      if (!initial) {
        $$("[data-redact]").forEach(function (el, i) {
          if (openIdx.indexOf(i) !== -1) el.setAttribute("aria-expanded", "true");
        });
      }
    }
    updateRedactMeter();

    try { localStorage.setItem("ms-lang", lang); } catch (e) {}

    updateClock();
    renderLedger();
    updateYear();
    renderSurface();
    updateKitStatus();
    renderLeak();
    updateLeakCounter();
    updateConsoleHint();
    if (!initial) setLeakStatus("", "");

    if (paletteDialog && paletteDialog.open) {
      renderPalette();
    }
    if (readerDialog && readerDialog.open && currentNote) {
      renderNote(currentNote, true);
    }
    clearFormStatus();
    updateCharCount();
  }

  function initLanguage() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-lang]") : null;
      if (!btn) return;
      var next = btn.getAttribute("data-lang");
      if (next && next !== lang) {
        applyLang(next);
        if (paletteDialog && paletteDialog.open) paletteInput.focus();
      }
    });
  }

  /* =========================================================
     CLOCK + YEAR
     ========================================================= */
  function clockString() {
    try {
      return new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
    } catch (e) {
      var d = new Date();
      return [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (n) {
        return (n < 10 ? "0" : "") + n;
      }).join(":");
    }
  }

  function updateClock() {
    var value = clockString();
    $$("[data-clock]").forEach(function (el) { el.textContent = value; });
  }

  function updateYear() {
    var y = String(new Date().getFullYear());
    $$("[data-year]").forEach(function (el) { el.textContent = y; });
  }

  /* =========================================================
     HEADER · SCROLL · NAV
     ========================================================= */
  function initHeader() {
    var ticking = false;
    var sections = $$("main section[id]:not(#ana)");
    var links = $$(".nav__link[data-nav]");
    function paint() {
      ticking = false;
      var top = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (header) header.classList.toggle("is-stuck", top > 24);
      if (scrollProgress) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var p = max > 0 ? Math.min(1, Math.max(0, top / max)) : 0;
        scrollProgress.style.transform = "scaleX(" + p.toFixed(4) + ")";
      }
      if (sections.length && links.length) {
        var marker = window.innerHeight * 0.42;
        var activeId = "";
        for (var i = 0; i < sections.length; i++) {
          if (sections[i].getBoundingClientRect().top <= marker) activeId = sections[i].id;
        }
        links.forEach(function (a) {
          if (a.getAttribute("data-nav") === activeId) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      }
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(paint);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    paint();

    var ticker = $(".ticker");
    if (ticker && "IntersectionObserver" in window) {
      var tio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          ticker.classList.toggle("is-paused", !entry.isIntersecting);
        });
      }, { threshold: 0.01 });
      tio.observe(ticker);
    }
  }

  /* =========================================================
     REVEALS
     ========================================================= */
  function initReveal() {
    var els = $$("[data-reveal]");
    if (!els.length) return;
    if (prefersReduced() || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("reveal", "is-visible"); });
      return;
    }
    els.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* =========================================================
     HERO FILE CARD — eyes + tilt
     ========================================================= */
  function initEye() {
    if (!eyeToggle) return;
    eyeToggle.addEventListener("click", function () {
      var open = eyeToggle.getAttribute("aria-expanded") === "true";
      eyeToggle.setAttribute("aria-expanded", open ? "false" : "true");
    });
  }

  function initTilt() {
    var zone = $(".hero__file");
    if (!zone || !filecard) return;
    var raf = 0, tx = 0, ty = 0;
    function apply() {
      raf = 0;
      filecard.style.setProperty("--ry", tx.toFixed(2) + "deg");
      filecard.style.setProperty("--rx", ty.toFixed(2) + "deg");
    }
    zone.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      if (!(canHover && !prefersReduced())) return;
      var r = zone.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      tx = Math.max(-4, Math.min(4, nx * 3.2));
      ty = Math.max(-3.2, Math.min(3.2, -ny * 2.6));
      if (!raf) raf = requestAnimationFrame(apply);
    });
    zone.addEventListener("pointerleave", function () {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    });
  }

  /* =========================================================
     REDACTIONS
     ========================================================= */
  function updateRedactMeter() {
    var all = $$("[data-redact]");
    var opened = all.filter(function (el) {
      return el.getAttribute("aria-expanded") === "true";
    }).length;
    if (redactCount) redactCount.textContent = String(opened);
    if (redactTotal) redactTotal.textContent = String(all.length);
    if (redactDone) redactDone.hidden = !(all.length > 0 && opened === all.length);
  }

  function initRedactions() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-redact]") : null;
      if (!btn) return;
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      updateRedactMeter();
    });
    updateRedactMeter();
  }

  /* =========================================================
     METHOD ACCORDION
     ========================================================= */
  function syncAccordionInert() {
    var root = $("[data-accordion]");
    if (!root) return;
    $$(".method__item", root).forEach(function (item) {
      var panel = $(".method__panel", item);
      var isOpen = item.classList.contains("is-open");
      if (!panel) return;
      if (isOpen) panel.removeAttribute("inert");
      else panel.setAttribute("inert", "");
    });
  }

  function initAccordion() {
    var root = $("[data-accordion]");
    if (!root) return;
    syncAccordionInert();
    root.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".method__trigger") : null;
      if (!btn || !root.contains(btn)) return;
      var item = btn.closest(".method__item");
      if (!item) return;
      var willOpen = !item.classList.contains("is-open");
      $$(".method__item", root).forEach(function (it) {
        var open = it === item && willOpen;
        it.classList.toggle("is-open", open);
        var b = $(".method__trigger", it);
        if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
      });
      syncAccordionInert();
    });
  }

  /* =========================================================
     TELEMETRY + TRACE
     ========================================================= */
  function clampNum(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function rawTelemetry() {
    var nav = navigator || {};
    var conn = nav.connection || nav.mozConnection || nav.webkitConnection || null;
    var langs = [];
    try {
      if (nav.languages && nav.languages.length) langs = Array.prototype.slice.call(nav.languages, 0, 4);
      else if (nav.language) langs = [nav.language];
    } catch (e) {}
    var zone = "—";
    try {
      zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "—";
    } catch (e) {}
    var dpr = Math.round((window.devicePixelRatio || 1) * 100) / 100;
    var touchPoints = typeof nav.maxTouchPoints === "number" ? nav.maxTouchPoints : 0;
    var cores = typeof nav.hardwareConcurrency === "number" ? nav.hardwareConcurrency : 0;
    var memory = typeof nav.deviceMemory === "number" ? nav.deviceMemory : null;
    var net = null;
    if (conn) {
      net = {
        type: conn.effectiveType || "",
        downlink: typeof conn.downlink === "number" ? conn.downlink : 0,
        rtt: typeof conn.rtt === "number" ? conn.rtt : 0
      };
    }
    return {
      zone: zone,
      languages: langs.length ? langs.join(", ") : "—",
      screen: (window.screen ? window.screen.width + " × " + window.screen.height : "—"),
      viewport: window.innerWidth + " × " + window.innerHeight,
      dpr: dpr,
      touch: touchPoints,
      cores: cores,
      memory: memory,
      network: net,
      reduced: prefersReduced(),
      dark: !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)
    };
  }

  function telemetryRows(raw) {
    var tr = lang === "tr";
    var rows = [];
    rows.push({ label: tr ? "SAAT DİLİMİ" : "TIME ZONE", value: raw.zone });
    rows.push({ label: tr ? "DİL" : "LANGUAGE", value: raw.languages });
    rows.push({ label: tr ? "EKRAN" : "SCREEN", value: raw.screen });
    rows.push({ label: tr ? "PENCERE" : "WINDOW", value: raw.viewport });
    rows.push({ label: tr ? "PİKSEL ORANI" : "PIXEL RATIO", value: raw.dpr + "×" });
    rows.push({
      label: tr ? "DOKUNMATİK" : "TOUCH",
      value: raw.touch > 0
        ? (tr ? "Var · " + raw.touch + " nokta" : "Yes · " + raw.touch + " points")
        : (tr ? "Yok" : "None")
    });
    rows.push({
      label: tr ? "İŞLEMCİ İZİ" : "CPU THREADS",
      value: raw.cores > 0 ? (tr ? raw.cores + " iş parçacığı" : raw.cores + " threads") : "—"
    });
    rows.push({
      label: tr ? "BELLEK" : "MEMORY",
      value: raw.memory !== null ? "~" + raw.memory + " GB" : "—"
    });
    var netValue = "—";
    if (raw.network) {
      var bits = [];
      if (raw.network.type) bits.push(String(raw.network.type).toUpperCase());
      if (raw.network.downlink > 0) bits.push("~" + (Math.round(raw.network.downlink * 10) / 10) + " Mbps");
      if (raw.network.rtt > 0) bits.push(Math.round(raw.network.rtt) + " ms");
      netValue = bits.length ? bits.join(" · ") : "—";
    }
    rows.push({ label: tr ? "AĞ" : "NETWORK", value: netValue });
    rows.push({
      label: tr ? "HAREKET" : "MOTION",
      value: raw.reduced ? (tr ? "Azaltılmış" : "Reduced") : (tr ? "Tam" : "Full")
    });
    rows.push({
      label: tr ? "TEMA" : "SCHEME",
      value: raw.dark ? (tr ? "Koyu" : "Dark") : (tr ? "Açık" : "Light")
    });
    return rows;
  }

  function renderLedger() {
    if (!ledger) return;
    var raw = rawTelemetry();
    var frag = document.createDocumentFragment();
    telemetryRows(raw).forEach(function (row) {
      var div = document.createElement("div");
      div.className = "ledger__row";
      var dt = document.createElement("dt");
      dt.textContent = row.label;
      var dd = document.createElement("dd");
      dd.textContent = row.value;
      div.appendChild(dt);
      div.appendChild(dd);
      frag.appendChild(div);
    });
    ledger.innerHTML = "";
    ledger.appendChild(frag);
  }

  function hash32(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hex4(n) {
    var s = (n >>> 0).toString(16).toUpperCase();
    while (s.length < 4) s = "0" + s;
    return s.slice(-4);
  }

  function traceFingerprint(raw) {
    var base = [
      raw.zone, raw.languages, raw.screen, raw.dpr, raw.touch, raw.cores,
      raw.memory === null ? "?" : raw.memory, raw.network ? raw.network.type : "?",
      raw.reduced ? "r" : "m", raw.dark ? "d" : "l"
    ].join("|");
    var stable = hash32(base);
    var salted = hash32(base + "|salt:" + traceSalt + "|ms");
    return {
      base: base,
      stable: stable,
      seed: salted,
      id: hex4(stable) + "-" + hex4(salted)
    };
  }

  function updateTraceHash(id) {
    traceState.id = id;
    $$("[data-trace-hash]").forEach(function (el) { el.textContent = id; });
  }

  /* Marching-squares contour field. Draws once per refresh. */
  function drawTrace(seed) {
    if (!traceCanvas || !traceCanvas.getContext) return;
    var ctx = traceCanvas.getContext("2d");
    if (!ctx) return;
    var S = traceCanvas.width || 900;
    ctx.clearRect(0, 0, S, S);
    var rnd = mulberry32(seed);
    var ph = rnd() * Math.PI * 2;
    var q = rnd() * Math.PI * 2;
    var r3 = rnd() * Math.PI * 2;
    var range = 1.27;
    var N = 128;
    var W = N + 1;
    var f = new Float32Array(W * W);
    var gap = new Uint8Array(N * N);

    function field(x, y) {
      var w1 = 0.115 * Math.sin(2.9 * y + ph) + 0.055 * Math.sin(5.2 * x - 1.8 * y + 0.2 + 0.15 * q);
      var w2 = 0.105 * Math.sin(2.6 * x + q) + 0.048 * Math.sin(4.4 * y + 2.1 * x + 0.1 * r3);
      var xw = x + w1;
      var yw = y + w2;
      var rw = Math.sqrt((xw * 1.02) * (xw * 1.02) + (yw * 0.94) * (yw * 0.94));
      var thw = Math.atan2(yw, xw);
      var val = rw + 0.052 * Math.sin(2 * thw + ph) + 0.028 * Math.sin(5 * thw - 2.5 * rw + q * 2) + 0.055 * Math.sin(2.8 * xw - 1.9 * yw + q);
      var g = Math.sin(4.2 * thw + 3.2 * rw + ph) + 0.6 * Math.sin(2.1 * xw - 3.3 * yw + q * 1.7);
      return { v: val, gap: g > 0.93 && rw > 0.28 && rw < 0.95 };
    }

    var i, j, x, y;
    for (j = 0; j <= N; j++) {
      y = -range + (2 * range * j) / N;
      for (i = 0; i <= N; i++) {
        x = -range + (2 * range * i) / N;
        f[j * W + i] = field(x, y).v;
      }
    }
    for (j = 0; j < N; j++) {
      y = -range + (2 * range * (j + 0.5)) / N;
      for (i = 0; i < N; i++) {
        x = -range + (2 * range * (i + 0.5)) / N;
        gap[j * N + i] = field(x, y).gap ? 1 : 0;
      }
    }

    var scale = S / (2 * range);
    var cx = S / 2;
    var cy = S / 2;
    function px(wx) { return cx + wx * scale; }
    function py(wy) { return cy + wy * scale; }
    var step = (2 * range) / N;
    var levels = 28;
    var firstLevel = 0.1;
    var levelStep = 0.043;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (var li = 0; li < levels; li++) {
      var lev = firstLevel + li * levelStep;
      var index = li % 5 === 4;
      ctx.beginPath();
      for (j = 0; j < N; j++) {
        for (i = 0; i < N; i++) {
          if (gap[j * N + i]) continue;
          var v0 = f[j * W + i];
          var v1 = f[j * W + i + 1];
          var v2 = f[(j + 1) * W + i + 1];
          var v3 = f[(j + 1) * W + i];
          var a0 = v0 > lev, a1 = v1 > lev, a2 = v2 > lev, a3 = v3 > lev;
          var count = (a0 ? 1 : 0) + (a1 ? 1 : 0) + (a2 ? 1 : 0) + (a3 ? 1 : 0);
          if (count === 0 || count === 4) continue;
          var x0 = -range + step * i;
          var y0 = -range + step * j;
          var pts = [];
          if (a0 !== a1) { var t1 = (lev - v0) / (v1 - v0); pts.push([x0 + step * t1, y0]); }
          if (a1 !== a2) { var t2 = (lev - v1) / (v2 - v1); pts.push([x0 + step, y0 + step * t2]); }
          if (a3 !== a2) { var t3 = (lev - v3) / (v2 - v3); pts.push([x0 + step * t3, y0 + step]); }
          if (a0 !== a3) { var t4 = (lev - v0) / (v3 - v0); pts.push([x0, y0 + step * t4]); }
          if (pts.length === 2) {
            ctx.moveTo(px(pts[0][0]), py(pts[0][1]));
            ctx.lineTo(px(pts[1][0]), py(pts[1][1]));
          } else if (pts.length === 4) {
            var centerAbove = (v0 + v1 + v2 + v3) / 4 > lev;
            if (centerAbove) {
              ctx.moveTo(px(pts[0][0]), py(pts[0][1])); ctx.lineTo(px(pts[1][0]), py(pts[1][1]));
              ctx.moveTo(px(pts[2][0]), py(pts[2][1])); ctx.lineTo(px(pts[3][0]), py(pts[3][1]));
            } else {
              ctx.moveTo(px(pts[0][0]), py(pts[0][1])); ctx.lineTo(px(pts[3][0]), py(pts[3][1]));
              ctx.moveTo(px(pts[1][0]), py(pts[1][1])); ctx.lineTo(px(pts[2][0]), py(pts[2][1]));
            }
          }
        }
      }
      ctx.strokeStyle = index ? "#0b7d80" : "#05090c";
      ctx.lineWidth = index ? 2.6 : 1.95;
      ctx.stroke();
    }

    /* faint survey crosshair, drawn under the ink layer */
    ctx.save();
    ctx.globalAlpha = 0.42;
      ctx.strokeStyle = "#05090c";
    ctx.lineWidth = 1.3;
    ctx.setLineDash([2, 9]);
    ctx.beginPath();
    ctx.moveTo(px(0), py(-1.02)); ctx.lineTo(px(0), py(1.02));
    ctx.moveTo(px(-1.02), py(0)); ctx.lineTo(px(1.02), py(0));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
      ctx.strokeStyle = "#0b7d80";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(px(-0.028), py(0)); ctx.lineTo(px(0.028), py(0));
    ctx.moveTo(px(0), py(-0.028)); ctx.lineTo(px(0), py(0.028));
    ctx.stroke();
    ctx.restore();
  }

  function scanTrace() {
    if (!traceFrame || prefersReduced()) return;
    traceFrame.classList.remove("is-scanning");
    /* restart CSS animation */
    void traceFrame.offsetWidth;
    traceFrame.classList.add("is-scanning");
    if (traceScanTimer) clearTimeout(traceScanTimer);
    traceScanTimer = setTimeout(function () {
      traceFrame.classList.remove("is-scanning");
      traceScanTimer = null;
    }, 1300);
  }

  function refreshTrace() {
    traceSalt = Math.floor(Math.random() * 1000000000);
    var f = traceFingerprint(rawTelemetry());
    traceState.seed = f.seed;
    traceState.drawn = true;
    updateTraceHash(f.id);
    drawTrace(f.seed);
    scanTrace();
  }

  function ensureTrace() {
    if (traceState.drawn) return;
    traceState.drawn = true;
    drawTrace(traceState.seed);
  }

  function initMirror() {
    if (!traceCanvas) return;
    var f = traceFingerprint(rawTelemetry());
    traceState.seed = f.seed;
    traceState.drawn = false;
    updateTraceHash(f.id);

    /* The contour drawing is the only moderately heavy piece of JS.
       Build it just before the Mirror section enters the viewport. */
    if (traceFrame && "IntersectionObserver" in window) {
      var drawIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            ensureTrace();
            drawIO.disconnect();
          }
        });
      }, { rootMargin: "420px 0px 0px 0px" });
      drawIO.observe(traceFrame);
    } else {
      ensureTrace();
    }

    if (traceRefresh) {
      traceRefresh.addEventListener("click", function () {
        refreshTrace();
        announce(lang === "tr" ? "İz yenilendi." : "Trace refreshed.");
      });
    }

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resizeTimer = null;
        renderLedger();
      }, 160);
    });

    if (mqReduce && mqReduce.addEventListener) {
      mqReduce.addEventListener("change", function () { renderLedger(); });
    }
    if (window.matchMedia) {
      var mqScheme = window.matchMedia("(prefers-color-scheme: dark)");
      if (mqScheme && mqScheme.addEventListener) {
        mqScheme.addEventListener("change", function () { renderLedger(); });
      }
    }

    if (traceFrame && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !traceScanSeen) {
            traceScanSeen = true;
            ensureTrace();
            scanTrace();
            io.disconnect();
          }
        });
      }, { threshold: 0.35 });
      io.observe(traceFrame);
    }
  }

  function announce(text) {
    if (!liveRegion) return;
    liveRegion.textContent = "";
    setTimeout(function () { liveRegion.textContent = text; }, 20);
  }

  /* =========================================================
     ATTACK SURFACE MAP
     ========================================================= */
  function renderSurface() {
    if (!surfaceRoot) return;
    var item = SURFACE[currentSurface] || SURFACE.dns;
    var code = $("#surfaceCode");
    var title = $("#surfaceTitle");
    var tag = $("#surfaceTag");
    var desc = $("#surfaceDesc");
    var checks = $("#surfaceChecks");
    var layerNum = $("#surfaceMapLayer");
    var target = $("#surfaceTarget");
    if (code) code.textContent = (lang === "tr" ? "YÜZEY " : "LAYER ") + item.no + " / 06";
    if (layerNum) layerNum.textContent = item.no;
    if (title) title.textContent = L(item.title);
    if (tag) tag.textContent = L(item.tag);
    if (desc) desc.textContent = L(item.desc);
    if (checks) {
      checks.innerHTML = "";
      item.points[lang].forEach(function (point) {
        var li = document.createElement("li");
        li.textContent = point;
        checks.appendChild(li);
      });
    }
    $$("[data-surface]", surfaceRoot).forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-surface") === currentSurface ? "true" : "false");
    });
    var activeMark = null;
    $$("[data-surface-mark]", surfaceRoot).forEach(function (mark) {
      var on = mark.getAttribute("data-surface-mark") === currentSurface;
      mark.classList.toggle("is-active", on);
      if (on) activeMark = mark;
    });
    if (target && activeMark) {
      target.style.left = activeMark.style.getPropertyValue("--x");
      target.style.top = activeMark.style.getPropertyValue("--y");
    }
  }

  function initSurface() {
    if (!surfaceRoot) return;
    surfaceRoot.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-surface]") : null;
      if (!btn) return;
      var key = btn.getAttribute("data-surface");
      if (key && SURFACE[key]) {
        currentSurface = key;
        renderSurface();
      }
    });
    if ("IntersectionObserver" in window) {
      var seam = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          surfaceRoot.classList.toggle("is-paused", !entry.isIntersecting);
        });
      }, { threshold: 0.01 });
      seam.observe(surfaceRoot);
    }
    renderSurface();
  }

  /* =========================================================
     FIELD KIT — FILTERS
     ========================================================= */
  function updateKitStatus() {
    if (!kitGrid) return;
    var visible = $$(".tool", kitGrid).filter(function (card) { return !card.hidden; }).length;
    if (kitStatus) kitStatus.textContent = visible + " " + (lang === "tr" ? "araç" : (visible === 1 ? "tool" : "tools"));
  }

  function applyKitFilter(filter) {
    currentKit = filter || "all";
    if (kitGrid) {
      $$(".tool", kitGrid).forEach(function (card) {
        var show = currentKit === "all" || card.getAttribute("data-kit") === currentKit;
        if (show) card.removeAttribute("hidden");
        else card.setAttribute("hidden", "");
      });
    }
    $$(".kit__filter").forEach(function (btn) {
      var active = btn.getAttribute("data-kit-filter") === currentKit;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    updateKitStatus();
  }

  function initKit() {
    if (!kitGrid) return;
    var filters = $(".kit__filters");
    if (filters) {
      filters.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest("[data-kit-filter]") : null;
        if (!btn) return;
        applyKitFilter(btn.getAttribute("data-kit-filter"));
      });
    }
    applyKitFilter("all");
  }

  /* =========================================================
     LOCAL LEAK LINTER
     ========================================================= */
  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function formatNum(n) {
    try { return new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-US").format(n); }
    catch (e) { return String(n); }
  }

  function maskFinding(rule, raw) {
    var s = raw;
    switch (rule.mask) {
      case "private":
        return "PRIVATE KEY ••••••";
      case "assign":
        var sep = s.search(/[=:]/);
        if (sep !== -1) {
          var key = s.slice(0, sep + 1).replace(/^[\s,;{(["']+/, "").trim();
          return key + " ••••••";
        }
        return "••••••";
      case "bearer":
        return "Bearer ••••" + s.slice(-4);
      case "jwt":
        return s.slice(0, 12) + "…";
      case "email":
        var at = s.indexOf("@");
        if (at > 0) return s.slice(0, Math.min(2, at)) + "…" + s.slice(at);
        return "••••••";
      case "ip":
        return s.replace(/\.\d+$/, ".x");
      case "iban":
        return s.slice(0, 6) + "…" + s.slice(-4);
      case "wallet":
        return s.slice(0, 6) + "…" + s.slice(-4);
      case "url":
        return s.replace(/\/\/[^@/]+@/, "//[gizli]@").slice(0, 48) + (s.length > 48 ? "…" : "");
      default:
        return s.slice(0, 4) + "…" + s.slice(-4);
    }
  }

  function scanText(input) {
    var text = String(input || "");
    var all = [];
    LEAK_RULES.forEach(function (rule) {
      var re = new RegExp(rule.re.source, rule.re.flags);
      var m, guard = 0;
      while ((m = re.exec(text)) !== null && guard < 200) {
        guard++;
        if (!m[0].length) { re.lastIndex++; continue; }
        var start = m.index;
        var raw = m[0];
        /* The assignment rule consumes the delimiter before the key so it can
           match after whitespace; keep that delimiter out of the highlight. */
        if (rule.id === "secret-assign" && m[1]) {
          var lead = raw.indexOf(m[1]);
          if (lead > 0) {
            start += lead;
            raw = raw.slice(lead);
          }
        }
        all.push({ rule: rule, start: start, end: start + raw.length, raw: raw });
      }
    });
    all.sort(function (a, b) {
      return (b.rule.weight - a.rule.weight) || (a.start - b.start) || ((b.end - b.start) - (a.end - a.start));
    });
    var chosen = [];
    for (var i = 0; i < all.length && chosen.length < 80; i++) {
      var f = all[i];
      var overlaps = false;
      for (var j = 0; j < chosen.length; j++) {
        if (f.start < chosen[j].end && f.end > chosen[j].start) { overlaps = true; break; }
      }
      if (!overlaps) chosen.push(f);
    }
    chosen.sort(function (a, b) { return a.start - b.start; });

    var byRule = {};
    chosen.forEach(function (f) { byRule[f.rule.id] = (byRule[f.rule.id] || 0) + 1; });
    var rawScore = 0;
    Object.keys(byRule).forEach(function (id) {
      var rule = LEAK_RULES.filter(function (r) { return r.id === id; })[0];
      if (!rule) return;
      rawScore += rule.weight * Math.min(2, 1 + 0.15 * (byRule[id] - 1));
    });
    var score = Math.round(Math.min(100, rawScore));
    var counts = { critical: 0, high: 0, medium: 0, low: 0 };
    chosen.forEach(function (f) { counts[f.rule.sev]++; });
    var verdict = "clean";
    if (score >= 80) verdict = "critical";
    else if (score >= 55) verdict = "high";
    else if (score >= 25) verdict = "mid";
    else if (score > 0) verdict = "low";
    return { text: text, findings: chosen, counts: counts, score: score, verdict: verdict };
  }

  function setLeakStatus(text, state) {
    if (!leakStatus) return;
    leakStatus.textContent = text || "";
    if (state) leakStatus.setAttribute("data-state", state);
    else leakStatus.removeAttribute("data-state");
  }

  function updateLeakCounter() {
    if (!leakCharCount || !leakInput) return;
    leakCharCount.textContent = formatNum(leakInput.value.length) + " / " + formatNum(60000);
  }

  function leakIdleHTML() {
    var lk = DYN.leak;
    return '<div class="leak-empty">' +
      '<span class="leak-empty__glyph" aria-hidden="true"><svg viewBox="0 0 48 48" width="46" height="46" focusable="false"><path d="M24 4l16 6v12c0 10.5-6.8 18.1-16 22C14.8 40.1 8 32.5 8 22V10l16-6z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M16 24l5.5 5.5L32 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/></svg></span>' +
      '<h3>' + escapeHTML(L(lk.idleTitle)) + '</h3>' +
      '<p>' + escapeHTML(L(lk.idleDesc)) + '</p>' +
      '<ul class="leak-legend"><li>AWS</li><li>GITHUB</li><li>JWT</li><li>PRIVATE KEY</li><li>STRIPE</li><li>IBAN</li><li>E-MAIL</li><li>IP</li><li>WALLET</li></ul>' +
      '</div>';
  }

  function renderLeakPreview(result) {
    var limit = 4200;
    var text = result.text;
    var marks = result.findings;
    var out = "";
    var cursor = 0;
    for (var i = 0; i < marks.length; i++) {
      var f = marks[i];
      if (f.start >= limit) break;
      if (f.end > limit) continue;
      out += escapeHTML(text.slice(cursor, f.start));
      out += '<mark class="leak-mark leak-mark--' + f.rule.sev + '">[' + escapeHTML(L(f.rule.label)) + ']</mark>';
      cursor = f.end;
    }
    out += escapeHTML(text.slice(cursor, limit));
    if (text.length > limit) out += '\n… [' + escapeHTML(L(DYN.leak.truncated)) + ']';
    return out;
  }

  function leakSummaryText(result) {
    var lk = DYN.leak;
    var lines = [];
    lines.push("MRSTRANGER — " + (lang === "tr" ? "SIZINTI TARAMASI" : "LEAK SCAN"));
    lines.push((lang === "tr" ? "Risk" : "Risk") + ": " + result.score + "/100 · " + L(lk.verdicts[result.verdict]));
    var sevParts = [];
    ["critical", "high", "medium", "low"].forEach(function (s) {
      if (result.counts[s]) sevParts.push(L(lk.sev[s]) + ": " + result.counts[s]);
    });
    if (sevParts.length) lines.push(sevParts.join(" · "));
    var summaryOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    result.findings.slice().sort(function (a, b) {
      return (summaryOrder[a.rule.sev] - summaryOrder[b.rule.sev]) || (a.start - b.start);
    }).slice(0, 20).forEach(function (f) {
      lines.push("- [" + L(lk.sev[f.rule.sev]) + "] " + L(f.rule.label) + " — " + maskFinding(f.rule, f.raw));
    });
    lines.push("");
    lines.push(lang === "tr" ? "Tarama cihazda yapıldı; metin paylaşılmadı." : "Scanned locally; the text was not shared.");
    return lines.join("\n");
  }

  function renderLeak() {
    if (!leakResult) return;
    if (!leakState.scanned) {
      leakResult.innerHTML = leakIdleHTML();
      return;
    }
    var lk = DYN.leak;
    var res = leakState;
    var countsHTML = "";
    ["critical", "high", "medium", "low"].forEach(function (sev) {
      if (res.counts[sev] > 0) {
        countsHTML += '<span class="leak-count leak-count--' + sev + '"><b>' + res.counts[sev] + '</b> ' + escapeHTML(L(lk.sev[sev])) + '</span>';
      }
    });
    var html = '<div class="leak-out">' +
      '<div class="leak-summary leak-summary--' + res.verdict + '">' +
        '<div class="leak-summary__score"><span class="micro">' + escapeHTML(L(lk.risk)) + '</span>' +
          '<div class="leak-summary__num"><b>' + res.score + '</b><span>/100</span></div></div>' +
        '<div class="leak-summary__main"><span class="leak-verdict leak-verdict--' + res.verdict + '">' + escapeHTML(L(lk.verdicts[res.verdict])) + '</span>' +
          '<div class="leak-meter" aria-hidden="true"><i style="width:' + res.score + '%"></i></div>' +
          '<div class="leak-counts">' + countsHTML + '</div></div>' +
      '</div>';

    if (!res.findings.length) {
      html += '<div class="leak-clean"><h3>' + escapeHTML(L(lk.cleanTitle)) + '</h3><p>' + escapeHTML(L(lk.cleanDesc)) + '</p></div>';
      leakResult.innerHTML = html + '</div>';
      return;
    }

    html += '<div class="leak-headrow"><span class="micro">' + escapeHTML(L(lk.findings)) + ' · ' + res.findings.length + '</span>' +
      '<button class="leak-copy" type="button" data-leak-copy>' +
      '<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false"><rect x="7" y="7" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M13 7V4H4v9h3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>' +
      '<span>' + escapeHTML(L(lk.copySummary)) + '</span></button></div>';
    html += '<ul class="leak-findings">';
    var sevOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    res.findings.slice().sort(function (a, b) {
      return (sevOrder[a.rule.sev] - sevOrder[b.rule.sev]) || (a.start - b.start);
    }).forEach(function (f) {
      html += '<li class="leak-finding leak-finding--' + f.rule.sev + '">' +
        '<span class="leak-finding__sev">' + escapeHTML(L(lk.sev[f.rule.sev])) + '</span>' +
        '<div class="leak-finding__body"><b>' + escapeHTML(L(f.rule.label)) + '</b>' +
        '<code>' + escapeHTML(maskFinding(f.rule, f.raw)) + '</code>' +
        '<p>' + escapeHTML(L(f.rule.hint)) + '</p></div></li>';
    });
    html += '</ul>';
    html += '<div class="leak-headrow leak-headrow--preview"><span class="micro">' + escapeHTML(L(lk.preview)) + '</span></div>';
    html += '<pre class="leak-preview">' + renderLeakPreview(res) + '</pre>';
    html += '</div>';
    leakResult.innerHTML = html;
  }

  function runLeakScan(silentStatus) {
    if (!leakInput) return;
    var text = leakInput.value;
    if (!text.trim()) {
      setLeakStatus(L(DYN.leak.emptyInput), "error");
      try { leakInput.focus(); } catch (e) {}
      return;
    }
    var res = scanText(text);
    leakState.scanned = true;
    leakState.findings = res.findings;
    leakState.counts = res.counts;
    leakState.score = res.score;
    leakState.verdict = res.verdict;
    leakState.text = res.text;
    renderLeak();
    if (!silentStatus) {
      var count = res.findings.length;
      var summary = count
        ? (lang === "tr" ? count + " bulgu işaretlendi." : count + (count === 1 ? " finding flagged." : " findings flagged."))
        : L(DYN.leak.noSensitive);
      setLeakStatus(L(DYN.leak.scanDone) + " " + summary, "ok");
    }
  }

  function initLeak() {
    if (!leakInput) return;
    leakInput.addEventListener("input", function () {
      updateLeakCounter();
      if (leakStatus && leakStatus.getAttribute("data-state") === "error") setLeakStatus("", "");
    });
    var scanBtn = $("#leakScan");
    var sampleBtn = $("#leakSample");
    var clearBtn = $("#leakClear");
    if (scanBtn) scanBtn.addEventListener("click", function () { runLeakScan(false); });
    if (sampleBtn) sampleBtn.addEventListener("click", function () {
      leakInput.value = LEAK_SAMPLE[lang] || LEAK_SAMPLE.tr;
      updateLeakCounter();
      runLeakScan(true);
      setLeakStatus(L(DYN.leak.sampleLoaded), "ok");
      try { leakInput.focus({ preventScroll: true }); } catch (e) {}
    });
    if (clearBtn) clearBtn.addEventListener("click", function () {
      leakInput.value = "";
      updateLeakCounter();
      leakState = { scanned: false, findings: [], counts: {}, score: 0, verdict: "clean", text: "" };
      renderLeak();
      setLeakStatus(L(DYN.leak.cleared), "");
      try { leakInput.focus({ preventScroll: true }); } catch (e) {}
    });
    if (leakResult) leakResult.addEventListener("click", function (e) {
      var copyBtn = e.target.closest ? e.target.closest("[data-leak-copy]") : null;
      if (!copyBtn || !leakState.scanned) return;
      copyText(leakSummaryText(leakState)).then(function (ok) {
        showToast(ok ? L(DYN.leak.copied) : L(DYN.leak.copyFail));
      });
    });
    updateLeakCounter();
    renderLeak();
  }

  /* =========================================================
     FIELD CONSOLE
     ========================================================= */
  function t(en, tr) { return lang === "en" ? en : tr; }

  function consolePrint(text, cls) {
    if (!consoleLog) return;
    var line = document.createElement("div");
    line.className = "console__line" + (cls ? " console__line--" + cls : "");
    line.textContent = text;
    consoleLog.appendChild(line);
    while (consoleLog.children.length > 140) consoleLog.removeChild(consoleLog.firstChild);
    consoleLog.scrollTop = consoleLog.scrollHeight;
  }

  function consolePrintCommand(text) {
    if (!consoleLog) return;
    var line = document.createElement("div");
    line.className = "console__line console__line--cmd";
    var p = document.createElement("span");
    p.className = "console__line-prompt";
    p.setAttribute("aria-hidden", "true");
    p.textContent = "mrstranger@dossier:~$ ";
    var c = document.createElement("span");
    c.textContent = text;
    line.appendChild(p);
    line.appendChild(c);
    consoleLog.appendChild(line);
    while (consoleLog.children.length > 140) consoleLog.removeChild(consoleLog.firstChild);
    consoleLog.scrollTop = consoleLog.scrollHeight;
  }

  function bootConsole(force) {
    if (consoleBooted && !force) return;
    consoleBooted = true;
    if (force && consoleLog) consoleLog.innerHTML = "";
    consolePrint("MRSTRANGER — " + t("FIELD CONSOLE", "SAHA KONSOLU") + " v2.0", "accent");
    consolePrint(t("File 001 · local session · 0 network requests", "Dosya 001 · yerel oturum · 0 ağ isteği"), "muted");
    consolePrint(t("Type help. Try open mirror, read 2, leak, trace, lang tr.", "help yaz. open ayna, read 2, leak, trace, lang en dene."), "muted");
  }

  function updateConsoleHint() {
    if (!consoleHint) return;
    consoleHint.textContent = t("Try: help · open mirror · read 2 · leak · lang tr", "Dene: help · open ayna · read 2 · leak · lang en");
  }

  function visibleConsoleTrigger() {
    var triggers = $$("[data-open-console]");
    for (var i = 0; i < triggers.length; i++) if (isUsable(triggers[i])) return triggers[i];
    return menuTrigger;
  }

  function openConsole(opener) {
    if (!consoleDialog || consoleDialog.open) return;
    var op = opener || document.activeElement;
    if (op && op.closest && (op.closest("#menuDialog") || op.closest("#paletteDialog"))) {
      op = menuTrigger && isUsable(menuTrigger) ? menuTrigger : null;
    }
    if (!op || op === document.body || op === document.documentElement || !isUsable(op)) {
      op = visibleConsoleTrigger();
    }
    consoleOpener = op;
    if (menuDialog && menuDialog.open) {
      skipMenuRestore = true;
      closeDialogNow(menuDialog);
    }
    bootConsole(false);
    consoleDialog.showModal();
    syncDialogs();
    updateConsoleHint();
    consoleInput.focus();
    consoleLog.scrollTop = consoleLog.scrollHeight;
  }

  function closeConsoleDelayed(ms) {
    setTimeout(function () {
      if (consoleDialog && consoleDialog.open) closeDialogNow(consoleDialog);
    }, ms || 90);
  }

  function consoleNormalize(s) {
    var out = String(s || "").trim().toLocaleLowerCase(lang === "tr" ? "tr-TR" : "en-US");
    var map = { "ı": "i", "İ": "i", "ş": "s", "ğ": "g", "ü": "u", "ö": "o", "ç": "c", "â": "a", "î": "i", "û": "u" };
    return out.replace(/[ıİşğüöçâîû]/g, function (ch) { return map[ch] || ch; });
  }

  var CONSOLE_SECTIONS = {
    kimlik: "kimlik", identity: "kimlik", hakkimda: "kimlik", about: "kimlik",
    yuzey: "yuzey", surface: "yuzey", harita: "yuzey", map: "yuzey", pano: "yuzey", panosu: "yuzey", deck: "yuzey",
    yontem: "yontem", method: "yontem", hizmetler: "yontem", services: "yontem",
    ayna: "ayna", mirror: "ayna", iz: "ayna", trace: "ayna",
    sizinti: "sizinti", leak: "sizinti", tarama: "sizinti", scanner: "sizinti",
    kayitlar: "kayitlar", notes: "kayitlar", notlar: "kayitlar",
    sinyal: "sinyal", signal: "sinyal", iletisim: "sinyal", contact: "sinyal",
    araclar: "araclar", kit: "araclar", arac: "araclar", toolbelt: "araclar"
  };

  var CONSOLE_COMMANDS = ["help", "yardim", "ls", "bolumler", "sections", "open", "git", "go", "read", "oku", "not", "leak", "tara", "tarama", "trace", "iz", "lang", "dil", "whoami", "kimsin", "status", "durum", "contact", "iletisim", "echo", "yaz", "date", "tarih", "history", "gecmis", "clear", "temizle", "banner", "sudo", "izin", "exit", "cikis", "quit"];

  function consoleHelpText() {
    if (lang === "en") {
      return [
        "COMMANDS",
        "  help, yardim — this list",
        "  ls, sections — list sections",
        "  open <section> — go to a section (open mirror)",
        "  read <number|id> — open a note (read 2)",
        "  leak, tara — open the local leak scanner",
        "  trace, iz — refresh the mirror trace",
        "  lang en|tr — switch language",
        "  whoami / status / date — small things",
        "  echo <text> — repeat after me",
        "  history / clear / banner / exit",
        "",
        "This is the page's own console. Nothing is scanned or sent."
      ].join("\n");
    }
    return [
      "KOMUTLAR",
      "  help, yardim — bu liste",
      "  ls, bolumler — bölümleri listele",
      "  open <bolum> — bölüme git (open ayna)",
      "  read <no|id> — kaydı aç (read 2)",
      "  leak, tara — yerel sızıntı tarayıcıyı aç",
      "  trace, iz — ayna izini yenile",
      "  lang tr|en — dili değiştir",
      "  whoami / status / date — küçük şeyler",
      "  echo <metin> — dediğimi tekrar et",
      "  history / clear / banner / exit",
      "",
      "Bu sayfanın kendi konsolu. Hiçbir şey taranmaz veya gönderilmez."
    ].join("\n");
  }

  function runConsoleCommand(raw) {
    var value = String(raw || "").trim();
    if (!value) return;
    var parts = value.split(/\s+/);
    var cmd = consoleNormalize(parts[0]);
    var rest = value.slice(parts[0].length).trim();
    var argNorm = consoleNormalize(rest);
    var notes = window.MR_NOTES || {};
    var ids = Object.keys(notes);

    if (cmd === "clear" || cmd === "temizle") {
      bootConsole(true);
      return;
    }
    consolePrintCommand(value);

    try {
      if (cmd === "help" || cmd === "yardim" || cmd === "?") {
        consolePrint(consoleHelpText(), "out");
        return;
      }
      if (cmd === "ls" || cmd === "bolumler" || cmd === "sections") {
        var lines = SECTION_ITEMS.map(function (s) { return "  " + s.no + "  " + s.id + "  —  " + L(s.label); });
        lines.push("      araclar — " + t("toolbelt", "araç kemeri"));
        consolePrint(lines.join("\n"), "out");
        return;
      }
      if (cmd === "open" || cmd === "git" || cmd === "go") {
        var target = CONSOLE_SECTIONS[argNorm];
        if (!target) {
          if (argNorm === "araclar") target = "araclar";
          else { consolePrint(t("Which section? Try: open mirror", "Hangi bölüm? Dene: open ayna"), "err"); return; }
        }
        if (target === "araclar") {
          consolePrint("→ " + t("toolbelt", "araç kemeri"), "ok");
          closeConsoleDelayed();
          setTimeout(function () { goTo("araclar"); }, 160);
          return;
        }
        var sec = SECTION_ITEMS.filter(function (s) { return s.id === target; })[0];
        consolePrint("→ " + (sec ? L(sec.label) : target), "ok");
        closeConsoleDelayed();
        setTimeout(function () { goTo(target); }, 160);
        return;
      }
      if (cmd === "read" || cmd === "oku" || cmd === "not") {
        var noteId = null;
        if (/^\d+$/.test(argNorm)) noteId = ids[parseInt(argNorm, 10) - 1] || null;
        else if (notes[argNorm]) noteId = argNorm;
        else {
          var found = ids.filter(function (id) { return consoleNormalize(id) === argNorm || id.indexOf(argNorm) !== -1; });
          if (found.length === 1) noteId = found[0];
        }
        if (!noteId) {
          consolePrint(t("Note not found. Try: read 1", "Kayıt bulunamadı. Dene: read 1"), "err");
          return;
        }
        var nd = notes[noteId][lang] || notes[noteId].tr;
        consolePrint("→ " + nd.title, "ok");
        var opener = consoleOpener;
        setTimeout(function () { openReader(noteId, opener); }, 160);
        return;
      }
      if (cmd === "leak" || cmd === "tara" || cmd === "tarama") {
        consolePrint("→ " + t("local leak scanner", "yerel sızıntı tarayıcı"), "ok");
        closeConsoleDelayed();
        setTimeout(function () {
          goTo("sizinti");
          setTimeout(function () {
            if (leakInput) {
              try { leakInput.focus({ preventScroll: true }); } catch (e) { leakInput.focus(); }
            }
          }, 500);
        }, 160);
        return;
      }
      if (cmd === "trace" || cmd === "iz") {
        consolePrint("→ " + t("refreshing trace", "iz yenileniyor"), "ok");
        closeConsoleDelayed();
        setTimeout(function () {
          refreshTrace();
          goTo("ayna");
          announce(t("Trace refreshed.", "İz yenilendi."));
        }, 160);
        return;
      }
      if (cmd === "lang" || cmd === "dil") {
        if (argNorm === "en" || argNorm === "english" || argNorm === "ingilizce") {
          applyLang("en");
          consolePrint("Language: English.", "ok");
        } else if (argNorm === "tr" || argNorm === "turkish" || argNorm === "turkce") {
          applyLang("tr");
          consolePrint("Dil: Türkçe.", "ok");
        } else {
          consolePrint(t("Usage: lang en | lang tr", "Kullanım: lang tr | lang en"), "err");
        }
        consoleInput.focus();
        return;
      }
      if (cmd === "whoami" || cmd === "kimsin") {
        consolePrint(t("mrstranger — independent security researcher.\nDoesn’t touch without permission.", "mrstranger — bağımsız güvenlik araştırmacısı.\nİzin olmadan dokunmaz."), "out");
        return;
      }
      if (cmd === "status" || cmd === "durum") {
        var stamp = traceState.id || "—";
        consolePrint(t("file: 001 · lang: ", "dosya: 001 · dil: ") + lang + " · " + t("trace: ", "iz: ") + stamp + " · " + t("network requests: 0", "ağ isteği: 0"), "out");
        return;
      }
      if (cmd === "contact" || cmd === "iletisim") {
        copyText(SITE.email).then(function (ok) {
          consolePrint(ok ? t("E-mail copied: ", "E-posta kopyalandı: ") + SITE.email : L(DYN.toast.emailFail), ok ? "ok" : "err");
          if (ok) showToast(L(DYN.toast.emailCopied));
        });
        return;
      }
      if (cmd === "echo" || cmd === "yaz") {
        consolePrint(rest, "out");
        return;
      }
      if (cmd === "date" || cmd === "tarih") {
        var now = new Date();
        try {
          consolePrint(new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-GB", { dateStyle: "full", timeStyle: "medium" }).format(now), "out");
        } catch (e) { consolePrint(now.toString(), "out"); }
        return;
      }
      if (cmd === "history" || cmd === "gecmis") {
        if (!consoleHistory.length) { consolePrint(t("No history yet.", "Henüz geçmiş yok."), "muted"); return; }
        consolePrint(consoleHistory.slice(-20).map(function (h, i) { return "  " + (consoleHistory.length - Math.min(20, consoleHistory.length) + i + 1) + "  " + h; }).join("\n"), "out");
        return;
      }
      if (cmd === "banner") {
        consolePrint("MRSTRANGER\nDOSYA 001 — " + t("FIELD CONSOLE", "SAHA KONSOLU") + "\n" + t("every trace is a question.", "her iz bir sorudur."), "accent");
        return;
      }
      if (cmd === "sudo") {
        consolePrint(t("No root here. Just curiosity.", "Burada root yok. Sadece merak var."), "out");
        return;
      }
      if (cmd === "izin") {
        consolePrint(t("I don’t touch without permission. Scope is in writing.", "İzin olmadan dokunmam. Kapsam yazılıdır."), "out");
        return;
      }
      if (cmd === "exit" || cmd === "cikis" || cmd === "quit") {
        consolePrint(t("Closing channel.", "Kanal kapanıyor."), "muted");
        closeConsoleDelayed();
        return;
      }
      consolePrint(t("Unknown command: ", "Bilinmeyen komut: ") + parts[0] + " — " + t("type help.", "help yaz."), "err");
    } catch (err) {
      consolePrint(t("Something went wrong. Type help.", "Bir şey ters gitti. help yaz."), "err");
    } finally {
      consoleLog.scrollTop = consoleLog.scrollHeight;
    }
  }

  function consoleComplete() {
    var value = consoleInput.value;
    var parts = value.split(/\s+/);
    var first = consoleNormalize(parts[0] || "");
    var candidates = [];
    if (parts.length === 1 || (parts.length === 2 && parts[1] === "")) {
      candidates = CONSOLE_COMMANDS.filter(function (c) { return c.indexOf(first) === 0 && c !== first; });
      if (candidates.length === 1) {
        consoleInput.value = candidates[0] + " ";
      } else if (candidates.length > 1) {
        consolePrint("  " + candidates.join("  "), "muted");
      }
      return;
    }
    if (parts.length === 2 && ["open", "git", "go"].indexOf(first) !== -1) {
      var keys = Object.keys(CONSOLE_SECTIONS).filter(function (k) { return k.indexOf(consoleNormalize(parts[1])) === 0; });
      if (keys.length === 1) consoleInput.value = parts[0] + " " + keys[0];
      else if (keys.length > 1) consolePrint("  " + keys.join("  "), "muted");
      return;
    }
    if (parts.length === 2 && ["read", "oku", "not"].indexOf(first) !== -1) {
      var ids = noteIds();
      if (/^\d*$/.test(parts[1])) {
        var nums = ids.map(function (_, i) { return String(i + 1); }).filter(function (n) { return n.indexOf(parts[1]) === 0; });
        if (nums.length === 1) consoleInput.value = parts[0] + " " + nums[0];
        else if (nums.length > 1) consolePrint("  " + nums.join("  "), "muted");
        return;
      }
      var found = ids.filter(function (id) { return id.indexOf(consoleNormalize(parts[1])) === 0; });
      if (found.length === 1) consoleInput.value = parts[0] + " " + found[0];
      else if (found.length > 1) consolePrint("  " + found.join("  "), "muted");
      return;
    }
  }

  function initConsole() {
    if (!consoleDialog) return;
    document.addEventListener("click", function (e) {
      var trigger = e.target.closest ? e.target.closest("[data-open-console]") : null;
      if (!trigger) return;
      e.preventDefault();
      openConsole(trigger);
    });
    consoleDialog.addEventListener("close", function () {
      syncDialogs();
      if (skipConsoleRestore) {
        skipConsoleRestore = false;
      } else {
        restoreFocus(consoleOpener);
      }
    });
    consoleInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        var value = consoleInput.value.trim();
        consoleInput.value = "";
        consoleHistoryIndex = -1;
        if (!value) return;
        if (value !== "clear" && value !== "temizle") {
          consoleHistory.push(value);
          if (consoleHistory.length > 60) consoleHistory.shift();
        }
        runConsoleCommand(value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!consoleHistory.length) return;
        if (consoleHistoryIndex === -1) consoleHistoryIndex = consoleHistory.length;
        consoleHistoryIndex = Math.max(0, consoleHistoryIndex - 1);
        consoleInput.value = consoleHistory[consoleHistoryIndex] || "";
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (consoleHistoryIndex === -1) return;
        consoleHistoryIndex = Math.min(consoleHistory.length, consoleHistoryIndex + 1);
        if (consoleHistoryIndex >= consoleHistory.length) {
          consoleHistoryIndex = -1;
          consoleInput.value = "";
        } else {
          consoleInput.value = consoleHistory[consoleHistoryIndex] || "";
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        consoleComplete();
      }
    });
    updateConsoleHint();
  }

  /* =========================================================
     NOTE READER
     ========================================================= */
  function noteIds() {
    return Object.keys(window.MR_NOTES || {});
  }

  function updateReaderProgress() {
    if (!readerScroll) return;
    var max = readerScroll.scrollHeight - readerScroll.clientHeight;
    var p = max > 8 ? Math.min(1, Math.max(0, readerScroll.scrollTop / max)) : 1;
    if (readerProgress) readerProgress.style.width = (p * 100).toFixed(1) + "%";
    if (readerProgressWrap) readerProgressWrap.setAttribute("aria-valuenow", String(Math.round(p * 100)));
  }

  function setReaderHash(id) {
    try { history.replaceState(null, "", location.pathname + location.search + "#not-" + id); } catch (e) {}
  }

  function renderNote(id, keepScroll) {
    var notes = window.MR_NOTES || {};
    var item = notes[id];
    if (!item) return;
    var d = item[lang] || item.tr;
    var ids = Object.keys(notes);
    var idx = ids.indexOf(id) + 1;
    if (readerLabel) {
      readerLabel.textContent = L(DYN.reader.prefix) + " " + (idx < 10 ? "0" + idx : idx) + " / " + d.cat;
    }
    if (readerDate) readerDate.textContent = d.date;
    if (readerTitle) readerTitle.textContent = d.title;
    if (readerDek) readerDek.textContent = d.dek;
    if (readerRead) readerRead.textContent = d.read;
    if (readerBody) readerBody.innerHTML = d.body.join("");

    var pos = ids.indexOf(id);
    var prevId = pos > 0 ? ids[pos - 1] : null;
    var nextId = pos < ids.length - 1 ? ids[pos + 1] : null;
    function setPager(btn, titleEl, noteId) {
      if (!btn) return;
      if (!noteId) {
        btn.hidden = true;
        btn.disabled = true;
        if (titleEl) titleEl.textContent = "";
        return;
      }
      btn.hidden = false;
      btn.disabled = false;
      var nd = notes[noteId][lang] || notes[noteId].tr;
      if (titleEl) titleEl.textContent = nd.title;
    }
    setPager(readerPrev, readerPrevTitle, prevId);
    setPager(readerNext, readerNextTitle, nextId);

    if (readerScroll && !keepScroll) readerScroll.scrollTop = 0;
    setReaderHash(id);
    requestAnimationFrame(updateReaderProgress);
  }

  function openReader(id, opener, opts) {
    var notes = window.MR_NOTES || {};
    if (!notes[id]) return;
    opts = opts || {};
    if (paletteDialog && paletteDialog.open) {
      skipPaletteRestore = true;
      closeDialogNow(paletteDialog);
    }
    if (consoleDialog && consoleDialog.open) {
      skipConsoleRestore = true;
      closeDialogNow(consoleDialog);
    }
    var wasOpen = readerDialog.open;
    if (!wasOpen) {
      if (!opts.fromHash) {
        var h = location.hash && location.hash.indexOf("#not-") !== 0 ? location.hash : "";
        hashBeforeReader = h;
      }
      readerOpener = opener || document.querySelector('[data-note="' + id + '"]') || null;
    }
    currentNote = id;
    renderNote(id);
    if (!wasOpen) {
      readerDialog.showModal();
      syncDialogs();
      var closeBtn = $(".reader__top [data-close-dialog]", readerDialog);
      if (closeBtn) closeBtn.focus();
    }
  }

  function stepReader(direction) {
    var ids = noteIds();
    var pos = ids.indexOf(currentNote);
    var next = ids[pos + direction];
    if (next) openReader(next, readerOpener);
  }

  function initReader() {
    if (!readerDialog) return;
    readerDialog.addEventListener("close", function () {
      syncDialogs();
      if (hashBeforeReader !== null) {
        try { history.replaceState(null, "", location.pathname + location.search + (hashBeforeReader || "")); } catch (e) {}
        hashBeforeReader = "";
      }
      currentNote = null;
      restoreFocus(readerOpener);
    });
    if (readerScroll) {
      readerScroll.addEventListener("scroll", function () {
        window.requestAnimationFrame(updateReaderProgress);
      }, { passive: true });
    }
    if (readerPrev) readerPrev.addEventListener("click", function () { stepReader(-1); });
    if (readerNext) readerNext.addEventListener("click", function () { stepReader(1); });
    if (readerCopy) {
      readerCopy.addEventListener("click", function () {
        if (!currentNote) return;
        var url = location.origin + location.pathname + "#not-" + currentNote;
        copyText(url).then(function (ok) {
          showToast(ok ? L(DYN.toast.linkCopied) : L(DYN.toast.linkFail));
        });
      });
    }
    document.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-note]") : null;
      if (!btn) return;
      var id = btn.getAttribute("data-note");
      if (id) {
        e.preventDefault();
        openReader(id, btn);
      }
    });
  }

  /* =========================================================
     MENU
     ========================================================= */
  function openMenu(opener) {
    if (!menuDialog) return;
    if (menuDialog.open) return;
    menuOpener = opener || menuTrigger;
    menuDialog.showModal();
    syncDialogs();
    if (menuTrigger) menuTrigger.setAttribute("aria-expanded", "true");
    var first = $(".menu-nav a", menuDialog);
    if (first) first.focus();
  }

  function initMenu() {
    if (!menuDialog) return;
    document.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-open-menu]") : null;
      if (btn) {
        openMenu(btn);
        return;
      }
      var link = e.target.closest ? e.target.closest("[data-menu-link]") : null;
      if (link && menuDialog.contains(link)) {
        e.preventDefault();
        var href = link.getAttribute("href") || "";
        var id = href.charAt(0) === "#" ? href.slice(1) : "";
        closeDialogNow(menuDialog);
        if (id) setTimeout(function () { goTo(id); }, 30);
      }
    });
    menuDialog.addEventListener("close", function () {
      syncDialogs();
      if (menuTrigger) menuTrigger.setAttribute("aria-expanded", "false");
      if (skipMenuRestore) {
        skipMenuRestore = false;
      } else {
        restoreFocus(menuOpener || menuTrigger);
      }
    });
  }

  function goTo(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var behavior = prefersReduced() ? "auto" : "smooth";
    try {
      el.scrollIntoView({ behavior: behavior, block: "start" });
    } catch (e) {
      el.scrollIntoView();
    }
    try { history.pushState(null, "", "#" + id); } catch (e) { location.hash = id; }
  }

  function scrollTop() {
    var behavior = prefersReduced() ? "auto" : "smooth";
    try { window.scrollTo({ top: 0, behavior: behavior }); } catch (e) { window.scrollTo(0, 0); }
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
  }

  /* =========================================================
     COMMAND PALETTE
     ========================================================= */
  var SECTION_ITEMS = [
    { id: "kimlik", no: "01", label: { tr: "Kimlik", en: "Identity" }, keywords: "kimlik identity hakkinda about dosya file ben kimim who" },
    { id: "yuzey", no: "02", label: { tr: "Yüzey", en: "Surface" }, keywords: "yuzey surface saldiri attack yuzeyi harita map dns edge api cloud osint pano panosu deck hud" },
    { id: "yontem", no: "03", label: { tr: "Yöntem", en: "Method" }, keywords: "yontem method hizmetler services nasil calisirim approach surec process arac kit toolbelt" },
    { id: "ayna", no: "04", label: { tr: "Ayna", en: "Mirror" }, keywords: "ayna mirror iz trace telemetry veri data tarayici browser gizlilik privacy" },
    { id: "sizinti", no: "05", label: { tr: "Sızıntı", en: "Leak" }, keywords: "sizinti leak sizinti tarayici scanner tarama scan lab gizli secret token" },
    { id: "kayitlar", no: "06", label: { tr: "Kayıtlar", en: "Notes" }, keywords: "kayitlar notes blog yazilar writing saha field notlar" },
    { id: "sinyal", no: "07", label: { tr: "Sinyal", en: "Signal" }, keywords: "sinyal signal iletisim contact email eposta mesaj message kanal channel sss faq" }
  ];

  function commandFor(query) {
    var key = query.trim().toLowerCase();
    if (!key) return null;
    var commands = DYN.palette.commands;
    if (Object.prototype.hasOwnProperty.call(commands, key)) {
      return { key: key, text: L(commands[key]) };
    }
    return null;
  }

  function buildPaletteItems(query) {
    var items = [];
    SECTION_ITEMS.forEach(function (s) {
      items.push({
        type: "section",
        id: s.id,
        no: s.no,
        group: "section",
        label: L(s.label),
        kind: L(DYN.palette.kinds.go),
        haystack: L(s.label) + " " + s.keywords
      });
    });
    var notes = window.MR_NOTES || {};
    Object.keys(notes).forEach(function (id, i) {
      var n = notes[id];
      var label = (n[lang] && n[lang].title) || n.tr.title;
      var other = (n.en && n.en.title) || "";
      items.push({
        type: "note",
        id: id,
        no: (i + 1 < 10 ? "0" : "") + (i + 1),
        group: "note",
        label: label,
        kind: L(DYN.palette.kinds.read),
        haystack: label + " " + other + " " + (n.tr.dek || "") + " " + (n.en.dek || "") + " " + (n.tr.cat || "") + " " + (n.en.cat || "") + " " + (n.tr.title || "") + " " + (n.en.title || "")
      });
    });
    var acts = DYN.palette.actions;
    items.push({
      type: "action", id: "action-lang", no: "A1", group: "action",
      label: L(acts.lang), kind: L(DYN.palette.kinds.run),
      haystack: L(acts.lang) + " dil language turkce english switch change"
    });
    items.push({
      type: "action", id: "action-trace", no: "A2", group: "action",
      label: L(acts.trace), kind: L(DYN.palette.kinds.run),
      haystack: L(acts.trace) + " iz trace yenile refresh ayna mirror"
    });
    items.push({
      type: "action", id: "action-leak", no: "A3", group: "action",
      label: L(acts.leak), kind: L(DYN.palette.kinds.run),
      haystack: L(acts.leak) + " sizinti leak tarayici scanner tarama scan lab"
    });
    items.push({
      type: "action", id: "action-console", no: "A4", group: "action",
      label: L(acts.console), kind: L(DYN.palette.kinds.run),
      haystack: L(acts.console) + " konsol console terminal saha field komut"
    });
    items.push({
      type: "action", id: "action-email", no: "A5", group: "action",
      label: L(acts.email), kind: L(DYN.palette.kinds.run),
      haystack: L(acts.email) + " eposta email adres address kopyala copy iletisim contact"
    });
    items.push({
      type: "action", id: "action-top", no: "A6", group: "action",
      label: L(acts.top), kind: L(DYN.palette.kinds.run),
      haystack: L(acts.top) + " basa don top yukari up"
    });

    var q = query.trim();
    if (!q) return items;
    var locale = lang === "tr" ? "tr-TR" : "en-US";
    var qq;
    try { qq = q.toLocaleLowerCase(locale); } catch (e) { qq = q.toLowerCase(); }
    return items.filter(function (item) {
      var h;
      try { h = item.haystack.toLocaleLowerCase(locale); } catch (e) { h = item.haystack.toLowerCase(); }
      return h.indexOf(qq) !== -1;
    });
  }

  function renderPalette() {
    if (!paletteInput || !paletteList) return;
    var query = paletteInput.value || "";
    var cmd = commandFor(query);
    paletteList.innerHTML = "";
    paletteEmpty.hidden = true;
    paletteResult.hidden = true;
    paletteState.active = 0;

    if (cmd) {
      paletteState.mode = "command";
      paletteState.items = [];
      paletteResult.textContent = cmd.text;
      paletteResult.hidden = false;
      paletteInput.setAttribute("aria-expanded", "false");
      paletteInput.removeAttribute("aria-activedescendant");
      if (paletteHint) paletteHint.textContent = L(DYN.palette.hintResult);
      return;
    }

    var items = buildPaletteItems(query);
    paletteState.items = items;
    if (!items.length) {
      paletteState.mode = "empty";
      paletteEmpty.textContent = L(DYN.palette.empty);
      paletteEmpty.hidden = false;
      paletteInput.setAttribute("aria-expanded", "false");
      paletteInput.removeAttribute("aria-activedescendant");
      if (paletteHint) paletteHint.textContent = L(DYN.palette.hintFilter);
      return;
    }

    paletteState.mode = "list";
    var frag = document.createDocumentFragment();
    var lastGroup = "";
    items.forEach(function (item, idx) {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        var gh = document.createElement("li");
        gh.className = "palette__group";
        gh.setAttribute("role", "presentation");
        gh.textContent = L(DYN.palette.groups[item.group]);
        frag.appendChild(gh);
      }
      var li = document.createElement("li");
      li.className = "palette__item";
      li.id = "palette-opt-" + idx;
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", "false");
      li.setAttribute("data-index", String(idx));
      var no = document.createElement("span");
      no.className = "palette__item-no";
      no.textContent = item.no;
      var lab = document.createElement("span");
      lab.className = "palette__item-label";
      lab.textContent = item.label;
      var kind = document.createElement("span");
      kind.className = "palette__item-kind";
      kind.textContent = item.kind;
      li.appendChild(no);
      li.appendChild(lab);
      li.appendChild(kind);
      frag.appendChild(li);
    });
    paletteList.appendChild(frag);
    paletteList.hidden = false;
    paletteInput.setAttribute("aria-expanded", "true");
    if (paletteHint) paletteHint.textContent = L(query ? DYN.palette.hintFilter : DYN.palette.hintIdle);
    setPaletteActive(0);
  }

  function paletteOptions() {
    return paletteList ? $$(".palette__item", paletteList) : [];
  }

  function setPaletteActive(index) {
    var opts = paletteOptions();
    if (!opts.length) return;
    index = clampNum(index, 0, opts.length - 1);
    paletteState.active = index;
    opts.forEach(function (opt, i) {
      opt.setAttribute("aria-selected", i === index ? "true" : "false");
    });
    var current = opts[index];
    paletteInput.setAttribute("aria-activedescendant", current.id);
    if (current.scrollIntoView) {
      try { current.scrollIntoView({ block: "nearest" }); } catch (e) {}
    }
  }

  function runPaletteItem(item) {
    if (!item) return;
    if (item.type === "section") {
      closeDialogNow(paletteDialog);
      setTimeout(function () { goTo(item.id); }, 30);
    } else if (item.type === "note") {
      skipPaletteRestore = true;
      closeDialogNow(paletteDialog);
      setTimeout(function () { openReader(item.id, paletteOpener); }, 20);
    } else if (item.type === "action") {
      if (item.id === "action-lang") {
        applyLang(lang === "tr" ? "en" : "tr");
        paletteInput.focus();
      } else if (item.id === "action-trace") {
        closeDialogNow(paletteDialog);
        setTimeout(function () {
          refreshTrace();
          goTo("ayna");
          announce(lang === "tr" ? "İz yenilendi." : "Trace refreshed.");
        }, 60);
      } else if (item.id === "action-email") {
        closeDialogNow(paletteDialog);
        copyText(SITE.email).then(function (ok) {
          showToast(ok ? L(DYN.toast.emailCopied) : L(DYN.toast.emailFail));
        });
      } else if (item.id === "action-leak") {
        closeDialogNow(paletteDialog);
        setTimeout(function () {
          goTo("sizinti");
          if (leakInput) setTimeout(function () {
            try { leakInput.focus({ preventScroll: true }); } catch (e) { leakInput.focus(); }
          }, 450);
        }, 40);
      } else if (item.id === "action-console") {
        skipPaletteRestore = true;
        var openerForConsole = paletteOpener;
        closeDialogNow(paletteDialog);
        setTimeout(function () { openConsole(openerForConsole); }, 30);
      } else if (item.id === "action-top") {
        closeDialogNow(paletteDialog);
        setTimeout(scrollTop, 30);
      }
    }
  }

  function openPalette(opener) {
    if (!paletteDialog || paletteDialog.open) return;
    var op = opener || document.activeElement;
    if (op && op.closest && op.closest("#menuDialog")) op = menuTrigger;
    if (!op || op === document.body || op === document.documentElement || !isUsable(op)) {
      op = visiblePaletteTrigger();
    }
    paletteOpener = op;
    if (menuDialog && menuDialog.open) {
      skipMenuRestore = true;
      closeDialogNow(menuDialog);
    }
    paletteInput.value = "";
    paletteDialog.showModal();
    syncDialogs();
    renderPalette();
    paletteList.scrollTop = 0;
    paletteInput.focus();
  }

  function initPalette() {
    if (!paletteDialog || !paletteInput) return;

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest ? e.target.closest("[data-open-palette]") : null;
      if (trigger) {
        e.preventDefault();
        openPalette(trigger);
      }
    });

    paletteInput.addEventListener("input", function () {
      renderPalette();
    });

    paletteInput.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (paletteState.mode !== "list") return;
        e.preventDefault();
        var len = paletteOptions().length;
        if (!len) return;
        var dir = e.key === "ArrowDown" ? 1 : -1;
        setPaletteActive((paletteState.active + dir + len) % len);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (paletteState.mode === "command") {
          closeDialogNow(paletteDialog);
        } else if (paletteState.mode === "list") {
          runPaletteItem(paletteState.items[paletteState.active]);
        }
      }
    });

    paletteList.addEventListener("mousemove", function (e) {
      var li = e.target.closest ? e.target.closest(".palette__item") : null;
      if (!li) return;
      var idx = parseInt(li.getAttribute("data-index"), 10);
      if (!isNaN(idx) && idx !== paletteState.active) setPaletteActive(idx);
    });

    paletteList.addEventListener("click", function (e) {
      var li = e.target.closest ? e.target.closest(".palette__item") : null;
      if (!li) return;
      var idx = parseInt(li.getAttribute("data-index"), 10);
      if (!isNaN(idx)) runPaletteItem(paletteState.items[idx]);
    });

    paletteDialog.addEventListener("close", function () {
      syncDialogs();
      if (skipPaletteRestore) {
        skipPaletteRestore = false;
      } else {
        restoreFocus(paletteOpener);
      }
    });

    document.addEventListener("keydown", function (e) {
      var key = e.key ? e.key.toLowerCase() : "";
      if ((e.metaKey || e.ctrlKey) && key === "k") {
        if (readerDialog && readerDialog.open) return;
        if (menuDialog && menuDialog.open) return;
        e.preventDefault();
        if (paletteDialog.open) {
          closeDialogNow(paletteDialog);
        } else {
          openPalette(document.activeElement);
        }
      }
    });
  }

  /* =========================================================
     CONTACT / SIGNAL DRAFT
     ========================================================= */
  function updateCharCount() {
    if (!messageField || !charCount) return;
    charCount.textContent = messageField.value.length + " / 1200";
  }

  function clearFormStatus() {
    if (formStatusTimer) {
      clearTimeout(formStatusTimer);
      formStatusTimer = null;
    }
    if (!formStatus) return;
    formStatus.textContent = "";
    formStatus.removeAttribute("data-state");
  }

  function setFormStatus(key, state) {
    if (!formStatus) return;
    if (formStatusTimer) {
      clearTimeout(formStatusTimer);
      formStatusTimer = null;
    }
    if (!key) {
      formStatus.textContent = "";
      formStatus.removeAttribute("data-state");
      return;
    }
    formStatus.textContent = L(DYN.form[key] || { tr: key, en: key });
    formStatus.setAttribute("data-state", state || "");
    if (state === "ok") {
      formStatusTimer = setTimeout(function () {
        formStatus.textContent = "";
        formStatus.removeAttribute("data-state");
        formStatusTimer = null;
      }, 7000);
    }
  }

  function clearInvalid(el) {
    if (!el) return;
    el.removeAttribute("aria-invalid");
    var f = el.closest ? el.closest(".field") : null;
    if (f) f.classList.remove("is-invalid");
  }

  function markInvalid(el) {
    if (!el) return;
    el.setAttribute("aria-invalid", "true");
    var f = el.closest ? el.closest(".field") : null;
    if (f) f.classList.add("is-invalid");
  }

  function validateDraft() {
    if (!form) return null;
    clearInvalid(messageField);
    clearInvalid(replyField);
    var msg = messageField.value.trim();
    if (!msg) {
      markInvalid(messageField);
      setFormStatus("empty", "error");
      messageField.focus();
      return null;
    }
    var reply = replyField.value.trim();
    if (reply && replyField.checkValidity && !replyField.checkValidity()) {
      markInvalid(replyField);
      setFormStatus("badEmail", "error");
      replyField.focus();
      return null;
    }
    return {
      name: fromField ? fromField.value.trim() : "",
      reply: reply,
      body: msg
    };
  }

  function buildDraft(data) {
    var unset = L(DYN.form.fromUnset);
    var lines = [];
    lines.push((lang === "tr" ? "Kimden: " : "From: ") + (data.name || unset));
    lines.push((lang === "tr" ? "Dönüş: " : "Reply to: ") + (data.reply || unset));
    var topics = $$('input[name="topic"]:checked').map(function (cb) {
      var pair = DYN.form.topics[cb.value];
      return pair ? L(pair) : "";
    }).filter(Boolean);
    if (topics.length) lines.push(L(DYN.form.topicLine) + ": " + topics.join(", "));
    lines.push("");
    lines.push(data.body);
    lines.push("");
    lines.push(L(DYN.form.copyFooter));
    return lines.join("\n");
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var prev = document.activeElement;
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (prev && prev.focus) {
        try { prev.focus({ preventScroll: true }); } catch (e2) { prev.focus(); }
      }
      return !!ok;
    } catch (e) {
      return false;
    }
  }

  function showToast(text) {
    if (!text) return;
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = text;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
      toastTimer = null;
    }, 3000);
  }

  function initForm() {
    if (!form) return;
    [messageField, fromField, replyField].forEach(function (el) {
      if (!el) return;
      el.addEventListener("input", function () {
        clearInvalid(el);
        updateCharCount();
        if (formStatus && formStatus.getAttribute("data-state") === "error") {
          setFormStatus(null);
        }
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = validateDraft();
      if (!data) return;
      copyText(buildDraft(data)).then(function (ok) {
        setFormStatus(ok ? "copied" : "copyFail", ok ? "ok" : "error");
        if (ok) announce(L(DYN.form.copied));
      });
    });
    var mailBtn = $("#mailtoBtn");
    if (mailBtn) {
      mailBtn.addEventListener("click", function () {
        var data = validateDraft();
        if (!data) return;
        var subject = L(DYN.form.subject);
        var body = buildDraft(data);
        setFormStatus("mailOpening", "ok");
        var href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        window.location.href = href;
      });
    }
    if (messageField) {
      messageField.addEventListener("keydown", function (e) {
        if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
          e.preventDefault();
          if (form.requestSubmit) form.requestSubmit();
          else if (form.dispatchEvent) form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
        }
      });
    }
    updateCharCount();
  }

  /* =========================================================
     EMAIL + CMD KEY LABELS
     ========================================================= */
  function setEmail() {
    $$("[data-email]").forEach(function (el) {
      el.textContent = SITE.email;
      if (el.tagName === "A") el.setAttribute("href", "mailto:" + SITE.email);
    });
  }

  function detectCmdKey() {
    $$("[data-cmd-key]").forEach(function (el) {
      el.textContent = isMac ? "⌘K" : "Ctrl K";
    });
  }

  /* =========================================================
     INIT
     ========================================================= */
  function init() {
    closeButtonsInit();

    setEmail();
    detectCmdKey();

    initHeader();
    initReveal();
    initEye();
    initTilt();
    initRedactions();
    initAccordion();
    initMirror();
    initSurface();
    initKit();
    initLeak();
    initConsole();
    initReader();
    initMenu();
    initPalette();
    initForm();
    initLanguage();

    applyLang(lang, true);
    updateClock();
    setInterval(updateClock, 1000);

    /* Backdrop click closes; Esc is native. */
    syncDialogs();

    /* Shareable note links: /#not-<id> opens the reader. */
    function openNoteFromHash(delay) {
      try {
        var m = /^#not-(.+)$/.exec(location.hash || "");
        if (!m) return;
        var linkedNote = decodeURIComponent(m[1]);
        if (window.MR_NOTES && window.MR_NOTES[linkedNote]) {
          setTimeout(function () { openReader(linkedNote, null, { fromHash: true }); }, delay || 30);
        }
      } catch (e) {}
    }
    openNoteFromHash(120);
    window.addEventListener("hashchange", function () { openNoteFromHash(30); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

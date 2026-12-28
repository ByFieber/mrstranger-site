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
        tr: "MrStranger — Bağımsız güvenlik araştırmacısı",
        en: "MrStranger — Independent security researcher"
      },
      description: {
        tr: "MrStranger: izinli sızma testleri, açık kaynak istihbaratı ve savunma. Her iz bir sorudur. Çerez yok, izleyici yok.",
        en: "MrStranger: authorized penetration testing, open-source intelligence and defense. Every trace is a question. No cookies, no trackers."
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
      copyFooter: { tr: "— mrstranger.site üzerinden", en: "— via mrstranger.site" }
    },
    toast: {
      emailCopied: { tr: "E-posta adresi kopyalandı.", en: "E-mail address copied." },
      emailFail: { tr: "Kopyalanamadı. Adres: " + SITE.email, en: "Couldn’t copy. Address: " + SITE.email }
    },
    reader: {
      prefix: { tr: "KAYIT", en: "NOTE" }
    }
  };

  function L(pair) { return pair ? (pair[lang] || pair.tr) : ""; }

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
  var allDialogs = [menuDialog, paletteDialog, readerDialog].filter(Boolean);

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

    if (paletteDialog && paletteDialog.open) {
      renderPalette();
    }
    if (readerDialog && readerDialog.open && currentNote) {
      renderNote(currentNote);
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
    function paint() {
      ticking = false;
      var top = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (header) header.classList.toggle("is-stuck", top > 24);
      if (scrollProgress) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var p = max > 0 ? Math.min(1, Math.max(0, top / max)) : 0;
        scrollProgress.style.transform = "scaleX(" + p.toFixed(4) + ")";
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

    var sections = $$("main section[id]:not(#ana)");
    var links = $$(".nav__link[data-nav]");
    if ("IntersectionObserver" in window && sections.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute("id");
          links.forEach(function (a) {
            if (a.getAttribute("data-nav") === id) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-38% 0px -55% 0px", threshold: 0 });
      sections.forEach(function (s) { io.observe(s); });
    }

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
      ctx.strokeStyle = index ? "#d63a12" : "#11110e";
      ctx.lineWidth = index ? 2.6 : 1.95;
      ctx.stroke();
    }

    /* faint survey crosshair, drawn under the ink layer */
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.strokeStyle = "#11110e";
    ctx.lineWidth = 1.3;
    ctx.setLineDash([2, 9]);
    ctx.beginPath();
    ctx.moveTo(px(0), py(-1.02)); ctx.lineTo(px(0), py(1.02));
    ctx.moveTo(px(-1.02), py(0)); ctx.lineTo(px(1.02), py(0));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#d63a12";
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
     NOTE READER
     ========================================================= */
  function renderNote(id) {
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
  }

  function openReader(id, opener) {
    var notes = window.MR_NOTES || {};
    if (!notes[id]) return;
    if (paletteDialog && paletteDialog.open) {
      skipPaletteRestore = true;
      closeDialogNow(paletteDialog);
    }
    readerOpener = opener || document.activeElement;
    currentNote = id;
    renderNote(id);
    if (!readerDialog.open) {
      readerDialog.showModal();
      syncDialogs();
    }
    var closeBtn = $(".reader__top [data-close-dialog]", readerDialog);
    if (closeBtn) closeBtn.focus();
  }

  function initReader() {
    if (!readerDialog) return;
    readerDialog.addEventListener("close", function () {
      syncDialogs();
      currentNote = null;
      restoreFocus(readerOpener);
    });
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
    { id: "yontem", no: "02", label: { tr: "Yöntem", en: "Method" }, keywords: "yontem method hizmetler services nasil calisirim approach surec process" },
    { id: "ayna", no: "03", label: { tr: "Ayna", en: "Mirror" }, keywords: "ayna mirror iz trace telemetry veri data tarayici browser gizlilik privacy" },
    { id: "kayitlar", no: "04", label: { tr: "Kayıtlar", en: "Notes" }, keywords: "kayitlar notes blog yazilar writing saha field notlar" },
    { id: "sinyal", no: "05", label: { tr: "Sinyal", en: "Signal" }, keywords: "sinyal signal iletisim contact email eposta mesaj message kanal channel" }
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
      type: "action", id: "action-email", no: "A3", group: "action",
      label: L(acts.email), kind: L(DYN.palette.kinds.run),
      haystack: L(acts.email) + " eposta email adres address kopyala copy iletisim contact"
    });
    items.push({
      type: "action", id: "action-top", no: "A4", group: "action",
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

  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

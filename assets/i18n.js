(function () {
  var KEY = "genisyslab_lang";
  var doc = document.documentElement;

  var T = {
    es: {
      "title.home": "Genisys Lab",
      "title.privacy": "Política de privacidad — Genisys Lab",
      "title.terms": "Términos de uso — Genisys Lab",
      "title.qr-privacy": "Privacidad — Lector QR y Códigos de Barras 2027 — Genisys Lab",
      "title.qr-terms": "Términos — Lector QR y Códigos de Barras 2027 — Genisys Lab",
      "meta.home": "Genisys Lab: apps y herramientas de escaneo. Hunterscan y Lector QR y Códigos de Barras 2027.",
      "meta.privacy": "Política de privacidad de Genisys Lab: sitio web, Hunterscan y Lector QR y Códigos de Barras 2027.",
      "meta.terms": "Términos de uso del sitio web de Genisys Lab y relación con los términos de cada app.",
      "meta.qr-privacy": "Política de privacidad de Lector QR y Códigos de Barras 2027 (Genisys Lab): app local, cámara e historial en tu dispositivo, sin cuenta.",
      "meta.qr-terms": "Términos de uso de Lector QR y Códigos de Barras 2027 (Genisys Lab).",
      "hero.scroll": "Ir a productos",
      "nav.home": "Inicio",
      "nav.privacy": "Privacidad",
      "nav.terms": "Términos",
      "nav.holding": "Genisys Lab",
      "lang.label": "Idioma",
      "products.eyebrow": "Productos",
      "products.h2": "Lo que construimos",
      "hunter.desc": "Identifica el país de registro GS1 de un código de barras. Escaneo offline, sin cuenta.",
      "hunter.link": "hunterscanapp.com",
      "qr.desc": "Escanea y genera códigos QR y de barras en tu dispositivo, con historial local.",
      "qr.status": "Próximamente",
      "qr.privacy": "Privacidad",
      "qr.terms": "Términos",
      "contact.eyebrow": "Contacto",
      "contact.h2": "Hablemos",
      "contact.p": "Soporte, privacidad y consultas generales:",
      "footer.rights": "© 2026 Genisys Lab",
      "legal.h1.privacy": "Política de privacidad",
      "legal.h1.terms": "Términos de uso",
      "legal.h1.qr-privacy": "Política de privacidad — Lector QR y Códigos de Barras 2027",
      "legal.h1.qr-terms": "Términos de uso — Lector QR y Códigos de Barras 2027",
      "legal.updated": "Última actualización: 17 de diciembre de 2026",
      "legal.back": "Volver al inicio"
    },
    en: {
      "title.home": "Genisys Lab",
      "title.privacy": "Privacy policy — Genisys Lab",
      "title.terms": "Terms of use — Genisys Lab",
      "title.qr-privacy": "Privacy — QR & Barcode Scanner 2027 — Genisys Lab",
      "title.qr-terms": "Terms — QR & Barcode Scanner 2027 — Genisys Lab",
      "meta.home": "Genisys Lab: scanning apps and tools. Hunterscan and Lector QR y Códigos de Barras 2027.",
      "meta.privacy": "Genisys Lab privacy policy: website, Hunterscan and Lector QR y Códigos de Barras 2027.",
      "meta.terms": "Terms of use for the Genisys Lab website and how they relate to each app's terms.",
      "meta.qr-privacy": "Privacy policy of QR & Barcode Scanner 2027 (Genisys Lab): local app, camera and history on your device, no account.",
      "meta.qr-terms": "Terms of use of QR & Barcode Scanner 2027 (Genisys Lab).",
      "hero.scroll": "Go to products",
      "nav.home": "Home",
      "nav.privacy": "Privacy",
      "nav.terms": "Terms",
      "nav.holding": "Genisys Lab",
      "lang.label": "Language",
      "products.eyebrow": "Products",
      "products.h2": "What we build",
      "hunter.desc": "Identifies the GS1 registration country of a barcode. Offline scanning, no account.",
      "hunter.link": "hunterscanapp.com",
      "qr.desc": "Scan and create QR and barcodes on your device, with local history.",
      "qr.status": "Coming soon",
      "qr.privacy": "Privacy",
      "qr.terms": "Terms",
      "contact.eyebrow": "Contact",
      "contact.h2": "Get in touch",
      "contact.p": "Support, privacy and general enquiries:",
      "footer.rights": "© 2026 Genisys Lab",
      "legal.h1.privacy": "Privacy policy",
      "legal.h1.terms": "Terms of use",
      "legal.h1.qr-privacy": "Privacy policy — QR & Barcode Scanner 2027",
      "legal.h1.qr-terms": "Terms of use — QR & Barcode Scanner 2027",
      "legal.updated": "Last updated: 17 December 2026",
      "legal.back": "Back to home"
    }
  };

  function current() {
    var l = doc.getAttribute("data-lang");
    return l === "en" ? "en" : "es";
  }

  function apply(lang) {
    var dict = T[lang];
    doc.lang = lang;
    doc.setAttribute("data-lang", lang);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, k)) nodes[i].textContent = dict[k];
    }

    var labels = document.querySelectorAll("[data-i18n-label]");
    for (var j = 0; j < labels.length; j++) {
      var lk = labels[j].getAttribute("data-i18n-label");
      if (Object.prototype.hasOwnProperty.call(dict, lk)) labels[j].setAttribute("aria-label", dict[lk]);
    }

    var page = doc.getAttribute("data-page") || "home";
    document.title = dict["title." + page] || document.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && dict["meta." + page]) meta.setAttribute("content", dict["meta." + page]);

    var btns = document.querySelectorAll(".lang-switch button");
    for (var b = 0; b < btns.length; b++) {
      var on = btns[b].getAttribute("data-set-lang") === lang;
      btns[b].classList.toggle("is-active", on);
      btns[b].setAttribute("aria-pressed", on ? "true" : "false");
    }
    doc.classList.add("i18n-ready");
  }

  document.addEventListener("click", function (ev) {
    var t = ev.target;
    var btn = t && t.closest ? t.closest("[data-set-lang]") : null;
    if (!btn) return;
    var lang = btn.getAttribute("data-set-lang");
    if (lang !== "es" && lang !== "en") return;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(lang);
  });

  apply(current());
})();

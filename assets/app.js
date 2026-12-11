/* Abdelrahman Khamis / BurnMyWallet - personal page
 *
 * CONTACT: only grounded details are filled in. Add email, WhatsApp or LinkedIn
 * here when he decides to publish them; empty fields are not rendered.
 */
var CONTACT = {
  github: "https://github.com/burnmywallet",
  email: "ujarangel@gmail.com",
  whatsapp: "201286187173",
  whatsappDisplay: "+20 128 618 7173",
  linkedin: ""
};

(function () {
  "use strict";

  var LABELS = {
    ar: { github: "جيت هب", email: "إيميل", whatsapp: "واتساب", linkedin: "لينكد إن" },
    en: { github: "GitHub", email: "Email", whatsapp: "WhatsApp", linkedin: "LinkedIn" }
  };

  var lang = "ar";

  function setLang(next) {
    lang = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.getElementById("lang-toggle").textContent = next === "ar" ? "EN" : "عربي";
    try { localStorage.setItem("bk-lang", next); } catch (e) {}
    renderContact();
  }

  function renderContact() {
    var host = document.getElementById("contact-cards");
    host.textContent = "";
    var L = LABELS[lang];

    var entries = [];
    if (CONTACT.github) entries.push({ label: L.github, value: CONTACT.github.replace(/^https?:\/\//, ""), href: CONTACT.github });
    if (CONTACT.email) entries.push({ label: L.email, value: CONTACT.email, href: "mailto:" + CONTACT.email });
    if (CONTACT.whatsapp) entries.push({ label: L.whatsapp, value: CONTACT.whatsappDisplay || CONTACT.whatsapp, href: "https://wa.me/" + CONTACT.whatsapp.replace(/\D/g, "") });
    if (CONTACT.linkedin) entries.push({ label: L.linkedin, value: CONTACT.linkedin.replace(/^https?:\/\//, ""), href: CONTACT.linkedin });

    entries.forEach(function (item) {
      var a = document.createElement("a");
      a.className = "contact-card";
      a.href = item.href;
      if (/^https?:/.test(item.href)) { a.target = "_blank"; a.rel = "noopener"; }
      var label = document.createElement("span");
      label.className = "label";
      label.textContent = item.label;
      var value = document.createElement("span");
      value.className = "value";
      value.textContent = item.value;
      a.appendChild(label);
      a.appendChild(value);
      host.appendChild(a);
    });
  }

  function renderLangs() {
    var bars = document.querySelectorAll(".langs");
    for (var i = 0; i < bars.length; i++) {
      var bar = bars[i];
      var spec = (bar.getAttribute("data-langs") || "").split(",");
      spec.forEach(function (part, idx) {
        var bits = part.split(":");
        if (bits.length !== 2) return;
        var seg = document.createElement("span");
        seg.className = "l" + (idx % 5);
        seg.style.width = bits[1] + "%";
        seg.title = bits[0] + " " + bits[1] + "%";
        bar.appendChild(seg);
      });
    }
  }

  function boot() {
    document.getElementById("year").textContent = String(new Date().getFullYear());

    var saved = "ar";
    try { saved = localStorage.getItem("bk-lang") || "ar"; } catch (e) {}
    if (saved !== "en") saved = "ar";

    document.getElementById("lang-toggle").addEventListener("click", function () {
      setLang(lang === "ar" ? "en" : "ar");
    });

    renderLangs();
    setLang(saved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

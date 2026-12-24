// Anh Hàng Xóm Studio — language toggle + data-driven product rendering.
// Products come from assets/products.js (window.AHX_PRODUCTS): adding a product
// there updates the hero shelf and the product grid with no HTML edits.
// No network calls. Language choice is kept in localStorage only.
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  var CATEGORIES = [
    { id: "extension", vi: "Tiện ích trình duyệt", en: "Browser extension",
      icon: '<path d="M9 3v4M15 3v4M6 7h12v4a6 6 0 0 1-12 0z"/><path d="M12 17v4"/>' },
    { id: "app", vi: "Ứng dụng", en: "App",
      icon: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>' },
    { id: "game", vi: "Game", en: "Game",
      icon: '<path d="M7 8h10a5 5 0 0 1 5 5c0 2.8-2.2 5-5 5-1.2 0-2.3-.4-3.2-1.2H10.2C9.3 17.6 8.2 18 7 18a5 5 0 0 1-5-5 5 5 0 0 1 5-5z"/><path d="M7.5 11v4M5.5 13h4"/><circle cx="15.5" cy="11.5" r=".6" fill="currentColor"/><circle cx="18" cy="14" r=".6" fill="currentColor"/>' },
    { id: "web", vi: "Công cụ web", en: "Web tool",
      icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.6 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.6-4-9s1.3-6.4 4-9z"/>' }
  ];
  var STR = {
    vi: { privacy: "Chính sách quyền riêng tư", support: "Hỗ trợ / Báo lỗi",
          shelfTitle: "Kệ sản phẩm", shelfNote: "Mỗi sản phẩm một thẻ, một trang quyền riêng tư riêng.",
          soon: "Sắp có", demoOn: "Đang bật", demoOff: "Đang tắt",
          demoLabel: "Giữ tiếng khi chuyển tab",
          demoStatusOn: "Chuyển tab khác — tiếng vẫn phát ở nền.",
          demoStatusOff: "Chuyển tab khác — tiếng bị dừng ngay.",
          growTitle: "Kệ này sẽ dài thêm",
          growBody: "Sản phẩm mới của studio sẽ xuất hiện ngay tại đây, kèm trang quyền riêng tư riêng và cùng một nơi hỗ trợ." },
    en: { privacy: "Privacy Policy", support: "Support / Report a bug",
          shelfTitle: "Product shelf", shelfNote: "One card and one privacy policy per product.",
          soon: "Coming soon", demoOn: "On", demoOff: "Off",
          demoLabel: "Keep audio when switching tabs",
          demoStatusOn: "Switch tabs — audio keeps playing in the background.",
          demoStatusOff: "Switch tabs — audio stops right away.",
          growTitle: "This shelf will grow",
          growBody: "New studio products will appear right here, each with its own privacy policy and the same support home." }
  };
  var SUPPORT_URL = "https://github.com/cuupham/anh-hang-xom-studio/issues";

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function catOf(id) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i];
    return CATEGORIES[0];
  }
  function svg(paths, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + "</svg>";
  }

  function renderShelf(lang) {
    var host = document.getElementById("hero-shelf");
    if (!host) return;
    var products = window.AHX_PRODUCTS || [];
    var present = {};
    products.forEach(function (p) { present[p.category] = true; });
    var tiles = products.map(function (p) {
      return '<a class="tile" href="#san-pham">' +
        '<img src="' + esc(p.icon) + '" alt="" width="46" height="46">' +
        "<span><strong>" + esc(p.name) + "</strong><small>" + esc(catOf(p.category)[lang]) + "</small></span></a>";
    });
    CATEGORIES.forEach(function (c) {
      if (present[c.id]) return;
      tiles.push('<div class="tile tile-soon">' + svg(c.icon, "tile-icon") +
        "<span><strong>" + esc(c[lang]) + "</strong><small>" + esc(STR[lang].soon) + "</small></span></div>");
    });
    host.innerHTML =
      '<div class="shelf-head"><strong>' + esc(STR[lang].shelfTitle) + "</strong>" +
      "<span>" + esc(STR[lang].shelfNote) + "</span></div>" +
      '<div class="shelf-grid">' + tiles.join("") + "</div>";
  }

  function demoHtml(lang) {
    return '<div class="card-demo" data-on="true">' +
      '<div class="card-demo-text"><strong>' + esc(STR[lang].demoLabel) + "</strong>" +
      '<span class="demo-state">' + esc(STR[lang].demoOn) + "</span>" +
      '<span class="demo-status">' + esc(STR[lang].demoStatusOn) + "</span></div>" +
      '<button type="button" class="switch" role="switch" aria-checked="true" aria-label="' +
      esc(STR[lang].demoLabel) + '"></button></div>';
  }

  function renderProducts(lang) {
    var host = document.getElementById("product-grid");
    if (!host) return;
    var products = window.AHX_PRODUCTS || [];
    host.innerHTML = products.map(function (p) {
      var feats = (p.feats && p.feats[lang] ? p.feats[lang] : []).map(function (f) {
        return "<li>" + svg('<path d="m5 13 4 4L19 7"/>') + "<span>" + esc(f) + "</span></li>";
      }).join("");
      var store = p.store && p.store.url
        ? '<a class="btn btn-primary" href="' + esc(p.store.url) + '">' + esc(p.store[lang] || p.store.vi) + "</a>"
        : "";
      return '<article class="pcard">' +
        '<div class="pcard-head"><img src="' + esc(p.icon) + '" alt="" width="64" height="64">' +
        '<div><span class="badge badge-soft">' + esc(catOf(p.category)[lang]) + "</span>" +
        "<h3>" + esc(p.name) + "</h3></div></div>" +
        '<p class="pcard-desc">' + esc(p.desc[lang]) + "</p>" +
        (feats ? '<ul class="pcard-feats">' + feats + "</ul>" : "") +
        (p.demo === "switch" ? demoHtml(lang) : "") +
        '<div class="pcard-cta">' + store +
        '<a class="btn ' + (store ? "btn-ghost" : "btn-primary") + '" href="' + esc(p.slug) + '/privacy/">' +
        svg('<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>') + esc(STR[lang].privacy) + "</a>" +
        '<a class="btn btn-ghost" href="' + SUPPORT_URL + '">' + esc(STR[lang].support) + "</a>" +
        "</div></article>";
    }).join("") +
      '<div class="pcard pcard-grow"><h3>' + esc(STR[lang].growTitle) + "</h3><p>" +
      esc(STR[lang].growBody) + "</p></div>";
    host.querySelectorAll(".card-demo .switch").forEach(function (sw) {
      sw.addEventListener("click", function () {
        var box = sw.closest(".card-demo");
        var on = box.dataset.on !== "true";
        box.dataset.on = String(on);
        sw.setAttribute("aria-checked", String(on));
        box.querySelector(".demo-state").textContent = on ? STR[lang].demoOn : STR[lang].demoOff;
        box.querySelector(".demo-status").textContent = on ? STR[lang].demoStatusOn : STR[lang].demoStatusOff;
      });
    });
  }

  function setLang(lang, save) {
    root.dataset.lang = lang;
    root.lang = lang;
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    var titled = document.querySelector("[data-title-vi]");
    if (titled) document.title = lang === "vi" ? titled.dataset.titleVi : titled.dataset.titleEn;
    renderShelf(lang);
    renderProducts(lang);
    if (save) {
      try { localStorage.setItem("ahx-lang", lang); } catch (e) { /* private mode */ }
    }
  }

  var saved = null;
  try { saved = localStorage.getItem("ahx-lang"); } catch (e) { /* ignore */ }
  document.querySelectorAll(".lang-toggle button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang, true); });
  });
  setLang(saved === "en" || saved === "vi" ? saved : "vi", false);

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();

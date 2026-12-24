/* Anh Hàng Xóm Studio — ngôn ngữ + render trang sản phẩm. Viết mới. */
(function () {
  "use strict";
  var KEY = "ahx-lang";
  function savedLang() {
    try { return localStorage.getItem(KEY) === "en" ? "en" : "vi"; } catch (e) { return "vi"; }
  }
  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-vi]").forEach(function (el) {
      var v = el.getAttribute(lang === "en" ? "data-en" : "data-vi");
      if (v !== null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-tip-vi]").forEach(function (el) {
      el.setAttribute("data-tip", el.getAttribute(lang === "en" ? "data-tip-en" : "data-tip-vi"));
    });
    document.querySelectorAll("[data-aria-vi]").forEach(function (el) {
      el.setAttribute("aria-label", el.getAttribute(lang === "en" ? "data-aria-en" : "data-aria-vi"));
    });
    document.querySelectorAll("[data-alt-vi]").forEach(function (el) {
      el.setAttribute("alt", el.getAttribute(lang === "en" ? "data-alt-en" : "data-alt-vi"));
    });
    var t = document.body.getAttribute(lang === "en" ? "data-title-en" : "data-title-vi");
    if (t) document.title = t;
    var cur = document.getElementById("lang-current");
    if (cur) cur.textContent = lang === "en" ? "English" : "Tiếng Việt";
    document.querySelectorAll(".lang-menu li").forEach(function (li) {
      li.setAttribute("aria-selected", li.getAttribute("data-lang") === lang ? "true" : "false");
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  // Render trang sản phẩm từ dữ liệu một nguồn theo slug.
  var host = document.querySelector("[data-product]");
  if (host && window.AHX_PRODUCTS) {
    var slug = host.getAttribute("data-product");
    var base = host.getAttribute("data-base") || "../";
    var p = null;
    window.AHX_PRODUCTS.forEach(function (x) { if (x.slug === slug) p = x; });
    if (p) {
      var esc = function (s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
      var bi = function (o) { return 'data-vi="' + esc(o.vi) + '" data-en="' + esc(o.en) + '"'; };
      var specs = p.specs.map(function (s) {
        return "<div><span " + bi(s.label) + ">" + esc(s.label.vi) + "</span><b " + bi(s.value) + ">" + esc(s.value.vi) + "</b></div>";
      }).join("");
      var steps = p.steps.map(function (s, i) {
        return '<div class="step"><i>0' + (i + 1) + '</i><h3 ' + bi(s.title) + ">" + esc(s.title.vi) +
          "</h3><p " + bi(s.body) + ">" + esc(s.body.vi) + "</p></div>";
      }).join("");
      host.innerHTML =
        '<section class="p-hero"><div>' +
        '<span class="picon"><img src="' + base + p.icon + '" alt="' + esc(p.name) + '"></span>' +
        "<h1>" + esc(p.name) + "</h1>" +
        '<p class="lede" ' + bi(p.lede) + ">" + esc(p.lede.vi) + "</p>" +
        '<div class="p-cta">' +
        '<a class="btn btn-ink" href="' + p.install + '" target="_blank" rel="noopener"><span data-vi="Cài đặt trên Edge Add-ons" data-en="Install from Edge Add-ons">Cài đặt trên Edge Add-ons</span></a>' +
        '<a class="btn btn-line" href="privacy/"><span data-vi="Quyền riêng tư" data-en="Privacy">Quyền riêng tư</span></a>' +
        '<a class="btn btn-line" href="' + p.report + '" target="_blank" rel="noopener"><span data-vi="Báo lỗi" data-en="Report a bug">Báo lỗi</span></a>' +
        "</div></div>" +
        '<div class="p-shot"><img class="' + p.shotClass + '" src="' + base + p.shot + '" data-alt-vi="Giao diện ' +
        esc(p.name) + '" data-alt-en="' + esc(p.name) + ' interface" alt="Giao diện ' + esc(p.name) + '"></div></section>' +
        '<section class="spec">' + specs + "</section>" +
        '<section class="how"><h2 ' + bi(p.howTitle) + ">" + esc(p.howTitle.vi) + '</h2><div class="steps">' + steps + "</div>" +
        '<p class="scope"><b data-vi="Phạm vi:" data-en="Scope:">Phạm vi:</b> <span ' + bi(p.scope) + ">" + esc(p.scope.vi) + "</span></p></section>";
    }
  }
  var btn = document.getElementById("lang-btn");
  var menu = document.getElementById("lang-menu");
  if (btn && menu) {
    var items = Array.prototype.slice.call(menu.querySelectorAll("li"));
    var close = function () { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); };
    var open = function () {
      menu.hidden = false; btn.setAttribute("aria-expanded", "true");
      var sel = menu.querySelector('[aria-selected="true"]') || items[0];
      sel.focus();
    };
    btn.addEventListener("click", function () { menu.hidden ? open() : close(); });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
    });
    items.forEach(function (li, i) {
      li.addEventListener("click", function () { applyLang(li.getAttribute("data-lang")); close(); btn.focus(); });
      li.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); li.click(); }
        else if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
        else if (e.key === "Escape") { close(); btn.focus(); }
        else if (e.key === "Tab") { close(); }
      });
    });
    document.addEventListener("click", function (e) {
      if (!menu.hidden && !e.target.closest(".lang")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { close(); btn.focus(); }
    });
  }
  applyLang(savedLang());
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

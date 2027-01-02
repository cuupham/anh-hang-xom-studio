/* Anh Hàng Xóm Studio — Ngôn ngữ (VI/EN), lọc thể loại sản phẩm & lightbox ảnh. */
(function () {
  "use strict";
  var KEY = "ahx-lang";
  var currentLang = "vi";
  var activeCategory = "all";

  function queryParam(name) {
    try {
      return new URLSearchParams(window.location.search).get(name);
    } catch (e) {
      return null;
    }
  }

  function resolveLang() {
    var q = queryParam("lang");
    if (q === "en" || q === "vi") return q;
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === "en" || saved === "vi") return saved;
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "vi";
    return /^vi\b/i.test(nav) ? "vi" : "en";
  }

  function updateCatalogView() {
    var cards = document.querySelectorAll(".catalog-grid .pcard");
    if (!cards.length) return;

    var shown = 0;
    cards.forEach(function (card) {
      var cat = card.getAttribute("data-category");
      var match = activeCategory === "all" || cat === activeCategory;
      card.hidden = !match;
      if (match) shown++;
    });

    document.querySelectorAll(".filter-tab").forEach(function (tab) {
      tab.setAttribute("aria-pressed", tab.getAttribute("data-cat") === activeCategory ? "true" : "false");
    });

    var empty = document.getElementById("empty-workshop");
    if (empty) {
      empty.hidden = shown > 0;
      if (shown === 0) {
        var tab = document.querySelector('.filter-tab[data-cat="' + activeCategory + '"] [data-cat-label]');
        var catName = tab ? tab.textContent : activeCategory;
        var title = document.getElementById("empty-title");
        if (title) {
          title.textContent = currentLang === "en"
            ? catName + " are coming to the workshop"
            : "Nhóm " + catName + " đang được chuẩn bị";
        }
      }
    }
  }

  function setCategory(cat, opts) {
    var valid = document.querySelector('.filter-tab[data-cat="' + cat + '"]');
    activeCategory = valid ? cat : "all";
    updateCatalogView();
    if (opts && opts.scroll) {
      var sec = document.getElementById("san-pham");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    }
  }

  function applyLang(lang, opts) {
    currentLang = lang === "en" ? "en" : "vi";
    var isEn = currentLang === "en";
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-vi]").forEach(function (el) {
      var v = el.getAttribute(isEn ? "data-en" : "data-vi");
      if (v !== null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-aria-vi]").forEach(function (el) {
      var v = el.getAttribute(isEn ? "data-aria-en" : "data-aria-vi");
      if (v !== null) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll("[data-alt-vi]").forEach(function (el) {
      var v = el.getAttribute(isEn ? "data-alt-en" : "data-alt-vi");
      if (v !== null) el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-href-vi]").forEach(function (el) {
      var v = el.getAttribute(isEn ? "data-href-en" : "data-href-vi");
      if (v !== null) el.setAttribute("href", v);
    });

    var t = document.body.getAttribute(isEn ? "data-title-en" : "data-title-vi");
    if (t) document.title = t;

    var cur = document.getElementById("lang-current");
    if (cur) cur.textContent = isEn ? "English" : "Tiếng Việt";

    document.querySelectorAll(".lang-menu li").forEach(function (li) {
      li.setAttribute("aria-selected", li.getAttribute("data-lang") === currentLang ? "true" : "false");
    });

    updateCatalogView();
    document.documentElement.classList.remove("ahx-en-pending");

    if (opts && opts.persist) {
      try { localStorage.setItem(KEY, currentLang); } catch (e) {}
      if (queryParam("lang") && window.history && window.history.replaceState) {
        try {
          var url = new URL(window.location.href);
          url.searchParams.set("lang", currentLang);
          window.history.replaceState(null, "", url.pathname + url.search + url.hash);
        } catch (e) {}
      }
    }
  }

  // Accessible language dropdown
  var btn = document.getElementById("lang-btn");
  var menu = document.getElementById("lang-menu");
  if (btn && menu) {
    var items = Array.prototype.slice.call(menu.querySelectorAll("li"));
    var close = function () { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); };
    var open = function () {
      menu.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      var sel = menu.querySelector('[aria-selected="true"]') || items[0];
      if (sel) sel.focus();
    };
    btn.addEventListener("click", function () { menu.hidden ? open() : close(); });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
    });
    items.forEach(function (li, i) {
      li.addEventListener("click", function () {
        applyLang(li.getAttribute("data-lang"), { persist: true });
        close();
        btn.focus();
      });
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

  // Category filter controls (tabs, hero workbench cards, footer links, empty reset)
  document.querySelectorAll(".filter-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      setCategory(tab.getAttribute("data-cat"), { scroll: false });
    });
  });

  document.querySelectorAll("[data-jump-cat]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      var targetCat = el.getAttribute("data-jump-cat");
      if (document.getElementById("san-pham")) {
        e.preventDefault();
        setCategory(targetCat, { scroll: true });
      }
    });
  });

  var resetBtn = document.getElementById("empty-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      setCategory("all", { scroll: false });
    });
  }

  // Native <dialog> screenshot lightbox
  var dialog = null;
  var lbImg = null;
  var lbCap = null;
  var lbClose = null;
  var lastTrigger = null;

  function ensureLightbox() {
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.innerHTML =
      '<div class="lightbox-card">' +
        '<div class="lightbox-bar">' +
          '<span class="lightbox-cap"></span>' +
          '<button type="button" class="lightbox-close" aria-label="Đóng">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
              '<path d="M6 6l12 12M18 6L6 18"/>' +
            '</svg>' +
          '</button>' +
        '</div>' +
        '<img class="lightbox-img" alt="">' +
      '</div>';
    lbImg = dialog.querySelector(".lightbox-img");
    lbCap = dialog.querySelector(".lightbox-cap");
    lbClose = dialog.querySelector(".lightbox-close");
    lbClose.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
      lastTrigger = null;
    });
    document.body.appendChild(dialog);
    return dialog;
  }

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-zoom]");
    if (!trigger) return;
    e.preventDefault();
    var dlg = ensureLightbox();
    if (typeof dlg.showModal !== "function") {
      window.open(trigger.getAttribute("data-zoom"), "_blank", "noopener");
      return;
    }
    var isEn = currentLang === "en";
    var cap = trigger.getAttribute(isEn ? "data-zoom-alt-en" : "data-zoom-alt-vi") || "";
    lastTrigger = trigger;
    lbCap.textContent = cap;
    lbImg.src = trigger.getAttribute("data-zoom");
    lbImg.alt = cap;
    lbClose.setAttribute("aria-label", isEn ? "Close" : "Đóng");
    dlg.setAttribute("aria-label", cap);
    dlg.showModal();
  });

  // Support optional ?cat=<id> deep-link on homepage
  var initialCat = queryParam("cat");
  if (initialCat) activeCategory = initialCat;

  applyLang(resolveLang(), { persist: false });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

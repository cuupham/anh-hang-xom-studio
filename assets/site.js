// Anh Hàng Xóm Studio — language toggle, demo switch, scroll reveal.
// No network calls, no analytics. Language choice is kept in localStorage only.
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  function setLang(lang, save) {
    root.dataset.lang = lang;
    root.lang = lang;
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    document.querySelectorAll("[data-title-vi]").forEach(function (el) {
      document.title = lang === "vi" ? el.dataset.titleVi : el.dataset.titleEn;
    });
    if (save) {
      try { localStorage.setItem("ahx-lang", lang); } catch (e) { /* private mode */ }
    }
    updateDemo();
  }

  var saved = null;
  try { saved = localStorage.getItem("ahx-lang"); } catch (e) { /* ignore */ }
  var initial = saved === "en" || saved === "vi" ? saved : "vi";
  document.querySelectorAll(".lang-toggle button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang, true); });
  });

  // Interactive demo of the TikTok Keep Playing toggle.
  var demo = document.querySelector(".demo");
  var sw = demo ? demo.querySelector(".switch") : null;
  var STR = {
    vi: {
      on: "Đang bật", off: "Đang tắt",
      statusOn: "Bạn đang ở tab khác — <b>tiếng TikTok vẫn phát</b> ở nền.",
      statusOff: "Bạn chuyển tab — <b>tiếng TikTok bị dừng</b> ngay.",
      aria: "Giữ tiếng khi chuyển tab"
    },
    en: {
      on: "On", off: "Off",
      statusOn: "You're on another tab — <b>TikTok audio keeps playing</b> in the background.",
      statusOff: "You switch tabs — <b>TikTok audio stops</b> right away.",
      aria: "Keep audio playing when switching tabs"
    }
  };
  function updateDemo() {
    if (!demo || !sw) return;
    var lang = root.dataset.lang === "en" ? "en" : "vi";
    var on = demo.dataset.on === "true";
    sw.setAttribute("aria-checked", String(on));
    sw.setAttribute("aria-label", STR[lang].aria);
    var state = demo.querySelector(".p-state");
    var status = demo.querySelector(".demo-status");
    if (state) state.textContent = on ? STR[lang].on : STR[lang].off;
    if (status) status.innerHTML = on ? STR[lang].statusOn : STR[lang].statusOff;
  }
  if (sw) {
    sw.addEventListener("click", function () {
      demo.dataset.on = demo.dataset.on === "true" ? "false" : "true";
      updateDemo();
    });
  }

  setLang(initial, false);

  // Gentle scroll reveal, skipped for reduced-motion users.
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

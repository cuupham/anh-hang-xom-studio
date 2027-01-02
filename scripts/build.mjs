// Zero-dependency static site generator for Anh Hàng Xóm Studio (2027 redesign).
// Usage:
//   node scripts/build.mjs          -> regenerate HTML files + sitemap.xml
//   node scripts/build.mjs --check  -> exit 1 if any generated file is out of date
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SITE_URL = "https://cuupham.github.io/anh-hang-xom-studio";
const ISSUES_URL = "https://github.com/cuupham/anh-hang-xom-studio/issues";
const ASSET_VER = "20270102b";
const CHECK_MODE = process.argv.includes("--check");

const GOOGLE_FONTS =
  "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400" +
  "&family=Fraunces:ital,opsz,wght@1,9..144,500;1,9..144,600" +
  "&family=JetBrains+Mono:wght@500;600;700&display=swap";

// Inline language bootstrapper matching assets/site.js priority:
// ?lang=en|vi -> localStorage('ahx-lang') -> navigator.languages/navigator.language
const LANG_BOOT =
  "(function(){var r=document.documentElement,l=null;" +
  "try{var q=new URLSearchParams(location.search).get('lang');" +
  "if(q==='en'||q==='vi')l=q;else{var s=localStorage.getItem('ahx-lang');if(s==='en'||s==='vi')l=s;}}catch(e){}" +
  "if(!l){var n=(navigator.languages&&navigator.languages[0])||navigator.language||'vi';l=/^vi\\b/i.test(n)?'vi':'en';}" +
  "r.lang=l;if(l==='en'){r.classList.add('ahx-en-pending');setTimeout(function(){r.classList.remove('ahx-en-pending');},1500);}})();";

// Load single source of truth from assets/products.js
const productsSource = fs.readFileSync(path.join(ROOT, "assets", "products.js"), "utf8");
const sandbox = { window: {} };
vm.runInNewContext(productsSource, sandbox, { filename: "assets/products.js" });
const CATEGORIES = sandbox.window.AHX_CATEGORIES;
const PRODUCTS = sandbox.window.AHX_PRODUCTS;

if (!Array.isArray(CATEGORIES) || CATEGORIES.length === 0) {
  throw new Error("assets/products.js did not export a non-empty AHX_CATEGORIES array");
}
if (!Array.isArray(PRODUCTS) || PRODUCTS.length === 0) {
  throw new Error("assets/products.js did not export a non-empty AHX_PRODUCTS array");
}

const CAT_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));

// Inline SVG icon library
const ICON = {
  globe:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>',
  chev:
    '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="m6 9 6 6 6-6"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="m4 12.5 5 5L20 6.5"/></svg>',
  download:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  shield:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 3 5 5.8v5.4c0 4.6 3 7.7 7 9.3 4-1.6 7-4.7 7-9.3V5.8z"/><path d="m9 11.6 2.2 2.2L15.4 9.6"/></svg>',
  arrowRight:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
  arrowLeft:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M19 12H5m6-6-6 6 6 6"/></svg>',
  arrowDown:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 5v14m0 0 6-6m-6 6-6-6"/></svg>',
  zoom:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>',
  extension:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M14 5a2 2 0 1 1 4 0v2h1a2 2 0 0 1 2 2v3h-2a2 2 0 1 0 0 4h2v3a2 2 0 0 1-2 2h-3v-2a2 2 0 1 0-4 0v2H5a2 2 0 0 1-2-2v-3h2a2 2 0 1 0 0-4H3V9a2 2 0 0 1 2-2h9V5z"/></svg>',
  app:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  web:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  cli:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Prevent 1-2 word orphan/widow lines at the end of headings, descriptions, and list items.
// Binds the final 2-3 words with non-breaking spaces (U+00A0) outside HTML tags while capping
// the non-breaking tail length so narrow mobile viewports (360px) never overflow.
function bindTail(html) {
  const plain = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const words = plain ? plain.split(" ") : [];
  if (words.length < 4) return html;

  const tail3 = words.slice(-3).join(" ");
  const spacesToBind = words.length >= 5 && tail3.length <= 24 ? 2 : 1;

  // Replace the last `spacesToBind` spaces that are outside HTML tags
  const parts = html.split(/(<[^>]+>)/g);
  let remaining = spacesToBind;
  for (let i = parts.length - 1; i >= 0 && remaining > 0; i--) {
    if (parts[i].startsWith("<")) continue;
    let text = parts[i];
    // Trim trailing spaces only if at very end
    let pos = text.length;
    while (remaining > 0) {
      const idx = text.lastIndexOf(" ", pos - 1);
      if (idx <= 0) break;
      // Avoid turning leading space right after a tag into nbsp unless it separates two words
      const before = text.slice(0, idx);
      const after = text.slice(idx + 1);
      if (!after.trim()) {
        pos = idx;
        continue;
      }
      text = before + "\u00A0" + after;
      pos = idx;
      remaining--;
    }
    parts[i] = text;
  }
  return parts.join("");
}

function bi(obj, { raw = false, orphanGuard = true } = {}) {
  const fmt = (s) => {
    const base = raw ? String(s) : esc(s);
    return orphanGuard ? bindTail(base) : base;
  };
  return `data-vi="${esc(fmt(obj.vi))}" data-en="${esc(fmt(obj.en))}"`;
}

function textHtml(str, { raw = false, orphanGuard = true } = {}) {
  const base = raw ? String(str) : esc(str);
  return orphanGuard ? bindTail(base) : base;
}

function imgClassAttr(cls) {
  return cls ? ` class="${esc(cls)}"` : "";
}

function renderPage({ prefix, homeHref, canonicalPath, titleVi, titleEn, ogTitle, description, mainHtml, mainClass = "" }) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const mainAttr = mainClass ? ` class="${esc(mainClass)}"` : "";
  const effectiveOgTitle = ogTitle || titleVi;

  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#f7f4ee">
<title>${esc(titleVi)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonicalUrl)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(effectiveOgTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonicalUrl)}">
<meta property="og:image" content="${SITE_URL}/assets/og.png?v=${ASSET_VER}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${prefix}assets/favicon-32.png?v=${ASSET_VER}" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="${prefix}assets/favicon-192.png?v=${ASSET_VER}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${GOOGLE_FONTS}">
<link rel="stylesheet" href="${prefix}assets/site.css?v=${ASSET_VER}">
<noscript><style>html.ahx-en-pending body{visibility:visible!important}</style></noscript>
<script>${LANG_BOOT}</script>
</head>
<body data-title-vi="${esc(titleVi)}" data-title-en="${esc(titleEn)}">
<a class="skip" href="#main" data-vi="Bỏ qua tới nội dung" data-en="Skip to content">Bỏ qua tới nội dung</a>
<div class="ribbon" aria-hidden="true"></div>
<header class="masthead">
  <div class="wrap masthead-in">
    <a class="lockup" href="${homeHref}" aria-label="Anh Hàng Xóm Studio">
      <img src="${prefix}assets/logo.png?v=${ASSET_VER}" alt="" width="44" height="44" decoding="async">
      <span class="lockup-text">
        <b>Anh Hàng Xóm <span>Studio</span></b>
      </span>
    </a>
    <nav data-aria-vi="Chính" data-aria-en="Main" aria-label="Chính">
      <a href="${homeHref}#san-pham" data-vi="Sản phẩm" data-en="Products">Sản phẩm</a>
      <a href="${ISSUES_URL}" target="_blank" rel="noopener" data-vi="Hỗ trợ" data-en="Support">Hỗ trợ</a>
    </nav>
    <div class="lang">
      <button type="button" class="lang-btn" id="lang-btn" aria-haspopup="listbox" aria-expanded="false" aria-controls="lang-menu">
        ${ICON.globe}
        <span class="sr-only" data-vi="Ngôn ngữ: " data-en="Language: ">Ngôn ngữ: </span>
        <span id="lang-current">Tiếng Việt</span>
        ${ICON.chev}
      </button>
      <ul class="lang-menu" id="lang-menu" role="listbox" aria-label="Ngôn ngữ / Language" hidden>
        <li role="option" data-lang="vi" aria-selected="true" tabindex="-1"><span>Tiếng Việt</span>${ICON.check}</li>
        <li role="option" data-lang="en" aria-selected="false" tabindex="-1"><span>English</span>${ICON.check}</li>
      </ul>
    </div>
  </div>
</header>
<main id="main"${mainAttr}>
${mainHtml}
</main>
<footer>
  <div class="wrap foot">
    <a class="lockup" href="${homeHref}" aria-label="Anh Hàng Xóm Studio">
      <img src="${prefix}assets/logo.png?v=${ASSET_VER}" alt="" width="46" height="46" decoding="async">
      <span class="lockup-text">
        <b>Anh Hàng Xóm <span>Studio</span></b>
        <small ${bi({ vi: "Cần cù trong công việc, thân thiện trong cách sống.", en: "Diligent at work, friendly in life." }, { orphanGuard: false })}>Cần cù trong công việc, thân thiện trong cách sống.</small>
      </span>
    </a>
    <nav data-aria-vi="Chân trang" data-aria-en="Footer" aria-label="Chân trang">
      <a href="${homeHref}#san-pham" data-vi="Sản phẩm" data-en="Products">Sản phẩm</a>
      <a href="${ISSUES_URL}" target="_blank" rel="noopener" data-vi="Hỗ trợ" data-en="Support">Hỗ trợ</a>
    </nav>
    <p class="fine">© <span id="year">2027</span> Anh Hàng Xóm Studio.</p>
  </div>
</footer>
<script src="${prefix}assets/site.js?v=${ASSET_VER}"></script>
</body>
</html>
`;
}

function renderIndexMain() {
  const catCounts = new Map(CATEGORIES.map((c) => [c.id, PRODUCTS.filter((p) => p.category === c.id).length]));

  const wbCats = CATEGORIES.map((c) => {
    const iconSvg = ICON[c.icon] || ICON.extension;
    return `          <button type="button" class="wb-cat" data-jump-cat="${c.id}">
            <span class="wb-cat-ico ico-${c.id}">${iconSvg}</span>
            <span class="wb-cat-info">
              <b ${bi(c.label, { orphanGuard: false })}>${esc(c.label.vi)}</b>
              <span ${bi(c.hint, { orphanGuard: false })}>${esc(c.hint.vi)}</span>
            </span>
          </button>`;
  }).join("\n");

  const filterTabs = [
    `          <button type="button" class="filter-tab" data-cat="all" aria-pressed="true"><span data-cat-label data-vi="Tất cả" data-en="All">Tất cả</span><span class="cnt">${PRODUCTS.length}</span></button>`,
    ...CATEGORIES.map(
      (c) =>
        `          <button type="button" class="filter-tab" data-cat="${c.id}" aria-pressed="false"><span data-cat-label ${bi(c.label, { orphanGuard: false })}>${esc(c.label.vi)}</span><span class="cnt">${catCounts.get(c.id) || 0}</span></button>`
    ),
  ].join("\n");

  const cards = PRODUCTS.map((p) => {
    const catObj = CAT_MAP.get(p.category) || CATEGORIES[0];
    const productHref = `${p.slug}/`;
    const altVi = `Giao diện ${p.name}`;
    const altEn = `${p.name} interface`;
    const zoomAriaVi = `Phóng to giao diện ${p.name}`;
    const zoomAriaEn = `Zoom ${p.name} interface`;

    const highlights = (p.highlights || [])
      .map(
        (h) =>
          `<span><em style="font-style:normal" ${bi(h.label, { orphanGuard: false })}>${esc(h.label.vi)}</em>: <b ${bi(h.value, { orphanGuard: false })}>${esc(h.value.vi)}</b></span>`
      )
      .join("");

    return `      <article class="pcard" data-category="${esc(p.category)}">
        <div class="pcard-top">
          <span class="badge badge-${esc(p.category)}" ${bi(catObj.label, { orphanGuard: false })}>${esc(catObj.label.vi)}</span>
        </div>
        <div class="pcard-head">
          <a class="picon" href="${productHref}" aria-label="${esc(p.name)}"><img src="${p.icon}" alt="" width="58" height="58" decoding="async"></a>
          <div>
            <h3><a href="${productHref}">${esc(p.name)}</a></h3>
            <p ${bi(p.desc)}>${textHtml(p.desc.vi)}</p>
          </div>
        </div>
        <div class="micro-specs">${highlights}</div>
        <div class="stage">
          <a class="stage-link" href="${productHref}" data-aria-vi="Xem trang ${esc(p.name)}" data-aria-en="Open ${esc(p.name)} page" aria-label="Xem trang ${esc(p.name)}">
            <img${imgClassAttr(p.shotClass)} src="${p.shot}" width="${p.shotW}" height="${p.shotH}" decoding="async" data-alt-vi="${esc(altVi)}" data-alt-en="${esc(altEn)}" alt="${esc(altVi)}">
          </a>
          <button type="button" class="stage-zoom" data-zoom="${p.shot}" data-zoom-alt-vi="${esc(altVi)}" data-zoom-alt-en="${esc(altEn)}" data-aria-vi="${esc(zoomAriaVi)}" data-aria-en="${esc(zoomAriaEn)}" aria-label="${esc(zoomAriaVi)}">${ICON.zoom}</button>
        </div>
        <div class="pcard-foot">
          <a class="btn btn-primary btn-sm" href="${esc(p.install)}" target="_blank" rel="noopener" data-aria-vi="${esc(p.ctaLabel.vi)} — ${esc(p.name)}" data-aria-en="${esc(p.ctaLabel.en)} — ${esc(p.name)}" aria-label="${esc(p.ctaLabel.vi)} — ${esc(p.name)}">${ICON.download}<span ${bi(p.ctaLabel, { orphanGuard: false })}>${esc(p.ctaLabel.vi)}</span></a>
          <a class="btn btn-ghost btn-sm" href="${esc(p.privacy)}" data-aria-vi="Quyền riêng tư — ${esc(p.name)}" data-aria-en="Privacy — ${esc(p.name)}" aria-label="Quyền riêng tư — ${esc(p.name)}">${ICON.shield}<span data-vi="Quyền riêng tư" data-en="Privacy">Quyền riêng tư</span></a>
          <a class="open-link" href="${productHref}"><span data-vi="Chi tiết" data-en="Details">Chi tiết</span>${ICON.arrowRight}</a>
        </div>
      </article>`;
  }).join("\n");

  const heroTitle = {
    vi: "Cần cù trong công việc, <em>thân thiện trong cách sống.</em>",
    en: "Diligent at work, <em>friendly in life.</em>",
  };
  const heroSub = {
    vi: "Nơi tổng hợp các tiện ích trình duyệt, ứng dụng và công cụ nhỏ do Anh Hàng Xóm phát hành — kèm hướng dẫn, quyền riêng tư và kênh hỗ trợ.",
    en: "A home for browser extensions, apps, and small tools published by Anh Hàng Xóm — with setup guides, privacy pages, and support in one place.",
  };
  const wbTitle = {
    vi: "Chào hàng xóm ghé tiệm!",
    en: "Welcome to our workshop!",
  };
  const wbDesc = {
    vi: "Chọn nhanh theo loại công cụ bạn cần bên dưới để xem hướng dẫn cài đặt và thông tin rõ ràng.",
    en: "Pick the tool type you need below for clear setup and plain details.",
  };
  const emptyDesc = {
    vi: "Hiện studio đang phát hành các tiện ích trình duyệt trên Microsoft Edge. Bạn có thể xem tất cả sản phẩm hiện có hoặc gửi ý tưởng công cụ bạn đang cần.",
    en: "We currently ship browser extensions on Microsoft Edge. You can browse all live products or suggest a tool you would love to see next.",
  };

  return `  <section class="hero">
    <div class="wrap hero-grid">
      <div>
        <h1 ${bi(heroTitle, { raw: true })}>${textHtml(heroTitle.vi, { raw: true })}</h1>
        <p class="hero-sub" ${bi(heroSub)}>${textHtml(heroSub.vi)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#san-pham"><span data-vi="Xem sản phẩm" data-en="Explore products">Xem sản phẩm</span>${ICON.arrowDown}</a>
          <a class="btn btn-ghost" href="${ISSUES_URL}" target="_blank" rel="noopener"><span data-vi="Báo lỗi / Góp ý" data-en="Support / Feedback">Báo lỗi / Góp ý</span></a>
        </div>
      </div>
      <aside class="workbench" data-aria-vi="Chọn nhanh theo thể loại" data-aria-en="Quick category navigation" aria-label="Chọn nhanh theo thể loại">
        <div class="wb-head">
          <div class="wb-mascot">
            <img src="assets/logo.png?v=${ASSET_VER}" alt="" width="50" height="50" decoding="async">
          </div>
          <div class="wb-meta">
            <strong ${bi(wbTitle)}>${textHtml(wbTitle.vi)}</strong>
            <p ${bi(wbDesc)}>${textHtml(wbDesc.vi)}</p>
          </div>
        </div>
        <p class="wb-label" data-vi="Sản phẩm" data-en="Products">Sản phẩm</p>
        <div class="wb-cats">
${wbCats}
        </div>
      </aside>
    </div>
  </section>
  <section class="catalog" id="san-pham">
    <div class="wrap">
      <div class="catalog-bar">
        <div class="catalog-title">
          <h2 data-vi="Danh mục sản phẩm" data-en="Product catalog">Danh mục sản phẩm</h2>
        </div>
        <div class="filters" role="group" data-aria-vi="Lọc theo thể loại" data-aria-en="Filter by category" aria-label="Lọc theo thể loại">
${filterTabs}
        </div>
      </div>
      <div class="catalog-grid">
${cards}
        <div class="empty-workshop" id="empty-workshop" hidden>
          <div class="empty-left">
            <img src="assets/logo.png?v=${ASSET_VER}" alt="" width="60" height="60" decoding="async">
            <div>
              <h3 id="empty-title" data-vi="Nhóm này đang được chuẩn bị" data-en="This category is in the workshop">Nhóm này đang được chuẩn bị</h3>
              <p ${bi(emptyDesc)}>${textHtml(emptyDesc.vi)}</p>
            </div>
          </div>
          <div class="empty-actions">
            <button type="button" class="btn btn-primary btn-sm" id="empty-reset" data-vi="Xem tất cả sản phẩm" data-en="View all products">Xem tất cả sản phẩm</button>
            <a class="btn btn-ghost btn-sm" href="${ISSUES_URL}" target="_blank" rel="noopener" data-vi="Gợi ý công cụ mới" data-en="Suggest a new tool">Gợi ý công cụ mới</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderProductMain(p) {
  const catObj = CAT_MAP.get(p.category) || CATEGORIES[0];
  const altVi = `Giao diện ${p.name}`;
  const altEn = `${p.name} interface`;
  const zoomAriaVi = `Phóng to giao diện ${p.name}`;
  const zoomAriaEn = `Zoom ${p.name} interface`;

  const specs = p.specs
    .map(
      (s) =>
        `      <div><span ${bi(s.label, { orphanGuard: false })}>${esc(s.label.vi)}</span><b ${bi(s.value)}>${textHtml(s.value.vi)}</b></div>`
    )
    .join("\n");

  const steps = p.steps
    .map(
      (s, i) =>
        `      <div class="step"><i>${String(i + 1).padStart(2, "0")}</i><h3 ${bi(s.title)}>${textHtml(s.title.vi)}</h3><p ${bi(s.body)}>${textHtml(s.body.vi)}</p></div>`
    )
    .join("\n");

  return `  <a class="back" href="../#san-pham">${ICON.arrowLeft}<span data-vi="Tất cả sản phẩm" data-en="All products">Tất cả sản phẩm</span></a>
  <section class="p-hero">
    <div>
      <div class="badges">
        <span class="badge badge-${esc(p.category)}" ${bi(catObj.label, { orphanGuard: false })}>${esc(catObj.label.vi)}</span>
        <span class="badge badge-plat" ${bi(p.platform, { orphanGuard: false })}>${esc(p.platform.vi)}</span>
      </div>
      <span class="picon"><img src="../${p.icon}" alt="${esc(p.name)}" width="76" height="76" decoding="async"></span>
      <h1>${esc(p.name)}</h1>
      <p class="lede" ${bi(p.lede)}>${textHtml(p.lede.vi)}</p>
      <div class="p-cta">
        <a class="btn btn-primary" href="${esc(p.install)}" target="_blank" rel="noopener">${ICON.download}<span ${bi(p.ctaDetail, { orphanGuard: false })}>${esc(p.ctaDetail.vi)}</span></a>
        <a class="btn btn-ghost" href="privacy/">${ICON.shield}<span data-vi="Quyền riêng tư" data-en="Privacy">Quyền riêng tư</span></a>
        <a class="btn btn-ghost" href="${esc(p.report.vi)}" data-href-vi="${esc(p.report.vi)}" data-href-en="${esc(p.report.en)}" target="_blank" rel="noopener"><span data-vi="Báo lỗi" data-en="Report a bug">Báo lỗi</span></a>
      </div>
    </div>
    <div class="p-shot">
      <button type="button" class="shot-trigger" data-zoom="../${p.shot}" data-zoom-alt-vi="${esc(altVi)}" data-zoom-alt-en="${esc(altEn)}" data-aria-vi="${esc(zoomAriaVi)}" data-aria-en="${esc(zoomAriaEn)}" aria-label="${esc(zoomAriaVi)}">
        <img${imgClassAttr(p.shotClass)} src="../${p.shot}" width="${p.shotW}" height="${p.shotH}" decoding="async" data-alt-vi="${esc(altVi)}" data-alt-en="${esc(altEn)}" alt="${esc(altVi)}">
      </button>
      <span class="zoom-hint" aria-hidden="true">${ICON.zoom}<span data-vi="Phóng to" data-en="Zoom">Phóng to</span></span>
    </div>
  </section>
  <section class="spec">
${specs}
  </section>
  <section class="how">
    <h2 ${bi(p.howTitle)}>${textHtml(p.howTitle.vi)}</h2>
    <div class="steps">
${steps}
    </div>
    <p class="scope"><b data-vi="Phạm vi:" data-en="Scope:">Phạm vi:</b> <span ${bi(p.scope)}>${textHtml(p.scope.vi)}</span></p>
  </section>`;
}

function renderPrivacyMain(slug) {
  const fragmentPath = path.join(ROOT, "src", "privacy", `${slug}.html`);
  let body = fs.readFileSync(fragmentPath, "utf8").replace(/\r\n/g, "\n").trimEnd();
  // Apply orphan-word protection to paragraphs and list items in privacy pages
  body = body.replace(/<(p|li)>([\s\S]*?)<\/\1>/g, (_, tag, inner) => `<${tag}>${bindTail(inner)}</${tag}>`);
  return `  <a class="back" href="../">${ICON.arrowLeft}<span data-vi="Trang sản phẩm" data-en="Product page">Trang sản phẩm</span></a>\n${body}`;
}

function render404Main() {
  const title = {
    vi: "Trang này không có ở nhà bên cạnh.",
    en: "This page is not at the neighbor's house.",
  };
  const desc = {
    vi: "Đường dẫn có thể đã đổi hoặc không tồn tại. Bạn có thể quay về trang chủ để xem danh mục sản phẩm.",
    en: "The link may have changed or no longer exists. Head back home to browse the product catalog.",
  };
  return `  <div class="notfound-card">
    <img src="/anh-hang-xom-studio/assets/logo.png?v=${ASSET_VER}" alt="" width="72" height="72" decoding="async">
    <span class="badge badge-extension">404</span>
    <h1 ${bi(title)}>${textHtml(title.vi)}</h1>
    <p ${bi(desc)}>${textHtml(desc.vi)}</p>
    <p><a class="btn btn-primary" href="/anh-hang-xom-studio/#san-pham"><span data-vi="Về danh mục sản phẩm" data-en="Browse products">Về danh mục sản phẩm</span>${ICON.arrowRight}</a></p>
  </div>`;
}

function renderSitemap() {
  const urls = [
    `${SITE_URL}/`,
    ...PRODUCTS.map((p) => `${SITE_URL}/${p.slug}/`),
    ...PRODUCTS.map((p) => `${SITE_URL}/${p.privacy}`),
  ];
  const entries = urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

// Collect all outputs
const outputs = new Map();

outputs.set(
  "index.html",
  renderPage({
    prefix: "",
    homeHref: "./",
    canonicalPath: "/",
    titleVi: "Anh Hàng Xóm Studio",
    titleEn: "Anh Hàng Xóm Studio",
    ogTitle: "Anh Hàng Xóm Studio — Cần cù trong công việc, thân thiện trong cách sống",
    description: "Anh Hàng Xóm Studio: nơi tổng hợp tiện ích trình duyệt, ứng dụng và công cụ nhỏ cùng hướng dẫn, quyền riêng tư và hỗ trợ.",
    mainHtml: renderIndexMain(),
  })
);

outputs.set(
  "404.html",
  renderPage({
    prefix: "/anh-hang-xom-studio/",
    homeHref: "/anh-hang-xom-studio/",
    canonicalPath: "/404.html",
    titleVi: "Không tìm thấy trang — Anh Hàng Xóm Studio",
    titleEn: "Page not found — Anh Hàng Xóm Studio",
    description: "Trang không tồn tại.",
    mainClass: "wrap notfound",
    mainHtml: render404Main(),
  })
);

for (const p of PRODUCTS) {
  outputs.set(
    `${p.slug}/index.html`,
    renderPage({
      prefix: "../",
      homeHref: "../",
      canonicalPath: `/${p.slug}/`,
      titleVi: `${p.name} — Anh Hàng Xóm Studio`,
      titleEn: `${p.name} — Anh Hàng Xóm Studio`,
      description: p.desc.vi,
      mainClass: "wrap",
      mainHtml: renderProductMain(p),
    })
  );

  outputs.set(
    `${p.slug}/privacy/index.html`,
    renderPage({
      prefix: "../../",
      homeHref: "../../",
      canonicalPath: `/${p.privacy}`,
      titleVi: `Chính sách quyền riêng tư — ${p.name}`,
      titleEn: `Privacy Policy — ${p.name}`,
      description: p.privacyMeta,
      mainClass: "wrap policy",
      mainHtml: renderPrivacyMain(p.slug),
    })
  );
}

outputs.set("sitemap.xml", renderSitemap());

let staleCount = 0;
for (const [relPath, content] of outputs) {
  const fullPath = path.join(ROOT, relPath);
  const existing = fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : null;
  if (CHECK_MODE) {
    const normalized = existing === null ? null : existing.replace(/\r\n/g, "\n");
    if (normalized !== content) {
      console.error(`STALE: ${relPath}`);
      staleCount++;
    }
  } else {
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, "utf8");
    console.log(`WROTE: ${relPath}`);
  }
}

if (CHECK_MODE) {
  if (staleCount > 0) {
    console.error(`${staleCount} file(s) out of date. Run: node scripts/build.mjs`);
    process.exit(1);
  }
  console.log(`OK: ${outputs.size} generated file(s) up to date.`);
} else {
  console.log(`Done: generated ${outputs.size} file(s).`);
}

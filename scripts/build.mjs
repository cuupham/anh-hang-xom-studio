// Zero-dependency static site generator for Anh Hàng Xóm Studio.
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
const ASSET_VER = "20270102a";
const CHECK_MODE = process.argv.includes("--check");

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
const PRODUCTS = sandbox.window.AHX_PRODUCTS;
if (!Array.isArray(PRODUCTS) || PRODUCTS.length === 0) {
  throw new Error("assets/products.js did not export a non-empty AHX_PRODUCTS array");
}

// Inline SVG icons (single definition)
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
    '<path d="M4 12h15m-6-7 7 7-7 7"/></svg>',
  arrowLeft:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M20 12H5m6-7-7 7 7 7"/></svg>',
  zoom:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>',
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bi(obj) {
  return `data-vi="${esc(obj.vi)}" data-en="${esc(obj.en)}"`;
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
<meta name="theme-color" content="#f7f5f0">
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
<link rel="stylesheet" href="${prefix}assets/site.css?v=${ASSET_VER}">
<noscript><style>html.ahx-en-pending body{visibility:visible!important}</style></noscript>
<script>${LANG_BOOT}</script>
</head>
<body data-title-vi="${esc(titleVi)}" data-title-en="${esc(titleEn)}">
<a class="skip" href="#main" data-vi="Bỏ qua tới nội dung" data-en="Skip to content">Bỏ qua tới nội dung</a>
<header class="masthead">
  <div class="wrap masthead-in">
    <a class="lockup" href="${homeHref}" aria-label="Anh Hàng Xóm Studio">
      <img src="${prefix}assets/logo.png?v=${ASSET_VER}" alt="" width="52" height="52" decoding="async">
      <b>Anh Hàng Xóm <span>Studio</span></b>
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
<div class="ribbon" aria-hidden="true"></div>
<main id="main"${mainAttr}>
${mainHtml}
</main>
<footer>
  <div class="wrap foot">
    <a class="lockup" href="${homeHref}" aria-label="Anh Hàng Xóm Studio">
      <img src="${prefix}assets/logo.png?v=${ASSET_VER}" alt="" width="58" height="58" decoding="async">
      <b>Anh Hàng Xóm <span>Studio</span></b>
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
  const rows = PRODUCTS.map((p, idx) => {
    const no = String(idx + 1).padStart(2, "0");
    const productHref = `${p.slug}/`;
    const altVi = `Giao diện ${p.name}`;
    const altEn = `${p.name} interface`;
    const zoomAriaVi = `Phóng to giao diện ${p.name}`;
    const zoomAriaEn = `Zoom ${p.name} interface`;
    return `    <article class="row">
      <span class="no">${no}</span>
      <div class="row-main">
        <a class="picon" href="${productHref}" aria-label="${esc(p.name)}"><img src="${p.icon}" alt="" width="72" height="72" decoding="async"></a>
        <div>
          <h3><a href="${productHref}">${esc(p.name)}</a></h3>
          <p class="desc" ${bi(p.desc)}>${esc(p.desc.vi)}</p>
          <div class="row-actions">
            <a class="btn btn-primary btn-sm" href="${esc(p.install)}" target="_blank" rel="noopener" data-aria-vi="Cài trên Edge — ${esc(p.name)}" data-aria-en="Install on Edge — ${esc(p.name)}" aria-label="Cài trên Edge — ${esc(p.name)}">${ICON.download}<span data-vi="Cài trên Edge" data-en="Install on Edge">Cài trên Edge</span></a>
            <a class="btn btn-line btn-sm" href="${esc(p.privacy)}" data-aria-vi="Quyền riêng tư — ${esc(p.name)}" data-aria-en="Privacy — ${esc(p.name)}" aria-label="Quyền riêng tư — ${esc(p.name)}">${ICON.shield}<span data-vi="Quyền riêng tư" data-en="Privacy">Quyền riêng tư</span></a>
            <a class="open-link" href="${productHref}"><span data-vi="Xem chi tiết" data-en="Details">Xem chi tiết</span>${ICON.arrowRight}</a>
          </div>
        </div>
      </div>
      <div class="shot">
        <a class="shot-link" href="${productHref}" data-aria-vi="Xem trang ${esc(p.name)}" data-aria-en="Open ${esc(p.name)} page" aria-label="Xem trang ${esc(p.name)}">
          <img${imgClassAttr(p.shotClass)} src="${p.shot}" width="${p.shotW}" height="${p.shotH}" decoding="async" data-alt-vi="${esc(altVi)}" data-alt-en="${esc(altEn)}" alt="${esc(altVi)}">
        </a>
        <button type="button" class="shot-zoom" data-zoom="${p.shot}" data-zoom-alt-vi="${esc(altVi)}" data-zoom-alt-en="${esc(altEn)}" data-aria-vi="${esc(zoomAriaVi)}" data-aria-en="${esc(zoomAriaEn)}" aria-label="${esc(zoomAriaVi)}">${ICON.zoom}</button>
      </div>
    </article>`;
  }).join("\n");

  return `  <section class="hero wrap">
    <p class="kicker">Anh Hàng Xóm Studio</p>
    <h1 data-vi="Cần cù trong công việc, &lt;em&gt;thân thiện trong cách sống.&lt;/em&gt;" data-en="Diligent at work, &lt;em&gt;friendly in life.&lt;/em&gt;">Cần cù trong công việc, <em>thân thiện trong cách sống.</em></h1>
    <div class="hero-row">
      <p data-vi="Mỗi sản phẩm xử lí một việc cụ thể: cài đặt rõ ràng, quyền riêng tư viết thẳng, hỗ trợ ở một cửa." data-en="Every product handles one specific job: clear setup, privacy written plainly, support through one door.">Mỗi sản phẩm xử lí một việc cụ thể: cài đặt rõ ràng, quyền riêng tư viết thẳng, hỗ trợ ở một cửa.</p>
    </div>
  </section>
  <section class="index wrap" id="san-pham">
    <div class="index-head">
      <h2 data-vi="Sản phẩm" data-en="Products">Sản phẩm</h2>
    </div>
${rows}
  </section>`;
}

function renderProductMain(p) {
  const altVi = `Giao diện ${p.name}`;
  const altEn = `${p.name} interface`;
  const zoomAriaVi = `Phóng to giao diện ${p.name}`;
  const zoomAriaEn = `Zoom ${p.name} interface`;
  const specs = p.specs
    .map((s) => `      <div><span ${bi(s.label)}>${esc(s.label.vi)}</span><b ${bi(s.value)}>${esc(s.value.vi)}</b></div>`)
    .join("\n");
  const steps = p.steps
    .map(
      (s, i) =>
        `      <div class="step"><i>${String(i + 1).padStart(2, "0")}</i><h3 ${bi(s.title)}>${esc(s.title.vi)}</h3><p ${bi(s.body)}>${esc(s.body.vi)}</p></div>`
    )
    .join("\n");

  return `  <a class="back" href="../#san-pham">${ICON.arrowLeft}<span data-vi="Tất cả sản phẩm" data-en="All products">Tất cả sản phẩm</span></a>
  <section class="p-hero">
    <div>
      <span class="picon"><img src="../${p.icon}" alt="${esc(p.name)}" width="88" height="88" decoding="async"></span>
      <h1>${esc(p.name)}</h1>
      <p class="lede" ${bi(p.lede)}>${esc(p.lede.vi)}</p>
      <div class="p-cta">
        <a class="btn btn-primary" href="${esc(p.install)}" target="_blank" rel="noopener">${ICON.download}<span data-vi="Cài đặt trên Edge Add-ons" data-en="Install from Edge Add-ons">Cài đặt trên Edge Add-ons</span></a>
        <a class="btn btn-line" href="privacy/">${ICON.shield}<span data-vi="Quyền riêng tư" data-en="Privacy">Quyền riêng tư</span></a>
        <a class="btn btn-line" href="${esc(p.report.vi)}" data-href-vi="${esc(p.report.vi)}" data-href-en="${esc(p.report.en)}" target="_blank" rel="noopener"><span data-vi="Báo lỗi" data-en="Report a bug">Báo lỗi</span></a>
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
    <h2 ${bi(p.howTitle)}>${esc(p.howTitle.vi)}</h2>
    <div class="steps">
${steps}
    </div>
    <p class="scope"><b data-vi="Phạm vi:" data-en="Scope:">Phạm vi:</b> <span ${bi(p.scope)}>${esc(p.scope.vi)}</span></p>
  </section>`;
}

function renderPrivacyMain(slug) {
  const fragmentPath = path.join(ROOT, "src", "privacy", `${slug}.html`);
  const body = fs.readFileSync(fragmentPath, "utf8").replace(/\r\n/g, "\n").trimEnd();
  return `  <a class="back" href="../">${ICON.arrowLeft}<span data-vi="Trang sản phẩm" data-en="Product page">Trang sản phẩm</span></a>\n${body}`;
}

function render404Main() {
  return `  <p class="kicker">404</p>
  <h1 data-vi="Trang này không có ở nhà bên cạnh." data-en="This page is not at the neighbor's house.">Trang này không có ở nhà bên cạnh.</h1>
  <p data-vi="Đường dẫn có thể đã đổi. Về trang chủ xem danh mục sản phẩm." data-en="The link may have changed. Head home to see the product index.">Đường dẫn có thể đã đổi. Về trang chủ xem danh mục sản phẩm.</p>
  <p><a class="btn btn-primary" href="/anh-hang-xom-studio/#san-pham"><span data-vi="Xem sản phẩm" data-en="See products">Xem sản phẩm</span></a></p>`;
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
    description: "Anh Hàng Xóm Studio: sản phẩm, quyền riêng tư và hỗ trợ ở một chỗ.",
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

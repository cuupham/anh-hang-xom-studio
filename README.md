# Anh Hàng Xóm Studio

Trang nhà của các sản phẩm do Anh Hàng Xóm phát hành, chạy trên GitHub Pages tại
https://cuupham.github.io/anh-hang-xom-studio/

Câu chính: “Cần cù trong công việc, thân thiện trong cách sống.”

## Cấu trúc

- `assets/products.js` — nguồn dữ liệu danh mục (`AHX_CATEGORIES`: `extension`,
  `app`, `web`, `cli`) và sản phẩm (`AHX_PRODUCTS`) duy nhất. Đường dẫn tài sản
  tính từ gốc repo; script build tự cộng tiền tố theo cấp thư mục.
- `src/privacy/<slug>.html` — nội dung chính sách quyền riêng tư (hai khối
  VI/EN). URL xuất ra `<slug>/privacy/index.html` gắn trên listing Microsoft
  Edge Add-ons, không đổi đường dẫn.
- `scripts/build.mjs` — trình sinh HTML tĩnh không cần thư viện ngoài
  (Node.js): tạo `index.html`, `<slug>/index.html` (pre-render sẵn cho SEO và
  0 CLS), `<slug>/privacy/index.html`, `404.html` và `sitemap.xml` từ một khung
  header/footer/SVG duy nhất. Chạy `--check` để kiểm tra file đã đồng bộ.
- `scripts/gen_og.py` — tạo `assets/og.png` (`1200×630`) bằng Python + Pillow.
- `assets/site.css`, `assets/site.js` — hệ giao diện Editorial Bento đỏ rượu
  vang, bộ lọc sản phẩm theo thể loại (`Extension`, `App`, `Web Tool`,
  `CLI & Script`), cơ chế ngôn ngữ (tự nhận diện `navigator.language` lần đầu,
  hỗ trợ `?lang=en|vi`, lưu `localStorage` khóa `ahx-lang`), chống chữ mồ côi
  cuối dòng và lightbox `<dialog>` phóng to ảnh. Dùng Google Fonts (`Be Vietnam
  Pro`, `Fraunces`, `JetBrains Mono`) có fallback hệ thống; không analytics.
- `assets/logo.png`, `assets/favicon-32.png`, `assets/favicon-192.png`,
  `assets/og.png` — mascot chibi Anh Hàng Xóm đội mũ bucket đỏ rượu vang giấu
  mắt (nền trong suốt) và ảnh chia sẻ.
- `robots.txt`, `.github/ISSUE_TEMPLATE/` — mẫu báo lỗi/hỗ trợ, dropdown chọn
  sản phẩm (`product` được điền sẵn qua query string từ link Báo lỗi).

Màu thương hiệu: đỏ rượu vang `#7e1f34` (CTA chính), vàng champagne `#e4b35a`,
nền giấy ấm `#f7f5f0`, nền phụ `#eeebe4`, viền `#d6cfc7`, mực trầm `#1c1519`.
Giao diện sáng cố định (`color-scheme: light`), không dark mode.

## Thêm sản phẩm mới

1. Thêm một mục vào `assets/products.js` theo schema hiện có (gồm `shotW`,
   `shotH`, `privacyMeta`, `report.vi`/`report.en` kèm `&product=`).
2. Tạo `src/privacy/<slug>.html` theo mẫu hai khối `data-lang-block="vi|en"`.
3. Thêm icon và ảnh giao diện thật vào `assets/`.
4. Thêm lựa chọn sản phẩm vào `.github/ISSUE_TEMPLATE/support.yml` và label
   mang tên slug trong GitHub Issues.
5. Chạy `node scripts/build.mjs` để sinh toàn bộ HTML và cập nhật `sitemap.xml`.
6. Kiểm tra bằng `node scripts/build.mjs --check`, desktop + mobile, đổi
   VI/EN (`?lang=en`), tắt JavaScript, và mọi link bấm tới đúng đích trước khi
   đẩy lên `main`.

## Hỗ trợ

Báo lỗi và hỗ trợ qua GitHub Issues của repo này; link Báo lỗi trên trang sản
phẩm mở sẵn mẫu và chọn sẵn sản phẩm theo đúng ngôn ngữ đang xem.

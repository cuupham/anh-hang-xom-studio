# Anh Hàng Xóm Studio

Trang nhà của các sản phẩm do Anh Hàng Xóm phát hành, chạy trên GitHub Pages tại
https://cuupham.github.io/anh-hang-xom-studio/

Câu chính: “Cần cù trong công việc, thân thiện trong cách sống.”

## Cấu trúc

- `index.html` — trang chủ trung tính đa sản phẩm. Danh mục sản phẩm render sẵn
  HTML tĩnh (tắt JavaScript vẫn đọc được); khi thêm sản phẩm, thêm một hàng
  `article.row` theo mẫu hai hàng hiện có, đồng bộ với dữ liệu trong
  `assets/products.js`.
- `<slug>/index.html` — trang riêng từng sản phẩm. Nội dung (mô tả, thông số,
  các bước, phạm vi, link) render từ `assets/products.js` theo
  `data-product="<slug>"`, không chép tay trong HTML.
- `<slug>/privacy/index.html` — chính sách quyền riêng tư. URL này gắn trên
  listing Microsoft Edge Add-ons, không đổi đường dẫn.
- `assets/products.js` — nguồn dữ liệu sản phẩm duy nhất (slug, tên, mô tả
  VI/EN, icon, ảnh giao diện, link cài đặt/báo lỗi, thông số, các bước, phạm
  vi). Đường dẫn tài sản tính từ gốc repo; JS cộng tiền tố theo cấp thư mục.
- `assets/site.css`, `assets/site.js` — khung giao diện và cơ chế ngôn ngữ
  dùng chung (`data-vi`/`data-en`, select Tiếng Việt/English, khóa
  `localStorage` là `ahx-lang`). Không font/CDN/analytics ngoài.
- `assets/logo.png`, `assets/favicon-32.png`, `assets/favicon-192.png`,
  `assets/og.png` — logo đỏ hồng–vàng–cobalt nền trong suốt và ảnh chia sẻ.
- `404.html`, `robots.txt`, `sitemap.xml`.
- `.github/ISSUE_TEMPLATE/` — mẫu báo lỗi/hỗ trợ, dropdown chọn sản phẩm.

Màu thương hiệu: đỏ hồng `#e8436b`, vàng `#ffc94d`, cobalt `#2456c8`, nền giấy
`#f7f5f0`, mực `#171a26`. Giao diện sáng cố định, không dark mode.

## Thêm sản phẩm mới

1. Thêm một mục vào `assets/products.js` theo schema hiện có.
2. Thêm một hàng `article.row` vào danh mục trong `index.html` (đánh số tiếp).
3. Tạo `<slug>/index.html` sao chép mẫu trang sản phẩm, đổi `data-product`,
   title, description, canonical.
4. Tạo `<slug>/privacy/index.html` theo mẫu trang chính sách hiện có.
5. Thêm icon và ảnh giao diện thật vào `assets/`.
6. Thêm lựa chọn sản phẩm vào `.github/ISSUE_TEMPLATE/support.yml` và label
   mang tên slug trong GitHub Issues.
7. Thêm URL trang sản phẩm và privacy vào `sitemap.xml`.
8. Kiểm tra desktop + mobile, đổi VI/EN, tắt JavaScript, mọi link bấm tới
   đúng đích trước khi đẩy lên `main`.

## Hỗ trợ

Báo lỗi và hỗ trợ qua GitHub Issues của repo này; link Báo lỗi trên trang sản
phẩm mở sẵn mẫu và chọn sẵn sản phẩm.

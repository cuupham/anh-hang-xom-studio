# Anh Hàng Xóm Studio

Trang chính sách quyền riêng tư (privacy policy) và hỗ trợ cho các sản phẩm của nhà phát hành **Anh Hàng Xóm**: tiện ích trình duyệt, ứng dụng di động/máy tính, game và công cụ web.

Repo này chỉ chứa tài liệu và trang tĩnh công khai. Mã nguồn sản phẩm không nằm ở đây.

Trang công khai: https://cuupham.github.io/anh-hang-xom-studio/

Hỗ trợ / báo lỗi: https://github.com/cuupham/anh-hang-xom-studio/issues

## Sản phẩm

| Sản phẩm | Microsoft Edge Add-ons | Privacy policy |
| --- | --- | --- |
| TikTok Keep Playing | https://microsoftedge.microsoft.com/addons/detail/tiktok-keep-playing/ahiniebejiacigeahjfndhnjggdgappn | https://cuupham.github.io/anh-hang-xom-studio/tiktok-keep-playing/privacy/ |
| YouTube Ad Shield | https://microsoftedge.microsoft.com/addons/detail/youtube-ad-shield/ifhpbgdbhpgcndemkepnoaboblnnapfl | https://cuupham.github.io/anh-hang-xom-studio/youtube-ad-shield/privacy/ |

## Cấu trúc thư mục

Mỗi sản phẩm một thư mục ở gốc repo, tên thư mục là slug của sản phẩm:

```text
<ten-san-pham>/
  privacy/
    index.html   <- trang privacy policy của sản phẩm đó
privacy/
  index.html     <- trang Quyền riêng tư chung, tự liệt kê policy từng sản phẩm từ assets/products.js
index.html       <- trang chủ, liệt kê sản phẩm và link privacy/hỗ trợ
assets/          <- hệ thiết kế dùng chung (site.css, site.js, favicon, logo sản phẩm)
assets/products.js <- danh mục sản phẩm: nguồn sự thật duy nhất cho trang chủ
.github/ISSUE_TEMPLATE/  <- mẫu báo lỗi/hỗ trợ
```

Trang dùng HTML/CSS/JS tĩnh thuần, không framework, không font/CDN/analytics bên ngoài: mở file là chạy, không gửi request nào tới bên thứ ba. Giao diện song ngữ VI/EN (mặc định tiếng Việt, nút chuyển ở header, lựa chọn lưu cục bộ), hỗ trợ chế độ tối theo hệ thống và `prefers-reduced-motion`.

## Thêm sản phẩm mới

1. Tạo thư mục `<ten-san-pham>/privacy/` với `index.html` là privacy policy của sản phẩm, viết riêng theo dữ liệu thật sản phẩm đó xử lí. Không chép policy của sản phẩm khác nếu hành vi dữ liệu khác nhau. Dùng chung `assets/site.css` + `assets/site.js` như trang privacy mẫu.
2. Thêm **một mục** vào `assets/products.js` (slug, tên, loại, logo trong `assets/`, mô tả song ngữ) và một dòng vào bảng ở README này. Trang chủ tự dựng thẻ sản phẩm và trang Quyền riêng tư chung tự liệt kê policy từ dữ liệu đó — không sửa `index.html` hay `privacy/index.html`. Link Quyền riêng tư ở chân trang chủ trỏ về trang chung này, không trỏ thẳng policy của một sản phẩm. 
3. Thêm sản phẩm vào dropdown chọn sản phẩm trong `.github/ISSUE_TEMPLATE/support.yml` và tạo label mang tên slug sản phẩm.
4. Sau khi đẩy lên `main`, mở URL privacy ở chế độ ẩn danh, kiểm tra HTTP 200 và nội dung hiển thị đúng trước khi điền vào hồ sơ store.

## Quy tắc URL

- URL privacy đã điền vào hồ sơ store (Microsoft Edge Add-ons, Chrome Web Store, App Store, Google Play, ...) **không được đổi**: không đổi tên repo, không đổi tên thư mục sản phẩm, không xóa trang. Store và người dùng cũ vẫn trỏ về URL đó.
- Cập nhật nội dung policy thì sửa tại chỗ trong cùng file và ghi ngày hiệu lực mới trên trang.
- Nếu buộc phải chuyển URL, giữ trang cũ làm trang chuyển hướng và cập nhật hồ sơ store trước khi gỡ.

## Quyền nội dung

Nội dung trong repo thuộc về Anh Hàng Xóm. Repo không cấp giấy phép mã nguồn; các trang ở đây chỉ để người dùng và store tham chiếu.

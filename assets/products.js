// Danh mục sản phẩm của Anh Hàng Xóm Studio — nguồn sự thật duy nhất cho trang chủ.
// Thêm sản phẩm mới = thêm MỘT mục vào mảng này (+ thư mục <slug>/privacy/ và logo trong assets/).
// Trang chủ tự dựng thẻ sản phẩm, trang privacy/ tự liệt kê policy từ dữ liệu này, không sửa HTML.
//
// Trường:
//   slug      thư mục sản phẩm, privacy ở <slug>/privacy/
//   name      tên hiển thị
//   category  "extension" | "app" | "game" | "web"
//   icon      đường dẫn logo trong assets/
//   desc      {vi, en} mô tả ngắn
//   feats     {vi: [...], en: [...]} tối đa 3 ý
//   store     (tùy chọn) {vi, en, url} nút cửa hàng, bỏ trống nếu chưa phát hành
//   demo      (tùy chọn) "switch" để hiện demo công tắc trong thẻ
window.AHX_PRODUCTS = [
  {
    slug: "tiktok-keep-playing",
    name: "TikTok Keep Playing",
    category: "extension",
    icon: "assets/tiktok-keep-playing.png",
    desc: {
      vi: "Đang nghe TikTok mà chuyển tab là mất tiếng? Bật một công tắc, video cứ phát tiếp ở nền trong lúc bạn làm việc khác.",
      en: "Listening to TikTok and the audio dies when you switch tabs? Flip one switch and it keeps playing in the background while you do other things."
    },
    feats: {
      vi: [
        "Chuyển tab, thu nhỏ cửa sổ hay chuyển ứng dụng — tiếng vẫn phát",
        "Một công tắc duy nhất, không cài đặt rườm rà",
        "Chỉ chạy trên TikTok web, không máy chủ, không theo dõi"
      ],
      en: [
        "Switch tabs, minimize the window, or change apps — audio keeps playing",
        "A single switch, no cluttered settings",
        "Runs only on TikTok web — no server, no tracking"
      ]
    },
    store: {
      vi: "Cài trên Edge Add-ons",
      en: "Get it on Edge Add-ons",
      url: "https://microsoftedge.microsoft.com/addons/detail/tiktok-keep-playing/ahiniebejiacigeahjfndhnjggdgappn"
    },
    demo: "switch"
  },
  {
    slug: "youtube-ad-shield",
    name: "YouTube Ad Shield",
    category: "extension",
    icon: "assets/youtube-ad-shield.png",
    desc: {
      vi: "Lọc lịch quảng cáo YouTube ngay từ đầu để video phát liền mạch; quảng cáo nào lọt qua sẽ bị tắt tiếng và tự bỏ qua. Đã có trên Microsoft Edge Add-ons.",
      en: "Filters YouTube ad schedules up front so videos play uninterrupted; any ad that slips through is muted and skipped automatically. Now available on Microsoft Edge Add-ons."
    },
    feats: {
      vi: [
        "Chỉ chạy trên trang xem video YouTube desktop",
        "Năm công tắc rõ ràng, xem được số quảng cáo đã lọc",
        "Không máy chủ, không theo dõi, không tải mã từ xa"
      ],
      en: [
        "Runs only on YouTube desktop watch pages",
        "Five clear toggles, with visible filtered-ad counters",
        "No server, no tracking, no remote code"
      ]
    },
    store: {
      vi: "Cài trên Edge Add-ons",
      en: "Get it on Edge Add-ons",
      url: "https://microsoftedge.microsoft.com/addons/detail/youtube-ad-shield/ifhpbgdbhpgcndemkepnoaboblnnapfl"
    }
  }
];

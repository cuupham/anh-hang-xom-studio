// Nguồn dữ liệu danh mục và sản phẩm duy nhất cho Anh Hàng Xóm Studio.
// Thêm sản phẩm mới: thêm mục vào AHX_PRODUCTS, tạo src/privacy/<slug>.html,
// thêm lựa chọn vào .github/ISSUE_TEMPLATE/support.yml rồi chạy `node scripts/build.mjs`.

window.AHX_CATEGORIES = [
  {
    "id": "extension",
    "icon": "extension",
    "label": { "vi": "Extension", "en": "Extensions" },
    "hint": { "vi": "Tiện ích trình duyệt", "en": "Browser add-ons" }
  },
  {
    "id": "app",
    "icon": "app",
    "label": { "vi": "App", "en": "Apps" },
    "hint": { "vi": "Máy tính & điện thoại", "en": "Desktop & mobile" }
  },
  {
    "id": "web",
    "icon": "web",
    "label": { "vi": "Web Tool", "en": "Web Tools" },
    "hint": { "vi": "Mở web dùng ngay", "en": "Instant browser tools" }
  },
  {
    "id": "cli",
    "icon": "cli",
    "label": { "vi": "CLI & Script", "en": "CLI & Scripts" },
    "hint": { "vi": "Công cụ dòng lệnh", "en": "Terminal & scripts" }
  }
];

window.AHX_PRODUCTS = [
  {
    "slug": "tiktok-keep-playing",
    "category": "extension",
    "status": "live",
    "platform": { "vi": "Microsoft Edge", "en": "Microsoft Edge" },
    "name": "TikTok Keep Playing",
    "icon": "assets/tiktok-keep-playing-icon.png",
    "shot": "assets/tiktok-keep-playing-ui.png",
    "shotW": 508,
    "shotH": 256,
    "shotClass": "",
    "install": "https://microsoftedge.microsoft.com/addons/detail/tiktok-keep-playing/ahiniebejiacigeahjfndhnjggdgappn",
    "ctaLabel": { "vi": "Cài đặt", "en": "Install" },
    "ctaDetail": { "vi": "Cài đặt trên Edge Add-ons", "en": "Install from Edge Add-ons" },
    "privacyMeta": "TikTok Keep Playing không thu thập, không truyền, không bán dữ liệu của bạn. Chính sách quyền riêng tư đầy đủ của Anh Hàng Xóm.",
    "desc": {
      "vi": "Giữ tiếng TikTok phát tiếp khi chuyển tab, thu nhỏ cửa sổ hay chuyển ứng dụng. Một công tắc, bật là nghe.",
      "en": "Keeps TikTok audio playing when you switch tabs, minimize the window or change apps. One switch, on and listening."
    },
    "highlights": [
      { "label": { "vi": "Điều khiển", "en": "Controls" }, "value": { "vi": "1 công tắc", "en": "1 switch" } },
      { "label": { "vi": "Lưu trữ", "en": "Storage" }, "value": { "vi": "Chỉ trạng thái công tắc", "en": "Switch state only" } }
    ],
    "lede": {
      "vi": "Chuyển tab mà tiếng TikTok vẫn phát. Nghe tiếp trong lúc làm việc khác, không cần giữ tab ở phía trước.",
      "en": "Switch tabs and TikTok keeps playing. Keep listening while you do something else, no need to keep the tab in front."
    },
    "howTitle": { "vi": "Cách dùng", "en": "How it works" },
    "specs": [
      { "label": { "vi": "Thể loại", "en": "Category" }, "value": { "vi": "Extension", "en": "Extension" } },
      { "label": { "vi": "Nền tảng", "en": "Platform" }, "value": { "vi": "Microsoft Edge", "en": "Microsoft Edge" } },
      { "label": { "vi": "Điều khiển", "en": "Controls" }, "value": { "vi": "Một công tắc", "en": "One switch" } },
      { "label": { "vi": "Dữ liệu", "en": "Data" }, "value": { "vi": "Chỉ lưu trạng thái công tắc", "en": "Only the switch state" } }
    ],
    "steps": [
      {
        "title": { "vi": "Cài đặt", "en": "Install" },
        "body": {
          "vi": "Cài từ Microsoft Edge Add-ons, ghim biểu tượng lên thanh công cụ.",
          "en": "Install from Microsoft Edge Add-ons and pin the icon to the toolbar."
        }
      },
      {
        "title": { "vi": "Bật công tắc", "en": "Turn it on" },
        "body": {
          "vi": "Mở TikTok, bấm biểu tượng và bật công tắc duy nhất.",
          "en": "Open TikTok, click the icon and flip the single switch."
        }
      },
      {
        "title": { "vi": "Chuyển tab", "en": "Switch tabs" },
        "body": {
          "vi": "Chuyển sang tab khác, tiếng vẫn phát tiếp ở nền.",
          "en": "Move to another tab and the audio keeps playing in the background."
        }
      }
    ],
    "scope": {
      "vi": "chỉ giữ tiếng phát ở nền. Không tự động cuộn feed, không tải video, không chặn quảng cáo. LIVE nằm ngoài phạm vi.",
      "en": "background audio only. No feed automation, no downloads, no ad blocking. LIVE is out of scope."
    },
    "privacy": "tiktok-keep-playing/privacy/",
    "report": {
      "vi": "https://github.com/cuupham/anh-hang-xom-studio/issues/new?template=support.yml&product=TikTok%20Keep%20Playing&title=%5BTikTok%20Keep%20Playing%5D%20B%C3%A1o%20l%E1%BB%97i%20%2F%20H%E1%BB%97%20tr%E1%BB%A3",
      "en": "https://github.com/cuupham/anh-hang-xom-studio/issues/new?template=support.yml&product=TikTok%20Keep%20Playing&title=%5BTikTok%20Keep%20Playing%5D%20Bug%20report%20%2F%20Support"
    }
  },
  {
    "slug": "youtube-ad-shield",
    "category": "extension",
    "status": "live",
    "platform": { "vi": "Microsoft Edge", "en": "Microsoft Edge" },
    "name": "YouTube Ad Shield",
    "icon": "assets/youtube-ad-shield-icon.png",
    "shot": "assets/youtube-ad-shield-ui.png",
    "shotW": 274,
    "shotH": 676,
    "shotClass": "yt",
    "install": "https://microsoftedge.microsoft.com/addons/detail/youtube-ad-shield/ifhpbgdbhpgcndemkepnoaboblnnapfl",
    "ctaLabel": { "vi": "Cài đặt", "en": "Install" },
    "ctaDetail": { "vi": "Cài đặt trên Edge Add-ons", "en": "Install from Edge Add-ons" },
    "privacyMeta": "YouTube Ad Shield không thu thập, không gửi, không bán dữ liệu của bạn. Chính sách quyền riêng tư đầy đủ của Anh Hàng Xóm.",
    "desc": {
      "vi": "Lọc lịch quảng cáo YouTube trước khi phát. Quảng cáo lọt qua sẽ bị tắt tiếng và bỏ qua khi có thể.",
      "en": "Filters YouTube ad schedules before playback. Ads that slip through are muted and skipped when possible."
    },
    "highlights": [
      { "label": { "vi": "Xử lí", "en": "Filtering" }, "value": { "vi": "3 lớp tại chỗ", "en": "3 local layers" } },
      { "label": { "vi": "Dữ liệu", "en": "Data" }, "value": { "vi": "Không lưu mã video", "en": "No video IDs" } }
    ],
    "lede": {
      "vi": "Lọc lịch quảng cáo trước khi video phát. Quảng cáo lọt qua sẽ bị tắt tiếng và bỏ qua khi có thể, quảng cáo phụ bị ẩn đi.",
      "en": "Filters ad schedules before the video plays. Ads that slip through are muted and skipped when possible, companion ads are hidden."
    },
    "howTitle": { "vi": "Ba lớp xử lí", "en": "Three layers" },
    "specs": [
      { "label": { "vi": "Thể loại", "en": "Category" }, "value": { "vi": "Extension", "en": "Extension" } },
      { "label": { "vi": "Nền tảng", "en": "Platform" }, "value": { "vi": "Microsoft Edge", "en": "Microsoft Edge" } },
      { "label": { "vi": "Điều khiển", "en": "Controls" }, "value": { "vi": "Năm công tắc, bộ đếm tại chỗ", "en": "Five toggles, local counters" } },
      { "label": { "vi": "Dữ liệu", "en": "Data" }, "value": { "vi": "Không lưu mã video", "en": "No video IDs stored" } }
    ],
    "steps": [
      {
        "title": { "vi": "Lọc trước", "en": "Filter first" },
        "body": {
          "vi": "Lịch quảng cáo bị lọc khỏi dữ liệu phát trước khi video bắt đầu.",
          "en": "Ad schedules are filtered from playback data before the video starts."
        }
      },
      {
        "title": { "vi": "Chặn lọt", "en": "Catch slips" },
        "body": {
          "vi": "Quảng cáo lọt qua bị tắt tiếng và bỏ qua ngay khi có thể.",
          "en": "Ads that slip through are muted and skipped as soon as possible."
        }
      },
      {
        "title": { "vi": "Ẩn quảng cáo phụ", "en": "Hide companions" },
        "body": {
          "vi": "Quảng cáo đi kèm và lớp phủ trên trang xem bị ẩn đi.",
          "en": "Companion and overlay ads on the watch page are hidden."
        }
      }
    ],
    "scope": {
      "vi": "cam kết cho trang xem video YouTube trên máy tính. Shorts, LIVE, Music và video nhúng chỉ bảo đảm không làm hỏng trang.",
      "en": "committed for YouTube desktop watch pages. Shorts, LIVE, Music and embeds are only guaranteed not to break."
    },
    "privacy": "youtube-ad-shield/privacy/",
    "report": {
      "vi": "https://github.com/cuupham/anh-hang-xom-studio/issues/new?template=support.yml&product=YouTube%20Ad%20Shield&title=%5BYouTube%20Ad%20Shield%5D%20B%C3%A1o%20l%E1%BB%97i%20%2F%20H%E1%BB%97%20tr%E1%BB%A3",
      "en": "https://github.com/cuupham/anh-hang-xom-studio/issues/new?template=support.yml&product=YouTube%20Ad%20Shield&title=%5BYouTube%20Ad%20Shield%5D%20Bug%20report%20%2F%20Support"
    }
  }
];

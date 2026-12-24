// Nguồn dữ liệu sản phẩm duy nhất. Thêm sản phẩm: thêm một mục vào mảng này,
// tạo thư mục <slug>/ theo mẫu trang sản phẩm và <slug>/privacy/, thêm lựa chọn
// vào .github/ISSUE_TEMPLATE/support.yml. Đường dẫn tài sản tính từ gốc repo.
window.AHX_PRODUCTS = [
  {
    "slug": "tiktok-keep-playing",
    "name": "TikTok Keep Playing",
    "icon": "assets/tiktok-keep-playing-icon.png",
    "shot": "assets/tiktok-keep-playing-ui.png",
    "shotClass": "",
    "install": "https://microsoftedge.microsoft.com/addons/detail/tiktok-keep-playing/ahiniebejiacigeahjfndhnjggdgappn",
    "desc": {
      "vi": "Giữ tiếng TikTok phát tiếp khi chuyển tab, thu nhỏ cửa sổ hay chuyển ứng dụng. Một công tắc, bật là nghe.",
      "en": "Keeps TikTok audio playing when you switch tabs, minimize the window or change apps. One switch, on and listening."
    },
    "lede": {
      "vi": "Chuyển tab mà tiếng TikTok vẫn phát. Nghe tiếp trong lúc làm việc khác, không cần giữ tab ở phía trước.",
      "en": "Switch tabs and TikTok keeps playing. Keep listening while you do something else, no need to keep the tab in front."
    },
    "howTitle": {
      "vi": "Cách dùng",
      "en": "How it works"
    },
    "specs": [
      {
        "label": {
          "vi": "Nền tảng",
          "en": "Platform"
        },
        "value": {
          "vi": "Microsoft Edge",
          "en": "Microsoft Edge"
        }
      },
      {
        "label": {
          "vi": "Điều khiển",
          "en": "Controls"
        },
        "value": {
          "vi": "Một công tắc",
          "en": "One switch"
        }
      },
      {
        "label": {
          "vi": "Quyền",
          "en": "Permissions"
        },
        "value": {
          "vi": "storage, scripting · TikTok",
          "en": "storage, scripting · TikTok"
        }
      },
      {
        "label": {
          "vi": "Dữ liệu",
          "en": "Data"
        },
        "value": {
          "vi": "Chỉ lưu trạng thái công tắc",
          "en": "Only the switch state"
        }
      }
    ],
    "steps": [
      {
        "title": {
          "vi": "Cài đặt",
          "en": "Install"
        },
        "body": {
          "vi": "Cài từ Microsoft Edge Add-ons, ghim biểu tượng lên thanh công cụ.",
          "en": "Install from Microsoft Edge Add-ons and pin the icon to the toolbar."
        }
      },
      {
        "title": {
          "vi": "Bật công tắc",
          "en": "Turn it on"
        },
        "body": {
          "vi": "Mở TikTok, bấm biểu tượng và bật công tắc duy nhất.",
          "en": "Open TikTok, click the icon and flip the single switch."
        }
      },
      {
        "title": {
          "vi": "Chuyển tab",
          "en": "Switch tabs"
        },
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
    "report": "https://github.com/cuupham/anh-hang-xom-studio/issues/new?template=support.yml&title=%5BTikTok%20Keep%20Playing%5D%20B%C3%A1o%20l%E1%BB%97i%20%2F%20H%E1%BB%97%20tr%E1%BB%A3"
  },
  {
    "slug": "youtube-ad-shield",
    "name": "YouTube Ad Shield",
    "icon": "assets/youtube-ad-shield-icon.png",
    "shot": "assets/youtube-ad-shield-ui.png",
    "shotClass": "yt",
    "install": "https://microsoftedge.microsoft.com/addons/detail/youtube-ad-shield/ifhpbgdbhpgcndemkepnoaboblnnapfl",
    "desc": {
      "vi": "Lọc lịch quảng cáo YouTube trước khi phát. Quảng cáo lọt qua sẽ bị tắt tiếng và bỏ qua khi có thể.",
      "en": "Filters YouTube ad schedules before playback. Ads that slip through are muted and skipped when possible."
    },
    "lede": {
      "vi": "Lọc lịch quảng cáo trước khi video phát. Quảng cáo lọt qua sẽ bị tắt tiếng và bỏ qua khi có thể, quảng cáo phụ bị ẩn đi.",
      "en": "Filters ad schedules before the video plays. Ads that slip through are muted and skipped when possible, companion ads are hidden."
    },
    "howTitle": {
      "vi": "Ba lớp xử lí",
      "en": "Three layers"
    },
    "specs": [
      {
        "label": {
          "vi": "Nền tảng",
          "en": "Platform"
        },
        "value": {
          "vi": "Microsoft Edge",
          "en": "Microsoft Edge"
        }
      },
      {
        "label": {
          "vi": "Điều khiển",
          "en": "Controls"
        },
        "value": {
          "vi": "Năm công tắc, bộ đếm tại chỗ",
          "en": "Five toggles, local counters"
        }
      },
      {
        "label": {
          "vi": "Quyền",
          "en": "Permissions"
        },
        "value": {
          "vi": "storage, scripting · YouTube",
          "en": "storage, scripting · YouTube"
        }
      },
      {
        "label": {
          "vi": "Dữ liệu",
          "en": "Data"
        },
        "value": {
          "vi": "Không lưu mã video",
          "en": "No video IDs stored"
        }
      }
    ],
    "steps": [
      {
        "title": {
          "vi": "Lọc trước",
          "en": "Filter first"
        },
        "body": {
          "vi": "Lịch quảng cáo bị lọc khỏi dữ liệu phát trước khi video bắt đầu.",
          "en": "Ad schedules are filtered from playback data before the video starts."
        }
      },
      {
        "title": {
          "vi": "Chặn lọt",
          "en": "Catch slips"
        },
        "body": {
          "vi": "Quảng cáo lọt qua bị tắt tiếng và bỏ qua ngay khi có thể.",
          "en": "Ads that slip through are muted and skipped as soon as possible."
        }
      },
      {
        "title": {
          "vi": "Ẩn quảng cáo phụ",
          "en": "Hide companions"
        },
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
    "report": "https://github.com/cuupham/anh-hang-xom-studio/issues/new?template=support.yml&title=%5BYouTube%20Ad%20Shield%5D%20B%C3%A1o%20l%E1%BB%97i%20%2F%20H%E1%BB%97%20tr%E1%BB%A3"
  }
];

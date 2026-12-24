/* Shared DNCR EN / VI language toggle (persisted in localStorage) */
(function () {
  const STORAGE_KEY = "dncr_lang";

  const VI = {
    // Shared brand / nav / footer
    "brand.location": "Radio Nghe Nhìn · Miền Trung Việt Nam",
    "nav.onair": "Đang phát",
    "nav.clipsmas": "Clipsmas",
    "nav.about": "Giới thiệu",
    "nav.schedule": "Lịch phát",
    "nav.archive": "Lưu trữ",
    "nav.involved": "Tham gia",
    "mnav.onair": "Đang phát",
    "mnav.clipsmas": "12 Days of Clipsmas",
    "mnav.about": "Về DNCR",
    "mnav.schedule": "Lịch phát sóng",
    "mnav.archive": "Kho lưu trữ",
    "mnav.involved": "Tham gia",
    "mnav.youtube": "Kênh YouTube",
    "status.offair": "Ngoài giờ · Lưu trữ",
    "status.onair": "Đang lên sóng",
    "status.opencall": "Đang mở đăng ký",
    "status.premieres": "12 Công chiếu",
    "footer.tagline": "DA NANG COMMUNITY RADIO — RADIO NGHE NHÌN TỪ MIỀN TRUNG VIỆT NAM",

    // Player & hero
    "mini.playing": "Đang phát thu nhỏ",
    "mini.restore": "Về khung chính ↑",
    "mini.expand": "Mở rộng ↑",
    "player.mode.premiere": "● Công chiếu sắp tới",
    "player.mode.live": "● Đang phát trực tiếp",
    "player.mode.latest": "Phiên phát mới nhất",
    "player.mode.archive": "Phiên lưu trữ",
    "player.returnLive": "● Về phát trực tiếp",
    "player.theater": "Rạp chiếu",
    "player.copyLink": "Sao chép link",
    "player.copied": "Đã chép ✓",
    "nextlive.badge": "● Phát trực tiếp kế tiếp",
    "nextlive.fullSchedule": "Xem lịch đầy đủ ↓",

    // Filmstrip
    "reel.title": "Các phiên gần đây",
    "reel.hint": "Kéo để tua · ← / → để chuyển",
    "reel.pause": "Tạm dừng",
    "reel.resume": "Tiếp tục",

    // About & Community
    "about.title": "Giới thiệu & Cộng đồng",
    "about.eyebrow": "Radio Nghe Nhìn Độc Lập",
    "about.heading": "Lan tỏa âm thanh & văn hóa underground từ Đà Nẵng.",
    "about.p1":
      "Da Nang Community Radio (DNCR) là nền tảng livestream và lưu trữ độc lập do cộng đồng vận hành, ghi lại các DJ, nghệ sĩ điện tử biểu diễn live, selector và những tiếng nói sáng tạo từ miền Trung Việt Nam cùng các nghệ sĩ khách mời quốc tế.",
    "about.p2":
      "Chúng tôi phát trực tiếp các buổi chơi nhạc, phỏng vấn và hợp tác lễ hội từ studio, quán cà phê và bên bờ sông — lưu giữ trọn vẹn mỗi phiên phát trong kho lưu trữ mở.",
    "community.eyebrow": "Tham gia cùng DNCR",
    "community.heading": "Cùng xây dựng làn sóng cộng đồng.",
    "community.p1":
      "Bạn sắp ghé Đà Nẵng với túi đĩa hay bộ live rig? Hay muốn phụ trách âm thanh, quay phim, hình ảnh, ánh sáng và biên tập hậu trường? Cả hai vị trí đều đang mở cho năm 2027.",
    "community.host": "Đăng ký Show / DJ Set",
    "community.volunteer": "Tình nguyện cùng DNCR",

    // Schedule
    "schedule.title": "Lịch phát sóng sắp tới",
    "schedule.hint": "Chủ nhật · Phát trực tiếp trên YouTube",
    "tz.ict": "ICT (Đà Nẵng)",
    "tz.local": "Giờ địa phương",
    "schedule.openTitle": "Khung giờ Chủ nhật mở — Tháng 1 & 2/2027",
    "schedule.openDesc":
      "Các khung phát sóng (14:00–18:00 ICT) đang mở cho DJ khách mời, nghệ sĩ live, selector địa phương và các tập thể cộng đồng.",
    "schedule.pitchCta": "Đăng ký show →",

    // Full Archive
    "archive.title": "Toàn bộ lưu trữ",
    "archive.searchPlaceholder": "Tìm DJ, lễ hội, tập phát sóng…",
    "archive.filter.all": "Tất cả",
    "archive.filter.dj": "DJ Set",
    "archive.filter.interview": "Phỏng vấn & Trò chuyện",
    "archive.filter.collab": "Hợp tác",
    "archive.loadMore": "Xem thêm",
    "archive.showAll": "Hiện tất cả",

    // Clipsmas page
    "clipsmas.eyebrow": "● Chuỗi công chiếu mùa lễ · 21/12/2026 – 01/01/2027",
    "clipsmas.lead":
      "Mỗi ngày một bản công chiếu DJ set hoàn toàn mới từ hôm nay đến ngày đầu năm mới. Những phiên phát chưa từng công bố, các màn hợp tác câu lạc bộ và các selector được yêu thích tại miền Trung Việt Nam — lên sóng hằng ngày trên Da Nang Community Radio.",
    "clipsmas.cta.watch": "Xem công chiếu Ngày 04 ↗",
    "clipsmas.cta.sub": "Đăng ký nhận thông báo ↗",
    "clipsmas.spotlight.title": "Tiêu điểm Ngày 04",
    "clipsmas.spotlight.hint": "Công chiếu hôm nay",
    "clipsmas.spotlight.kicker": "● Ngày 04 · Công chiếu hôm nay",
    "clipsmas.spotlight.notify": "Nhận thông báo / Xem ↗",
    "clipsmas.spotlight.stage": "Mở trên trang chính →",
    "clipsmas.cal.title": "Lịch phát hành 12 ngày",
    "clipsmas.cal.hint": "Mỗi ngày một bản công chiếu DJ set mới",
    "clipsmas.callout.title": "Đừng bỏ lỡ bất kỳ phiên nào.",
    "clipsmas.callout.copy":
      "Nghệ sĩ mới sẽ được hé lộ mỗi ngày đến hết 1/1. Đăng ký kênh YouTube và theo dõi @danangcommunityradio trên Instagram để nhận thông báo — hoặc đón xem buổi phát trực tiếp Chủ nhật 27/12.",
    "clipsmas.callout.cta": "Lịch phát trực tiếp 27/12 →",

    // Get Involved page
    "gi.eyebrow": "Mở đăng ký cộng đồng · Tháng 1–2/2027",
    "gi.title": "Tham gia cùng DNCR",
    "gi.lead":
      "Da Nang Community Radio được vận hành bởi nghệ sĩ, selector, kỹ sư âm thanh, người làm phim, nhà thiết kế và cộng đồng. Chọn một hướng bên dưới để đăng ký buổi phát sóng Chủ nhật hoặc tham gia đội ngũ sản xuất.",
    "gi.tab.host.kicker": "Hướng 01 · Lên sóng",
    "gi.tab.host.title": "Đăng ký Show / DJ Set",
    "gi.tab.host.desc": "Đề xuất DJ set, buổi live hardware, phỏng vấn hoặc takeover cho khung giờ Chủ nhật ICT.",
    "gi.tab.vol.kicker": "Hướng 02 · Đội ngũ",
    "gi.tab.vol.title": "Tình nguyện cùng DNCR",
    "gi.tab.vol.desc": "Hỗ trợ âm thanh, quay phim, ánh sáng, thiết kế, mạng xã hội hoặc đón tiếp nghệ sĩ.",
    "gi.submit.host": "Xem lại & Gửi đăng ký →",
    "gi.submit.vol": "Xem lại & Gửi hồ sơ →",
    "gi.confirm.badge": "✓ Sẵn sàng gửi",
    "gi.confirm.title": "Bản tóm tắt đã sẵn sàng",
    "gi.confirm.email": "Gửi qua Email ↗",
    "gi.confirm.copy": "Sao chép tóm tắt",
    "gi.confirm.edit": "Chỉnh sửa / Gửi lại",
    "gi.side.guidelines": "Hướng dẫn phát sóng",
    "gi.side.dates": "Các Chủ nhật còn trống",
    "gi.side.values": "Giá trị cộng đồng",
    "gi.side.contact": "Liên hệ trực tiếp",

    // 404 page
    "err.code": "Lỗi 404 · Mất tần số",
    "err.title": "Không tìm thấy tín hiệu.",
    "err.copy": "Liên kết bạn vừa truy cập không khớp với phiên phát, lịch trình hay trang nào trên Da Nang Community Radio.",
    "err.back": "Về trang đang phát →",
  };

  const defaults = new Map();
  let currentLang = "en";

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "vi" || saved === "en") currentLang = saved;
  } catch (_) {}

  function captureDefaults() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (!defaults.has(el)) defaults.set(el, el.textContent);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = "ph:" + el.getAttribute("data-i18n-placeholder");
      if (!defaults.has(el)) defaults.set(el, { placeholder: el.getAttribute("placeholder") || "" });
    });
  }

  function applyLang(lang, { persist = false } = {}) {
    currentLang = lang === "vi" ? "vi" : "en";
    document.documentElement.lang = currentLang;

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, currentLang);
      } catch (_) {}
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (currentLang === "vi" && VI[key]) {
        el.textContent = VI[key];
      } else if (defaults.has(el)) {
        el.textContent = defaults.get(el);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (currentLang === "vi" && VI[key]) {
        el.setAttribute("placeholder", VI[key]);
      } else if (defaults.has(el)) {
        el.setAttribute("placeholder", defaults.get(el).placeholder);
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    window.dispatchEvent(new CustomEvent("dncr:langchange", { detail: { lang: currentLang } }));
  }

  function mountToggle() {
    const headerMeta = document.querySelector(".header-meta");
    if (headerMeta && !document.getElementById("lang-toggle")) {
      const wrap = document.createElement("div");
      wrap.id = "lang-toggle";
      wrap.className = "lang-toggle";
      wrap.setAttribute("role", "group");
      wrap.setAttribute("aria-label", "Language");

      const enBtn = document.createElement("button");
      enBtn.type = "button";
      enBtn.className = "lang-btn";
      enBtn.setAttribute("data-lang-btn", "en");
      enBtn.setAttribute("aria-label", "Switch to English");
      enBtn.textContent = "EN";

      const viBtn = document.createElement("button");
      viBtn.type = "button";
      viBtn.className = "lang-btn";
      viBtn.setAttribute("data-lang-btn", "vi");
      viBtn.setAttribute("aria-label", "Chuyển sang Tiếng Việt");
      viBtn.textContent = "VI";

      enBtn.addEventListener("click", () => applyLang("en", { persist: true }));
      viBtn.addEventListener("click", () => applyLang("vi", { persist: true }));

      wrap.appendChild(enBtn);
      wrap.appendChild(viBtn);

      const menuBtn = document.getElementById("mobile-menu-btn");
      if (menuBtn) {
        headerMeta.insertBefore(wrap, menuBtn);
      } else {
        headerMeta.appendChild(wrap);
      }
    }
  }

  window.DNCR_I18N = {
    getLang: () => currentLang,
    t: (key, fallback) => (currentLang === "vi" && VI[key] ? VI[key] : fallback),
    setLang: (lang) => applyLang(lang, { persist: true }),
  };

  captureDefaults();
  mountToggle();
  if (currentLang === "vi") {
    applyLang("vi");
  } else {
    applyLang("en");
  }
})();

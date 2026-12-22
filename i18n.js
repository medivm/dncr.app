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
    "player.mode.premiered": "● Đã công chiếu hôm nay",
    "player.liveFrom": "Phát sóng từ Đà Nẵng",
    "player.linkReady": "Link đã sẵn sàng",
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
    "tz.localShort": "Địa phương",
    "schedule.empty": "Đội hình tiếp theo sẽ sớm được công bố. Phát trực tiếp Chủ nhật, 14:00–18:00 ICT.",
    "slot.interview": "Phỏng vấn",
    "slot.live": "Live",
    "slot.djset": "DJ Set",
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
    "archive.playing": "Đang phát",
    "archive.sessions": "phiên",
    "archive.empty": "Không có phiên nào khớp với tìm kiếm hoặc bộ lọc. Hãy xóa từ khóa hoặc chọn Tất cả.",
    "archive.loadMore": "Xem thêm",
    "archive.showAll": "Hiện tất cả",

    // Clipsmas page
    "clipsmas.eyebrow": "● Chuỗi công chiếu mùa lễ · 21/12/2026 – 01/01/2027",
    "clipsmas.lead":
      "Mỗi ngày một bản công chiếu DJ set hoàn toàn mới từ hôm nay đến ngày đầu năm mới. Những phiên phát chưa từng công bố, các màn hợp tác câu lạc bộ và các selector được yêu thích tại miền Trung Việt Nam — lên sóng hằng ngày trên Da Nang Community Radio.",
    "clipsmas.cta.sub": "Đăng ký nhận thông báo ↗",
    "clipsmas.day": "Ngày",
    "clipsmas.range": "21/12 → 01/01",
    "clipsmas.announced": "đã công bố",
    "clipsmas.spotlight": "Tiêu điểm",
    "clipsmas.watchPremiere": "Xem công chiếu",
    "clipsmas.nextDrop": "Phiên kế tiếp",
    "clipsmas.soon": "Nghệ sĩ sắp được công bố",
    "clipsmas.complete": "Đã công chiếu trọn bộ",
    "clipsmas.happyNewYear": "Chúc mừng năm mới từ DNCR",
    "clipsmas.tba": "Nghệ sĩ sẽ công bố sau",
    "clipsmas.timeTba": "Công chiếu hằng ngày · Giờ sẽ công bố",
    "clipsmas.premieres": "Công chiếu",
    "clipsmas.pill.premiered": "Đã công chiếu",
    "clipsmas.pill.set": "Đã lên lịch",
    "clipsmas.pill.unannounced": "Chưa công bố",
    "clipsmas.watch": "Xem ↗",
    "clipsmas.notify": "Nhận thông báo / Xem ↗",
    "clipsmas.note.opening": "Phiên mở màn 12 Days of Clipsmas",
    "clipsmas.note.finale": "Phiên kết ngày đầu năm mới",
    "clipsmas.note.sunday": "Cùng ngày: phát trực tiếp Chủ nhật (14:00 ICT) →",
    "clipsmas.note.today": "Công chiếu hôm nay",
    "clipsmas.note.tomorrow": "Công chiếu ngày mai",
    "clipsmas.note.next": "Công chiếu kế tiếp",
    "clipsmas.note.latest": "Công chiếu mới nhất",
    "clipsmas.spotlight.watch": "Xem trên YouTube ↗",
    "clipsmas.spotlight.notify": "Nhận thông báo / Xem ↗",
    "clipsmas.spotlight.stage": "Mở trên trang chính →",
    "clipsmas.cal.title": "Lịch phát hành 12 ngày",
    "clipsmas.cal.hint": "Mỗi ngày một bản công chiếu DJ set mới",
    "clipsmas.callout.title": "Đừng bỏ lỡ bất kỳ phiên nào.",
    "clipsmas.callout.copy":
      "Nghệ sĩ mới sẽ được hé lộ mỗi ngày đến hết 1/1. Đăng ký kênh YouTube và theo dõi @danangcommunityradio trên Instagram để nhận thông báo — hoặc đón xem các buổi phát trực tiếp vào Chủ nhật.",
    "clipsmas.callout.cta": "Lịch phát trực tiếp →",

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
    "gi.f.artist": "Tên / Nghệ danh",
    "gi.f.name": "Họ tên",
    "gi.f.visiting": "Nơi ở / Thời gian ghé thăm",
    "gi.f.location": "Nơi ở",
    "gi.f.format": "Hình thức",
    "gi.f.window": "Khung giờ Chủ nhật mong muốn (ICT)",
    "gi.f.genres": "Thể loại / Phong cách",
    "gi.f.mix": "Link mix / clip",
    "gi.f.bio": "Ý tưởng show & Giới thiệu",
    "gi.f.roles": "Vị trí (chọn một hoặc nhiều)",
    "gi.f.availability": "Thời gian có thể tham gia",
    "gi.f.portfolio": "Link portfolio / sản phẩm",
    "gi.f.experience": "Kinh nghiệm & Vì sao chọn DNCR",
    "gi.ph.artist": "VD: tên DJ / dự án",
    "gi.ph.name": "Họ tên đầy đủ",
    "gi.ph.instagram": "@tài khoản hoặc link trang cá nhân",
    "gi.ph.visiting": "VD: sống tại Đà Nẵng / ghé thăm 12–20/1",
    "gi.ph.location": "VD: Đà Nẵng, Hội An, từ xa",
    "gi.ph.genres": "VD: Deep House, Dub, Breakbeat, Ambient",
    "gi.ph.bio": "Kể cho chúng tôi về âm nhạc của bạn, thiết bị hoặc cộng sự đặc biệt, và điều bạn muốn chia sẻ trên DNCR.",
    "gi.ph.availability": "VD: Chủ nhật 13:00–18:00 ICT, từ xa trong tuần",
    "gi.ph.experience": "Chia sẻ đôi nét về bản thân, kỹ năng bạn muốn rèn luyện và điều khiến bạn hứng thú với radio cộng đồng tại Đà Nẵng.",
    "gi.o.select": "Chọn hình thức…",
    "gi.o.dj": "DJ Set (60 phút)",
    "gi.o.live": "Live Set / Hardware / Hybrid",
    "gi.o.talk": "Phỏng vấn & Trò chuyện (30 phút)",
    "gi.o.takeover": "Takeover của tập thể / hãng đĩa (2–4 giờ)",
    "gi.o.flexible": "Linh hoạt — Chủ nhật nào còn trống",
    "gi.o.jan1": "Tháng 1/2027 · 14:00–16:00 ICT",
    "gi.o.jan2": "Tháng 1/2027 · 16:00–18:00 ICT",
    "gi.o.feb1": "Tháng 2/2027 · 14:00–16:00 ICT",
    "gi.o.feb2": "Tháng 2/2027 · 16:00–18:00 ICT",
    "gi.o.midweek": "Thu trước trong tuần (linh hoạt)",
    "gi.r.audio": "Âm thanh & Kỹ thuật stream",
    "gi.r.camera": "Quay phim & Video",
    "gi.r.lighting": "Ánh sáng & Bối cảnh",
    "gi.r.design": "Thiết kế đồ họa & Motion",
    "gi.r.social": "Mạng xã hội & Biên tập",
    "gi.r.hospitality": "Đón tiếp nghệ sĩ",
    "gi.status.host": "Tạo sẵn nội dung đăng ký để bạn gửi email đến hello@dncr.app.",
    "gi.status.vol": "Tạo sẵn bản tóm tắt để bạn gửi email đến hello@dncr.app.",
    "gi.submitting": "Đang gửi…",
    "gi.received.title": "Đã nhận đăng ký",
    "gi.received.copy": "Cảm ơn bạn đã liên hệ với DNCR! Chúng tôi đã nhận được đăng ký. Bản sao bên dưới để bạn lưu lại.",
    "gi.confirm.copyText": "Thông tin đã đầy đủ. Gửi bản tóm tắt này cho chúng tôi qua email, hoặc sao chép để dán vào tin nhắn Instagram hay ứng dụng email của bạn.",
    "gi.confirm.next": "Còn một bước: nhấn \"Gửi qua Email ↗\" để gửi đến hello@dncr.app. Không có ứng dụng email? Sao chép bản tóm tắt và dán vào tin nhắn gửi cho chúng tôi.",
    "gi.copyManual": "Chọn & sao chép ở trên",
    "gi.e.artist": "Vui lòng nhập tên hoặc nghệ danh.",
    "gi.e.name": "Vui lòng nhập họ tên.",
    "gi.e.email": "Vui lòng nhập email hợp lệ.",
    "gi.e.format": "Vui lòng chọn hình thức.",
    "gi.e.url": "Vui lòng nhập link đầy đủ, bắt đầu bằng https://",
    "gi.e.bio": "Vui lòng chia sẻ ý tưởng hoặc giới thiệu ngắn (ít nhất 15 ký tự).",
    "gi.e.roles": "Vui lòng chọn ít nhất một vị trí.",
    "gi.e.experience": "Vui lòng chia sẻ ngắn về kinh nghiệm của bạn (ít nhất 15 ký tự).",
    "gi.e.fix": "Vui lòng sửa các mục được đánh dấu ở trên.",
    "gi.g1": "Phát trực tiếp từ Đà Nẵng trong khung 14:00–18:00 ICT (UTC+7) các Chủ nhật. Giờ kết thúc tùy theo đội hình.",
    "gi.g2": "DJ set tiêu chuẩn dài 60 phút; phỏng vấn 30 phút; live hardware từ 30 đến 60 phút.",
    "gi.g3": "Chào đón mọi phong cách: underground electronic, vinyl, world, dub, jazz, ambient, hip-hop và experimental.",
    "gi.g4": "Vui lòng đến sớm 30 phút để kiểm tra âm thanh, hình ảnh và góc máy.",
    "gi.v1": "Tôn trọng nghệ sĩ, tình nguyện viên, địa điểm và người xem. Không khoan nhượng với quấy rối hay phân biệt đối xử.",
    "gi.v2": "DNCR độc lập và do cộng đồng vận hành. Trao đổi rõ ràng và đúng hẹn giúp sóng luôn được duy trì.",
    "gi.jan": "Tháng 1/2027:",
    "gi.feb": "Tháng 2/2027:",
    "gi.booked": "Các ngày đã kín và đội hình có tại",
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

/* Shared DNCR telemetry clock, weather, and mobile navigation menu */
(function () {
  const danangClock = document.getElementById("danang-clock");
  const danangWeather = document.getElementById("danang-weather");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");

  if (danangClock) {
    const ictFormatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const tickClock = () => {
      danangClock.textContent = ictFormatter.format(new Date());
    };
    tickClock();
    setInterval(tickClock, 1000);
  }

  function weatherLabel(code) {
    if (code === 0) return "CLEAR";
    if (code <= 3) return "PARTLY CLOUDY";
    if (code <= 48) return "MIST";
    if (code <= 67) return "RAIN";
    if (code <= 82) return "SHOWERS";
    if (code >= 95) return "STORM";
    return "COASTAL";
  }

  async function fetchDaNangWeather() {
    if (!danangWeather) return;
    try {
      const res = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=16.0544&longitude=108.2022&current=temperature_2m,weather_code&timezone=Asia%2FHo_Chi_Minh"
      );
      if (!res.ok) return;
      const data = await res.json();
      const cur = data && data.current;
      if (cur && typeof cur.temperature_2m === "number") {
        danangWeather.textContent = `${Math.round(cur.temperature_2m)}°C · ${weatherLabel(cur.weather_code)}`;
      }
    } catch (_) {
      // Keep default label
    }
  }
  fetchDaNangWeather();

  if (mobileMenuBtn && mobileNav) {
    const setMenuOpen = (open) => {
      mobileNav.classList.toggle("is-open", open);
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
      mobileMenuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      mobileMenuBtn.textContent = open ? "×" : "≡";
    };

    mobileMenuBtn.addEventListener("click", () => {
      setMenuOpen(!mobileNav.classList.contains("is-open"));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && mobileNav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
        setMenuOpen(false);
        mobileMenuBtn.focus();
      }
    });
  }
})();

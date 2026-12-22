/* Shared DNCR telemetry clock, weather, mobile nav, scroll progress bar, and sliding tuner needle */
(function () {
  const danangClock = document.getElementById("danang-clock");
  const danangWeather = document.getElementById("danang-weather");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const siteHeader = document.querySelector(".site-header");
  const headerNav = document.querySelector(".header-nav");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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

  // Mobile navigation drawer
  if (mobileMenuBtn && mobileNav) {
    const syncMobileNavTop = () => {
      if (!siteHeader) return;
      const bottom = Math.max(0, Math.round(siteHeader.getBoundingClientRect().bottom));
      mobileNav.style.top = `${bottom}px`;
      mobileNav.style.maxHeight = `calc(100vh - ${bottom}px)`;
    };

    const setMenuOpen = (open) => {
      if (open) syncMobileNavTop();
      mobileNav.classList.toggle("is-open", open);
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
      mobileMenuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      mobileMenuBtn.textContent = open ? "×" : "≡";
    };

    mobileMenuBtn.addEventListener("click", () => {
      setMenuOpen(!mobileNav.classList.contains("is-open"));
    });

    window.addEventListener(
      "scroll",
      () => {
        if (mobileNav.classList.contains("is-open")) syncMobileNavTop();
      },
      { passive: true }
    );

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

  // 2px vermilion scroll progress signal line on sticky header
  if (siteHeader) {
    const progressLine = document.createElement("div");
    progressLine.className = "scroll-progress";
    progressLine.setAttribute("aria-hidden", "true");
    siteHeader.appendChild(progressLine);

    let scrollRaf = null;
    const updateProgress = () => {
      scrollRaf = null;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressLine.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const scheduleProgress = () => {
      if (scrollRaf === null) {
        scrollRaf = requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress, { passive: true });
    updateProgress();
  }

  // Sliding "tuner needle" indicator under active/hovered header nav link
  if (headerNav) {
    const navLinks = Array.from(headerNav.querySelectorAll(".nav-link"));
    if (navLinks.length > 0) {
      const tuner = document.createElement("span");
      tuner.className = "nav-tuner";
      tuner.setAttribute("aria-hidden", "true");
      headerNav.appendChild(tuner);

      let activeLink = headerNav.querySelector(".nav-link.is-active") || navLinks[0];

      const positionTuner = (target) => {
        if (!target || headerNav.offsetParent === null) {
          tuner.classList.remove("is-visible");
          return;
        }
        const navRect = headerNav.getBoundingClientRect();
        const linkRect = target.getBoundingClientRect();
        if (linkRect.width === 0) return;
        const offsetX = linkRect.left - navRect.left;
        tuner.style.width = `${linkRect.width}px`;
        tuner.style.transform = `translate3d(${offsetX}px, 0, 0)`;
        tuner.classList.add("is-visible");
      };

      const setActiveNav = (target) => {
        if (!target || target === activeLink) {
          positionTuner(activeLink);
          return;
        }
        navLinks.forEach((link) => link.classList.toggle("is-active", link === target));
        activeLink = target;
        positionTuner(target);
      };

      navLinks.forEach((link) => {
        link.addEventListener("mouseenter", () => positionTuner(link));
        link.addEventListener("focus", () => positionTuner(link));
      });
      headerNav.addEventListener("mouseleave", () => positionTuner(activeLink));
      headerNav.addEventListener("focusout", (e) => {
        if (!headerNav.contains(e.relatedTarget)) positionTuner(activeLink);
      });

      window.addEventListener("resize", () => positionTuner(activeLink), { passive: true });
      window.addEventListener("dncr:langchange", () => requestAnimationFrame(() => positionTuner(activeLink)));
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => positionTuner(activeLink));
      }
      requestAnimationFrame(() => positionTuner(activeLink));

      // Scroll-spy for on-page sections (#about, #schedule, #archive-grid)
      const sectionTargets = [
        { id: "about", link: headerNav.querySelector('.nav-link[href="#about"]') },
        { id: "schedule", link: headerNav.querySelector('.nav-link[href="#schedule"]') },
        { id: "archive-grid", link: headerNav.querySelector('.nav-link[href="#archive-grid"]') },
      ]
        .map((entry) => ({ el: document.getElementById(entry.id), link: entry.link }))
        .filter((entry) => entry.el && entry.link);

      const homeLink = headerNav.querySelector('.nav-link[href="/"]');

      if (sectionTargets.length > 0 && "IntersectionObserver" in window) {
        const visibleMap = new Map();

        const pickCurrentSection = () => {
          if (window.scrollY < 260 && homeLink) {
            setActiveNav(homeLink);
            return;
          }
          let best = null;
          visibleMap.forEach((ratio, id) => {
            if (ratio > 0 && (!best || ratio > best.ratio)) {
              best = { id, ratio };
            }
          });
          if (best) {
            const match = sectionTargets.find((t) => t.el.id === best.id);
            if (match) setActiveNav(match.link);
          }
        };

        const spy = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              visibleMap.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
            });
            pickCurrentSection();
          },
          { rootMargin: "-18% 0px -55% 0px", threshold: [0, 0.15, 0.35, 0.6] }
        );

        sectionTargets.forEach((t) => spy.observe(t.el));
        window.addEventListener(
          "scroll",
          () => {
            if (window.scrollY < 260 && homeLink) {
              setActiveNav(homeLink);
            }
          },
          { passive: true }
        );
      }
    }
  }

  // Smooth scroll-reveal stagger for editorial cards (one-shot, GPU-only)
  if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
    const revealTargets = Array.from(
      document.querySelectorAll(".about-card, .community-card, .schedule-day-card, .schedule-open-callout, .spotlight-card, .day-card, .sidebar-card")
    );
    if (revealTargets.length > 0) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          let batchIdx = 0;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const node = entry.target;
            node.style.setProperty("--reveal-delay", `${Math.min(batchIdx * 38, 220)}ms`);
            node.classList.add("is-revealed");
            revealObserver.unobserve(node);
            batchIdx++;
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
      );

      revealTargets.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.92) {
          node.classList.add("reveal-item");
          revealObserver.observe(node);
        }
      });
    }
  }
})();

/**
 * Bean Corner — Vanilla JavaScript Interactions
 * Powered by window.CAFE_DATA defined in js/data.js
 */

(() => {
  "use strict";

  const data = window.CAFE_DATA;
  if (!data) {
    console.error("Bean Corner: js/data.js must be loaded before js/main.js.");
    return;
  }

  const FALLBACK_IMAGE =
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
        <rect width="600" height="450" fill="#EFE3D5"/>
        <circle cx="300" cy="210" r="68" fill="#F8F1E8" stroke="#B87952" stroke-width="3"/>
        <path d="M270 205h60c0 28-14 42-30 42s-30-14-30-42Z" fill="#4B2E22"/>
        <path d="M330 212h12a10 10 0 0 1 0 20h-12" fill="none" stroke="#4B2E22" stroke-width="6" stroke-linecap="round"/>
        <path d="M286 184c0-10 8-12 8-22M308 184c0-10 8-12 8-22" fill="none" stroke="#B87952" stroke-width="4" stroke-linecap="round"/>
        <text x="300" y="316" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#4B2E22">Bean Corner</text>
      </svg>`
    );

  const HIGHLIGHT_ICONS = {
    coffee: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 9h12v5a6 6 0 0 1-12 0V9Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M16 10h2a3 3 0 0 1 0 6h-2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M7.5 3.5c0 2 1.5 2.5 1.5 4M11.5 3.5c0 2 1.5 2.5 1.5 4M3 20h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    </svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 19c0-8 5.5-14 14-14 0 8.5-6 14-14 14Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M5 19c4-4 7-7 11-10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    </svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M9.5 20.5V14h5v6.5" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    </svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20s-7.5-4.8-9.2-9.2C1.6 7.5 4 4.5 7.3 4.5c2 0 3.6 1 4.7 2.6 1.1-1.6 2.7-2.6 4.7-2.6 3.3 0 5.7 3 4.5 6.3C19.5 15.2 12 20 12 20Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    </svg>`
  };

  let toastTimer = null;
  let activeCategory = data.menuCategories[0]?.id || "Coffee";
  let currentLightboxIndex = 0;
  let lastFocusedElement = null;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function isPlaceholder(value) {
    if (!value || typeof value !== "string") return true;
    const trimmed = value.trim();
    return !trimmed || (trimmed.startsWith("[") && trimmed.endsWith("]"));
  }

  function isValidHttpUrl(value) {
    if (isPlaceholder(value)) return false;
    try {
      const parsed = new URL(value);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }

  function formatINR(amount) {
    return `₹${Number(amount).toLocaleString("en-IN")}`;
  }

  function sanitizePhoneDigits(value) {
    return isPlaceholder(value) ? "" : value.replace(/[^\d+]/g, "");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function attachImageFallback(img) {
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "true";
      img.src = FALLBACK_IMAGE;
    });
  }

  /* ------------------------------------------------------------------------
     Bind Simple Text Fields & Contact Links
     ------------------------------------------------------------------------ */
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function populateStaticContent() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const val = getByPath(data, el.dataset.bind);
      if (val !== undefined && val !== null) {
        el.textContent = String(val);
      }
    });

    const heroImg = document.getElementById("hero-image");
    if (heroImg && data.brand.heroImage) {
      heroImg.src = data.brand.heroImage;
      heroImg.alt = data.brand.heroImageAlt || data.brand.name;
    }

    const aboutEyebrow = document.getElementById("about-eyebrow");
    if (aboutEyebrow) aboutEyebrow.textContent = data.about.eyebrow;

    const aboutHeading = document.getElementById("about-heading");
    if (aboutHeading) aboutHeading.textContent = data.about.heading;

    const aboutImg = document.getElementById("about-image");
    if (aboutImg) {
      aboutImg.src = data.about.image;
      aboutImg.alt = data.about.imageAlt || "Inside Bean Corner café";
    }

    const aboutLinesEl = document.getElementById("about-lines");
    if (aboutLinesEl && Array.isArray(data.about.lines)) {
      aboutLinesEl.innerHTML = "";
      data.about.lines.forEach((line) => {
        const p = document.createElement("p");
        p.textContent = line;
        aboutLinesEl.appendChild(p);
      });
    }

    const aboutStatsEl = document.getElementById("about-stats");
    if (aboutStatsEl && Array.isArray(data.about.stats)) {
      aboutStatsEl.innerHTML = "";
      data.about.stats.forEach((stat) => {
        const div = document.createElement("div");
        div.className = "about-stat";
        const valSpan = document.createElement("span");
        valSpan.className = "stat-value";
        valSpan.textContent = stat.value;
        const labelSpan = document.createElement("span");
        labelSpan.className = "stat-label";
        labelSpan.textContent = stat.label;
        div.append(valSpan, labelSpan);
        aboutStatsEl.appendChild(div);
      });
    }

    const yearEl = document.getElementById("copyright-year");
    if (yearEl && data.brand.year) {
      yearEl.textContent = String(data.brand.year);
    }

    document.querySelectorAll("img").forEach(attachImageFallback);
  }

  function wireActionLinks() {
    const { contact } = data;
    const whatsappDigits = isPlaceholder(contact.whatsapp)
      ? ""
      : contact.whatsapp.replace(/\D/g, "");
    const encodedMsg = encodeURIComponent(
      contact.whatsappMessage || `Hi ${data.brand.name}! I'd like to get in touch.`
    );
    const whatsappUrl = whatsappDigits
      ? `https://wa.me/${whatsappDigits}?text=${encodedMsg}`
      : `https://wa.me/?text=${encodedMsg}`;

    const telDigits = sanitizePhoneDigits(contact.phone);

    document.querySelectorAll('[data-action="whatsapp"]').forEach((link) => {
      link.setAttribute("href", whatsappUrl);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      if (!whatsappDigits) {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          showToast(
            "Demo link: replace [WHATSAPP_NUMBER] in js/data.js to open your chat directly."
          );
        });
      }
    });

    document.querySelectorAll('[data-action="call"]').forEach((link) => {
      if (telDigits) {
        link.setAttribute("href", `tel:${telDigits}`);
      } else {
        link.setAttribute("href", "#visit");
        link.addEventListener("click", (e) => {
          e.preventDefault();
          showToast("Demo link: replace [PHONE_NUMBER] in js/data.js to enable calling.");
        });
      }
    });

    const directionsUrl = isValidHttpUrl(contact.directionsUrl)
      ? contact.directionsUrl
      : !isPlaceholder(contact.address)
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          contact.address
        )}`
      : "";

    document.querySelectorAll('[data-action="directions"]').forEach((link) => {
      if (directionsUrl) {
        link.setAttribute("href", directionsUrl);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
      } else {
        link.setAttribute("href", "#visit");
        link.addEventListener("click", (e) => {
          e.preventDefault();
          showToast("Add your café address or directions URL in js/data.js.");
        });
      }
    });

    document.querySelectorAll('[data-action="instagram"]').forEach((link) => {
      if (isValidHttpUrl(contact.instagram)) {
        link.setAttribute("href", contact.instagram);
        link.setAttribute("target", "_blank");
      } else {
        link.setAttribute("href", "#contact");
        link.addEventListener("click", (e) => {
          e.preventDefault();
          showToast("Demo link: replace [INSTAGRAM_URL] in js/data.js.");
        });
      }
    });

    document.querySelectorAll('[data-action="reviews"]').forEach((link) => {
      if (isValidHttpUrl(contact.googleReviews)) {
        link.setAttribute("href", contact.googleReviews);
        link.setAttribute("target", "_blank");
      } else {
        link.setAttribute("href", "#contact");
        link.addEventListener("click", (e) => {
          e.preventDefault();
          showToast("Demo link: replace [GOOGLE_REVIEW_URL] in js/data.js.");
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Brand Highlights
     ------------------------------------------------------------------------ */
  function renderHighlights() {
    const container = document.getElementById("highlights-grid");
    if (!container || !Array.isArray(data.highlights)) return;

    container.innerHTML = "";
    data.highlights.forEach((item) => {
      const card = document.createElement("div");
      card.className = "highlight-item";
      card.innerHTML = `
        <span class="highlight-icon" aria-hidden="true">
          ${HIGHLIGHT_ICONS[item.icon] || HIGHLIGHT_ICONS.coffee}
        </span>
        <div>
          <h2 class="highlight-title"></h2>
          <p class="highlight-subtitle"></p>
        </div>
      `;
      card.querySelector(".highlight-title").textContent = item.title;
      card.querySelector(".highlight-subtitle").textContent = item.subtitle;
      container.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Menu Filters & Product Grid
     ------------------------------------------------------------------------ */
  function renderMenuFilters() {
    const filtersEl = document.getElementById("menu-filters");
    if (!filtersEl || !Array.isArray(data.menuCategories)) return;

    filtersEl.innerHTML = "";
    data.menuCategories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${cat.id === activeCategory ? " is-active" : ""}`;
      btn.textContent = cat.label;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat.id === activeCategory));
      btn.dataset.category = cat.id;

      btn.addEventListener("click", () => {
        if (activeCategory === cat.id) return;
        activeCategory = cat.id;
        updateFilterButtons();
        renderMenuItems();
      });

      filtersEl.appendChild(btn);
    });
  }

  function updateFilterButtons() {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      const isActive = btn.dataset.category === activeCategory;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
  }

  function renderMenuItems() {
    const grid = document.getElementById("menu-grid");
    if (!grid || !Array.isArray(data.menuItems)) return;

    const filtered = data.menuItems.filter(
      (item) => item.category === activeCategory
    );

    grid.innerHTML = "";
    filtered.forEach((item, idx) => {
      const article = document.createElement("article");
      article.className = "menu-card";
      article.style.animationDelay = `${idx * 45}ms`;

      const media = document.createElement("div");
      media.className = "menu-card-media";
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.alt || item.name;
      img.width = 600;
      img.height = 450;
      img.loading = "lazy";
      attachImageFallback(img);
      media.appendChild(img);

      const body = document.createElement("div");
      body.className = "menu-card-body";

      const head = document.createElement("div");
      head.className = "menu-card-head";
      const title = document.createElement("h3");
      title.className = "menu-card-title";
      title.textContent = item.name;
      const price = document.createElement("span");
      price.className = "menu-card-price";
      price.textContent = formatINR(item.price);
      head.append(title, price);

      const desc = document.createElement("p");
      desc.className = "menu-card-desc";
      desc.textContent = item.description;

      body.append(head, desc);
      article.append(media, body);
      grid.appendChild(article);
    });
  }

  /* ------------------------------------------------------------------------
     Gallery & Lightbox
     ------------------------------------------------------------------------ */
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid || !Array.isArray(data.gallery)) return;

    grid.innerHTML = "";
    data.gallery.forEach((photo, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item reveal";
      btn.setAttribute("aria-label", `View photo: ${photo.caption || photo.alt}`);

      const img = document.createElement("img");
      img.src = photo.image;
      img.alt = photo.alt || photo.caption || "Bean Corner café photo";
      img.width = 800;
      img.height = 600;
      img.loading = "lazy";
      attachImageFallback(img);

      const overlay = document.createElement("span");
      overlay.className = "gallery-overlay";
      const caption = document.createElement("span");
      caption.className = "gallery-caption";
      caption.textContent = photo.caption || "";
      const expand = document.createElement("span");
      expand.className = "gallery-expand";
      expand.setAttribute("aria-hidden", "true");
      expand.textContent = "+";
      overlay.append(caption, expand);

      btn.append(img, overlay);
      btn.addEventListener("click", () => openLightbox(index));
      grid.appendChild(btn);
    });
  }

  function updateLightboxContent() {
    const photo = data.gallery[currentLightboxIndex];
    if (!photo) return;
    const img = document.getElementById("lightbox-image");
    const caption = document.getElementById("lightbox-caption");
    const counter = document.getElementById("lightbox-counter");

    img.dataset.fallbackApplied = "";
    img.src = photo.image;
    img.alt = photo.alt || photo.caption || "Café gallery photograph";
    caption.textContent = photo.caption || photo.alt || "";
    counter.textContent = `${currentLightboxIndex + 1} / ${data.gallery.length}`;
  }

  function openLightbox(index) {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox || !data.gallery.length) return;
    lastFocusedElement = document.activeElement;
    currentLightboxIndex = index;
    updateLightboxContent();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightbox-close")?.focus();
  }

  function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function stepLightbox(delta) {
    const total = data.gallery.length;
    if (!total) return;
    currentLightboxIndex = (currentLightboxIndex + delta + total) % total;
    updateLightboxContent();
  }

  function initLightboxEvents() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;

    document
      .getElementById("lightbox-close")
      ?.addEventListener("click", closeLightbox);
    document
      .getElementById("lightbox-prev")
      ?.addEventListener("click", () => stepLightbox(-1));
    document
      .getElementById("lightbox-next")
      ?.addEventListener("click", () => stepLightbox(1));

    lightbox
      .querySelector("[data-lightbox-close]")
      ?.addEventListener("click", closeLightbox);

    const img = document.getElementById("lightbox-image");
    if (img) attachImageFallback(img);

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  /* ------------------------------------------------------------------------
     Visit Us Map Panel (Safe Placeholder When Missing)
     ------------------------------------------------------------------------ */
  function renderMap() {
    const panel = document.getElementById("map-panel");
    if (!panel) return;

    const embedUrl = data.contact.googleMapsEmbed;
    if (isValidHttpUrl(embedUrl)) {
      const iframe = document.createElement("iframe");
      iframe.src = embedUrl;
      iframe.title = `${data.brand.name} location map`;
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.allowFullscreen = true;
      panel.innerHTML = "";
      panel.appendChild(iframe);
      return;
    }

    const displayAddress = isPlaceholder(data.contact.address)
      ? "Location map will appear here once your café address is configured."
      : data.contact.address;

    panel.innerHTML = `
      <div class="map-placeholder">
        <span class="map-pin-circle" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
            <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" stroke-width="1.7"/>
          </svg>
        </span>
        <h3 class="map-placeholder-title">Find Us in Your Neighbourhood</h3>
        <p class="map-placeholder-text"></p>
        <span class="map-placeholder-note">Edit <code>googleMapsEmbed</code> in <code>js/data.js</code></span>
      </div>
    `;
    panel.querySelector(".map-placeholder-text").textContent = displayAddress;
  }

  /* ------------------------------------------------------------------------
     Header Scroll State & Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const fabGroup = document.querySelector(".mobile-fab-group");
    const toggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");

    const onScroll = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      }
      if (fabGroup) {
        fabGroup.classList.toggle("is-visible", window.scrollY > 220);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const closeMobileMenu = () => {
      if (!toggle || !mobileNav) return;
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    };

    if (toggle && mobileNav) {
      toggle.addEventListener("click", () => {
        const willOpen = mobileNav.hidden;
        mobileNav.hidden = !willOpen;
        toggle.classList.toggle("is-open", willOpen);
        toggle.setAttribute("aria-expanded", String(willOpen));
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !mobileNav.hidden) {
          closeMobileMenu();
          toggle.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth >= 960 && !mobileNav.hidden) {
          closeMobileMenu();
        }
      });
    }

    // Active nav link spy
    const sections = document.querySelectorAll(
      "#home, #about, #menu, #gallery, #visit, #contact"
    );
    const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        const match = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", match);
      });
    };

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-40% 0px -48% 0px",
          threshold: 0
        }
      );
      sections.forEach((sec) => spy.observe(sec));

      // Ensure bottom Contact highlights when scrolled fully down
      window.addEventListener(
        "scroll",
        () => {
          const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 40;
          if (atBottom) setActiveLink("contact");
        },
        { passive: true }
      );
    }
  }

  /* ------------------------------------------------------------------------
     Subtle Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    populateStaticContent();
    renderHighlights();
    renderMenuFilters();
    renderMenuItems();
    renderGallery();
    renderMap();
    wireActionLinks();
    initLightboxEvents();
    initNavigation();
    initScrollReveal();
  });
})();

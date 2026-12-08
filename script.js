document.addEventListener("DOMContentLoaded", () => {
  // 1. Top Announcement Banner Close
  const announcementBar = document.getElementById("announcementBar");
  const closeAnnouncementBtn = document.getElementById("closeAnnouncementBtn");
  if (closeAnnouncementBtn && announcementBar) {
    closeAnnouncementBtn.addEventListener("click", (e) => {
      e.preventDefault();
      announcementBar.setAttribute("hidden", "");
    });
  }

  // 2. Desktop Dropdowns (Toggle on click, close when clicking outside or pressing Escape)
  const dropdownItems = Array.from(document.querySelectorAll(".nav-item.has-dropdown"));

  function closeAllDropdowns(exceptItem = null) {
    dropdownItems.forEach((item) => {
      if (item !== exceptItem) {
        item.classList.remove("is-open");
        const link = item.querySelector(":scope > .nav-link");
        if (link) link.setAttribute("aria-expanded", "false");
      }
    });
  }

  dropdownItems.forEach((item) => {
    const triggerLink = item.querySelector(":scope > .nav-link");
    if (!triggerLink) return;

    triggerLink.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !item.classList.contains("is-open");
      closeAllDropdowns(item);
      item.classList.toggle("is-open", willOpen);
      triggerLink.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-item.has-dropdown")) {
      closeAllDropdowns();
    }
  });

  // 3. Mobile Navigation Drawer & Submenus
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");
  const burgerIconImg = document.getElementById("burgerIconImg");

  if (mobileMenuToggle && mobileNavDrawer) {
    mobileMenuToggle.addEventListener("click", () => {
      const isHidden = mobileNavDrawer.hasAttribute("hidden");
      if (isHidden) {
        mobileNavDrawer.removeAttribute("hidden");
        mobileMenuToggle.setAttribute("aria-expanded", "true");
        if (burgerIconImg) burgerIconImg.src = "images/menu-close-icon.png";
      } else {
        mobileNavDrawer.setAttribute("hidden", "");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        if (burgerIconImg) burgerIconImg.src = "images/burger-icon.png";
      }
    });
  }

  document.querySelectorAll(".mobile-nav-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("data-target");
      const subList = targetId ? document.getElementById(targetId) : null;
      if (!subList) return;
      const opening = subList.hasAttribute("hidden");
      if (opening) {
        subList.removeAttribute("hidden");
        trigger.classList.add("active");
        trigger.setAttribute("aria-expanded", "true");
      } else {
        subList.setAttribute("hidden", "");
        trigger.classList.remove("active");
        trigger.setAttribute("aria-expanded", "false");
      }
    });
  });

  // 4. Hero Carousel
  const heroSlides = [
    {
      title: "GET READY FOR NEW ADIDAS BANDS",
      desc: "Adidas tracks all begin with a starting gate and end with a finish line, but everything in between varies from track to track. Because no two tracks are alike, this action sport keeps you on your toes wherever you are racing.",
      shoe: "images/video-thumbnail-img.png",
      bg: "images/hero-bg.jpg",
      youtubeId: "FzaS0V_FCrI",
      youtubeUrl: "https://www.youtube.com/watch?v=FzaS0V_FCrI",
    },
    {
      title: "TRACK & FIELD CHAMPIONSHIP SERIES",
      desc: "Built for explosive starts and high-speed corners across indoor and outdoor championship circuits.",
      shoe: "images/thubnail-slider-img.png",
      bg: "images/zig-zag-img-1.jpg",
      youtubeId: "9zb_KyEHEOg",
      youtubeUrl: "https://www.youtube.com/watch?v=9zb_KyEHEOg",
    },
    {
      title: "ENGINEERED FOR EVERY FINISH LINE",
      desc: "Lightweight cushioning and responsive traction designed to keep athletes locked in from gate drop to checkered flag.",
      shoe: "images/slider-thumbnail-1.png",
      bg: "images/hero-bg.jpg",
      youtubeId: "FzaS0V_FCrI",
      youtubeUrl: "https://www.youtube.com/watch?v=FzaS0V_FCrI",
    },
  ];

  let currentHeroIndex = 0;
  const heroTitle = document.getElementById("heroTitle");
  const heroDesc = document.getElementById("heroDesc");
  const heroShoeImg = document.getElementById("heroShoeImg");
  const heroBgLayer = document.querySelector(".hero-bg-layer");
  const heroDots = document.querySelectorAll(".hero-dot");
  const openVideoModalBtn = document.getElementById("openVideoModalBtn");
  const heroShoeYoutubeLink = document.getElementById("heroShoeYoutubeLink");

  function renderHeroSlide(index) {
    currentHeroIndex = (index + heroSlides.length) % heroSlides.length;
    const slide = heroSlides[currentHeroIndex];
    if (heroTitle) heroTitle.textContent = slide.title;
    if (heroDesc) heroDesc.textContent = slide.desc;
    if (heroShoeImg) heroShoeImg.src = slide.shoe;
    if (heroBgLayer) heroBgLayer.style.backgroundImage = `url('${slide.bg}')`;
    if (openVideoModalBtn) {
      openVideoModalBtn.setAttribute("data-youtube-id", slide.youtubeId);
      openVideoModalBtn.setAttribute("data-youtube-url", slide.youtubeUrl);
    }
    if (heroShoeYoutubeLink) {
      heroShoeYoutubeLink.href = slide.youtubeUrl;
    }
    heroDots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentHeroIndex);
    });
  }

  document.getElementById("heroPrevBtn")?.addEventListener("click", () => {
    renderHeroSlide(currentHeroIndex - 1);
  });

  document.getElementById("heroNextBtn")?.addEventListener("click", () => {
    renderHeroSlide(currentHeroIndex + 1);
  });

  heroDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.getAttribute("data-slide") || 0);
      renderHeroSlide(idx);
    });
  });

  // 5. Product Thumbnail Carousel
  const thumbCards = Array.from(document.querySelectorAll("#thumbTrack .thumb-card"));
  const thumbDotsContainer = document.getElementById("thumbDots");
  let thumbOffset = 0;

  function getVisibleThumbCount() {
    if (window.innerWidth <= 767) return 1;
    if (window.innerWidth <= 1024) return 3;
    return 4;
  }

  function updateThumbCarousel() {
    const visibleCount = getVisibleThumbCount();
    const maxOffset = Math.max(0, thumbCards.length - visibleCount);
    if (thumbOffset > maxOffset) thumbOffset = 0;
    if (thumbOffset < 0) thumbOffset = maxOffset;

    thumbCards.forEach((card, idx) => {
      const inRange = idx >= thumbOffset && idx < thumbOffset + visibleCount;
      card.style.display = inRange ? "flex" : "none";
    });

    if (thumbDotsContainer) {
      const pages = maxOffset + 1;
      thumbDotsContainer.innerHTML = "";
      for (let i = 0; i < pages; i += 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `thumb-dot${i === thumbOffset ? " active" : ""}`;
        dot.setAttribute("aria-label", `Product page ${i + 1}`);
        dot.addEventListener("click", () => {
          thumbOffset = i;
          updateThumbCarousel();
        });
        thumbDotsContainer.appendChild(dot);
      }
    }
  }

  document.getElementById("thumbPrevBtn")?.addEventListener("click", () => {
    thumbOffset -= 1;
    updateThumbCarousel();
  });

  document.getElementById("thumbNextBtn")?.addEventListener("click", () => {
    thumbOffset += 1;
    updateThumbCarousel();
  });

  window.addEventListener("resize", updateThumbCarousel);
  updateThumbCarousel();

  // 6. Tabs Switching
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("aria-controls");
      tabButtons.forEach((b) => {
        const selected = b === btn;
        b.classList.toggle("active", selected);
        b.setAttribute("aria-selected", String(selected));
      });
      tabPanels.forEach((panel) => {
        if (panel.id === targetId) {
          panel.classList.add("active");
          panel.removeAttribute("hidden");
        } else {
          panel.classList.remove("active");
          panel.setAttribute("hidden", "");
        }
      });
    });
  });

  // 7. Accordion Expand / Collapse
  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const panel = item?.querySelector(".accordion-panel");
      if (!item || !panel) return;
      const isOpen = item.classList.contains("is-open");
      if (isOpen) {
        item.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        panel.setAttribute("hidden", "");
      } else {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.removeAttribute("hidden");
      }
    });
  });

  // 8. Video Modal Popup with YouTube Embed & Direct Link
  const videoModal = document.getElementById("videoModal");
  const videoModalBackdrop = document.getElementById("videoModalBackdrop");
  const closeVideoModalBtn = document.getElementById("closeVideoModalBtn");
  const videoPlayerContainer = document.getElementById("videoPlayerContainer");
  const youtubeExternalLink = document.getElementById("youtubeExternalLink");

  function openVideoModal(youtubeId, youtubeUrl) {
    if (!videoModal || !videoPlayerContainer) return;
    const safeId = youtubeId || "FzaS0V_FCrI";
    const safeUrl = youtubeUrl || `https://www.youtube.com/watch?v=${safeId}`;

    videoPlayerContainer.innerHTML = `<iframe
      src="https://www.youtube.com/embed/${encodeURIComponent(safeId)}?autoplay=1&rel=0"
      title="YouTube video player"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    ></iframe>`;

    if (youtubeExternalLink) {
      youtubeExternalLink.href = safeUrl;
    }

    videoModal.removeAttribute("hidden");
  }

  function closeVideoModal() {
    if (!videoModal || !videoPlayerContainer) return;
    videoModal.setAttribute("hidden", "");
    videoPlayerContainer.innerHTML = "";
  }

  openVideoModalBtn?.addEventListener("click", () => {
    const ytId = openVideoModalBtn.getAttribute("data-youtube-id");
    const ytUrl = openVideoModalBtn.getAttribute("data-youtube-url");
    openVideoModal(ytId, ytUrl);
  });

  closeVideoModalBtn?.addEventListener("click", closeVideoModal);
  videoModalBackdrop?.addEventListener("click", closeVideoModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllDropdowns();
      if (videoModal && !videoModal.hasAttribute("hidden")) {
        closeVideoModal();
      }
    }
  });

  // 9. Search & Contact Form Feedback
  document.getElementById("headerSearchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("headerSearchInput")?.value.trim();
    if (val) {
      document.getElementById("sidebarSearchInput").value = val;
    }
  });

  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameVal = document.getElementById("contactName")?.value.trim();
    const emailVal = document.getElementById("contactEmail")?.value.trim();

    if (!nameVal || !emailVal) {
      if (contactFeedback) contactFeedback.textContent = "Please enter your name and email.";
      return;
    }

    if (contactFeedback) {
      contactFeedback.textContent = "Thank you! Your message has been submitted.";
    }
    contactForm.reset();
  });
});
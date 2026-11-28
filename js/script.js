/* ============================================================
   DIGITAL DOCUMENTATION OF INDUSTRIAL VISIT - BURSA EFEK INDONESIA
   Interaksi: navbar sticky, hamburger, smooth scroll, active nav,
   scroll reveal, lightbox galeri, video placeholder, back to top.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Tema terang/gelap ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;

  function updateThemeToggle() {
    const isDark = root.dataset.theme === "dark";
    const label = isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  updateThemeToggle();

  themeToggle.addEventListener("click", function () {
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    updateThemeToggle();

    try {
      localStorage.setItem("industrialVisitTheme", theme);
    } catch (error) {
      console.warn("Preferensi tema tidak dapat disimpan.", error);
    }
  });

  /* ---------- Navbar: efek sticky ---------- */
  const navbar = document.getElementById("navbar");

  /* ---------- Hamburger menu ---------- */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  function closeMenu() {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Buka menu");
  }

  hamburger.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  });

  /* Tutup menu ketika link diklik (untuk tampilan mobile) */
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  /* Tutup menu ketika klik di luar area navigasi */
  document.addEventListener("click", function (e) {
    if (navLinks.classList.contains("open") &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  /* ---------- Active navigation + back to top + efek navbar ---------- */
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navAnchors = Array.from(document.querySelectorAll(".nav-link"));
  const backToTop = document.getElementById("backToTop");

  function onScroll() {
    const scrollY = window.scrollY;

    navbar.classList.toggle("scrolled", scrollY > 40);

    backToTop.hidden = scrollY <= 400;
    backToTop.classList.toggle("show", scrollY > 400);

    let currentId = sections.length ? sections[0].id : null;
    for (const section of sections) {
      if (scrollY >= section.offsetTop - 140) {
        currentId = section.id;
      }
    }

    navAnchors.forEach(function (link) {
      const target = link.getAttribute("href").slice(1);
      link.classList.toggle("active", target === currentId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Back to top ---------- */
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Scroll reveal animation ---------- */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  /* ---------- Lightbox galeri ---------- */
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let currentIndex = 0;

  function showSlide(index) {
    const total = galleryItems.length;
    if (!total) return;
    currentIndex = (index + total) % total;
    const item = galleryItems[currentIndex];
    const img = item.querySelector("img");
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = item.dataset.caption || "";
  }

  function openLightbox(index) {
    showSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener("click", function () {
      openLightbox(index);
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", function () { showSlide(currentIndex - 1); });
  lightboxNext.addEventListener("click", function () { showSlide(currentIndex + 1); });

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (e.key === "ArrowRight") showSlide(currentIndex + 1);
  });

  /* ---------- Video: placeholder sampai file asli dimasukkan ---------- */
  const player = document.getElementById("vlogPlayer");
  const placeholder = document.getElementById("videoPlaceholder");

  if (player && placeholder) {
    placeholder.hidden = false;
    player.style.display = "none";

    /* File video tersedia: sembunyikan placeholder, tampilkan player.
       (Source kosong/404 memicu error; file asli memicu loadedmetadata.) */
    player.addEventListener("loadedmetadata", function () {
      placeholder.hidden = true;
      player.style.display = "";
    });

    player.addEventListener("error", function () {
      placeholder.hidden = false;
      player.style.display = "none";
    });
  }
})();

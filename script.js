/* Jeffrey B. Widdison — CV & Biography */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------ Current year --------------------------- */
  var yearEl = doc.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------ Header, progress, scrollspy ----------- */
  var header = doc.getElementById("site-header");
  var progressBar = doc.getElementById("scroll-progress-bar");
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.desktop-nav a[href^="#"]'));
  var sectionIds = ["profile", "practice", "experience", "credentials", "writing", "contact"];
  var sections = sectionIds
    .map(function (id) { return doc.getElementById(id); })
    .filter(Boolean);
  var ticking = false;

  function onScrollFrame() {
    ticking = false;

    var scrollY = window.scrollY || window.pageYOffset || 0;
    var max = root.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle("scrolled", scrollY > 12);

    if (progressBar) {
      var ratio = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      progressBar.style.width = (ratio * 100).toFixed(2) + "%";
    }

    var activeId = "";
    var marker = scrollY + 150;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= marker) activeId = sections[i].id;
    }

    // Keep Contact highlighted when the user has reached the bottom of the page.
    if (max > 0 && window.innerHeight + scrollY >= root.scrollHeight - 4) {
      activeId = "contact";
    }

    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function requestScrollFrame() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScrollFrame);
  }

  window.addEventListener("scroll", requestScrollFrame, { passive: true });
  window.addEventListener("resize", requestScrollFrame);
  onScrollFrame();

  /* ------------------------------ Mobile navigation ---------------------- */
  var menuToggle = doc.querySelector(".menu-toggle");
  var mobileNav = doc.getElementById("mobile-nav");

  function setMobileNav(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    doc.body.classList.toggle("nav-open", open);

    if (open) {
      mobileNav.hidden = false;
    } else {
      mobileNav.hidden = true;
    }
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileNav(!isOpen);
    });

    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMobileNav(false);
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMobileNav(false);
        menuToggle.focus();
      }
    });

    doc.addEventListener("click", function (event) {
      if (menuToggle.getAttribute("aria-expanded") !== "true") return;
      if (event.target.closest("#mobile-nav") || event.target.closest(".menu-toggle")) return;
      setMobileNav(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1120) setMobileNav(false);
    });
  }

  /* ------------------------------ Reveal on scroll ----------------------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -7% 0px" }
    );

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ------------------------------ Sources disclosure --------------------- */
  var sourcesDetails = doc.getElementById("sources-details");
  var sourcesToggleText = sourcesDetails ? sourcesDetails.querySelector(".sources-toggle-text") : null;
  var sourcesWasOpen = false;

  function syncSourcesLabel() {
    if (!sourcesDetails || !sourcesToggleText) return;
    sourcesToggleText.textContent = sourcesDetails.open ? "Hide sources" : "Show sources";
  }

  if (sourcesDetails) {
    sourcesDetails.addEventListener("toggle", syncSourcesLabel);
    syncSourcesLabel();

    // Make sure sources are included when the page is printed or saved as PDF.
    window.addEventListener("beforeprint", function () {
      sourcesWasOpen = sourcesDetails.open;
      sourcesDetails.open = true;
      syncSourcesLabel();
    });

    window.addEventListener("afterprint", function () {
      sourcesDetails.open = sourcesWasOpen;
      syncSourcesLabel();
    });
  }
})();

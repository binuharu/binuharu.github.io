/* ==========================================================================
   Binuharu portfolio — vanilla JS
   - mobile menu + header shadow
   - category filter tabs
   - accessible lightbox with keyboard & swipe support
   - gentle scroll reveal (progressive enhancement)
   ========================================================================== */
(function () {
  "use strict";

  // Tell CSS that JS is available (reveal animations are opt-in via .js)
  document.documentElement.classList.add("js");

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------ Header ------------------------------ */
  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setNav(open) {
    if (!header || !navToggle) return;
    header.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (navToggle && header) {
    navToggle.addEventListener("click", function () {
      setNav(!header.classList.contains("nav-open"));
    });
    header.querySelectorAll(".site-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });
    document.addEventListener("click", function (e) {
      if (!header.contains(e.target)) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("nav-open")) {
        setNav(false);
        navToggle.focus();
      }
    });
  }

  /* ------------------------------ Filter tabs ------------------------------ */
  var filterButtons = Array.prototype.slice.call(
    document.querySelectorAll(".filter-btn")
  );
  var cards = Array.prototype.slice.call(
    document.querySelectorAll(".asset-card")
  );
  var gridEmpty = document.getElementById("grid-empty");

  function applyFilter(filter) {
    var visible = 0;
    cards.forEach(function (card) {
      var show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
      if (show) {
        visible += 1;
        // never leave a visible card stuck in its hidden reveal state
        card.classList.add("in-view");
      }
    });
    if (gridEmpty) gridEmpty.hidden = visible !== 0;
    filterButtons.forEach(function (btn) {
      var active = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.dataset.filter);
    });
  });

  /* ------------------------------ Lightbox ------------------------------ */
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbCount = document.getElementById("lightbox-count");
  var lbTitle = document.getElementById("lightbox-title");
  var lbTag = document.getElementById("lightbox-tag");
  var lbDesc = document.getElementById("lightbox-desc");
  var lbClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  var lbPrev = lightbox ? lightbox.querySelector(".lightbox-prev") : null;
  var lbNext = lightbox ? lightbox.querySelector(".lightbox-next") : null;

  var currentList = [];
  var currentIndex = 0;
  var lastFocused = null;
  var closeTimer = null;
  var isOpen = false;

  function pad(num) {
    return String(num).length < 2 ? "0" + num : String(num);
  }

  function renderLightbox() {
    var card = currentList[currentIndex];
    if (!card) return;
    lbImg.src = card.dataset.img;
    lbImg.alt = card.dataset.title + " — preview sheet";
    lbTitle.textContent = card.dataset.title;
    lbTag.textContent = card.dataset.tag + " · " + card.dataset.count + " · " + card.dataset.size;
    lbDesc.textContent = card.dataset.desc;
    lbCount.textContent = pad(currentIndex + 1) + " / " + pad(currentList.length);
    var single = currentList.length < 2;
    if (lbPrev) lbPrev.disabled = single;
    if (lbNext) lbNext.disabled = single;
  }

  function step(delta) {
    if (currentList.length < 2) return;
    currentIndex = (currentIndex + delta + currentList.length) % currentList.length;
    renderLightbox();
  }

  function openLightbox(card) {
    if (!lightbox) return;
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    currentList = cards.filter(function (c) {
      return !c.hidden;
    });
    currentIndex = currentList.indexOf(card);
    if (currentIndex < 0) {
      currentList = [card];
      currentIndex = 0;
    }
    lastFocused = document.activeElement;
    renderLightbox();
    lightbox.hidden = false;
    isOpen = true;
    document.body.classList.add("lightbox-open");
    // allow the browser to paint the hidden -> shown change before fading in
    window.requestAnimationFrame(function () {
      lightbox.classList.add("is-open");
    });
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !isOpen) return;
    isOpen = false;
    lightbox.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    closeTimer = window.setTimeout(function () {
      if (!isOpen) {
        lightbox.hidden = true;
        lbImg.removeAttribute("src");
      }
    }, 220);
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  if (lightbox) {
    cards.forEach(function (card) {
      var thumb = card.querySelector(".asset-thumb");
      if (thumb) {
        thumb.addEventListener("click", function () {
          openLightbox(card);
        });
      }
    });

    lightbox.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });
    if (lbPrev) lbPrev.addEventListener("click", function () { step(-1); });
    if (lbNext) lbNext.addEventListener("click", function () { step(1); });

    document.addEventListener("keydown", function (e) {
      if (!isOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "Tab") {
        // simple focus trap among the three lightbox controls
        var focusables = [lbClose, lbPrev, lbNext].filter(function (b) {
          return b && !b.disabled;
        });
        if (!focusables.length) return;
        var idx = focusables.indexOf(document.activeElement);
        if (idx === -1) {
          e.preventDefault();
          focusables[0].focus();
        } else if (e.shiftKey && idx === 0) {
          e.preventDefault();
          focusables[focusables.length - 1].focus();
        } else if (!e.shiftKey && idx === focusables.length - 1) {
          e.preventDefault();
          focusables[0].focus();
        }
      }
    });

    // swipe left / right on touch screens
    var touchStartX = null;
    var touchStartY = null;
    lightbox.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      function (e) {
        if (touchStartX === null || !e.changedTouches.length) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        touchStartX = null;
        touchStartY = null;
        if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          step(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------ Scroll reveal ------------------------------ */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("in-view");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }
})();

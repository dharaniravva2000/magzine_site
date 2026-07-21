(function () {
  "use strict";

  /* ---------- Today's date ---------- */
  var dateEl = document.getElementById("todayDate");
  if (dateEl) {
    var today = new Date();
    dateEl.textContent = today.toLocaleDateString("en-GB", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
  }
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav ---------- */
  var hamburger = document.getElementById("hamburger");
  var mobileNav = document.getElementById("mobileNav");
  var backdrop = document.getElementById("mobileNavBackdrop");
  var mobileNavClose = document.getElementById("mobileNavClose");

  function closeMobileNav() {
    hamburger.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    document.body.style.overflow = "";
    mobileNav.querySelectorAll(".has-dropdown.is-open").forEach(function (el) {
      el.classList.remove("is-open");
      var btn = el.querySelector(".dropdown-toggle");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }
  function toggleMobileNav() {
    var open = mobileNav.classList.toggle("is-open");
    hamburger.classList.toggle("is-open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    backdrop.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (hamburger) {
    hamburger.addEventListener("click", toggleMobileNav);
    backdrop.addEventListener("click", closeMobileNav);
    if (mobileNavClose) mobileNavClose.addEventListener("click", closeMobileNav);
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMobileNav);
    });
  }

  /* ---------- "Our Content" dropdown (desktop flyout + mobile accordion) ---------- */
  function closeAllDropdowns(except) {
    document.querySelectorAll(".has-dropdown.is-open").forEach(function (el) {
      if (el === except) return;
      el.classList.remove("is-open");
      var btn = el.querySelector(".dropdown-toggle");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }
  document.querySelectorAll(".dropdown-toggle").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var parent = btn.closest(".has-dropdown");
      var wasOpen = parent.classList.contains("is-open");
      closeAllDropdowns();
      if (!wasOpen) {
        parent.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      } else {
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });
  document.addEventListener("click", function () { closeAllDropdowns(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAllDropdowns();
  });

  /* ---------- Search panel ---------- */
  var searchToggle = document.getElementById("searchToggle");
  var searchPanel = document.getElementById("searchPanel");
  var searchClose = document.getElementById("searchClose");
  if (searchToggle) {
    searchToggle.addEventListener("click", function () {
      var open = searchPanel.classList.toggle("is-open");
      if (open) {
        setTimeout(function () {
          var input = searchPanel.querySelector("input");
          if (input) input.focus();
        }, 300);
      }
    });
  }
  if (searchClose) {
    searchClose.addEventListener("click", function () {
      searchPanel.classList.remove("is-open");
    });
  }

  /* ---------- Sticky nav shadow ---------- */
  var mainnav = document.getElementById("mainnav");
  function onScroll() {
    var y = window.scrollY;
    if (mainnav) mainnav.classList.toggle("is-stuck", y > 4);

    var backToTop = document.getElementById("backToTop");
    if (backToTop) backToTop.classList.toggle("is-visible", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Back to top ---------- */
  var backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
    // Safety net: force-reveal anything the observer hasn't caught yet
    // (e.g. resize-based full-page captures, print, odd viewport states).
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Toast helper ---------- */
  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  /* ---------- Newsletter forms ---------- */
  document.querySelectorAll("[data-newsletter]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input[type='email']");
      if (input && input.value) {
        showToast("Thanks — check your inbox to confirm your subscription.");
        form.reset();
      }
    });
  });

  /* ---------- Contact form ---------- */
  document.querySelectorAll("[data-contact-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      showToast("Message sent — we'll get back to you within 2 business days.");
      form.reset();
    });
  });

})();

(function () {
  "use strict";

  /* ---------- Language preference & initial redirect ---------- */
  try {
    if (!localStorage.getItem("userLang") && document.documentElement.lang === "pt-BR") {
      var browserLang = navigator.language || navigator.userLanguage || "";
      if (browserLang.toLowerCase().indexOf("en") === 0) {
        window.location.replace("en.html");
        return;
      }
    }
  } catch (e) {}

  document.querySelectorAll("[data-set-lang]").forEach(function (link) {
    link.addEventListener("click", function () {
      try {
        localStorage.setItem("userLang", link.getAttribute("data-set-lang"));
      } catch (e) {}
    });
  });

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");

  function syncThemeImages(isDark) {
    document.querySelectorAll("img[data-src-light][data-src-dark]").forEach(function (img) {
      var nextSrc = isDark ? img.getAttribute("data-src-dark") : img.getAttribute("data-src-light");
      if (nextSrc && img.getAttribute("src") !== nextSrc) {
        img.setAttribute("src", nextSrc);
      }
    });
  }

  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem("userTheme");
  } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var initialDark = savedTheme ? savedTheme === "dark" : prefersDark;
  if (initialDark) {
    root.setAttribute("data-theme", "dark");
  } else {
    root.removeAttribute("data-theme");
  }
  syncThemeImages(initialDark);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var isDark = root.getAttribute("data-theme") === "dark";
      var nextDark = !isDark;
      if (nextDark) {
        root.setAttribute("data-theme", "dark");
      } else {
        root.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("userTheme", nextDark ? "dark" : "light");
      } catch (e) {}
      syncThemeImages(nextDark);
    });
  }

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById("site-header");
  function onScroll() {
    if (window.scrollY > 8) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
    toggleBackToTop();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var navToggleIcon = document.getElementById("nav-toggle-icon");
  var mainNav = document.getElementById("main-nav");
  function setMenuOpen(isOpen) {
    if (!navToggle || !mainNav) return;
    mainNav.classList.toggle("is-open", isOpen);
    if (header) header.classList.toggle("is-menu-open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    if (navToggleIcon) {
      navToggleIcon.setAttribute(
        "d",
        isOpen ? "M6 6l12 12M18 6L6 18" : "M3 6h18M3 12h18M3 18h18"
      );
    }
    var label = isOpen
      ? navToggle.getAttribute("data-label-close")
      : navToggle.getAttribute("data-label-open");
    if (label) navToggle.setAttribute("aria-label", label);
  }
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = !mainNav.classList.contains("is-open");
      setMenuOpen(isOpen);
    });
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });
    document.addEventListener("click", function (e) {
      if (mainNav.classList.contains("is-open") && header && !header.contains(e.target)) {
        setMenuOpen(false);
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mainNav.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && mainNav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /* ---------- Scroll reveal (progressive enhancement) ----------
     Elements are visible by default (see CSS). Only elements that start
     OUTSIDE the initial viewport get "armed" (hidden) so they can animate
     in as the user scrolls to them. Anything already in view on load stays
     visible immediately — this keeps the page fully readable even if JS
     fails or a tool screenshots without scrolling. */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var viewportH = window.innerHeight || document.documentElement.clientHeight;

  if ("IntersectionObserver" in window) {
    var toObserve = [];
    revealEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > viewportH * 1.05) {
        el.classList.add("reveal-armed");
        toObserve.push(el);
      }
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            entry.target.classList.remove("reveal-armed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    toObserve.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Back to top ---------- */
  var backToTop = document.getElementById("back-to-top");
  function toggleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 500) {
      backToTop.classList.add("is-visible");
    } else {
      backToTop.classList.remove("is-visible");
    }
  }
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Contact form (mailto fallback) ---------- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  function setError(rowId, show) {
    var row = document.getElementById(rowId);
    if (!row) return;
    row.classList.toggle("has-error", show);
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var isEn = form.getAttribute("data-lang") === "en" || document.documentElement.lang === "en";
      var subjectSelect = document.getElementById("subject-type");
      var subjectType = subjectSelect ? subjectSelect.value : "";
      var name = document.getElementById("name").value.trim();
      var email = document.getElementById("email").value.trim();
      var message = document.getElementById("message").value.trim();

      var nameOk = name.length > 1;
      var emailOk = isValidEmail(email);
      var messageOk = message.length > 4;

      setError("row-name", !nameOk);
      setError("row-email", !emailOk);
      setError("row-message", !messageOk);

      if (!nameOk || !emailOk || !messageOk) {
        status.textContent = "";
        status.classList.remove("is-visible");
        return;
      }

      var rawSubject = subjectType
        ? "[" + subjectType + "] " + name
        : (isEn ? "Portfolio Inquiry — " : "Contato pelo site — ") + name;

      var rawBody = isEn
        ? (subjectType ? "Inquiry Type: " + subjectType + "\n" : "") +
          "Name / Organization: " + name + "\nEmail: " + email + "\n\nContext / Details:\n" + message
        : (subjectType ? "Objetivo: " + subjectType + "\n" : "") +
          "Nome / Empresa: " + name + "\nE-mail: " + email + "\n\nMensagem:\n" + message;

      var mailtoUrl =
        "mailto:ariadne.pinheiro@gmail.com?subject=" +
        encodeURIComponent(rawSubject) +
        "&body=" +
        encodeURIComponent(rawBody);

      window.location.href = mailtoUrl;

      status.textContent = isEn
        ? "Opening your default email client with the structured message ready to send…"
        : "Abrindo seu cliente de e-mail com a mensagem pronta para envio…";
      status.classList.add("is-visible");
    });
  }
})();

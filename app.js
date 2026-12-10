/* Refresh do site ariadnepinheiro.dev — app.js
   Sem handlers inline e sem scripts inline no HTML (CSP: script-src 'self').
   LocalStorage: "ap-theme" (light|dark) e "ap-lang" (pt|en). */
(function () {
  "use strict";

  var root = document.documentElement;
  var isEn = root.lang === "en";
  var LABELS = isEn
    ? { open: "Open menu", close: "Close menu", top: "Back to top", theme: "Toggle dark/light mode", nav: "Main Navigation" }
    : { open: "Abrir menu", close: "Fechar menu", top: "Voltar ao topo", theme: "Alternar modo claro/escuro", nav: "Navegação principal" };

  /* ---------- Preferência de idioma & redirecionamento inicial ----------
     Comportamento do site original: sem preferência salva, visitantes com o
     navegador em inglês são levados de index.html para en.html. */
  try {
    if (!localStorage.getItem("ap-lang") && !isEn) {
      var browserLang = navigator.language || navigator.userLanguage || "";
      if (browserLang.toLowerCase().indexOf("en") === 0) {
        window.location.replace("en.html");
        return;
      }
    }
  } catch (e) {}

  /* Os links PT | EN do cabeçalho salvam a preferência para o próximo acesso. */
  document.querySelectorAll("[data-set-lang]").forEach(function (link) {
    link.addEventListener("click", function () {
      try {
        localStorage.setItem("ap-lang", link.getAttribute("data-set-lang"));
      } catch (e) {}
    });
  });

  /* ---------- Tema claro/escuro ---------- */
  var themeToggle = document.getElementById("theme-toggle");

  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem("ap-theme");
  } catch (e) {}
  if (savedTheme !== "dark" && savedTheme !== "light") {
    savedTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  root.setAttribute("data-theme", savedTheme);

  function applyThemeLabels() {
    if (!themeToggle) return;
    var dark = root.getAttribute("data-theme") === "dark";
    themeToggle.setAttribute("aria-pressed", dark ? "true" : "false");
    themeToggle.setAttribute("aria-label", LABELS.theme);
  }
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("ap-theme", next);
      } catch (e) {}
      applyThemeLabels();
    });
  }
  applyThemeLabels();

  /* ---------- Header com rolagem / voltar ao topo ---------- */
  var header = document.getElementById("site-header");
  var backToTop = document.getElementById("back-to-top");

  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    if (backToTop) {
      backToTop.classList.toggle("is-visible", window.scrollY > 600);
      backToTop.setAttribute("aria-label", LABELS.top);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Menu mobile ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var navToggleIcon = document.getElementById("nav-toggle-icon");
  var mainNav = document.getElementById("main-nav");

  function setMenu(open) {
    if (!navToggle || !mainNav) return;
    mainNav.classList.toggle("is-open", open);
    if (header) header.classList.toggle("is-menu-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? LABELS.close : LABELS.open);
    if (navToggleIcon) {
      navToggleIcon.setAttribute(
        "d",
        open ? "M6 6l12 12M18 6L6 18" : "M3 6h18M3 12h18M3 18h18"
      );
    }
  }
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      setMenu(!mainNav.classList.contains("is-open"));
    });
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
    document.addEventListener("click", function (e) {
      if (mainNav.classList.contains("is-open") && header && !header.contains(e.target)) {
        setMenu(false);
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mainNav.classList.contains("is-open")) {
        setMenu(false);
        navToggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && mainNav.classList.contains("is-open")) {
        setMenu(false);
      }
    });
  }

  /* ---------- Marca: voltar ao topo ---------- */
  var brand = document.querySelector(".brand");
  if (brand) {
    brand.addEventListener("click", function (e) {
      e.preventDefault();
      setMenu(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Animação de entrada (reveal) ----------
     Elementos visíveis por padrão (ver CSS). Só os que começam FORA da
     viewport inicial são "armados" (deslocados 14px) para animar ao entrar
     na tela. Sem JS, tudo continua legível — igual ao site original. */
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
    toObserve.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Ano do rodapé ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Formulário de contato (mailto) ---------- */
  var form = document.querySelector(".contact-form");
  if (form) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var message = form.querySelector('[name="message"]');
      var subject = form.querySelector('[name="subject-type"]').value;
      var ok = true;

      function mark(input, valid) {
        input.closest(".form-row").classList.toggle("has-error", !valid);
        if (!valid) ok = false;
      }
      mark(name, name.value.trim().length > 0);
      mark(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
      mark(message, message.value.trim().length > 0);
      if (!ok) {
        if (status) status.classList.remove("is-visible");
        return;
      }

      var body =
        form.getAttribute("data-body-name") + ": " + name.value.trim() + "\n" +
        form.getAttribute("data-body-email") + ": " + email.value.trim() + "\n\n" +
        message.value.trim();
      var href =
        "mailto:falecom@ariadnepinheiro.dev" +
        "?subject=" + encodeURIComponent("[Site] " + subject) +
        "&body=" + encodeURIComponent(body);
      if (status) {
        status.textContent = form.getAttribute("data-status-text");
        status.classList.add("is-visible");
      }
      window.location.href = href;
    });
    form.querySelectorAll("input, textarea").forEach(function (input) {
      input.addEventListener("input", function () {
        input.closest(".form-row").classList.remove("has-error");
      });
    });
  }
})();

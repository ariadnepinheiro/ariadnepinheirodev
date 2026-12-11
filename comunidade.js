/* Comunidade e Software Livre — comunidade.js
   Página da comunidade do site ariadnepinheiro.dev (PT/EN).
   Sem handlers inline e sem scripts inline no HTML (CSP: script-src 'self').
   Reutiliza o mecanismo do site: localStorage "ap-theme" (light|dark) e
   "ap-lang" (pt|en), atributo data-theme no <html>. */
(function () {
  "use strict";

  var root = document.documentElement;
  var isEn = root.lang === "en";
  var LABELS = isEn
    ? { open: "Open menu", close: "Close menu", top: "Back to top", theme: "Toggle dark/light mode", nav: "Main Navigation", zoom: "Enlarge photo: ", of: " of " }
    : { open: "Abrir menu", close: "Fechar menu", top: "Voltar ao topo", theme: "Alternar modo claro/escuro", nav: "Navegação principal", zoom: "Ampliar foto: ", of: " de " };

  /* ---------- Preferência de idioma & redirecionamento inicial ----------
     Sem preferência salva, visitantes com o navegador em inglês são levados
     da página em português para a versão em inglês desta mesma página. */
  try {
    if (!localStorage.getItem("ap-lang") && !isEn) {
      var browserLang = navigator.language || navigator.userLanguage || "";
      if (browserLang.toLowerCase().indexOf("en") === 0) {
        window.location.replace("comunidade-en.html");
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

  /* ---------- Ano do rodapé ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Filtros da linha do tempo ---------- */
  (function () {
    var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
    var groups = Array.prototype.slice.call(document.querySelectorAll("[data-year]"));
    var note = document.getElementById("filter-note");
    if (!chips.length || !groups.length) return;

    function apply(filter) {
      var visible = 0;
      groups.forEach(function (g) {
        var any = false;
        g.querySelectorAll(".entry").forEach(function (e) {
          var show = filter === "all" || e.getAttribute("data-cat") === filter;
          e.hidden = !show;
          if (show) { any = true; visible++; }
        });
        g.hidden = !any;
      });
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", c.getAttribute("data-filter") === filter ? "true" : "false");
      });
      if (!note) return;
      if (filter === "all") note.textContent = "";
      else if (filter === "palestra") {
        note.textContent = isEn
          ? "Showing " + visible + " talk items."
          : "Mostrando " + visible + " itens de palestras.";
      } else {
        note.textContent = isEn
          ? "Showing " + visible + " community & organizing items."
          : "Mostrando " + visible + " itens de comunidade e organização.";
      }
    }

    chips.forEach(function (c) {
      c.addEventListener("click", function () { apply(c.getAttribute("data-filter")); });
    });
  })();

  /* ---------- Lightbox (zoom das fotos) ---------- */
  (function () {
    var imgs = Array.prototype.slice.call(
      document.querySelectorAll("figure.fisl img, .entry-photos img")
    );
    if (!imgs.length) return;

    var lb = document.getElementById("lightbox");
    var lbImg = document.getElementById("lb-img");
    var lbCap = document.getElementById("lb-caption");
    var lbCount = document.getElementById("lb-count");
    var btnClose = document.getElementById("lb-close");
    var btnPrev = document.getElementById("lb-prev");
    var btnNext = document.getElementById("lb-next");
    var list = [];
    var idx = 0;
    var lastFocus = null;

    function captionFor(img) {
      var fig = img.closest("figure");
      var cap = fig ? fig.querySelector("figcaption") : null;
      var text = cap ? cap.textContent.replace(/\s+/g, " ").trim() : "";
      return text || (img.getAttribute("alt") || "");
    }

    function isVisible(img) {
      var entry = img.closest(".entry");
      if (entry && entry.hidden) return false;
      var group = img.closest("[data-year]");
      if (group && group.hidden) return false;
      return true;
    }

    function show() {
      var img = list[idx];
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.getAttribute("alt") || "";
      lbCap.textContent = captionFor(img);
      lbCount.textContent = (idx + 1) + LABELS.of + list.length;
      var multi = list.length > 1;
      btnPrev.style.visibility = multi ? "visible" : "hidden";
      btnNext.style.visibility = multi ? "visible" : "hidden";
    }

    function open(img) {
      list = imgs.filter(isVisible);
      idx = list.indexOf(img);
      if (idx < 0) { list = imgs.slice(); idx = list.indexOf(img); }
      lastFocus = img;
      show();
      lb.hidden = false;
      document.body.style.overflow = "hidden";
      btnClose.focus();
    }

    function close() {
      lb.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }

    function step(delta) {
      idx = (idx + delta + list.length) % list.length;
      show();
    }

    imgs.forEach(function (img) {
      img.classList.add("zoomable");
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", LABELS.zoom + captionFor(img));
      img.addEventListener("click", function () { open(img); });
      img.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          open(img);
        }
      });
    });

    btnClose.addEventListener("click", close);
    btnPrev.addEventListener("click", function () { step(-1); });
    btnNext.addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (ev) { if (ev.target === lb) close(); });

    document.addEventListener("keydown", function (ev) {
      if (lb.hidden) return;
      if (ev.key === "Escape") close();
      else if (ev.key === "ArrowLeft") step(-1);
      else if (ev.key === "ArrowRight") step(1);
    });

    var touchX = null;
    lb.addEventListener("touchstart", function (ev) {
      touchX = ev.changedTouches[0].clientX;
    }, { passive: true });
    lb.addEventListener("touchend", function (ev) {
      if (touchX === null) return;
      var dx = ev.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
      touchX = null;
    }, { passive: true });
  })();
})();

(function () {
  "use strict";

  /* Theme toggle (dark-first; remembers explicit choice) */
  var themeButton = document.querySelector("[data-theme-toggle]");
  var root = document.documentElement;
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function syncThemeUi() {
    var dark = root.dataset.theme !== "light";
    if (themeButton) {
      themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      themeButton.setAttribute("title", dark ? "Switch to light theme" : "Switch to dark theme");
    }
    if (metaTheme) metaTheme.setAttribute("content", dark ? "#070d10" : "#edf3ef");
  }

  function applyTheme(theme) {
    root.dataset.theme = theme === "light" ? "light" : "dark";
    syncThemeUi();
  }

  applyTheme(root.dataset.theme);
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var next = root.dataset.theme === "light" ? "dark" : "light";
      applyTheme(next);
      try { localStorage.setItem("wraith-theme", next); } catch (e) {}
    });
  }
  window.addEventListener("storage", function (event) {
    if (event.key === "wraith-theme" && (event.newValue === "light" || event.newValue === "dark")) {
      applyTheme(event.newValue);
    }
  });

  /* Mobile navigation with focus management */
  var header = document.querySelector(".site-header");
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var nav = document.getElementById("primary-nav");
  if (header && menuToggle && nav) {
    var returnFocus = null;
    var focusables = function () {
      return Array.prototype.slice.call(header.querySelectorAll("a[href], button:not([disabled])"))
        .filter(function (el) { return !el.hidden && el.offsetParent !== null; });
    };
    var setMenu = function (open, restoreFocus) {
      var isOpen = header.classList.contains("nav-open");
      if (open === isOpen) return;
      header.classList.toggle("nav-open", open);
      document.body.classList.toggle("menu-open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (open) {
        returnFocus = document.activeElement;
        var firstLink = nav.querySelector("a[href]");
        if (firstLink) firstLink.focus();
      } else if (restoreFocus !== false && returnFocus && typeof returnFocus.focus === "function") {
        returnFocus.focus();
      }
    };
    menuToggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("nav-open"), true);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false, false);
    });
    document.addEventListener("click", function (event) {
      if (header.classList.contains("nav-open") && !header.contains(event.target)) setMenu(false, true);
    });
    document.addEventListener("keydown", function (event) {
      if (!header.classList.contains("nav-open")) return;
      if (event.key === "Escape") {
        setMenu(false, true);
        return;
      }
      if (event.key === "Tab") {
        var items = focusables();
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false, false);
    });
  }

  /* Code tabs (roving tabindex, ArrowLeft/Right, Home/End) */
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-tab]"));
  var panels = Array.prototype.slice.call(document.querySelectorAll("[data-panel]"));
  function activateTab(name, focus) {
    tabs.forEach(function (tab) {
      var active = tab.dataset.tab === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    panels.forEach(function (panel) {
      var active = panel.dataset.panel === name;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }
  if (tabs.length && panels.length) {
    activateTab(tabs[0].dataset.tab, false);
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { activateTab(tab.dataset.tab, false); });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        if (next === null) return;
        event.preventDefault();
        activateTab(tabs[next].dataset.tab, true);
      });
    });
  }

  /* Copy buttons with accessible success/error feedback */
  var copyStatus = document.getElementById("copy-status");
  function announceCopy(message) {
    if (copyStatus) {
      copyStatus.textContent = "";
      window.setTimeout(function () { copyStatus.textContent = message; }, 30);
    }
  }
  function setCopyState(button, ok) {
    var label = button.querySelector(".copy-label");
    if (label) label.textContent = ok ? "Copied!" : "Copy failed";
    button.classList.toggle("is-copied", ok);
    button.classList.toggle("is-copy-error", !ok);
    announceCopy(ok ? "Copied to clipboard." : "Could not copy. Select the text and copy it manually.");
    window.setTimeout(function () {
      if (label) label.textContent = "Copy";
      button.classList.remove("is-copied", "is-copy-error");
    }, ok ? 1600 : 3200);
  }
  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy") === true; } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }
  function copyText(text, button) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text)
        .then(function () { setCopyState(button, true); })
        .catch(function () { setCopyState(button, fallbackCopy(text)); });
    } else {
      setCopyState(button, fallbackCopy(text));
    }
  }
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var text = "";
      if (button.classList.contains("code-copy")) {
        var activePanel = document.querySelector(".code-panel:not([hidden])");
        var activeCode = activePanel && activePanel.querySelector("pre code");
        text = activeCode ? activeCode.textContent : "";
      } else {
        var box = button.closest(".command-box");
        var code = box && box.querySelector("code");
        text = code ? code.textContent : (button.dataset.copyText || "");
      }
      if (text) copyText(text.trim(), button);
    });
  });

  /* Scroll reveals: content stays visible without JS; reduced motion opts out */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (revealItems.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (item) { item.classList.add("is-in"); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      revealItems.forEach(function (item) {
        var rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) item.classList.add("is-in");
        else revealObserver.observe(item);
      });
    }
  }
})();

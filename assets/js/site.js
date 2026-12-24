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
    if (metaTheme) metaTheme.setAttribute("content", dark ? "#080e11" : "#f3f7f4");
  }

  syncThemeUi();
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try { localStorage.setItem("wraith-theme", next); } catch (e) {}
      syncThemeUi();
    });
  }

  /* Mobile navigation */
  var header = document.querySelector(".site-header");
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var nav = document.getElementById("primary-nav");
  if (header && menuToggle && nav) {
    var setMenu = function (open) {
      header.classList.toggle("nav-open", open);
      document.body.classList.toggle("menu-open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    menuToggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("nav-open"));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* Code tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-tab]"));
  var panels = Array.prototype.slice.call(document.querySelectorAll("[data-panel]"));
  function activateTab(name) {
    tabs.forEach(function (tab) {
      var active = tab.dataset.tab === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach(function (panel) {
      var active = panel.dataset.panel === name;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }
  if (tabs.length && panels.length) {
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { activateTab(tab.dataset.tab); });
      tab.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        var next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
        activateTab(tabs[next].dataset.tab);
      });
    });
  }

  /* Copy buttons */
  function copyText(text, button) {
    var label = button.querySelector(".copy-label");
    var original = label ? label.textContent : "";
    var done = function () {
      if (label) label.textContent = "Copied!";
      button.classList.add("is-copied");
      window.setTimeout(function () {
        if (label) label.textContent = original || "Copy";
        button.classList.remove("is-copied");
      }, 1600);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }
  function fallbackCopy(text, done) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    document.body.removeChild(area);
  }
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var text = "";
      if (button.classList.contains("code-copy")) {
        var activePanel = document.querySelector(".code-panel.is-active");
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

  /* Scroll reveal */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if (revealItems.length) {
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealItems.forEach(function (item) { observer.observe(item); });
    } else {
      revealItems.forEach(function (item) { item.classList.add("is-visible"); });
    }
  }

  /* Respect reduced-motion for the autoplaying demo */
  var demoVideo = document.querySelector(".demo-frame video");
  if (demoVideo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    demoVideo.removeAttribute("autoplay");
    demoVideo.pause();
  }
})();

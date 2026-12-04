// EduMath LMS — interactions dùng chung (menu responsive, dark mode, năm ở footer)
(() => {
  "use strict";

  const THEME_KEY = "edumath-theme";
  const root = document.documentElement;

  // ---------- Dark mode ----------
  const themeToggle = document.getElementById("theme-toggle");

  const preferredTheme = () => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    if (!themeToggle) return;
    const toDark = theme !== "dark";
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggle.setAttribute(
      "aria-label",
      toDark ? "Chuyển sang giao diện tối" : "Chuyển sang giao diện sáng"
    );
  };

  applyTheme(preferredTheme());

  themeToggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  // ---------- Menu responsive ----------
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("primary-nav");

  const setMenu = (open) => {
    if (!navToggle || !nav) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  };

  navToggle?.addEventListener("click", () =>
    setMenu(navToggle.getAttribute("aria-expanded") !== "true")
  );

  // Đóng menu sau khi chọn liên kết trên mobile
  nav?.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) setMenu(false);
  });

  // ---------- Footer ----------
  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

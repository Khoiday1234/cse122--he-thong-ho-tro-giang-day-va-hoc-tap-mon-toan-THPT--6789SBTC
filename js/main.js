// EduMath LMS — shell dùng chung: theme, menu responsive, điều hướng theo vai trò, toast
(() => {
  "use strict";

  const THEME_KEY = "edumath-theme";
  const root = document.documentElement;
  const LMS = (window.LMS = window.LMS || {});

  // ---------- Helpers ----------
  LMS.el = (tag, props = {}, children = []) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (value === null || value === undefined || value === false) continue;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key === "dataset") Object.assign(node.dataset, value);
      else if (key.startsWith("on") && typeof value === "function")
        node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? "" : String(value));
    }
    for (const child of [].concat(children)) {
      if (child === null || child === undefined) continue;
      node.append(typeof child === "object" ? child : document.createTextNode(String(child)));
    }
    return node;
  };

  LMS.fmtDate = (iso) =>
    new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });

  LMS.toast = (message, tone = "info") => {
    let stack = document.querySelector(".toast-stack");
    if (!stack) {
      stack = LMS.el("div", { class: "toast-stack", role: "status", "aria-live": "polite" });
      document.body.append(stack);
    }
    const node = LMS.el("p", { class: `toast${tone === "info" ? "" : ` toast--${tone}`}`, text: message });
    stack.append(node);
    setTimeout(() => node.remove(), 4200);
  };

  // ---------- Dark mode ----------
  const themeToggle = document.getElementById("theme-toggle");

  const preferredTheme = () => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    if (!themeToggle) return;
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"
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

  nav?.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) setMenu(false);
  });

  // ---------- Điều hướng theo phiên đăng nhập ----------
  // Link có query (?grade=10, ?id=l01) chỉ được đánh dấu khi query trùng với URL hiện tại,
  // nếu không thì cả ba mục Toán 10/11/12 sẽ cùng sáng trên trang lessons.html.
  const markActiveLink = () => {
    const here = location.pathname.split("/").pop() || "index.html";
    const search = location.search.replace(/^\?/, "");
    document.querySelectorAll(".nav-link").forEach((link) => {
      const [path, query] = (link.getAttribute("href") || "").split("?");
      const sameFile = path.split("/").pop() === here;
      const sameQuery = !query || query === search;
      if (sameFile && sameQuery) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  };

  const renderAuthSlot = (session) => {
    const slot = document.getElementById("nav-auth");
    if (!slot) return;
    const base = document.body.dataset.root === "root" ? "pages/" : "";
    slot.textContent = "";
    if (!session) {
      slot.append(LMS.el("a", { class: "btn btn--ghost btn--sm", href: `${base}login.html`, text: "Đăng nhập" }));
      return;
    }
    if (document.body.dataset.page === "landing") {
      const enter = LMS.el("a", { class: "btn btn--primary btn--sm landing-enter", href: session.home });
      enter.innerHTML =
        '<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></svg><span>Vào trang của tôi</span>';
      slot.append(enter);
      return;
    }
    const initial = session.name.trim().charAt(0).toUpperCase() || "?";
    const label = session.grade ? `${session.name} · Lớp ${session.grade}` : session.name;
    slot.append(
      LMS.el("a", { class: "user-chip", href: session.home }, [
        LMS.el("span", { class: "avatar", "aria-hidden": "true", text: initial }),
        LMS.el("span", { text: label }),
      ])
    );
  };

  const renderLandingState = (session) => {
    if (document.body.dataset.page !== "landing") return;
    document.querySelectorAll("[data-guest-only]").forEach((node) => {
      node.hidden = Boolean(session);
    });
    document.querySelectorAll("[data-auth-only]").forEach((node) => {
      node.hidden = !session;
    });
    const enter = document.getElementById("hero-enter");
    if (enter && session) enter.href = session.home;
  };

  const applyRoleVisibility = (session) => {
    const role = session?.role || "guest";
    document.querySelectorAll("[data-role]").forEach((node) => {
      const allowed = node.dataset.role.split(",").map((s) => s.trim());
      node.hidden = !allowed.includes(role);
    });
  };

  LMS.logout = () => {
    if (window.LMSApi) LMSApi.clearSession();
    localStorage.removeItem("edumath-session");
    localStorage.removeItem("edumath-session-v1");
    location.href = `${document.body.dataset.root === "root" ? "" : "../"}index.html`;
  };

  document.addEventListener("DOMContentLoaded", async () => {
    markActiveLink();
    let session = null;
    if (window.LMSApi) {
      session = await LMSApi.currentSession();
      const logoutBtns = document.querySelectorAll("[data-logout]");
      logoutBtns.forEach((btn) => btn.addEventListener("click", LMS.logout));
    }
    applyRoleVisibility(session);
    renderAuthSlot(session);
    renderLandingState(session);

    const year = document.getElementById("current-year");
    if (year) year.textContent = String(new Date().getFullYear());
  });
})();

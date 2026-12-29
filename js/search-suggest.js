// EduMath LMS — gợi ý bài học ngay khi gõ vào ô tìm kiếm trong header
// Chạy trên portal.html và bốn trang học sinh (bộ khung cổng dùng chung).
(() => {
  "use strict";

  const DEBOUNCE_MS = 200;
  const MIN_CHARS = 2;
  const MAX_ITEMS = 6;

  const LMS = window.LMS || {};
  const base = document.body.dataset.root === "root" ? "pages/" : "";

  // Bỏ dấu tiếng Việt để "luong giac" vẫn tìm ra "Lượng giác".
  const fold = (value) =>
    String(value ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");

  const detailUrl = (id) => `${base}lesson-detail.html?id=${encodeURIComponent(id)}`;

  const init = async () => {
    const form = document.querySelector(".header-search");
    const input = form?.querySelector("input");
    if (!form || !input || !window.LMSApi || !LMS.el) return;

    let lessons = [];
    try {
      lessons = await LMSApi.list("lessons");
    } catch {
      return; // Không có dữ liệu thì ô tìm kiếm vẫn submit như cũ.
    }

    const published = lessons.filter((lesson) => lesson.status === "published");

    const box = LMS.el("ul", {
      class: "search-suggest",
      id: "site-search-suggest",
      role: "list",
      "aria-label": "Gợi ý bài học",
      hidden: true,
    });
    form.append(box);
    input.setAttribute("autocomplete", "off");
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("aria-controls", box.id);

    let timer = null;

    const items = () => Array.from(box.querySelectorAll(".search-suggest__item"));

    const setActive = (index) => {
      items().forEach((item, i) => {
        const on = i === index;
        item.classList.toggle("is-active", on);
        if (on) input.setAttribute("aria-activedescendant", `${box.id}-${i}`);
      });
    };

    const close = () => {
      box.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
    };

    const render = (term) => {
      box.textContent = "";
      const needle = fold(term);
      if (needle.length < MIN_CHARS) {
        close();
        return;
      }

      const hits = published
        .filter((lesson) =>
          [lesson.title, lesson.topic, lesson.summary, `Toán ${lesson.grade}`].some((field) =>
            fold(field).includes(needle)
          )
        )
        .slice(0, MAX_ITEMS);

      if (!hits.length) {
        box.append(LMS.el("li", {}, [
          LMS.el("p", { class: "search-suggest__empty", text: `Không có bài học khớp với “${term}”.` }),
        ]));
      }

      hits.forEach((lesson, i) => {
        box.append(
          LMS.el("li", {}, [
            LMS.el(
              "a",
              {
                class: "search-suggest__item",
                id: `${box.id}-${i}`,
                href: detailUrl(lesson.id),
              },
              [
                LMS.el("span", { class: "search-suggest__title", text: lesson.title }),
                LMS.el("span", {
                  class: "search-suggest__meta",
                  text: `Toán ${lesson.grade} · ${lesson.topic}${lesson.ownerName ? ` · GV: ${lesson.ownerName}` : ""}`,
                }),
              ]
            ),
          ])
        );
      });

      box.append(
        LMS.el("li", {}, [
          LMS.el("a", {
            class: "search-suggest__all",
            href: `${base}lessons.html?q=${encodeURIComponent(term)}`,
            text: `Xem tất cả kết quả cho “${term}”`,
          }),
        ])
      );

      box.hidden = false;
      input.setAttribute("aria-expanded", "true");
      setActive(-1);
    };

    input.addEventListener("input", () => {
      clearTimeout(timer);
      const term = input.value.trim();
      timer = setTimeout(() => render(term), DEBOUNCE_MS);
    });

    input.addEventListener("focus", () => {
      if (input.value.trim().length >= MIN_CHARS) render(input.value.trim());
    });

    input.addEventListener("keydown", (event) => {
      const list = items();
      if (!list.length || box.hidden) return;
      const current = list.findIndex((item) => item.classList.contains("is-active"));

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive(current < 0 ? 0 : (current + 1) % list.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive(current < 0 ? list.length - 1 : (current - 1 + list.length) % list.length);
      } else if (event.key === "Escape") {
        close();
      } else if (event.key === "Enter" && current >= 0) {
        event.preventDefault();
        location.href = list[current].getAttribute("href");
      }
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".header-search")) close();
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

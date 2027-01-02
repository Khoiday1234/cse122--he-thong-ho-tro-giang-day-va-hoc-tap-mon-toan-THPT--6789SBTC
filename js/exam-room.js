// EduMath LMS — tìm kiếm và lọc đề thi ở phòng luyện thi (pages/exam-room.html)
(() => {
  "use strict";

  const cards = Array.from(document.querySelectorAll(".exam-paper"));
  const filterBtns = Array.from(document.querySelectorAll(".exam-tree__item"));
  const clearBtns = Array.from(document.querySelectorAll("[data-exam-clear]"));
  const listEl = document.getElementById("exam-cards");
  const countEl = document.getElementById("exam-count");
  const emptyEl = document.getElementById("exam-empty");
  const searchInput = document.getElementById("exam-search");
  if (!cards.length || !listEl || !countEl || !emptyEl || !searchInput) return;

  const form = searchInput.closest("form");
  let activeGroup = "all";

  // Bỏ dấu tiếng Việt để "toan" vẫn tìm ra "Toán"
  const fold = (value) =>
    String(value ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");

  const apply = () => {
    const keyword = fold(searchInput.value.trim());
    let shown = 0;

    cards.forEach((card) => {
      const matchGroup =
        activeGroup === "all" ||
        card.dataset.category === activeGroup ||
        card.dataset.group === activeGroup;
      const matchText = !keyword || fold(card.textContent).includes(keyword);
      card.hidden = !(matchGroup && matchText);
      if (!card.hidden) shown += 1;
    });

    countEl.textContent = `${shown} đề thi`;
    listEl.hidden = shown === 0;
    emptyEl.hidden = shown !== 0;
  };

  const setGroup = (group) => {
    activeGroup = group;
    history.replaceState(null, "", group === "all" ? location.pathname + location.search : `#${group}`);
    filterBtns.forEach((btn) => {
      const on = btn.dataset.filter === group;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setGroup(btn.dataset.filter);
      apply();
    });
  });

  searchInput.addEventListener("input", apply);

  if (form) {
    form.addEventListener("submit", (event) => event.preventDefault());
  }

  clearBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      searchInput.value = "";
      setGroup("all");
      apply();
    });
  });

  const hashFilter = () => {
    const value = location.hash.slice(1);
    return filterBtns.some((btn) => btn.dataset.filter === value) ? value : "all";
  };

  setGroup(hashFilter());
  apply();

  window.addEventListener("hashchange", () => {
    const next = hashFilter();
    if (next === activeGroup) return;
    setGroup(next);
    apply();
  });
})();

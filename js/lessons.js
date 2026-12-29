// EduMath LMS — trang danh sách bài học (pages/lessons.html)
// Tìm kiếm + lọc theo khối lớp/chủ đề + phân trang, tất cả chạy phía client
// trên dữ liệu trả về từ LMSApi.list("lessons").
(() => {
  "use strict";

  const PAGE_SIZE = 6;
  const SEARCH_DEBOUNCE_MS = 250;
  const DETAIL_PAGE = "lesson-detail.html";
  const VALID_GRADES = ["", "10", "11", "12"];

  // Trạng thái duy nhất của trang: dữ liệu, bộ lọc, trang hiện tại, trạng thái UI.
  const state = {
    lessons: [],
    filtered: [],
    q: "",
    grade: "",
    topic: "",
    page: 1,
    status: "loading", // "loading" | "error" | "ready"
  };

  let els = null;
  let searchTimer = null;

  // ---------- Tiện ích ----------

  // Bỏ dấu tiếng Việt để "luong giac" vẫn tìm ra "Lượng giác".
  const fold = (value) =>
    String(value ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");

  const toInt = (value, fallback) => {
    const n = Number.parseInt(value, 10);
    return Number.isFinite(n) && n > 0 ? n : fallback;
  };

  const statusLabel = (status) => {
    if (status === "draft") return "Bản nháp";
    if (status === "published") return "Đã đăng";
    return String(status || "Không rõ");
  };

  const statusClass = (status) => {
    if (status === "draft") return "badge badge--danger";
    if (status === "published") return "badge badge--success";
    return "badge";
  };

  const duration = (lesson) => {
    const min = Number(lesson.durationMin);
    return Number.isFinite(min) && min > 0 ? `${min} phút` : "Chưa rõ thời lượng";
  };

  // ---------- Đọc / ghi bộ lọc lên URL (deep link) ----------

  const readQuery = () => {
    const params = new URLSearchParams(location.search);

    const q = params.get("q");
    if (q) state.q = q;

    const grade = params.get("grade");
    if (grade !== null && VALID_GRADES.includes(String(grade).trim())) {
      state.grade = String(grade).trim();
    }

    const topic = params.get("topic");
    if (topic) state.topic = topic;

    state.page = toInt(params.get("page"), 1);
  };

  const writeQuery = () => {
    const params = new URLSearchParams();
    if (state.q) params.set("q", state.q);
    if (state.grade) params.set("grade", state.grade);
    if (state.topic) params.set("topic", state.topic);
    if (state.page > 1) params.set("page", String(state.page));

    const query = params.toString();
    const url = `${location.pathname}${query ? `?${query}` : ""}${location.hash}`;
    if (url === `${location.pathname}${location.search}${location.hash}`) return;
    try {
      history.replaceState(null, "", url);
    } catch (_) {
      // file:// bị chặn lịch sử — bỏ qua, bộ lọc vẫn chạy bình thường.
    }
  };

  // ---------- Chuyển đổi trạng thái UI (chỉ dùng thuộc tính hidden) ----------

  const setStatus = (status) => {
    state.status = status;
    if (!els) return;
    els.loading.hidden = status !== "loading";
    els.error.hidden = status !== "error";
    els.success.hidden = status !== "ready";
    if (status !== "ready") els.empty.hidden = true;
  };

  const announce = (total, totalPages) => {
    if (!els || !els.count) return;
    if (state.status !== "ready") return;
    if (total === 0) {
      els.count.textContent = "Không tìm thấy bài học nào";
      return;
    }
    const base = `Tìm thấy ${total} bài học`;
    els.count.textContent = totalPages > 1 ? `${base} · trang ${state.page}/${totalPages}` : base;
  };

  // ---------- Dựng thẻ bài học (không dùng innerHTML) ----------

  const lessonCard = (lesson) => {
    const href = `${DETAIL_PAGE}?id=${encodeURIComponent(lesson.id)}`;

    const title = els.factory("h3", { class: "card__title" }, [
      els.factory("a", { href, text: lesson.title || "(Bài học chưa đặt tên)" }),
    ]);

    const meta = els.factory("p", { class: "card__meta" }, [
      els.factory("span", { text: lesson.grade ? `Lớp ${lesson.grade}` : "Chưa xếp lớp" }),
      els.factory("span", { text: duration(lesson) }),
      els.factory("span", { text: lesson.topic || "Chưa có chủ đề" }),
      lesson.ownerName
        ? els.factory("span", { text: `GV: ${lesson.ownerName}` })
        : null,
      lesson.updatedAt
        ? els.factory("span", { text: `Cập nhật ${window.LMS.fmtDate(lesson.updatedAt)}` })
        : null,
    ]);

    return els.factory("article", { class: "card", "data-lesson": String(lesson.id) }, [
      els.factory("span", {
        class: statusClass(lesson.status),
        text: statusLabel(lesson.status),
      }),
      title,
      els.factory("p", { class: "card__text", text: lesson.summary || "Chưa có mô tả cho bài học này." }),
      meta,
      els.factory("a", {
        class: "card__link",
        href,
        text: "Học ngay →",
        "aria-label": `Học ngay: ${lesson.title || lesson.id}`,
      }),
    ]);
  };

  const renderCards = (slice) => {
    els.grid.textContent = "";
    const fragment = document.createDocumentFragment();
    slice.forEach((lesson) => fragment.append(lessonCard(lesson)));
    els.grid.append(fragment);
  };

  // ---------- Dựng phân trang ----------

  const pageNumbers = (totalPages) => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages = new Set([1, totalPages, state.page - 1, state.page, state.page + 1]);
    const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
    const out = [];
    sorted.forEach((p, i) => {
      if (i > 0 && p - sorted[i - 1] > 1) out.push("…");
      out.push(p);
    });
    return out;
  };

  const gotoPage = (page) => {
    state.page = page;
    applyFilters({ keepPage: true, scroll: true });
  };

  const renderPagination = (totalPages) => {
    els.pagination.textContent = "";
    els.pagination.hidden = false;

    const btn = (label, onClick, opts = {}) =>
      els.factory("button", {
        type: "button",
        class: "page-btn",
        text: label,
        "aria-label": opts.label || null,
        "aria-current": opts.current ? "page" : null,
        disabled: opts.disabled === true,
        onclick: onClick,
      });

    els.pagination.append(
      btn("‹ Trước", () => gotoPage(state.page - 1), {
        label: "Trang trước",
        disabled: state.page <= 1,
      })
    );

    pageNumbers(totalPages).forEach((item) => {
      if (item === "…") {
        els.pagination.append(els.factory("span", { class: "page-btn", text: "…", "aria-hidden": "true" }));
        return;
      }
      const isCurrent = item === state.page;
      els.pagination.append(
        btn(String(item), () => gotoPage(item), {
          label: `Đến trang ${item}`,
          current: isCurrent,
        })
      );
    });

    els.pagination.append(
      btn("Sau ›", () => gotoPage(state.page + 1), {
        label: "Trang sau",
        disabled: state.page >= totalPages,
      })
    );
  };

  // ---------- Chip chủ đề ----------

  const buildTopicChips = () => {
    const topics = [...new Set(state.lessons.map((l) => l.topic).filter(Boolean))].sort((a, b) =>
      String(a).localeCompare(String(b), "vi")
    );

    els.chips.textContent = "";

    const chip = (value, label) =>
      els.factory("button", {
        type: "button",
        class: "chip",
        text: label,
        "aria-pressed": String(state.topic === value),
        dataset: { topic: value },
        onclick: () => {
          state.topic = state.topic === value ? "" : value;
          applyFilters({ scroll: false });
        },
      });

    const nodes = [chip("", "Tất cả chủ đề"), ...topics.map((t) => chip(t, t))];
    const fragment = document.createDocumentFragment();
    nodes.forEach((n) => fragment.append(n));
    els.chips.append(fragment);
  };

  const syncChips = () => {
    els.chips.querySelectorAll(".chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.topic === state.topic));
    });
  };

  // ---------- Lọc + phân trang ----------

  const matchesQuery = (lesson) => {
    if (!state.q) return true;
    const needle = fold(state.q);
    return [lesson.title, lesson.topic, lesson.summary, lesson.id].some((field) =>
      fold(field).includes(needle)
    );
  };

  const applyFilters = ({ keepPage = false, scroll = false } = {}) => {
    if (state.status !== "ready") return;

    const grade = state.grade === "" ? null : Number(state.grade);
    state.filtered = state.lessons.filter(
      (lesson) =>
        (grade === null || Number(lesson.grade) === grade) &&
        (state.topic === "" || lesson.topic === state.topic) &&
        matchesQuery(lesson)
    );

    const total = state.filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (!keepPage) state.page = 1;
    if (state.page > totalPages) state.page = totalPages;
    if (state.page < 1) state.page = 1;

    syncChips();
    writeQuery();

    if (total === 0) {
      els.empty.hidden = false;
      els.success.hidden = true;
      els.grid.textContent = "";
      els.pagination.hidden = true;
      els.pagination.textContent = "";
      announce(0, totalPages);
      return;
    }

    els.empty.hidden = true;
    els.success.hidden = false;
    renderCards(state.filtered.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE));
    renderPagination(totalPages);
    announce(total, totalPages);

    if (scroll) els.resultsTop?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // ---------- Nạp dữ liệu ----------

  const load = async () => {
    if (!window.LMSApi) {
      setStatus("error");
      window.LMS?.toast("Không tìm thấy tầng dữ liệu LMSApi", "error");
      return;
    }
    setStatus("loading");
    try {
      const [lessons, session] = await Promise.all([
        window.LMSApi.list("lessons"),
        window.LMSApi.currentSession(),
      ]);
      const canSeeDraft = session && (session.role === "teacher" || session.role === "admin");
      const list = Array.isArray(lessons) ? lessons : [];
      state.lessons = canSeeDraft ? list : list.filter((l) => l.status === "published");
      buildTopicChips();
      setStatus("ready");
      applyFilters({ keepPage: true });
    } catch (error) {
      setStatus("error");
      els.count.textContent = "Không tải được dữ liệu";
      window.LMS?.toast((error && error.message) || "Không tải được dữ liệu", "error");
    }
  };

  const resetFilters = () => {
    state.q = "";
    state.grade = "";
    state.topic = "";
    state.page = 1;
    els.search.value = "";
    els.gradeSelect.value = "";
    if (state.status === "ready") applyFilters();
    else load();
    els.search.focus();
  };

  const onSearch = () => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => {
      state.q = els.search.value.trim();
      applyFilters();
    }, SEARCH_DEBOUNCE_MS);
  };

  const onGradeChange = () => {
    state.grade = els.gradeSelect.value;
    applyFilters();
  };

  // ---------- Khởi động ----------

  const init = () => {
    const loading = document.getElementById("state-loading");
    const error = document.getElementById("state-error");
    const empty = document.getElementById("state-empty");
    const success = document.getElementById("state-success");
    const grid = document.getElementById("lesson-grid");
    const pagination = document.getElementById("pagination");
    const chips = document.getElementById("topic-chips");
    const count = document.getElementById("result-count");
    const search = document.getElementById("lesson-search");
    const gradeSelect = document.getElementById("grade-filter");
    const resultsTop = document.getElementById("results-top");

    if (!window.LMS || !window.LMS.el) return;
    if (!loading || !error || !empty || !success) return;
    if (!grid || !pagination || !chips || !count || !search || !gradeSelect) return;

    els = {
      loading,
      error,
      empty,
      success,
      grid,
      pagination,
      chips,
      count,
      search,
      gradeSelect,
      resultsTop,
      factory: window.LMS.el,
    };

    readQuery();
    search.value = state.q;
    gradeSelect.value = state.grade;

    search.addEventListener("input", onSearch);
    search.addEventListener("search", onSearch);
    gradeSelect.addEventListener("change", onGradeChange);
    document.getElementById("retry-load")?.addEventListener("click", load);
    document.getElementById("reset-filters")?.addEventListener("click", resetFilters);

    load();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

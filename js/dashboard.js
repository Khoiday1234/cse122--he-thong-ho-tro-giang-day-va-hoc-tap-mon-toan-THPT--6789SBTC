// EduMath LMS — module chung cho ba trang theo vai trò:
// dashboard.html (học sinh), teacher.html (giáo viên), admin.html (quản trị).
// Một IIFE duy nhất, rẽ nhánh theo document.body.dataset.page.
(() => {
  "use strict";

  const PAGE = document.body.dataset.page;
  if (!["dashboard", "teacher", "admin"].includes(PAGE)) return;
  if (!window.LMS || !window.LMSApi) return;

  const { el, fmtDate, toast } = LMS;
  const $ = (id) => document.getElementById(id);

  const ROLE_LABEL = { student: "Học sinh", teacher: "Giáo viên", admin: "Quản trị viên" };
  const STATE_IDS = ["state-loading", "state-error", "state-empty", "state-success"];

  // ---------- Helpers trạng thái dùng chung ----------
  // Bật/ẩn bằng node.hidden, không xoá node (theo quy ước pages/README.md).
  function showState(name) {
    STATE_IDS.forEach((id) => {
      const node = $(id);
      if (node) node.hidden = id !== `state-${name}`;
    });
  }

  function showGuard() {
    STATE_IDS.forEach((id) => {
      const node = $(id);
      if (node) node.hidden = true;
    });
    const guard = $("state-guard");
    if (guard) guard.hidden = false;
  }

  // ---------- Bảng dùng chung ----------
  // columns: [{ head: "Tiêu đề cột", cell: (row) => string | Node }]
  function renderTable(mount, rows, columns) {
    mount.textContent = "";
    const headRow = el("tr", {}, columns.map((c) => el("th", { scope: "col", text: c.head })));
    const body = el(
      "tbody",
      {},
      rows.map((row) => el("tr", {}, columns.map((c) => el("td", {}, [c.cell(row)]))))
    );
    mount.append(el("table", { class: "table" }, [el("thead", {}, [headRow]), body]));
  }

  // Bar tiến độ. Width là ngoại lệ inline-style duy nhất được phép (gán từ JS).
  function progressBar(percent) {
    const safe = Math.min(Math.max(Number(percent) || 0, 0), 100);
    const bar = el("div", {
      class: "progress__bar",
      "data-tone": safe >= 50 ? "success" : "danger",
    });
    bar.style.width = `${Math.max(safe, 4)}%`;
    return el("div", {
      class: "progress",
      role: "progressbar",
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      "aria-valuenow": String(safe),
    }, [bar]);
  }

  const fmtDuration = (seconds) => {
    const total = Number(seconds) || 0;
    return `${Math.floor(total / 60)}m ${String(total % 60).padStart(2, "0")}s`;
  };

  // ---------- Xuất dữ liệu ----------
  // localStorage chỉ sống trên một máy. Nút này tải toàn bộ DB hiện hành ra file để
  // dán ngược vào data/db.json, đưa nội dung giáo viên thêm vào commit.
  async function exportDbFile() {
    const button = $("export-db");
    if (button) {
      button.disabled = true;
      button.textContent = "Đang xuất…";
    }
    try {
      const json = await LMSApi.exportDb();
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = el("a", { href: url, download: "db.json" });
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      const count = JSON.parse(json);
      toast(
        `Đã tải db.json (${count.lessons.length} bài học, ${count.quizzes.length} đề quiz). Thay thế data/db.json rồi commit để lưu vĩnh viễn.`,
        "success"
      );
    } catch (error) {
      toast(error.message || "Không xuất được dữ liệu.", "error");
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = "Xuất dữ liệu ra file JSON";
      }
    }
  }

  // ---------- Modal dùng chung ----------
  // Ẩn/hiện qua hidden; Escape và click nền tối đóng; focus vào dialog khi mở,
  // trả focus về phần tử đã mở khi đóng.
  function createModal(id) {
    const root = $(id);
    if (!root) return null;
    const dialog = root.querySelector(".modal__dialog") || root;
    let opener = null;
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    function open(focusSelector) {
      opener = document.activeElement;
      root.hidden = false;
      document.addEventListener("keydown", onKey);
      const target =
        (focusSelector && root.querySelector(focusSelector)) ||
        root.querySelector("input, select, textarea, button");
      (target || dialog).focus();
    }
    function close() {
      root.hidden = true;
      document.removeEventListener("keydown", onKey);
      if (opener && typeof opener.focus === "function") opener.focus();
    }
    root.addEventListener("click", (event) => {
      if (event.target === root) close();
    });
    root.querySelectorAll("[data-close-modal]").forEach((btn) => btn.addEventListener("click", close));
    return { open, close };
  }

  // =====================================================================
  // A) pages/dashboard.html — Học sinh
  // =====================================================================
  async function initDashboard() {
    const session = await LMSApi.currentSession();
    if (!session || session.role !== "student") {
      showGuard();
      return;
    }
    showState("loading");
    try {
      const [lessons, attempts, progress, quizzes] = await Promise.all([
        LMSApi.list("lessons"),
        LMSApi.list("attempts", { userId: session.id }),
        LMSApi.list("progress", { userId: session.id }),
        LMSApi.list("quizzes"),
      ]);

      const grade = Number(session.grade) || 0;
      const myLessons = lessons.filter((l) => Number(l.grade) === grade && l.status === "published");
      const doneIds = new Set(progress.filter((p) => p.done).map((p) => p.lessonId));
      const myDoneCount = myLessons.filter((l) => doneIds.has(l.id)).length;
      const avg = attempts.length
        ? Math.round(attempts.reduce((sum, a) => sum + (Number(a.percent) || 0), 0) / attempts.length)
        : 0;
      // Số thẻ công thức đã lật: bộ đếm localStorage do trang bài học ghi ( lesson-detail).
      const flips = Number(localStorage.getItem("edumath-flips-v1")) || 0;

      $("greeting").textContent = `Xin chào, ${session.name}!`;
      $("continue-sub").textContent = grade
        ? `Tiếp tục các bài học đã xuất bản dành cho lớp ${grade}.`
        : "Tài khoản của bạn chưa được gán lớp, hãy liên hệ giáo viên.";

      $("kpi-lessons").textContent = String(myDoneCount);
      $("kpi-quizzes").textContent = String(attempts.length);
      $("kpi-average").textContent = attempts.length ? `${avg}%` : "—";
      $("kpi-flips").textContent = String(flips);

      renderTodaySection(session, myLessons, doneIds, quizzes, attempts, flips, avg);
      renderContinueList(myLessons, doneIds);
      renderStudentAttempts(attempts);

      if (!myLessons.length && !attempts.length) showState("empty");
      else showState("success");
    } catch (error) {
      showState("error");
    }
  }

  function renderTodaySection(session, myLessons, doneIds, quizzes, attempts, flips, avg) {
    const todayKey = `edumath-att-${session.id}-${new Date().toISOString().slice(0, 10)}`;
    const badge = $("attendance-badge");
    const sub = $("attendance-sub");
    const form = $("attendance-form");
    const pinInput = $("attendance-pin");
    const list = $("today-list");

    const myDoneCount = myLessons.filter((l) => doneIds.has(l.id)).length;

    const updateSummaryBars = () => {
      const checkedIn = localStorage.getItem(todayKey) === "1";
      const lessonRatio = myLessons.length ? myDoneCount / myLessons.length : 0;
      const quizScore10 = attempts.length ? avg / 10 : 0;
      const attBonus = checkedIn ? 1 : 0;
      const processScore = Math.min(10, Math.round((quizScore10 * 0.6 + lessonRatio * 3 + attBonus) * 10) / 10);
      const scorePct = Math.round(processScore * 10);
      const lessonPct = myLessons.length ? Math.round((myDoneCount / myLessons.length) * 100) : 0;

      if ($("summary-score")) $("summary-score").textContent = `${String(processScore).replace(".", ",")} / 10`;
      if ($("summary-score-bar")) $("summary-score-bar").style.width = `${scorePct}%`;
      if ($("summary-score-track")) $("summary-score-track").setAttribute("aria-valuenow", String(scorePct));

      if ($("summary-lessons")) $("summary-lessons").textContent = `${myDoneCount} / ${myLessons.length} bài`;
      if ($("summary-lessons-bar")) $("summary-lessons-bar").style.width = `${lessonPct}%`;
      if ($("summary-lessons-track")) $("summary-lessons-track").setAttribute("aria-valuenow", String(lessonPct));
    };

    const syncAttendance = () => {
      const done = localStorage.getItem(todayKey) === "1";
      if (badge) {
        badge.textContent = done ? "✓ Đã điểm danh" : "Đang mở";
        badge.className = `today-badge ${done ? "today-badge--done" : "today-badge--open"}`;
      }
      if (sub) {
        sub.textContent = done
          ? "Bạn đã xác nhận có mặt trong buổi học hôm nay."
          : "Nhập mã PIN do giáo viên cung cấp (demo: 2026).";
      }
      if (form) form.hidden = done;
      updateSummaryBars();
    };

    syncAttendance();
    if (form && !form.dataset.bound) {
      form.dataset.bound = "1";
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const pin = (pinInput?.value || "").trim();
        if (!/^\d{4,6}$/.test(pin)) {
          toast("Mã PIN cần gồm 4–6 chữ số (thử: 2026).", "warning");
          pinInput?.focus();
          return;
        }
        localStorage.setItem(todayKey, "1");
        toast("Điểm danh hôm nay thành công!", "success");
        syncAttendance();
      });
    }

    if (!list) return;
    list.textContent = "";

    const attemptedIds = new Set(attempts.map((a) => a.quizId));
    const nextQuiz = quizzes.find((q) => !attemptedIds.has(q.id)) || quizzes[0];
    const nextLesson = myLessons.find((l) => !doneIds.has(l.id)) || myLessons[0];

    const items = [];
    if (nextQuiz) {
      items.push({
        icon: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
        title: `Quiz tại lớp: ${nextQuiz.title}`,
        meta: `${nextQuiz.questions?.length || 0} câu · ${nextQuiz.durationMin || 15} phút`,
        badge: attemptedIds.has(nextQuiz.id) ? "Ôn lại" : "Đang mở",
        tone: attemptedIds.has(nextQuiz.id) ? "muted" : "open",
        href: `quiz.html?quiz=${encodeURIComponent(nextQuiz.id)}`,
      });
    }
    if (nextLesson) {
      const isDone = doneIds.has(nextLesson.id);
      items.push({
        icon: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
        title: `${isDone ? "Xem lại" : "Học tiếp"}: ${nextLesson.title}`,
        meta: `${nextLesson.topic} · ${nextLesson.durationMin} phút`,
        badge: isDone ? "Đã xong" : "Chưa học",
        tone: isDone ? "done" : "warn",
        href: `lesson-detail.html?id=${encodeURIComponent(nextLesson.id)}`,
      });
    }
    items.push({
      icon: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
      title: "Ôn nhanh Flashcard công thức",
      meta: `Đã lật ${flips} thẻ công thức trên hệ thống`,
      badge: "Tự luyện",
      tone: "muted",
      href: nextLesson ? `lesson-detail.html?id=${encodeURIComponent(nextLesson.id)}#cards` : "lessons.html",
    });

    items.forEach((item) => {
      const iconWrap = el("span", { class: "today-row__icon", "aria-hidden": "true" });
      iconWrap.innerHTML = `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${item.icon}</svg>`;
      list.append(
        el("a", { class: "today-row", href: item.href }, [
          iconWrap,
          el("span", { class: "today-row__info" }, [
            el("strong", { text: item.title }),
            el("small", { text: item.meta }),
          ]),
          el("span", { class: `today-badge today-badge--${item.tone}`, text: item.badge }),
        ])
      );
    });
  }

  function renderContinueList(lessons, doneIds) {
    const list = $("lesson-list");
    if (!list) return;
    list.textContent = "";
    lessons.forEach((lesson) => {
      const done = doneIds.has(lesson.id);
      const bar = el("div", {
        class: "progress__bar",
        "data-tone": done ? "success" : null,
      });
      bar.style.width = done ? "100%" : "4%";
      const track = el("div", {
        class: "progress",
        role: "progressbar",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": done ? "100" : "0",
        "aria-label": `Tiến độ học bài ${lesson.title}`,
      }, [bar]);
      list.append(
        el("article", { class: "card" }, [
          el("p", { class: "card__title", text: lesson.title }),
          el("p", { class: "card__meta", text: `${lesson.topic} · ${lesson.durationMin} phút` }),
          track,
          el("p", {
            class: "card__text",
            text: done ? "Bạn đã hoàn thành bài học này." : lesson.summary,
          }),
          el("a", {
            class: "card__link",
            href: `lesson-detail.html?id=${lesson.id}`,
            text: done ? "Học lại bài →" : "Tiếp tục học →",
          }),
        ])
      );
    });
  }

  function renderStudentAttempts(attempts) {
    const wrap = $("attempts-table");
    const empty = $("attempts-empty");
    if (!wrap || !empty) return;
    if (!attempts.length) {
      wrap.hidden = true;
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    wrap.hidden = false;
    renderTable(wrap, attempts, [
      { head: "Ngày làm", cell: (a) => fmtDate(a.submittedAt) },
      { head: "Đề", cell: (a) => a.quizTitle },
      { head: "Điểm", cell: (a) => `${a.score}/${a.total}` },
      { head: "%", cell: (a) => `${a.percent}%` },
      { head: "Thời gian dùng", cell: (a) => fmtDuration(a.durationUsed) },
    ]);
  }

  // =====================================================================
  // B) pages/teacher.html — Giáo viên (CRUD bài học + bảng điểm)
  // =====================================================================
  const teacher = {
    lessons: [],
    attempts: [],
    quizzes: [],
    editingId: null,
    deleteId: null,
    session: null,
  };

  const owned = (lesson) => Boolean(teacher.session) && lesson.ownerId === teacher.session.id;
  let lessonModal = null;
  let confirmModal = null;

  function setupTeacher() {
    lessonModal = createModal("lesson-modal");
    confirmModal = createModal("confirm-modal");

    $("new-lesson-btn")?.addEventListener("click", () => openLessonForm(null));
    $("empty-add-btn")?.addEventListener("click", () => openLessonForm(null));
    $("lesson-form")?.addEventListener("submit", saveLesson);
    $("confirm-delete")?.addEventListener("click", confirmDeleteLesson);
    $("quiz-filter")?.addEventListener("change", renderTeacherAttempts);
    $("owner-filter")?.addEventListener("change", renderLessonTable);
    $("export-db")?.addEventListener("click", exportDbFile);
  }

  async function loadTeacherData() {
    const [lessons, attempts, quizzes] = await Promise.all([
      LMSApi.list("lessons"),
      LMSApi.list("attempts"),
      LMSApi.list("quizzes"),
    ]);
    teacher.lessons = lessons;
    teacher.attempts = attempts;
    teacher.quizzes = quizzes;
    renderQuizFilter();
    renderLessonTable();
    renderTeacherAttempts();
  }

  async function initTeacher() {
    const session = await LMSApi.currentSession();
    if (!session || session.role !== "teacher") {
      showGuard();
      return;
    }
    teacher.session = session;
    showState("loading");
    try {
      await loadTeacherData();
      if (!teacher.lessons.length && !teacher.attempts.length) showState("empty");
      else showState("success");
    } catch (error) {
      showState("error");
    }
  }

  async function reloadTeacher() {
    try {
      await loadTeacherData();
      if (!teacher.lessons.length && !teacher.attempts.length) showState("empty");
      else showState("success");
    } catch (error) {
      showState("error");
    }
  }

  function renderLessonTable() {
    const wrap = $("lessons-table");
    const empty = $("lessons-empty");
    if (!wrap || !empty) return;
    const scope = $("owner-filter") ? $("owner-filter").value : "mine";
    const mine = teacher.lessons.filter(owned);
    const rows = scope === "all" ? teacher.lessons : scope === "others" ? teacher.lessons.filter((l) => !owned(l)) : mine;

    const count = $("lessons-count");
    if (count) {
      count.textContent = `Bạn có ${mine.length} / ${teacher.lessons.length} bài học trong hệ thống · đang xem ${rows.length} bài.`;
    }
    const authorHint = $("lessons-author-hint");
    if (authorHint) authorHint.textContent = teacher.session ? `Tài khoản: ${teacher.session.name}` : "";

    if (!rows.length) {
      wrap.hidden = true;
      empty.hidden = false;
      const title = $("lessons-empty-title");
      const text = $("lessons-empty-hint");
      if (title && text) {
        if (scope === "mine" && teacher.lessons.length) {
          title.textContent = "Bạn chưa tạo bài học nào";
          text.textContent = `${teacher.lessons.length} bài đã tồn tại do giáo viên khác phụ trách. Bấm “Thêm bài học” để tạo bài của riêng bạn, hoặc chuyển bộ lọc để xem bài của đồng nghiệp.`;
        } else {
          title.textContent = "Chưa có bài học";
          text.textContent = "Bấm “Thêm bài học” để tạo bài đầu tiên.";
        }
      }
      return;
    }
    empty.hidden = true;
    wrap.hidden = false;
    renderTable(wrap, rows, [
      {
        head: "Tiêu đề",
        cell: (l) =>
          el("div", { class: "stack stack--tight" }, [
            el("span", { text: l.title }),
            owned(l)
              ? el("span", { class: "badge badge--accent", text: "Bài của bạn" })
              : null,
          ]),
      },
      { head: "Tác giả", cell: (l) => l.ownerName || "Chưa gán" },
      { head: "Lớp", cell: (l) => `Lớp ${l.grade}` },
      { head: "Chủ đề", cell: (l) => l.topic },
      {
        head: "Trạng thái",
        cell: (l) =>
          el("span", {
            class: l.status === "published" ? "badge badge--success" : "badge badge--danger",
            text: l.status === "published" ? "Đã đăng" : "Nháp",
          }),
      },
      { head: "Cập nhật", cell: (l) => fmtDate(l.updatedAt) },
      {
        head: "Hành động",
        cell: (l) =>
          el("div", { class: "table__actions" }, [
            owned(l)
              ? el("a", {
                  class: "btn btn--primary btn--sm",
                  href: `lesson-editor.html?id=${encodeURIComponent(l.id)}`,
                  text: "Soạn nội dung",
                  "aria-label": `Soạn nội dung cho bài ${l.title}`,
                })
              : null,
            el("button", {
              type: "button",
              class: "btn btn--ghost btn--sm",
              text: "Sửa",
              disabled: !owned(l),
              "aria-label": owned(l)
                ? `Sửa bài học ${l.title}`
                : `Chỉ tác giả ${l.ownerName || "khác"} mới sửa được bài ${l.title}`,
              onclick: () => openLessonForm(l),
            }),
            el("button", {
              type: "button",
              class: "btn btn--danger btn--sm",
              text: "Xoá",
              disabled: !owned(l),
              "aria-label": owned(l)
                ? `Xoá bài học ${l.title}`
                : `Chỉ tác giả ${l.ownerName || "khác"} mới xoá được bài ${l.title}`,
              onclick: () => askDeleteLesson(l),
            }),
          ]),
      },
    ]);
  }

  function renderQuizFilter() {
    const select = $("quiz-filter");
    if (!select) return;
    const current = select.value || "all";
    select.textContent = "";
    select.append(el("option", { value: "all", text: "Tất cả đề", selected: current === "all" }));
    teacher.quizzes.forEach((quiz) =>
      select.append(el("option", { value: quiz.id, text: quiz.title, selected: current === quiz.id }))
    );
  }

  function renderTeacherAttempts() {
    const wrap = $("attempts-table");
    const empty = $("attempts-empty");
    const count = $("attempts-count");
    if (!wrap || !empty) return;
    const chosen = $("quiz-filter") ? $("quiz-filter").value : "all";
    const rows = teacher.attempts.filter((a) => chosen === "all" || a.quizId === chosen);
    if (count) count.textContent = `Hiển thị ${rows.length} / ${teacher.attempts.length} lượt làm bài.`;
    if (!rows.length) {
      wrap.hidden = true;
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    wrap.hidden = false;
    renderTable(wrap, rows, [
      { head: "Học sinh", cell: (a) => a.userName },
      { head: "Đề", cell: (a) => a.quizTitle },
      { head: "Điểm", cell: (a) => `${a.score}/${a.total}` },
      { head: "Tiến độ", cell: (a) => progressBar(a.percent) },
      { head: "Tỉ lệ", cell: (a) => `${a.percent}%` },
      { head: "Thời gian", cell: (a) => fmtDuration(a.durationUsed) },
      { head: "Ngày nộp", cell: (a) => fmtDate(a.submittedAt) },
    ]);
  }

  function openLessonForm(lesson) {
    if (!lessonModal) return;
    if (lesson && !owned(lesson)) {
      toast(`Bài “${lesson.title}” do ${lesson.ownerName || "giáo viên khác"} phụ trách — bạn chỉ xem được.`, "warning");
      return;
    }
    teacher.editingId = lesson ? lesson.id : null;
    $("lesson-modal-title").textContent = lesson ? "Sửa bài học" : "Thêm bài học";
    const note = $("f-owner-note");
    if (note) {
      note.textContent = lesson
        ? `Bài này thuộc tài khoản ${lesson.ownerName || teacher.session.name}. Sửa xong chỉ ảnh hưởng bài của bạn.`
        : `Bài học mới sẽ gắn vào tài khoản ${teacher.session.name} (${teacher.session.email}).`;
    }
    $("f-title").value = lesson ? lesson.title : "";
    $("f-grade").value = lesson ? String(lesson.grade) : "10";
    $("f-topic").value = lesson ? lesson.topic : "";
    $("f-summary").value = lesson ? lesson.summary : "";
    $("f-duration").value = lesson ? String(lesson.durationMin) : "45";
    $("f-status").value = lesson ? lesson.status : "draft";
    hideFormError();
    lessonModal.open("#f-title");
  }

  function showFormError(message) {
    const box = $("f-error");
    if (box) {
      box.textContent = message;
      box.hidden = false;
    }
    $("f-title").setAttribute("aria-invalid", String(!$("f-title").value.trim()));
    $("f-topic").setAttribute("aria-invalid", String(!$("f-topic").value.trim()));
  }

  function hideFormError() {
    const box = $("f-error");
    if (box) box.hidden = true;
    ["f-title", "f-topic", "f-duration"].forEach((id) => $(id).setAttribute("aria-invalid", "false"));
  }

  async function saveLesson(event) {
    event.preventDefault();
    const title = $("f-title").value.trim();
    const topic = $("f-topic").value.trim();
    const duration = Number($("f-duration").value);
    if (!title || !topic || !(duration > 0)) {
      showFormError("Tiêu đề, chủ đề và thời lượng (số dương) là bắt buộc.");
      return;
    }
    const patch = {
      title,
      topic,
      grade: Number($("f-grade").value),
      summary: $("f-summary").value.trim(),
      durationMin: Math.round(duration),
      status: $("f-status").value,
      updatedAt: new Date().toISOString(),
    };
    try {
      if (teacher.editingId) {
        await LMSApi.update("lessons", teacher.editingId, patch);
        toast("Đã cập nhật bài học của bạn.", "success");
      } else {
        await LMSApi.create(
          "lessons",
          {
            ...patch,
            ownerId: teacher.session.id,
            ownerName: teacher.session.name,
            theory: [],
            examples: [],
            exercises: [],
            formulas: [],
            steps: [],
            graph: null,
          },
          "l"
        );
        const filter = $("owner-filter");
        if (filter) filter.value = "mine";
        toast(`Đã thêm bài học mới vào tài khoản ${teacher.session.name}.`, "success");
      }
      lessonModal.close();
      await reloadTeacher();
    } catch (error) {
      toast(error.message || "Không lưu được bài học.", "error");
    }
  }

  function askDeleteLesson(lesson) {
    if (!confirmModal) return;
    if (!owned(lesson)) {
      toast(`Không xoá được: bài này thuộc tài khoản ${lesson.ownerName || "khác"}.`, "warning");
      return;
    }
    teacher.deleteId = lesson.id;
    $("confirm-text").textContent =
      `Bài học “${lesson.title}” sẽ bị xoá vĩnh viễn khỏi hệ thống và không thể hoàn tác.`;
    confirmModal.open("#confirm-cancel");
  }

  async function confirmDeleteLesson() {
    if (!teacher.deleteId) return;
    try {
      const ok = await LMSApi.remove("lessons", teacher.deleteId);
      toast(ok ? "Đã xoá bài học." : "Không tìm thấy bài học để xoá.", ok ? "success" : "error");
      teacher.deleteId = null;
      confirmModal.close();
      await reloadTeacher();
    } catch (error) {
      toast(error.message || "Không xoá được bài học.", "error");
    }
  }

  // =====================================================================
  // C) pages/admin.html — Quản trị
  // =====================================================================
  const admin = { users: [], session: null };

  function setupAdmin() {
    $("user-search")?.addEventListener("input", renderUserTable);
    $("role-filter")?.addEventListener("change", renderUserTable);
    $("clear-filters")?.addEventListener("click", () => {
      $("user-search").value = "";
      $("role-filter").value = "all";
      renderUserTable();
    });
    $("reset-demo")?.addEventListener("click", resetDemoData);
    $("export-db")?.addEventListener("click", exportDbFile);
  }

  async function initAdmin() {
    const session = await LMSApi.currentSession();
    if (!session || session.role !== "admin") {
      showGuard();
      return;
    }
    admin.session = session;
    showState("loading");
    try {
      admin.users = await LMSApi.list("users");
      renderAdminStats();
      renderUserTable();
      if (!admin.users.length) showState("empty");
      else showState("success");
    } catch (error) {
      showState("error");
    }
  }

  function renderAdminStats() {
    $("stat-total").textContent = String(admin.users.length);
    $("stat-students").textContent = String(admin.users.filter((u) => u.role === "student").length);
    $("stat-teachers").textContent = String(admin.users.filter((u) => u.role === "teacher").length);
    $("stat-locked").textContent = String(admin.users.filter((u) => !u.active).length);
  }

  function filteredUsers() {
    const q = $("user-search").value.trim().toLowerCase();
    const role = $("role-filter").value;
    return admin.users.filter((u) => {
      const roleOk = role === "all" || u.role === role;
      const textOk =
        !q ||
        [u.name, u.email, u.username].some((v) => String(v || "").toLowerCase().includes(q));
      return roleOk && textOk;
    });
  }

  function renderUserTable() {
    const wrap = $("users-table");
    const empty = $("users-empty");
    const rows = filteredUsers();
    $("user-count").textContent = `Hiển thị ${rows.length} / ${admin.users.length} tài khoản.`;
    if (!rows.length) {
      wrap.hidden = true;
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    wrap.hidden = false;
    renderTable(wrap, rows, [
      { head: "Họ tên", cell: (u) => u.name },
      { head: "Email", cell: (u) => u.email },
      { head: "Vai trò", cell: (u) => roleSelect(u) },
      { head: "Lớp", cell: (u) => (u.grade ? `Lớp ${u.grade}` : "—") },
      {
        head: "Trạng thái",
        cell: (u) =>
          el("span", {
            class: u.active ? "badge badge--success" : "badge badge--danger",
            text: u.active ? "Đang mở" : "Đã khoá",
          }),
      },
      { head: "Ngày tạo", cell: (u) => fmtDate(u.createdAt) },
      {
        head: "Hành động",
        cell: (u) =>
          el("div", { class: "table__actions" }, [
            el("button", {
              type: "button",
              class: u.active ? "btn btn--danger btn--sm" : "btn btn--ghost btn--sm",
              text: u.active ? "Khoá" : "Mở khoá",
              "aria-label": `${u.active ? "Khoá" : "Mở khoá"} tài khoản ${u.name}`,
              onclick: () => toggleActive(u),
            }),
          ]),
      },
    ]);
  }

  function roleSelect(user) {
    const select = el("select", {
      class: "select",
      "aria-label": `Vai trò của ${user.name}`,
    });
    ["student", "teacher", "admin"].forEach((role) =>
      select.append(
        el("option", { value: role, text: ROLE_LABEL[role], selected: user.role === role })
      )
    );
    select.addEventListener("change", () => changeRole(user, select.value));
    return select;
  }

  async function changeRole(user, role) {
    if (!role || role === user.role) return;
    if (user.id === admin.session.id && role !== "admin") {
      toast("Không thể hạ vai trò của chính bạn.", "error");
      renderUserTable();
      return;
    }
    try {
      await LMSApi.update("users", user.id, { role });
      user.role = role;
      toast(`Đã đổi vai trò của ${user.name} thành ${ROLE_LABEL[role]}.`, "success");
      renderAdminStats();
      renderUserTable();
    } catch (error) {
      toast(error.message || "Không cập nhật được vai trò.", "error");
    }
  }

  async function toggleActive(user) {
    if (user.active && user.id === admin.session.id) {
      toast("Không thể khoá chính tài khoản của bạn.", "error");
      return;
    }
    try {
      await LMSApi.update("users", user.id, { active: !user.active });
      user.active = !user.active;
      toast(user.active ? `Đã mở khoá ${user.name}.` : `Đã khoá ${user.name}.`, "success");
      renderAdminStats();
      renderUserTable();
    } catch (error) {
      toast(error.message || "Không đổi được trạng thái tài khoản.", "error");
    }
  }

  async function resetDemoData() {
    try {
      await LMSApi.resetDemoData();
      toast("Đã khôi phục dữ liệu mẫu, đang tải lại trang…", "success");
      setTimeout(() => location.reload(), 450);
    } catch (error) {
      toast(error.message || "Không khôi phục được dữ liệu mẫu.", "error");
    }
  }

  // =====================================================================
  // Khởi động theo vai trò trang
  // =====================================================================
  const boot = { dashboard: initDashboard, teacher: initTeacher, admin: initAdmin }[PAGE];
  if (PAGE === "teacher") setupTeacher();
  if (PAGE === "admin") setupAdmin();
  $("retry-btn")?.addEventListener("click", boot);
  document.addEventListener("DOMContentLoaded", boot);
})();

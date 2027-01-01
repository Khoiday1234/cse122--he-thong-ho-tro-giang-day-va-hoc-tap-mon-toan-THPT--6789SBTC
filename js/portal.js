// EduMath LMS — khối trang chủ đổi theo vai trò đang đăng nhập (portal.html).
// Khách vãng lai không thấy khối này; học sinh, giáo viên và quản trị viên thấy nội dung khác nhau.
(() => {
  "use strict";

  if (document.body.dataset.page !== "portal") return;
  if (!window.LMS || !window.LMSApi) return;

  const { el, fmtDate } = LMS;
  const $ = (id) => document.getElementById(id);
  const BASE = document.body.dataset.root === "root" ? "pages/" : "";
  const STATE_IDS = ["role-loading", "role-error", "role-empty", "role-success"];

  const ROLE_LABEL = { student: "Học sinh", teacher: "Giáo viên", admin: "Quản trị viên" };

  function showState(name) {
    STATE_IDS.forEach((id) => {
      const node = $(id);
      if (node) node.hidden = id !== `role-${name}`;
    });
  }

  function progressBar(percent) {
    const safe = Math.min(Math.max(Number(percent) || 0, 0), 100);
    const bar = el("div", {
      class: "progress__bar",
      "data-tone": safe >= 50 ? "success" : "danger",
    });
    bar.style.width = `${Math.max(safe, 4)}%`;
    return el(
      "div",
      {
        class: "progress",
        role: "progressbar",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": String(safe),
      },
      [bar]
    );
  }

  function card(title, body, link) {
    return el("article", { class: "card" }, [
      el("h3", { class: "card__title", text: title }),
      ...body,
      link ? el("a", { class: "card__link", href: link.href, text: link.text }) : null,
    ]);
  }

  function linkList(items) {
    return el(
      "ul",
      { class: "aside-box__list" },
      items.map((item) => el("li", {}, [item]))
    );
  }

  const sortByDateDesc = (rows, key) =>
    [...rows].sort((a, b) => new Date(b[key]) - new Date(a[key]));

  function shortcuts(items) {
    return el(
      "div",
      { class: "hero__actions" },
      items.map((item) => el("a", { class: `btn ${item.primary ? "btn--primary" : "btn--ghost"}`, href: item.href, text: item.text }))
    );
  }

  // ---------- Học sinh: tiến độ, bài nên học tiếp, quiz gần đây ----------
  async function renderStudent(session) {
    const [lessons, progress, attempts] = await Promise.all([
      LMSApi.list("lessons", { status: "published" }),
      LMSApi.list("progress", { userId: session.id }),
      LMSApi.list("attempts", { userId: session.id }),
    ]);

    const doneIds = new Set(progress.filter((row) => row.done).map((row) => row.lessonId));
    const inGrade = lessons.filter((row) => !session.grade || row.grade === session.grade);
    const scope = inGrade.length ? inGrade : lessons;
    const done = scope.filter((row) => doneIds.has(row.id)).length;
    const percent = scope.length ? Math.round((done / scope.length) * 100) : 0;
    const next = scope.find((row) => !doneIds.has(row.id));
    const recent = sortByDateDesc(attempts, "submittedAt").slice(0, 3);

    if (!scope.length) return { empty: true };

    $("role-title").textContent = `Tiếp tục học, ${session.name}`;
    $("role-sub").textContent = `Lớp ${session.grade || "—"} · đã hoàn thành ${done}/${scope.length} bài học`;

    const cards = [
      card(
        "Tiến độ học tập",
        [
          progressBar(percent),
          el("p", { class: "card__text", text: `${done} trên ${scope.length} bài học đã hoàn thành (${percent}%).` }),
        ],
        { href: `${BASE}dashboard.html`, text: "Xem bảng tiến độ →" }
      ),
      card(
        "Bài nên học tiếp",
        next
          ? [
              el("p", { class: "card__text", text: next.summary || next.title }),
              el("p", { class: "card__meta", text: `Lớp ${next.grade} · ${next.topic} · ${next.durationMin} phút` }),
            ]
          : [el("p", { class: "card__text", text: "Bạn đã hoàn thành mọi bài học trong phạm vi này." })],
        next ? { href: `${BASE}lesson-detail.html?id=${next.id}`, text: `Học ${next.title} →` } : null
      ),
      card(
        "Quiz gần đây",
        recent.length
          ? [
              linkList(
                recent.map((row) =>
                  el("a", { href: `${BASE}quiz.html`, text: `${row.quizTitle} — ${row.score}/${row.total} (${row.percent}%)` })
                )
              ),
            ]
          : [el("p", { class: "card__text", text: "Bạn chưa làm quiz nào." })],
        { href: `${BASE}quiz.html`, text: "Làm một đề mới →" }
      ),
    ];

    return {
      nodes: [
        el("div", { class: "grid grid--3" }, cards),
        shortcuts([
          { href: `${BASE}lessons.html`, text: "Danh sách bài học" },
          { href: `${BASE}dashboard.html`, text: "Tiến độ học tập", primary: true },
        ]),
      ],
    };
  }

  // ---------- Giáo viên: bài học của mình, đề thi, lượt làm bài ----------
  async function renderTeacher(session) {
    const [lessons, quizzes, attempts] = await Promise.all([
      LMSApi.list("lessons"),
      LMSApi.list("quizzes"),
      LMSApi.list("attempts"),
    ]);

    const own = sortByDateDesc(lessons.filter((row) => row.ownerId === session.id), "updatedAt");
    const recent = sortByDateDesc(attempts, "submittedAt").slice(0, 3);

    if (!own.length && !quizzes.length) return { empty: true };

    $("role-title").textContent = `Bảng giảng dạy của ${session.name}`;
    $("role-sub").textContent = `${own.length} bài học do bạn soạn · ${quizzes.length} đề thi trên hệ thống`;

    const cards = [
      card(
        "Bài học của tôi",
        own.length
          ? [
              linkList(
                own.slice(0, 4).map((row) =>
                  el("a", { href: `${BASE}lesson-detail.html?id=${row.id}`, text: `${row.title} — lớp ${row.grade} (${row.status})` })
                )
              ),
            ]
          : [el("p", { class: "card__text", text: "Bạn chưa soạn bài học nào." })],
        { href: `${BASE}teacher.html`, text: "Quản lý bài học →" }
      ),
      card(
        "Đề thi đang giao",
        quizzes.length
          ? [
              linkList(
                quizzes.map((row) => el("a", { href: `${BASE}quiz.html`, text: `${row.title} — lớp ${row.grade}` }))
              ),
            ]
          : [el("p", { class: "card__text", text: "Chưa có đề thi nào." })],
        { href: `${BASE}teacher.html`, text: "Xem bảng điểm →" }
      ),
      card(
        "Lượt làm bài gần đây",
        recent.length
          ? [
              linkList(
                recent.map((row) =>
                  el("a", { href: `${BASE}teacher.html`, text: `${row.userName} — ${row.quizTitle} (${row.percent}%)` })
                )
              ),
            ]
          : [el("p", { class: "card__text", text: "Chưa có học sinh nào nộp bài." })],
        { href: `${BASE}teacher.html`, text: "Xem toàn bộ lượt làm →" }
      ),
    ];

    return {
      nodes: [
        el("div", { class: "grid grid--3" }, cards),
        shortcuts([
          { href: `${BASE}lesson-editor.html`, text: "Soạn bài học mới", primary: true },
          { href: `${BASE}teacher.html`, text: "Bảng giảng dạy" },
        ]),
      ],
    };
  }

  // ---------- Quản trị: số liệu, tài khoản mới, thông báo ----------
  async function renderAdmin() {
    const [users, lessons, quizzes, attempts, announcements] = await Promise.all([
      LMSApi.list("users"),
      LMSApi.list("lessons"),
      LMSApi.list("quizzes"),
      LMSApi.list("attempts"),
      LMSApi.list("announcements"),
    ]);

    if (!users.length) return { empty: true };

    $("role-title").textContent = "Quản trị hệ thống";
    $("role-sub").textContent = `${users.length} tài khoản · ${lessons.length} bài học · ${quizzes.length} đề thi · ${attempts.length} lượt làm bài`;

    const newest = sortByDateDesc(users, "createdAt").slice(0, 4);

    const cards = [
      card(
        "Số liệu toàn hệ thống",
        [
          el("dl", { class: "hero__stats" }, [
            el("div", { class: "stat" }, [
              el("dt", { class: "stat__label", text: "Tài khoản" }),
              el("dd", { class: "stat__value", text: String(users.length) }),
            ]),
            el("div", { class: "stat" }, [
              el("dt", { class: "stat__label", text: "Bài học" }),
              el("dd", { class: "stat__value", text: String(lessons.length) }),
            ]),
            el("div", { class: "stat" }, [
              el("dt", { class: "stat__label", text: "Lượt làm bài" }),
              el("dd", { class: "stat__value", text: String(attempts.length) }),
            ]),
          ]),
        ],
        { href: `${BASE}admin.html`, text: "Mở trang quản trị →" }
      ),
      card(
        "Tài khoản mới nhất",
        [
          linkList(
            newest.map((row) =>
              el("a", { href: `${BASE}admin.html`, text: `${row.name} — ${ROLE_LABEL[row.role] || row.role} (${row.email})` })
            )
          ),
        ],
        { href: `${BASE}admin.html`, text: "Quản lý phân quyền →" }
      ),
      card(
        "Thông báo đang chạy",
        announcements.length
          ? [
              linkList(
                announcements.map((row) =>
                  el("a", { href: `${BASE}admin.html`, text: `${row.title} — ${fmtDate(row.createdAt)}` })
                )
              ),
            ]
          : [el("p", { class: "card__text", text: "Chưa có thông báo nào." })],
        { href: `${BASE}admin.html`, text: "Soạn thông báo →" }
      ),
    ];

    return {
      nodes: [
        el("div", { class: "grid grid--3" }, cards),
        shortcuts([
          { href: `${BASE}admin.html`, text: "Trang quản trị", primary: true },
          { href: `${BASE}admin.html#export-db`, text: "Xuất dữ liệu" },
        ]),
      ],
    };
  }

  const RENDERERS = { student: renderStudent, teacher: renderTeacher, admin: renderAdmin };

  document.addEventListener("DOMContentLoaded", async () => {
    const panel = $("role-panel");
    if (!panel) return;

    // Danh sách bài học ở portal.html là HTML tĩnh nên không cần khối skeleton chờ tải
    const listLoading = $("state-loading");
    const listReady = $("state-success");
    if (listLoading && listReady) {
      listLoading.hidden = true;
      listReady.hidden = false;
    }

    const session = await LMSApi.currentSession();
    const render = session && RENDERERS[session.role];
    if (!render) return;

    panel.hidden = false;
    showState("loading");

    try {
      const result = await render(session);
      if (!result || result.empty) {
        showState("empty");
        return;
      }
      $("role-success").append(...result.nodes);
      showState("success");
    } catch (error) {
      console.error(error);
      showState("error");
    }
  });
})();

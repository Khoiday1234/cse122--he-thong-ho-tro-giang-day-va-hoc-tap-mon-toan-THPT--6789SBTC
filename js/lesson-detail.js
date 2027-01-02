// EduMath LMS — logic trang chi tiết bài học (pages/lesson-detail.html)
// Nạp bài học theo ?id=, dựng 3 tab nội dung, vẽ đồ thị Canvas tương tác và chạy mô phỏng từng bước.
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, children = []) => LMS.el(tag, props, children);

  // ---------- Trạng thái trang ----------
  let lesson = null;
  let graphCfg = null; // { kind, a, b, c, d, A, B, C } — hệ số đang hiển thị
  let cards = [];
  let cardIndex = 0;
  let steps = [];
  let stepIndex = 0;

  const FLIP_KEY = "edumath-flip-seen-v1";
  const FLIP_COUNT_KEY = "edumath-flips-v1";

  const STATES = {
    loading: $("state-loading"),
    error: $("state-error"),
    empty: $("state-empty"),
    success: $("state-success"),
  };

  function showState(name, detail) {
    Object.entries(STATES).forEach(([key, node]) => {
      if (node) node.hidden = key !== name;
    });
    if (name === "error") {
      const p = $("state-error")?.querySelector("p");
      if (p && detail) p.textContent = detail;
    }
  }

  // ---------- Tiện ích định dạng ----------
  const round2 = (n) => Math.round(Number(n) * 100) / 100;
  const fmtNum = (n) => String(round2(n)).replace("-", "−");
  const norm = (s) =>
    String(s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();

  function polyLabel(pairs) {
    const parts = [];
    for (const [coef, sym] of pairs) {
      const v = round2(coef);
      if (v === 0 && sym) continue;
      const abs = Math.abs(v);
      const mag = abs === 1 && sym ? "" : String(abs);
      if (!parts.length) parts.push((v < 0 ? "−" : "") + mag + sym);
      else parts.push((v < 0 ? " − " : " + ") + mag + sym);
    }
    return "y = " + (parts.join("") || "0");
  }

  function functionLabel(cfg) {
    switch (cfg.kind) {
      case "quadratic": return polyLabel([[cfg.a, "x²"], [cfg.b, "x"], [cfg.c, ""]]);
      case "cubic":
        return polyLabel([[cfg.a, "x³"], [cfg.b, "x²"], [cfg.c, "x"], [cfg.d, ""]]);
      case "linear": return polyLabel([[cfg.a, "x"], [cfg.b, ""]]);
      case "sine": {
        const c = round2(cfg.C);
        return `y = ${fmtNum(cfg.A)}·sin(${fmtNum(cfg.B)}x ${c < 0 ? "−" : "+"} ${Math.abs(round2(c))})`;
      }
      default: return "y = f(x)";
    }
  }

  const KIND_NAMES = {
    quadratic: "parabol hàm số bậc hai",
    cubic: "đồ thị hàm số bậc ba",
    linear: "đường thẳng (hàm số bậc nhất)",
    sine: "đồ thị hàm sin",
  };

  // ---------- Nạp dữ liệu ----------
  async function load() {
    showState("loading");
    try {
      const params = new URLSearchParams(location.search);
      const requestedId = (params.get("id") || "").trim();
      const hasExplicitId = Boolean(requestedId);

      let record = requestedId ? await LMSApi.find("lessons", requestedId) : null;
      if (!record) {
        const all = await LMSApi.list("lessons");
        if (!all.length) {
          showState("empty");
          $("lesson-title").textContent = "Chưa có bài học";
          return;
        }
        record = all[0];
        if (requestedId) showIdWarning(requestedId, record);
      }

      lesson = record;
      renderLesson();
      showState("success");
      syncProgressButton();
      loadComments();
      if (hasExplicitId) showLessonContent();
      else loadLessonCatalog();
    } catch (err) {
      showState("error", err?.message ? `Không tải được dữ liệu: ${err.message}` : undefined);
    }
  }

  function showIdWarning(requestedId, fallback) {
    const slot = $("id-warning");
    if (!slot) return;
    slot.textContent = "";
    slot.hidden = false;
    slot.append(
      el("p", { text: `Không tìm thấy bài học với mã «${requestedId}». Đang hiển thị bài học đầu tiên: ${fallback.title}.` })
    );
  }

  // ---------- RENDER ĐẦU BÀI ----------
  function renderLesson() {
    $("lesson-title").textContent = lesson.title;
    $("crumb-title").textContent = lesson.title;
    document.title = `${lesson.title} — EduMath LMS`;

    const statusLabel = lesson.status === "published" ? "Đã xuất bản" : "Bản nháp";
    const meta = $("lesson-meta");
    meta.textContent = "";
    meta.append(
      el("span", { class: "badge", text: `Lớp ${lesson.grade ?? "—"}` }),
      el("span", { class: "badge badge--accent", text: `Chủ đề: ${lesson.topic}` }),
      el("span", { class: "badge", text: `Thời lượng: ${lesson.durationMin ?? "?"} phút` }),
      el("span", {
        class: lesson.status === "published" ? "badge badge--success" : "badge",
        text: `Trạng thái: ${statusLabel}`,
      }),
      lesson.ownerName ? el("span", { class: "badge", text: `Giáo viên: ${lesson.ownerName}` }) : null
    );

    renderFlashcards();
    renderGraph();
    renderSteps();
    setupTabs();
  }

  // ---------- Tab 1: Nội dung bài học khi mở từ ?id= ----------
  function showLessonContent() {
    const content = $("lesson-content");
    if (!content) {
      loadLessonCatalog();
      return;
    }
    $("lessons-loading").hidden = true;
    $("lessons-body").hidden = true;
    $("lessons-empty").hidden = true;
    content.hidden = false;
    renderTheory();
    renderExamples();
    renderExercises();
  }

  function renderTheory() {
    const body = $("theory-body");
    body.textContent = "";
    body.append(el("h2", { text: "Tóm tắt lý thuyết" }));
    const paragraphs = Array.isArray(lesson.theory) ? lesson.theory : [];
    if (!paragraphs.length) {
      body.append(el("p", { text: "Bài học chưa có nội dung lý thuyết." }));
    }
    paragraphs.forEach((text) => body.append(el("p", { text })));

    const box = $("theory-formula");
    const featured = Array.isArray(lesson.formulas) ? lesson.formulas[0] : null;
    box.hidden = !featured;
    if (featured) {
      box.textContent = "";
      box.append(
        el("strong", { text: "Công thức cần nhớ — " }),
        el("span", { text: featured.front }),
        el("br"),
        el("span", { text: featured.back })
      );
    }
  }

  function renderExamples() {
    const body = $("examples-body");
    body.textContent = "";
    const list = Array.isArray(lesson.examples) ? lesson.examples : [];
    if (!list.length) {
      body.append(el("p", { text: "Bài học chưa có ví dụ minh hoạ." }));
      return;
    }
    list.forEach((example, i) => {
      const solution = el("p", { class: "card__text", id: `example-solution-${i}`, hidden: true, text: example.solution });
      const toggle = el("button", {
        type: "button",
        class: "btn btn--ghost btn--sm",
        "aria-controls": `example-solution-${i}`,
        "aria-expanded": "false",
        text: "Xem lời giải",
        onclick: () => {
          solution.hidden = !solution.hidden;
          toggle.setAttribute("aria-expanded", String(!solution.hidden));
          toggle.textContent = solution.hidden ? "Xem lời giải" : "Ẩn lời giải";
        },
      });
      body.append(
        el("article", { class: "card card--static" }, [
          el("h3", { class: "card__title", text: `Ví dụ ${i + 1}. ${example.title}` }),
          el("p", { class: "card__text", text: example.problem }),
          solution,
          toggle,
        ])
      );
    });
  }

  function renderExercises() {
    const body = $("exercises-body");
    body.textContent = "";
    const list = Array.isArray(lesson.exercises) ? lesson.exercises : [];
    if (!list.length) {
      body.append(el("p", { text: "Bài học chưa có bài tập áp dụng." }));
      return;
    }
    list.forEach((exercise, i) => {
      const input = el("input", {
        class: "input",
        id: `exercise-input-${i}`,
        type: "text",
        placeholder: "Nhập đáp án của em…",
        "aria-label": `Đáp án cho bài tập ${i + 1}`,
      });
      const feedback = el("p", { class: "alert", hidden: true });
      const check = () => {
        const answerNorm = norm(exercise.answer);
        const userNorm = norm(input.value);
        const ok = userNorm.length >= 2 && (answerNorm.includes(userNorm) || userNorm.includes(answerNorm));
        feedback.className = `alert ${ok ? "alert--success" : "alert--error"}`;
        feedback.hidden = false;
        feedback.textContent = ok
          ? "Chính xác! Em trả lời đúng ý của đáp án."
          : `Chưa đúng. Đáp án tham khảo: ${exercise.answer}`;
      };
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          check();
        }
      });
      body.append(
        el("article", { class: "card card--static" }, [
          el("h3", { class: "card__title", text: `Bài tập ${i + 1}` }),
          el("p", { class: "card__text", text: exercise.question }),
          el("div", { class: "field" }, [input]),
          el("div", { class: "row" }, [
            el("button", { type: "button", class: "btn btn--primary btn--sm", text: "Kiểm tra", onclick: check }),
          ]),
          feedback,
        ])
      );
    });
  }

  // ---------- Tab 1b: Bài học (danh sách từ Cổng tri thức) ----------
  const LESSON_THUMBS = {
    l01: "x²",
    l02: "Δ",
    l03: "sin",
    l04: "uₙ",
    l05: "∫",
    l06: "P(A)",
    l07: "∀",
    l08: "≤",
    l09: "sinA",
    l10: "→",
    l11: "x̄",
    l12: "f(x)",
    l13: "Oxy",
    l14: "n!",
    l15: "P",
    l16: "xyz",
    l17: "±",
    l18: "≥",
    l19: "∪",
    l20: "A|B",
  };

  function renderLessonRows(rows) {
    const body = $("lessons-body");
    if (!body) return;
    body.textContent = "";
    rows.forEach((row) => {
      const href = `lesson-detail.html?id=${encodeURIComponent(row.id)}`;
      const isCurrent = lesson && row.id === lesson.id;
      const metaChildren = [
        el("span", { text: `Lớp ${row.grade ?? "—"}` }),
        el("span", { text: "·" }),
        el("span", { text: row.topic || "Chung" }),
        el("span", { text: "·" }),
        el("span", { text: `${row.durationMin ?? "?"} phút` }),
      ];
      if (row.status !== "published") {
        metaChildren.push(el("span", { text: "·" }), el("span", { class: "lesson-row__status", text: "Bản nháp" }));
      }
      metaChildren.push(
        el("span", { text: "·" }),
        el("a", { href, text: isCurrent ? "Đang học" : "Mở bài học" })
      );

      const titleLink = el("a", { href, text: row.title });
      if (isCurrent) titleLink.setAttribute("aria-current", "page");

      const article = el("article", { class: `lesson-row${isCurrent ? " is-current" : ""}` }, [
        el("a", {
          class: "lesson-row__thumb",
          href,
          "aria-hidden": "true",
          tabindex: "-1",
          text: LESSON_THUMBS[row.id] || row.title.charAt(0).toUpperCase(),
        }),
        el("div", { class: "lesson-row__body" }, [
          el("h3", { class: "lesson-row__title" }, [titleLink]),
          el("p", { class: "lesson-row__excerpt", text: row.summary || row.title }),
          el("p", { class: "lesson-row__meta" }, metaChildren),
        ]),
      ]);
      body.append(article);
    });
  }

  async function loadLessonCatalog() {
    const loading = $("lessons-loading");
    const body = $("lessons-body");
    const empty = $("lessons-empty");
    if (!body) return;
    try {
      const rows = await LMSApi.list("lessons");
      if (loading) loading.hidden = true;
      if (!rows.length) {
        body.hidden = true;
        if (empty) empty.hidden = false;
        return;
      }
      renderLessonRows(rows);
      body.hidden = false;
      if (empty) empty.hidden = true;
    } catch {
      if (loading) loading.hidden = true;
      body.hidden = true;
      if (empty) {
        empty.hidden = false;
        const title = empty.querySelector("h3");
        const text = empty.querySelector("p:last-child");
        if (title) title.textContent = "Không tải được danh sách bài học";
        if (text) text.textContent = "Kiểm tra kết nối rồi tải lại trang.";
      }
    }
  }

  // ---------- Tab 2: Flashcard ----------
  function renderFlashcards() {
    cards = Array.isArray(lesson.formulas) ? lesson.formulas : [];
    cardIndex = 0;
    const card = $("flipcard");
    if (!cards.length) {
      card.hidden = true;
      $("panel-cards").append(el("div", { class: "empty-state" }, [
        el("p", { class: "empty-state__icon", "aria-hidden": "true", text: "🗂" }),
        el("h3", { text: "Chưa có flashcard" }),
        el("p", { text: "Bài học này chưa có thẻ công thức." }),
      ]));
      return;
    }
    $("card-prev").addEventListener("click", () => goCard(cardIndex - 1));
    $("card-next").addEventListener("click", () => goCard(cardIndex + 1));
    $("flip").addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      if (flipped) countFlip();
    });
    updateCard();
  }

  function countFlip() {
    const seen = new Set(JSON.parse(localStorage.getItem(FLIP_KEY) || "[]"));
    const id = `${lesson.id}:${cardIndex}`;
    if (seen.has(id)) return;
    seen.add(id);
    localStorage.setItem(FLIP_KEY, JSON.stringify([...seen]));
    localStorage.setItem(FLIP_COUNT_KEY, String(seen.size));
  }

  function goCard(index) {
    cardIndex = Math.max(0, Math.min(cards.length - 1, index));
    updateCard();
  }

  function updateCard() {
    const card = $("flipcard");
    card.classList.remove("is-flipped");
    $("card-front").textContent = cards[cardIndex].front;
    $("card-back").textContent = cards[cardIndex].back;
    $("card-counter").textContent = `${cardIndex + 1} / ${cards.length}`;
    $("card-prev").disabled = cardIndex === 0;
    $("card-next").disabled = cardIndex === cards.length - 1;
  }

  // ---------- Tab 3: Đồ thị (Canvas) ----------
  const SLIDER_DEFS = {
    quadratic: [["a", "Hệ số a", -5, 5, 0.1], ["b", "Hệ số b", -10, 10, 0.1], ["c", "Hệ số c", -10, 10, 0.1]],
    cubic: [["a", "Hệ số a", -2, 2, 0.05], ["b", "Hệ số b", -5, 5, 0.1], ["c", "Hệ số c", -8, 8, 0.1], ["d", "Hệ số d", -8, 8, 0.1]],
    linear: [["a", "Hệ số a", -5, 5, 0.1], ["b", "Hệ số b", -10, 10, 0.1]],
    sine: [["A", "Biên độ A", -5, 5, 0.1], ["B", "Tần số B", 0.1, 5, 0.1], ["C", "Pha C", -3.14, 3.14, 0.01]],
  };

  function evalFn(cfg, x) {
    switch (cfg.kind) {
      case "quadratic": return cfg.a * x * x + cfg.b * x + cfg.c;
      case "cubic": return cfg.a * x ** 3 + cfg.b * x * x + cfg.c * x + cfg.d;
      case "linear": return cfg.a * x + cfg.b;
      case "sine": return cfg.A * Math.sin(cfg.B * x + cfg.C);
      default: return 0;
    }
  }

  function renderGraph() {
    const block = $("graph-block");
    const empty = $("graph-empty");
    const source = lesson.graph;
    if (!source || !SLIDER_DEFS[source.kind]) {
      block.hidden = true;
      empty.hidden = false;
      return;
    }
    block.hidden = false;
    empty.hidden = true;

    graphCfg = { ...source };
    const controls = $("graph-controls");
    controls.textContent = "";
    (SLIDER_DEFS[source.kind] || []).forEach(([key, label, min, max, step]) => {
      const valueSpan = el("span", { text: fmtNum(graphCfg[key] ?? 0) });
      const range = el("input", {
        type: "range",
        min: String(min),
        max: String(max),
        step: String(step),
        value: String(graphCfg[key] ?? 0),
        "aria-label": label,
        oninput: () => {
          graphCfg[key] = Number(range.value);
          valueSpan.textContent = fmtNum(graphCfg[key]);
          draw($("graph-canvas"), graphCfg);
          updateLegend();
        },
      });
      controls.append(el("div", { class: "field" }, [
        el("label", { class: "field__label" }, [document.createTextNode(`${label}: `), valueSpan]),
        range,
      ]));
    });

    updateLegend();
    draw($("graph-canvas"), graphCfg);

    // Vẽ lại khi đổi theme để màu đồ thị theo biến CSS của dark mode.
    $("theme-toggle")?.addEventListener("click", () =>
      requestAnimationFrame(() => graphCfg && draw($("graph-canvas"), graphCfg))
    );
  }

  function updateLegend() {
    $("graph-legend").textContent =
      `${functionLabel(graphCfg)} — ${KIND_NAMES[graphCfg.kind]}. Kéo các thanh trượt để khảo sát ảnh hưởng của từng hệ số.`;
  }

  // Ánh xạ toạ độ toán -> điểm ảnh: trục tung đảo chiều, margin 26px cho nhãn.
  function draw(canvas, cfg) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const css = getComputedStyle(document.documentElement);
    const token = (name, fallback) => (css.getPropertyValue(name).trim() || fallback);
    const primary = token("--color-primary", "#2563eb");
    const muted = token("--color-text-muted", "#64748b");
    const gridColor = token("--color-border", "#e2e8f0");
    const surface = token("--color-surface", "#ffffff");

    const isSine = cfg.kind === "sine";
    const xMin = isSine ? -2 * Math.PI : -8;
    const xMax = isSine ? 2 * Math.PI : 8;
    const yHalf = isSine ? Math.max(1, Math.abs(round2(cfg.A)) * 1.3) : 10;
    const yMin = -yHalf;
    const yMax = yHalf;

    const PAD = 26;
    const toPx = (x, y) => [
      PAD + ((x - xMin) / (xMax - xMin)) * (W - 2 * PAD),
      H - PAD - ((y - yMin) / (yMax - yMin)) * (H - 2 * PAD),
    ];

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = surface;
    ctx.fillRect(0, 0, W, H);

    const niceStep = (range) => {
      for (const s of [0.5, 1, 2, 4, 5, 10]) if (range / s <= 10) return s;
      return 20;
    };
    const stepX = isSine ? Math.PI / 2 : niceStep(xMax - xMin);
    const stepY = niceStep(yMax - yMin);

    const piLabel = (v) => {
      const k = Math.round(v / (Math.PI / 2));
      if (k === 0) return "0";
      const sign = k < 0 ? "−" : "";
      const abs = Math.abs(k);
      if (abs === 1) return `${sign}π/2`;
      if (abs === 2) return `${sign}π`;
      if (abs % 2 === 0) return `${sign}${abs / 2}π`;
      return `${sign}${abs}π/2`;
    };
    const labelX = (v) => (isSine ? piLabel(v) : fmtNum(v));

    // Lưới toạ độ
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let x = Math.ceil(xMin / stepX) * stepX; x <= xMax + 1e-9; x += stepX) {
      const [px] = toPx(x, 0);
      ctx.beginPath();
      ctx.moveTo(px, PAD / 2);
      ctx.lineTo(px, H - PAD / 2);
      ctx.stroke();
    }
    for (let y = Math.ceil(yMin / stepY) * stepY; y <= yMax + 1e-9; y += stepY) {
      const [, py] = toPx(0, y);
      ctx.beginPath();
      ctx.moveTo(PAD / 2, py);
      ctx.lineTo(W - PAD / 2, py);
      ctx.stroke();
    }

    // Trục hoành / trục tung (đi qua gốc O nếu nằm trong khung)
    const [axisX, axisY] = toPx(0, 0);
    ctx.strokeStyle = muted;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(PAD / 2, axisY);
    ctx.lineTo(W - PAD / 2, axisY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(axisX, PAD / 2);
    ctx.lineTo(axisX, H - PAD / 2);
    ctx.stroke();

    // Vạch chia và nhãn
    ctx.fillStyle = muted;
    ctx.font = "13px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let x = Math.ceil(xMin / stepX) * stepX; x <= xMax + 1e-9; x += stepX) {
      if (Math.abs(x) < 1e-9) continue;
      const [px] = toPx(x, 0);
      ctx.beginPath();
      ctx.moveTo(px, axisY - 4);
      ctx.lineTo(px, axisY + 4);
      ctx.stroke();
      ctx.fillText(labelX(x), px, Math.min(axisY + 7, H - 16));
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let y = Math.ceil(yMin / stepY) * stepY; y <= yMax + 1e-9; y += stepY) {
      if (Math.abs(y) < 1e-9) continue;
      const [, py] = toPx(0, y);
      ctx.beginPath();
      ctx.moveTo(axisX - 4, py);
      ctx.lineTo(axisX + 4, py);
      ctx.stroke();
      ctx.fillText(fmtNum(y), Math.max(axisX - 7, 22), py);
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText("O", axisX - 5, axisY + 5);

    // Đường cong — cắt vùng vẽ để phần vượt khung không loè ra ngoài
    ctx.save();
    ctx.beginPath();
    ctx.rect(PAD / 2, PAD / 2, W - PAD, H - PAD);
    ctx.clip();
    ctx.strokeStyle = primary;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    ctx.beginPath();
    const SAMPLES = 320;
    let pen = false;
    for (let i = 0; i <= SAMPLES; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / SAMPLES;
      const y = evalFn(cfg, x);
      if (!Number.isFinite(y)) {
        pen = false;
        continue;
      }
      const [px, py] = toPx(x, Math.max(-1e4, Math.min(1e4, y)));
      if (!pen) {
        ctx.moveTo(px, py);
        pen = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();
    ctx.restore();

    canvas.setAttribute(
      "aria-label",
      `Đồ thị ${KIND_NAMES[cfg.kind]}: ${functionLabel(cfg)}, trục hoành từ ${isSine ? "−2π" : xMin} đến ${isSine ? "2π" : xMax}.`
    );
  }

  // ---------- Mô phỏng từng bước ----------
  const DEFAULT_STEPS = [
    { title: "Đọc và tóm tắt đề", expr: "Xác định cái đã cho và cái cần tìm" },
    { title: "Chọn công thức phù hợp", expr: "Liên hệ dữ kiện với lý thuyết của bài học" },
    { title: "Thay số và biến đổi", expr: "Tính toán từng bước, giữ đẳng thức tương đương" },
    { title: "Kiểm tra và kết luận", expr: "Thử lại đáp án, trả lời đúng yêu cầu của đề" },
  ];

  function renderSteps() {
    steps = Array.isArray(lesson.steps) && lesson.steps.length ? lesson.steps : DEFAULT_STEPS;
    stepIndex = 0;
    const body = $("steps-body");
    body.textContent = "";
    steps.forEach((step, i) => {
      body.append(
        el("div", { class: "step", id: `step-${i}` }, [
          el("span", { class: "step__no", "aria-hidden": "true", text: String(i + 1) }),
          el("div", { class: "step__body" }, [
            el("strong", { text: step.title }),
            el("span", { text: step.expr }),
          ]),
        ])
      );
    });
    $("step-prev").addEventListener("click", () => goStep(stepIndex - 1));
    $("step-next").addEventListener("click", () => goStep(stepIndex + 1));
    updateSteps();
  }

  function goStep(index) {
    stepIndex = Math.max(0, Math.min(steps.length - 1, index));
    updateSteps();
  }

  function updateSteps() {
    // Chỉ một bước mang is-current; các bước trước đó là is-done.
    steps.forEach((_, i) => {
      const node = $(`step-${i}`);
      node.classList.toggle("is-current", i === stepIndex);
      node.classList.toggle("is-done", i < stepIndex);
    });
    $("step-prev").disabled = stepIndex === 0;
    $("step-next").disabled = stepIndex === steps.length - 1;
    $("step-counter").textContent = `Bước ${stepIndex + 1} / ${steps.length}`;
  }

  // ---------- Tabs: chuột + bàn phím ----------
  function setupTabs() {
    const tabs = Array.from(document.querySelectorAll(".tab"));
    if (tabs.length < 2 || tabs[0].dataset.wired === "1") return;
    tabs.forEach((tab, i) => {
      tab.dataset.wired = "1";
      tab.addEventListener("click", () => selectTab(tabs, i, false));
      tab.addEventListener("keydown", (event) => {
        let next = null;
        if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          selectTab(tabs, next, true);
        }
      });
    });
    const hashTabs = { "#lessons": "tab-lessons", "#cards": "tab-cards", "#graph": "tab-graph" };
    const targetId = hashTabs[location.hash];
    if (targetId) {
      const idx = tabs.findIndex((tab) => tab.id === targetId);
      if (idx >= 0) selectTab(tabs, idx, false);
    }
  }

  function selectTab(tabs, index, focus) {
    tabs.forEach((tab, j) => {
      tab.setAttribute("aria-selected", String(index === j));
      tab.tabIndex = index === j ? 0 : -1;
      const panel = $(tab.getAttribute("aria-controls"));
      if (panel) panel.hidden = index !== j;
    });
    if (focus) tabs[index].focus();
  }

  // ---------- Đánh dấu đã học ----------
  async function syncProgressButton() {
    const button = $("mark-done");
    button.disabled = false;
    try {
      const session = await LMSApi.currentSession();
      if (!session) return;
      const rows = await LMSApi.list("progress", { userId: session.id, lessonId: lesson.id });
      if (rows.some((row) => row.done)) {
        button.textContent = "✓ Đã hoàn thành";
        button.disabled = true;
      }
    } catch {
      // Không chặn người dùng xem bài học chỉ vì không đọc được tiến độ.
    }
  }

  async function markDone() {
    const button = $("mark-done");
    const session = await LMSApi.currentSession();
    if (!session) {
      const slot = $("id-warning");
      slot.textContent = "";
      slot.hidden = false;
      slot.append(
        el("p", { text: "Bạn chưa đăng nhập. Hãy đăng nhập để lưu tiến độ học tập." }),
        el("a", { class: "btn btn--primary btn--sm", href: "login.html", text: "Đăng nhập ngay" })
      );
      return;
    }
    button.disabled = true;
    try {
      const rows = await LMSApi.list("progress", { userId: session.id, lessonId: lesson.id });
      const patch = { done: true, updatedAt: new Date().toISOString() };
      if (rows.length) await LMSApi.update("progress", rows[0].id, patch);
      else
        await LMSApi.create(
          "progress",
          { userId: session.id, lessonId: lesson.id, ...patch },
          "p"
        );
      button.textContent = "✓ Đã hoàn thành";
      LMS.toast(`Đã đánh dấu hoàn thành bài học “${lesson.title}”.`, "success");
      return;
    } catch (err) {
      button.disabled = false;
      LMS.toast(err?.message || "Không lưu được tiến độ học tập.", "error");
    }
    button.disabled = false;
  }

  // ---------- Bình luận bài học ----------
  const ROLE_LABELS = { student: "Học sinh", teacher: "Giáo viên", admin: "Quản trị" };

  function showCommentsState(name) {
    ["loading", "error", "empty", "list"].forEach((key) => {
      const node = $(`comments-${key}`);
      if (node) node.hidden = key !== name;
    });
  }

  function renderComments(rows) {
    const list = $("comments-list");
    const count = $("comments-count");
    if (!list) return;
    list.textContent = "";
    if (count) count.textContent = `${rows.length} bình luận`;
    if (!rows.length) {
      showCommentsState("empty");
      return;
    }
    const sorted = [...rows].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    sorted.forEach((c) => {
      const initial = (c.userName || "?").trim().charAt(0).toUpperCase() || "?";
      const roleText = ROLE_LABELS[c.role] || "Thành viên";
      list.append(
        el("li", { class: "comment-item" }, [
          el("div", { class: "comment-item__meta" }, [
            el("span", { class: "avatar", "aria-hidden": "true", text: initial }),
            el("strong", { text: c.userName || "Ẩn danh" }),
            el("span", { class: "badge", text: roleText }),
            el("span", { class: "comment-item__time", text: LMS.fmtDate(c.createdAt) }),
          ]),
          el("p", { class: "comment-item__body", text: c.body }),
        ])
      );
    });
    showCommentsState("list");
  }

  async function loadComments() {
    if (!lesson) return;
    const hint = $("comment-auth-hint");
    const session = await LMSApi.currentSession();
    if (hint) {
      hint.textContent = session
        ? `Đang bình luận với tên ${session.name} (${ROLE_LABELS[session.role] || session.role}).`
        : "Bạn chưa đăng nhập — hãy đăng nhập để gửi bình luận.";
    }
    showCommentsState("loading");
    try {
      const rows = await LMSApi.list("comments", { lessonId: lesson.id });
      renderComments(rows);
    } catch {
      showCommentsState("error");
    }
  }

  async function submitComment(event) {
    event.preventDefault();
    const input = $("comment-input");
    const errNode = $("comment-error");
    const submitBtn = $("comment-submit");
    if (!input || !errNode || !submitBtn || !lesson) return;

    const showErr = (msg) => {
      errNode.textContent = msg;
      errNode.hidden = !msg;
      input.setAttribute("aria-invalid", msg ? "true" : "false");
    };

    const session = await LMSApi.currentSession();
    if (!session) {
      showErr("Vui lòng đăng nhập trước khi gửi bình luận.");
      LMS.toast("Bạn cần đăng nhập để bình luận.", "warning");
      return;
    }

    const body = input.value.trim();
    if (body.length < 3) {
      showErr("Nội dung bình luận cần tối thiểu 3 ký tự.");
      input.focus();
      return;
    }
    showErr("");
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi…";
    try {
      await LMSApi.create(
        "comments",
        {
          lessonId: lesson.id,
          userId: session.id,
          userName: session.name,
          role: session.role,
          body,
          createdAt: new Date().toISOString(),
        },
        "c"
      );
      input.value = "";
      LMS.toast("Đã gửi bình luận.", "success");
      await loadComments();
    } catch (err) {
      showErr(err?.message || "Không gửi được bình luận. Vui lòng thử lại.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Gửi bình luận";
    }
  }

  // ---------- Đồng hồ ghi nhận thời gian đọc bài ----------
  let studySec = 0;
  const startStudyTimer = () => {
    const node = $("study-timer");
    if (!node) return;
    setInterval(() => {
      if (document.hidden) return;
      studySec += 1;
      const m = String(Math.floor(studySec / 60)).padStart(2, "0");
      const s = String(studySec % 60).padStart(2, "0");
      node.textContent = `⏱️ ${m}:${s}`;
    }, 1000);
  };

  // ---------- Khởi động ----------
  $("retry-btn").addEventListener("click", load);
  $("mark-done").addEventListener("click", markDone);
  $("comment-form")?.addEventListener("submit", submitComment);
  startStudyTimer();
  load();
})();

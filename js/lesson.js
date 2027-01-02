// EduMath LMS — logic trang đọc bài học (pages/lesson.html)
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const el = (tag, props, children) => window.LMS.el(tag, props, children);

  const DOC_BASE = "../tai-lieu-toan-10/";
  const DOCS = {
    l08: "chuong-2-bat-phuong-trinh-bac-nhat-hai-an.md",
    l09: "chuong-3-he-thuc-luong-trong-tam-giac.md",
    l10: "chuong-4-vecto.md",
    l11: "chuong-5-cac-so-dac-trung-mau-so-lieu.md",
    l12: "chuong-6-ham-so-do-thi-va-ung-dung.md",
    l13: "chuong-7-phuong-phap-toa-do-trong-mat-phang.md",
    l14: "chuong-8-dai-so-to-hop.md",
    l15: "chuong-9-xac-suat-dinh-nghia-co-dien.md",
    l17: "xem-them-phuong-trinh-he-phuong-trinh-bat-phuong-trinh.md",
  };

  const CALLOUT_LABELS = {
    IMPORTANT: "Lưu ý quan trọng",
    TIP: "Mẹo",
    NOTE: "Ghi chú",
    WARNING: "Cảnh báo",
  };

  const FONT_KEY = "edumath-reader-font";
  const FONT_MIN = 0;
  const FONT_MAX = 2;

  let lesson = null;
  let allLessons = [];
  let allQuizzes = [];
  let gradeLessons = [];
  let doneIds = new Set();
  let session = null;
  let tocItems = [];
  let studySec = 0;
  let fontLevel = 0;
  let progressBound = false;

  function showState(name) {
    const ids = {
      loading: "state-loading",
      error: "state-error",
      empty: "state-empty",
      success: "state-success",
    };
    Object.entries(ids).forEach(([key, id]) => {
      const node = $(id);
      if (node) node.hidden = key !== name;
    });
  }

  function showWarning(message) {
    const box = $("reader-warning");
    if (!box) return;
    box.hidden = false;
    if (!box.childElementCount) {
      box.append(el("span", { "aria-hidden": "true", text: "⚠️" }));
    }
    box.append(el("p", { text: message }));
  }

  function gradeLabel(grade) {
    return `Toán ${grade}`;
  }

  function formatTime(seconds) {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  // ---------- Markdown -> DOM (không dùng innerHTML) ----------
  function stripMarkdown(text) {
    return String(text)
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*([^*\n]+)\*/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\\\|/g, "|")
      .trim();
  }

  function inlineInto(text, parent) {
    const source = String(text).replace(/\\\|/g, "|");
    const re = /\*\*([^*]+)\*\*|`([^`]+)`|\*([^*\n]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
    let last = 0;
    let match;
    while ((match = re.exec(source))) {
      if (match.index > last) {
        parent.append(document.createTextNode(source.slice(last, match.index)));
      }
      if (match[1] !== undefined) {
        const strong = el("strong");
        inlineInto(match[1], strong);
        parent.append(strong);
      } else if (match[2] !== undefined) {
        parent.append(el("code", { class: "inline-code", text: match[2] }));
      } else if (match[3] !== undefined) {
        const em = el("em");
        inlineInto(match[3], em);
        parent.append(em);
      } else if (match[4] !== undefined) {
        const label = match[4];
        const href = match[5];
        if (/^https?:\/\//i.test(href)) {
          parent.append(
            el("a", { href, target: "_blank", rel: "noopener noreferrer", text: label })
          );
        } else {
          parent.append(el("span", { class: "md-ref", text: label }));
        }
      }
      last = match.index + match[0].length;
    }
    if (last < source.length) {
      parent.append(document.createTextNode(source.slice(last)));
    }
  }

  function inlineParagraph(text) {
    const p = el("p");
    inlineInto(text, p);
    return p;
  }

  function isTableSeparator(line) {
    return /^\s*\|?\s*:?-{3,}/.test(String(line || ""));
  }

  function splitTableRow(line) {
    let s = String(line).trim();
    if (s.startsWith("|")) s = s.slice(1);
    if (s.endsWith("|") && !s.endsWith("\\|")) s = s.slice(0, -1);
    const cells = [];
    let current = "";
    for (let i = 0; i < s.length; i += 1) {
      const ch = s[i];
      if (ch === "\\" && s[i + 1] === "|") {
        current += "|";
        i += 1;
        continue;
      }
      if (ch === "|") {
        cells.push(current.trim());
        current = "";
        continue;
      }
      current += ch;
    }
    cells.push(current.trim());
    return cells;
  }

  function normalizeRow(cells, count) {
    const row = [...cells];
    if (row.length < count) {
      while (row.length < count) row.push("");
    } else if (row.length > count) {
      const tail = row.splice(count - 1).join(" | ");
      row.push(tail);
    }
    return row.slice(0, count);
  }

  function renderTable(header, bodyRows, container) {
    const table = el("table", { class: "table markdown-table" });
    const thead = el("thead");
    const headRow = el("tr");
    header.forEach((cell) => {
      const th = el("th", { scope: "col" });
      inlineInto(cell, th);
      headRow.append(th);
    });
    thead.append(headRow);
    table.append(thead);

    const tbody = el("tbody");
    bodyRows.forEach((cells) => {
      const tr = el("tr");
      cells.forEach((cell) => {
        const td = el("td");
        inlineInto(cell, td);
        tr.append(td);
      });
      tbody.append(tr);
    });
    table.append(tbody);

    container.append(el("div", { class: "table-wrap table-wrap--reader" }, table));
  }

  function renderQuote(lines, start, container) {
    let i = start;
    const buf = [];
    while (i < lines.length && lines[i].trim().startsWith(">")) {
      buf.push(lines[i].replace(/^\s*>\s?/, "").trim());
      i += 1;
    }
    const first = (buf[0] || "").match(/^\[!(IMPORTANT|TIP|NOTE|WARNING)\]\s*$/i);
    if (first) {
      const kind = first[1].toUpperCase();
      const text = buf.slice(1).filter(Boolean).join(" ");
      const box = el("aside", {
        class: `callout callout--${kind.toLowerCase()}`,
        role: "note",
      });
      box.append(el("p", { class: "callout__label", text: CALLOUT_LABELS[kind] || kind }));
      box.append(inlineParagraph(text));
      container.append(box);
    } else {
      const quote = el("blockquote", { class: "md-quote" });
      quote.append(inlineParagraph(buf.filter(Boolean).join(" ")));
      container.append(quote);
    }
    return i;
  }

  function renderList(lines, start, container) {
    const wrapper = el("div", { class: "md-list" });
    const stack = [];
    let i = start;

    while (i < lines.length) {
      const line = lines[i];
      const match = line.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
      if (!match) break;

      const indent = match[1].replace(/\t/g, "  ").length;
      const ordered = /\d+\./.test(match[2]);
      const text = match[3];

      while (stack.length && indent < stack[stack.length - 1].indent) stack.pop();

      let frame = stack[stack.length - 1];
      if (!frame || indent > frame.indent) {
        const list = el(ordered ? "ol" : "ul", { class: "md-list__items" });
        if (frame && frame.lastLi) frame.lastLi.append(list);
        else wrapper.append(list);
        frame = { indent, ordered, list, lastLi: null };
        stack.push(frame);
      } else if (frame.ordered !== ordered) {
        const list = el(ordered ? "ol" : "ul", { class: "md-list__items" });
        frame.list.after(list);
        frame = { indent, ordered, list, lastLi: null };
        stack[stack.length - 1] = frame;
      }

      const li = el("li", { class: "md-list__item" });
      inlineInto(text, li);
      frame.list.append(li);
      frame.lastLi = li;
      i += 1;
    }

    container.append(wrapper);
    return i;
  }

  function isBlockStart(lines, index) {
    const line = lines[index];
    if (!line || !line.trim()) return true;
    if (/^#{1,6}\s/.test(line)) return true;
    if (/^---+\s*$/.test(line)) return true;
    if (/^>\s?/.test(line)) return true;
    if (/^(\s*)([-*]|\d+\.)\s+/.test(line)) return true;
    if (line.trim().startsWith("|") && isTableSeparator(lines[index + 1])) return true;
    return false;
  }

  function renderMarkdown(markdown, container) {
    const lines = String(markdown).replace(/\r\n?/g, "\n").split("\n");
    let i = 0;
    let skippedTitle = false;
    let sectionIndex = 0;
    tocItems = [];

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i += 1;
        continue;
      }

      const heading = line.match(/^(#{1,4})\s+(.+)$/);
      if (heading) {
        const level = heading[1].length;
        const text = heading[2].trim();
        if (level === 1 && !skippedTitle) {
          skippedTitle = true;
          i += 1;
          continue;
        }
        if (level === 1 || level === 2) {
          sectionIndex += 1;
          const id = `sec-${sectionIndex}`;
          const title = stripMarkdown(text);
          const h2 = el("h2", { id });
          inlineInto(text, h2);
          container.append(h2);
          tocItems.push({ id, text: title });
        } else if (level === 3) {
          const h3 = el("h3");
          inlineInto(text, h3);
          container.append(h3);
        } else {
          const h4 = el("h4");
          inlineInto(text, h4);
          container.append(h4);
        }
        i += 1;
        continue;
      }

      if (/^---+\s*$/.test(trimmed)) {
        container.append(el("hr", { class: "md-rule" }));
        i += 1;
        continue;
      }

      if (trimmed.startsWith(">")) {
        i = renderQuote(lines, i, container);
        continue;
      }

      if (trimmed.startsWith("|") && isTableSeparator(lines[i + 1])) {
        const header = splitTableRow(line);
        const count = header.length;
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(normalizeRow(splitTableRow(lines[i]), count));
          i += 1;
        }
        renderTable(header, rows, container);
        continue;
      }

      if (/^(\s*)([-*]|\d+\.)\s+/.test(line)) {
        i = renderList(lines, i, container);
        continue;
      }

      const para = [];
      while (i < lines.length && !isBlockStart(lines, i)) {
        para.push(lines[i].trim());
        i += 1;
      }
      if (para.length) container.append(inlineParagraph(para.join(" ")));
      else i += 1;
    }
  }

  function renderFallback(data, container) {
    tocItems = [];

    const addSection = (id, title) => {
      const h2 = el("h2", { id, text: title });
      container.append(h2);
      tocItems.push({ id, text: title });
    };

    addSection("sec-tom-tat", "Tóm tắt lý thuyết");
    const theory = Array.isArray(data.theory) ? data.theory.filter(Boolean) : [];
    if (theory.length) {
      theory.forEach((item) => container.append(inlineParagraph(String(item))));
    } else {
      container.append(
        el("p", { text: data.summary || "Nội dung bài học đang được cập nhật." })
      );
    }

    const formulas = Array.isArray(data.formulas)
      ? data.formulas.filter((item) => item && (item.front || item.back))
      : [];
    if (formulas.length) {
      addSection("sec-cong-thuc", "Công thức cần nhớ");
      const box = el("aside", { class: "callout callout--tip", role: "note" });
      box.append(el("p", { class: "callout__label", text: "Ghi nhớ nhanh" }));
      const list = el("ul", { class: "md-list__items" });
      formulas.forEach((item) => {
        const li = el("li");
        const front = el("strong");
        inlineInto(String(item.front || ""), front);
        li.append(front);
        if (item.back) {
          li.append(document.createTextNode(" — "));
          const note = el("span", { class: "reader-formula-note" });
          inlineInto(String(item.back), note);
          li.append(note);
        }
        list.append(li);
      });
      box.append(list);
      container.append(box);
    }

    const examples = Array.isArray(data.examples)
      ? data.examples.filter(Boolean)
      : [];
    if (examples.length) {
      addSection("sec-vi-du", "Ví dụ minh hoạ");
      examples.forEach((example, index) => {
        const card = el("section", { class: "reader-example" });
        card.append(
          el("h3", {
            class: "reader-example__title",
            text: example.title || `Ví dụ ${index + 1}`,
          })
        );
        if (example.problem) {
          const p = el("p");
          p.append(el("strong", { text: "Đề bài. " }));
          inlineInto(String(example.problem), p);
          card.append(p);
        }
        if (example.solution) {
          const solution = el("div", { class: "reader-example__solution" });
          const p = el("p");
          p.append(el("strong", { text: "Lời giải. " }));
          inlineInto(String(example.solution), p);
          solution.append(p);
          card.append(solution);
        }
        container.append(card);
      });
    }

    const exercises = Array.isArray(data.exercises)
      ? data.exercises.filter(Boolean)
      : [];
    if (exercises.length) {
      addSection("sec-bai-tap", "Bài tập áp dụng");
      exercises.forEach((exercise, index) => {
        const details = el("details", { class: "reader-details" });
        details.append(
          el("summary", {
            class: "reader-details__summary",
            text: exercise.question || `Bài ${index + 1}`,
          })
        );
        const body = el("div", { class: "reader-details__body" });
        const p = el("p");
        p.append(el("strong", { text: "Đáp án. " }));
        inlineInto(String(exercise.answer || "Đang cập nhật."), p);
        body.append(p);
        details.append(body);
        container.append(details);
      });
    }
  }

  function renderToc() {
    const list = $("reader-toc");
    if (!list) return;
    list.textContent = "";
    if (!tocItems.length) {
      list.append(el("li", { class: "reader-toc__empty", text: "Chương chưa có mục lục." }));
      return;
    }
    tocItems.forEach((item) => {
      const link = el("a", {
        class: "reader-toc__link",
        href: `#${item.id}`,
        text: item.text,
      });
      link.addEventListener("click", (event) => {
        const target = document.getElementById(item.id);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (history.replaceState) history.replaceState(null, "", `#${item.id}`);
      });
      list.append(el("li", { class: "reader-toc__item" }, link));
    });
  }

  // ---------- Nội dung bài học ----------
  async function renderContent() {
    const body = $("lesson-body");
    body.textContent = "";
    tocItems = [];

    let rendered = false;
    const docFile = DOCS[lesson.id];
    if (docFile) {
      try {
        const response = await fetch(`${DOC_BASE}${docFile}`, { cache: "no-store" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const markdown = await response.text();
        renderMarkdown(markdown, body);
        rendered = body.childElementCount > 0;
      } catch (_) {
        rendered = false;
      }
    }

    if (!rendered) {
      body.textContent = "";
      tocItems = [];
      renderFallback(lesson, body);
      if (docFile) {
        showWarning(
          "Chưa tải được tài liệu chương mở rộng. Đang hiển thị nội dung tóm tắt của bài học."
        );
      }
    }

    renderToc();
    applyFont();
    updateScrollProgress();
  }

  // ---------- Giao diện chính ----------
  function renderHeader() {
    document.title = `${lesson.title} — EduMath LMS`;
    $("crumb-title").textContent = lesson.title;
    $("lesson-title").textContent = lesson.title;

    const summary = $("lesson-summary");
    summary.textContent = lesson.summary || "";
    summary.hidden = !lesson.summary;

    $("reader-eyebrow").textContent = `${gradeLabel(lesson.grade)} · ${lesson.topic || "Toán THPT"}`;

    const meta = $("lesson-meta");
    meta.textContent = "";
    meta.append(
      el("span", { class: "badge badge--success", text: gradeLabel(lesson.grade) }),
      el("span", { class: "badge", text: `Lớp ${lesson.grade}` }),
      el("span", { class: "badge", text: lesson.topic || "Toán THPT" })
    );
    if (lesson.durationMin) {
      meta.append(el("span", { class: "badge", text: `${lesson.durationMin} phút` }));
    }
    if (lesson.updatedAt) {
      meta.append(el("span", { class: "card__meta", text: `Cập nhật ${LMS.fmtDate(lesson.updatedAt)}` }));
    }

    $("side-duration").textContent = lesson.durationMin ? `${lesson.durationMin} phút` : "—";
  }

  function renderNav() {
    const list = $("reader-nav-list");
    list.textContent = "";
    const finished = gradeLessons.filter((item) => doneIds.has(item.id)).length;

    $("reader-nav-grade").textContent = `Giáo trình ${gradeLabel(lesson.grade)}`;
    $("reader-nav-title").textContent = `Toán ${lesson.grade}`;
    $("reader-nav-sub").textContent = `${gradeLessons.length} bài · ${finished} đã hoàn thành`;

    gradeLessons.forEach((item, index) => {
      const isCurrent = item.id === lesson.id;
      const isDone = doneIds.has(item.id);
      const stateText = isDone ? "✓" : String(index + 1).padStart(2, "0");
      const stateLabel = isDone ? "Đã hoàn thành" : isCurrent ? "Đang đọc" : `Bài ${index + 1}`;
      const link = el(
        "a",
        {
          class: `reader-nav__link${isCurrent ? " is-current" : ""}${isDone ? " is-done" : ""}`,
          href: `lesson.html?id=${encodeURIComponent(item.id)}`,
        },
        [
          el("span", { class: "reader-nav__state", text: stateText, "aria-label": stateLabel }),
          el("span", { class: "reader-nav__label", text: item.title }),
        ]
      );
      if (isCurrent) link.setAttribute("aria-current", "page");
      list.append(el("li", { class: "reader-nav__item" }, link));
    });
  }

  function renderPager() {
    const pager = $("reader-pager");
    pager.textContent = "";
    const index = gradeLessons.findIndex((item) => item.id === lesson.id);
    const prev = index > 0 ? gradeLessons[index - 1] : null;
    const next = index >= 0 && index < gradeLessons.length - 1 ? gradeLessons[index + 1] : null;

    const prevNode = prev
      ? el(
          "a",
          {
            class: "reader-pager__link reader-pager__link--prev",
            href: `lesson.html?id=${encodeURIComponent(prev.id)}`,
          },
          [
            el("span", { class: "reader-pager__dir", text: "← Bài trước" }),
            el("strong", { class: "reader-pager__title", text: prev.title }),
          ]
        )
      : el("span", { class: "reader-pager__spacer", "aria-hidden": "true" });

    const nextNode = next
      ? el(
          "a",
          {
            class: "reader-pager__link reader-pager__link--next",
            href: `lesson.html?id=${encodeURIComponent(next.id)}`,
          },
          [
            el("span", { class: "reader-pager__dir", text: "Bài sau →" }),
            el("strong", { class: "reader-pager__title", text: next.title }),
          ]
        )
      : el("span", { class: "reader-pager__spacer", "aria-hidden": "true" });

    pager.append(prevNode, nextNode);
  }

  function syncQuizLink() {
    const link = $("reader-quiz-link");
    if (!link) return;
    const quiz = allQuizzes.find((item) => item.lessonId === lesson.id);
    link.href = quiz ? `quiz.html?quiz=${encodeURIComponent(quiz.id)}` : "quiz.html";
  }

  function syncProgressUI() {
    if (!lesson) return;
    const done = doneIds.has(lesson.id);
    const button = $("mark-done");
    const status = $("progress-status");
    const hint = $("login-hint");

    if (button) {
      button.disabled = done;
      button.textContent = done ? "✓ Đã hoàn thành" : "Đánh dấu đã học xong";
      button.classList.toggle("is-done", done);
    }
    if (status) {
      status.textContent = done ? "Đã hoàn thành" : "Chưa hoàn thành";
      status.classList.toggle("is-done", done);
    }
    if (hint) hint.hidden = Boolean(session) || done;
  }

  async function loadDone() {
    doneIds = new Set();
    if (!session) return;
    try {
      const rows = await LMSApi.list("progress", { userId: session.id });
      rows.forEach((row) => {
        if (row.done) doneIds.add(row.lessonId);
      });
    } catch (_) {
      // Không chặn việc đọc bài chỉ vì không đọc được tiến độ.
    }
  }

  async function load() {
    const warning = $("reader-warning");
    if (warning) {
      warning.hidden = true;
      warning.textContent = "";
    }
    showState("loading");
    try {
      const params = new URLSearchParams(location.search);
      const id = params.get("id");
      allLessons = await LMSApi.list("lessons");
      allQuizzes = await LMSApi.list("quizzes").catch(() => []);
      if (!allLessons.length) {
        showState("empty");
        return;
      }

      lesson = id ? allLessons.find((item) => item.id === id) || null : null;
      if (!lesson) {
        lesson = allLessons.find((item) => String(item.grade) === "10") || allLessons[0];
        if (id) {
          showWarning(
            `Không tìm thấy bài học mã “${id}”. Đang hiển thị “${lesson.title}”.`
          );
        }
      }

      session = await LMSApi.currentSession();
      await loadDone();

      gradeLessons = allLessons.filter(
        (item) => String(item.grade) === String(lesson.grade)
      );

      renderHeader();
      renderNav();
      renderPager();
      syncQuizLink();
      syncProgressUI();
      await renderContent();
      showState("success");
      updateScrollProgress();
    } catch (_) {
      showState("error");
    }
  }

  // ---------- Đánh dấu hoàn thành ----------
  async function markDone() {
    if (!lesson) return;
    if (!session) {
      const hint = $("login-hint");
      if (hint) hint.hidden = false;
      LMS.toast("Bạn chưa đăng nhập. Hãy đăng nhập để lưu tiến độ học tập.", "error");
      return;
    }
    const button = $("mark-done");
    if (button) button.disabled = true;
    try {
      const rows = await LMSApi.list("progress", {
        userId: session.id,
        lessonId: lesson.id,
      });
      const patch = { done: true, updatedAt: new Date().toISOString() };
      if (rows.length) {
        await LMSApi.update("progress", rows[0].id, patch);
      } else {
        await LMSApi.create(
          "progress",
          { userId: session.id, lessonId: lesson.id, ...patch },
          "p"
        );
      }
      doneIds.add(lesson.id);
      renderNav();
      syncProgressUI();
      LMS.toast(`Đã đánh dấu hoàn thành “${lesson.title}”.`, "success");
    } catch (err) {
      if (button) button.disabled = false;
      LMS.toast(err && err.message ? err.message : "Không lưu được tiến độ học tập.", "error");
    }
  }

  // ---------- Cỡ chữ ----------
  function applyFont() {
    const body = $("lesson-body");
    if (body) body.dataset.font = String(fontLevel);
    const dec = $("font-dec");
    const inc = $("font-inc");
    if (dec) dec.disabled = fontLevel <= FONT_MIN;
    if (inc) inc.disabled = fontLevel >= FONT_MAX;
  }

  function setFont(level) {
    fontLevel = Math.max(FONT_MIN, Math.min(FONT_MAX, level));
    try {
      localStorage.setItem(FONT_KEY, String(fontLevel));
    } catch (_) {
      // Trình duyệt chặn localStorage: vẫn đổi cỡ chữ trong phiên hiện tại.
    }
    applyFont();
  }

  // ---------- Tiến độ đọc ----------
  function setProgress(pct) {
    const value = Math.max(0, Math.min(100, Math.round(pct)));
    const bar = $("scroll-progress");
    const label = $("scroll-percent");
    const side = $("side-percent");
    if (bar) {
      bar.value = value;
      bar.textContent = `${value}%`;
    }
    if (label) label.textContent = `${value}%`;
    if (side) side.textContent = `${value}%`;
  }

  function updateScrollProgress() {
    const article = $("reader-article");
    if (!article) return;
    if ($("state-success").hidden) return;

    const rect = article.getBoundingClientRect();
    const viewport = window.innerHeight || document.documentElement.clientHeight || 768;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const top = rect.top + scrollY;
    const height = rect.height || 1;
    const denominator = height - viewport;

    let pct;
    if (denominator <= 80) {
      pct = rect.top <= viewport * 0.6 ? 100 : 0;
    } else {
      const scrolled = scrollY - (top - 90);
      pct = (scrolled / denominator) * 100;
    }
    setProgress(pct);
  }

  function bindScrollProgress() {
    if (progressBound) return;
    progressBound = true;
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);
  }

  document.addEventListener("DOMContentLoaded", () => {
    try {
      fontLevel = Number(localStorage.getItem(FONT_KEY)) || 0;
    } catch (_) {
      fontLevel = 0;
    }
    fontLevel = Math.max(FONT_MIN, Math.min(FONT_MAX, fontLevel));
    applyFont();

    const retry = $("retry-btn");
    if (retry) retry.addEventListener("click", load);

    const doneButton = $("mark-done");
    if (doneButton) doneButton.addEventListener("click", markDone);

    const fontDec = $("font-dec");
    const fontReset = $("font-reset");
    const fontInc = $("font-inc");
    if (fontDec) fontDec.addEventListener("click", () => setFont(fontLevel - 1));
    if (fontReset) fontReset.addEventListener("click", () => setFont(0));
    if (fontInc) fontInc.addEventListener("click", () => setFont(fontLevel + 1));

    bindScrollProgress();
    setInterval(() => {
      if (document.hidden || !lesson) return;
      studySec += 1;
      const node = $("read-time");
      if (node) node.textContent = formatTime(studySec);
    }, 1000);

    load();
  });
})();

// EduMath LMS — trang soạn bài học (pages/lesson-editor.html)
// Giáo viên/quản trị viên soạn toàn bộ nội dung bài học: lý thuyết, ví dụ, bài tập,
// flashcard, mô phỏng từng bước và đồ thị. Bản nháp tự lưu trong sessionStorage.
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, children = []) => LMS.el(tag, props, children);

  const DRAFT_KEY = "edumath-lesson-draft-v1";
  const AUTOSAVE_DELAY = 600;

  // Các hệ số cần nhập theo từng dạng đồ thị (khớp graph trong data/db.json).
  const GRAPH_KEYS = {
    none: [],
    quadratic: ["a", "b", "c"],
    linear: ["a", "b"],
    cubic: ["a", "b", "c", "d"],
    sine: ["A", "B", "C"],
  };

  // Định nghĩa hàng động cho từng khối danh sách.
  const ROW_DEFS = {
    theory: {
      listId: "theory-list",
      noun: "Đoạn",
      fields: [
        { key: "text", control: "textarea", label: "Nội dung đoạn lý thuyết", placeholder: "Viết một đoạn giảng giải ngắn gọn, đủ ý…" },
      ],
    },
    examples: {
      listId: "examples-list",
      noun: "Ví dụ",
      fields: [
        { key: "title", control: "input", label: "Tên ví dụ", placeholder: "Ví dụ: Giải phương trình bậc hai" },
        { key: "problem", control: "textarea", label: "Đề bài", placeholder: "Nội dung đề bài…" },
        { key: "solution", control: "textarea", label: "Lời giải", placeholder: "Lời giải chi tiết…" },
      ],
    },
    exercises: {
      listId: "exercises-list",
      noun: "Bài tập",
      fields: [
        { key: "question", control: "textarea", label: "Câu hỏi", placeholder: "Đề bài tập tự luyện…" },
        { key: "answer", control: "textarea", label: "Đáp án hoặc gợi ý", placeholder: "Đáp án tham khảo…" },
      ],
    },
    formulas: {
      listId: "formulas-list",
      noun: "Thẻ",
      fields: [
        { key: "front", control: "input", label: "Mặt trước — công thức", placeholder: "Ví dụ: Δ = b² − 4ac" },
        { key: "back", control: "textarea", label: "Mặt sau — giải thích", placeholder: "Ý nghĩa và cách dùng công thức…" },
      ],
    },
    steps: {
      listId: "steps-list",
      noun: "Bước",
      fields: [
        { key: "text", control: "input", label: "Nội dung bước", placeholder: "Ví dụ: Tính biệt thức Δ = b² − 4ac" },
      ],
    },
  };

  const STATES = {
    loading: $("state-loading"),
    error: $("state-error"),
    empty: $("state-empty"),
    success: $("state-success"),
  };
  const form = $("lesson-form");

  let mode = "new"; // "new" | "edit"
  let lessonId = null;
  let session = null;
  let dirty = false;
  let draftTimer = null;
  let uid = 0;

  // ---------- Chuyển trạng thái ----------
  function showState(name, message) {
    Object.entries(STATES).forEach(([key, node]) => {
      if (node) node.hidden = key !== name;
    });
    if (name === "error") {
      const p = $("error-text");
      if (p && message) p.textContent = message;
    }
    if (name === "success") $("form-error").hidden = true;
  }

  function showGuard(message) {
    Object.values(STATES).forEach((node) => {
      if (node) node.hidden = true;
    });
    $("guard-text").textContent = message;
    $("state-guard").hidden = false;
  }

  function setSaving(busy) {
    $("save-draft").disabled = busy;
    $("publish").disabled = busy;
  }

  // ---------- Hàng động (danh sách nội dung) ----------
  function rowsOf(kind) {
    return Array.from($(ROW_DEFS[kind].listId).querySelectorAll(".editor-row"));
  }

  function addRow(kind, values = {}) {
    const def = ROW_DEFS[kind];
    const list = $(def.listId);
    const index = el("span", { class: "editor-row__index" });
    const remove = el(
      "button",
      {
        type: "button",
        class: "icon-btn",
        "data-remove": kind,
        onclick: () => {
          row.remove();
          renumber(kind);
          onEdit();
        },
      },
      [el("span", { "aria-hidden": "true", text: "✕" })]
    );
    const row = el("div", { class: "editor-row", "data-kind": kind });
    row.append(el("div", { class: "editor-row__head" }, [index, remove]));

    def.fields.forEach((field) => {
      const inputId = `le-${++uid}`;
      const isTextarea = field.control === "textarea";
      const control = el(isTextarea ? "textarea" : "input", {
        class: isTextarea ? "textarea" : "input",
        id: inputId,
        type: isTextarea ? null : "text",
        rows: isTextarea ? "3" : null,
        placeholder: field.placeholder,
        "data-field": field.key,
      });
      control.value = typeof values[field.key] === "string" ? values[field.key] : "";
      row.append(el("div", { class: "field" }, [
        el("label", { class: "field__label", for: inputId, text: field.label }),
        control,
      ]));
    });

    list.append(row);
    renumber(kind);
    return row;
  }

  function renumber(kind) {
    const def = ROW_DEFS[kind];
    rowsOf(kind).forEach((row, i) => {
      const indexNode = row.querySelector(".editor-row__index");
      if (indexNode) indexNode.textContent = `${def.noun} ${i + 1}`;
      const removeBtn = row.querySelector("[data-remove]");
      if (removeBtn) removeBtn.setAttribute("aria-label", `Xoá ${def.noun.toLowerCase()} ${i + 1}`);
    });
  }

  function clearLists() {
    Object.keys(ROW_DEFS).forEach((kind) => {
      $(ROW_DEFS[kind].listId).textContent = "";
    });
  }

  function readRows(kind) {
    return rowsOf(kind).map((row) => {
      const values = {};
      ROW_DEFS[kind].fields.forEach((field) => {
        const control = row.querySelector(`[data-field="${field.key}"]`);
        values[field.key] = control ? control.value.trim() : "";
      });
      return values;
    });
  }

  // ---------- Đồ thị ----------
  function updateGraphFields() {
    const kind = $("g-kind").value;
    const shown = GRAPH_KEYS[kind] || [];
    document.querySelectorAll("[data-g-field]").forEach((field) => {
      field.hidden = !shown.includes(field.dataset.gField);
    });
  }

  // ---------- Thu thập dữ liệu (đúng shape của lessons trong data/db.json) ----------
  const hasContent = (row) => Object.values(row).some((value) => value !== "");

  function collect() {
    return {
      title: $("f-title").value.trim(),
      grade: Number($("f-grade").value),
      topic: $("f-topic").value.trim(),
      summary: $("f-summary").value.trim(),
      durationMin: Number($("f-duration").value),
      status: $("f-status").value,
      theory: readRows("theory")
        .map((row) => row.text)
        .filter(Boolean),
      examples: readRows("examples")
        .filter(hasContent)
        .map(({ title, problem, solution }) => ({ title, problem, solution })),
      exercises: readRows("exercises")
        .filter(hasContent)
        .map(({ question, answer }) => ({ question, answer })),
      formulas: readRows("formulas")
        .filter(hasContent)
        .map(({ front, back }) => ({ front, back })),
      // lesson-detail.js đọc steps dạng [{ title, expr }] như bài l02 trong db.json.
      steps: readRows("steps")
        .map((row) => row.text)
        .filter(Boolean)
        .map((text) => ({ title: text, expr: "" })),
      graph: collectGraph(),
    };
  }

  function collectGraph() {
    const kind = $("g-kind").value;
    if (kind === "none") return null;
    const cfg = { kind };
    (GRAPH_KEYS[kind] || []).forEach((key) => {
      cfg[key] = Number($(`g-${key}`).value);
    });
    return cfg;
  }

  // ---------- Nạp ngược dữ liệu vào biểu mẫu ----------
  function applyRecord(data) {
    $("f-title").value = typeof data.title === "string" ? data.title : "";
    $("f-grade").value = ["10", "11", "12"].includes(String(data.grade)) ? String(data.grade) : "10";
    $("f-topic").value = typeof data.topic === "string" ? data.topic : "";
    $("f-summary").value = typeof data.summary === "string" ? data.summary : "";
    const duration = Number(data.durationMin);
    $("f-duration").value = Number.isFinite(duration) && duration > 0 ? String(duration) : "45";
    $("f-status").value = data.status === "published" ? "published" : "draft";

    clearLists();
    (Array.isArray(data.theory) ? data.theory : []).forEach((text) =>
      addRow("theory", { text: typeof text === "string" ? text : "" })
    );
    (Array.isArray(data.examples) ? data.examples : []).forEach((item) =>
      addRow("examples", { title: item.title || "", problem: item.problem || "", solution: item.solution || "" })
    );
    (Array.isArray(data.exercises) ? data.exercises : []).forEach((item) =>
      addRow("exercises", { question: item.question || "", answer: item.answer || "" })
    );
    (Array.isArray(data.formulas) ? data.formulas : []).forEach((item) =>
      addRow("formulas", { front: item.front || "", back: item.back || "" })
    );
    (Array.isArray(data.steps) ? data.steps : []).forEach((item) =>
      addRow("steps", {
        // Giữ cả tên bước lẫn biểu thức khi nạp lại, tránh mất nội dung bài cũ.
        text: typeof item === "string"
          ? item
          : [item && item.title, item && item.expr].filter(Boolean).join(" — "),
      })
    );

    const graph = data.graph && GRAPH_KEYS[data.graph.kind] ? data.graph : null;
    $("g-kind").value = graph ? graph.kind : "none";
    if (graph) {
      (GRAPH_KEYS[graph.kind] || []).forEach((key) => {
        const control = $(`g-${key}`);
        if (control && Number.isFinite(Number(graph[key]))) control.value = String(graph[key]);
      });
    }
    updateGraphFields();
  }

  // ---------- Kiểm tra hợp lệ ----------
  function validate(requireContent) {
    const errors = [];
    let firstInvalid = null;
    form.querySelectorAll("[aria-invalid]").forEach((node) => node.removeAttribute("aria-invalid"));

    const fail = (control, message) => {
      errors.push(message);
      if (control) {
        control.setAttribute("aria-invalid", "true");
        if (!firstInvalid) firstInvalid = control;
      }
    };
    const controlOf = (row, key) => row.querySelector(`[data-field="${key}"]`);
    const valueOf = (row, key) => (controlOf(row, key) || { value: "" }).value.trim();

    const title = $("f-title");
    const topic = $("f-topic");
    const duration = $("f-duration");
    if (!title.value.trim()) fail(title, "Tiêu đề bài học không được để trống.");
    if (!topic.value.trim()) fail(topic, "Chủ đề không được để trống.");
    const durationMin = Number(duration.value);
    if (!Number.isFinite(durationMin) || durationMin <= 0 || durationMin > 180)
      fail(duration, "Thời lượng phải là số lớn hơn 0 và không quá 180 phút.");

    // Hàng đã nhập một phần: thiếu ô bắt buộc nào thì đánh dấu đúng ô đó.
    rowsOf("examples").forEach((row, i) => {
      const filled = ["title", "problem", "solution"].some((key) => valueOf(row, key));
      if (!filled) return;
      if (!valueOf(row, "problem")) fail(controlOf(row, "problem"), `Ví dụ ${i + 1}: đã nhập thì phải có đề bài.`);
      if (!valueOf(row, "solution")) fail(controlOf(row, "solution"), `Ví dụ ${i + 1}: đã nhập thì phải có lời giải.`);
    });
    rowsOf("exercises").forEach((row, i) => {
      const filled = ["question", "answer"].some((key) => valueOf(row, key));
      if (!filled) return;
      if (!valueOf(row, "question")) fail(controlOf(row, "question"), `Bài tập ${i + 1}: đã nhập thì phải có câu hỏi.`);
      if (!valueOf(row, "answer")) fail(controlOf(row, "answer"), `Bài tập ${i + 1}: câu hỏi cần kèm đáp án hoặc gợi ý.`);
    });
    rowsOf("formulas").forEach((row, i) => {
      const filled = ["front", "back"].some((key) => valueOf(row, key));
      if (!filled) return;
      if (!valueOf(row, "front")) fail(controlOf(row, "front"), `Thẻ ${i + 1}: đã nhập thì phải có công thức ở mặt trước.`);
      if (!valueOf(row, "back")) fail(controlOf(row, "back"), `Thẻ ${i + 1}: mặt sau cần giải thích cho công thức.`);
    });

    // Đồ thị: hệ số hiển thị phải là số hữu hạn; hệ số đầu phải khác 0.
    const kind = $("g-kind").value;
    if (kind !== "none") {
      (GRAPH_KEYS[kind] || []).forEach((key) => {
        const control = $(`g-${key}`);
        const value = Number(control.value);
        if (!Number.isFinite(value)) {
          fail(control, `Hệ số ${key} của đồ thị phải là một số.`);
          return;
        }
        const leading = key === "a" || (kind === "sine" && (key === "A" || key === "B"));
        if (leading && value === 0)
          fail(control, `Hệ số ${key} phải khác 0 để hàm số đúng dạng đã chọn.`);
      });
    }

    if (requireContent) {
      const data = collect();
      if (!data.theory.length) errors.push("Để đăng bài, cần ít nhất một đoạn lý thuyết.");
      if (!data.examples.length) errors.push("Để đăng bài, cần ít nhất một ví dụ có đề bài và lời giải.");
    }

    const errorBox = $("form-error");
    if (errors.length) {
      errorBox.textContent = errors.join(" ");
      errorBox.hidden = false;
      if (firstInvalid) firstInvalid.focus();
      else errorBox.scrollIntoView({ block: "nearest" });
      return false;
    }
    errorBox.textContent = "";
    errorBox.hidden = true;
    return true;
  }

  // ---------- Lưu bài ----------
  const pad2 = (n) => String(n).padStart(2, "0");

  async function save(status) {
    if (!validate(status === "published")) return;
    setSaving(true);
    try {
      const data = collect();
      const now = new Date().toISOString();
      if (mode === "edit") {
        // Không ghi đè ownerId/ownerName — quyền sở hữu giữ nguyên như bản gốc.
        await LMSApi.update("lessons", lessonId, { ...data, status, updatedAt: now });
        $("f-status").value = status;
        dirty = false;
        const savedAt = new Date();
        $("editor-note").textContent = `Đã lưu lúc ${pad2(savedAt.getHours())}:${pad2(savedAt.getMinutes())}`;
        LMS.toast(`Đã cập nhật bài học “${data.title}”.`, "success");
      } else {
        const created = await LMSApi.create(
          "lessons",
          { ...data, status, ownerId: session.id, ownerName: session.name, updatedAt: now },
          "l"
        );
        LMS.toast(`Đã tạo bài học “${created.title}”.`, "success");
        sessionStorage.removeItem(DRAFT_KEY);
        dirty = false;
        location.href = `lesson-detail.html?id=${encodeURIComponent(created.id)}`;
      }
    } catch (err) {
      LMS.toast(err && err.message ? err.message : "Không lưu được bài học.", "error");
    } finally {
      setSaving(false);
    }
  }

  // ---------- Tự lưu nháp (chỉ ở chế độ soạn mới) ----------
  function readDraft() {
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function scheduleDraft() {
    if (mode !== "new") return;
    clearTimeout(draftTimer);
    draftTimer = setTimeout(() => {
      try {
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(collect()));
      } catch {
        // Bỏ qua khi sessionStorage hết chỗ hoặc bị chặn.
      }
    }, AUTOSAVE_DELAY);
  }

  function onEdit() {
    dirty = true;
    scheduleDraft();
  }

  function seedDefaults() {
    if (!rowsOf("theory").length) addRow("theory");
    if (!rowsOf("examples").length) addRow("examples");
  }

  function discardDraft() {
    sessionStorage.removeItem(DRAFT_KEY);
    form.reset();
    clearLists();
    $("g-kind").value = "none";
    updateGraphFields();
    seedDefaults();
    $("discard-draft").hidden = true;
    dirty = false;
    $("form-error").hidden = true;
    $("editor-note").textContent = "Đã bỏ bản nháp — biểu mẫu trở về trạng thái trống.";
    LMS.toast("Đã bỏ bản nháp chưa lưu.", "success");
  }

  // ---------- Khởi tạo ----------
  async function init() {
    showState("loading");
    try {
      session = await LMSApi.currentSession();
      if (!session || session.role === "student") {
        showGuard(
          session
            ? "Tài khoản đang đăng nhập là học sinh nên không thể soạn bài. Hãy đăng nhập bằng tài khoản giáo viên hoặc quản trị viên."
            : "Bạn chưa đăng nhập. Trang soạn bài chỉ dành cho giáo viên hoặc quản trị viên."
        );
        return;
      }
      $("editor-account").textContent = `Đang soạn: ${session.name}`;

      const requestedId = (new URLSearchParams(location.search).get("id") || "").trim();
      if (requestedId) {
        const record = await LMSApi.find("lessons", requestedId);
        if (!record) {
          // Mã không tồn tại: báo lỗi nhưng vẫn cho soạn bài mới.
          mode = "new";
          showState("success");
          $("state-error").hidden = false;
          $("error-text").textContent = `Không tìm thấy bài học với mã «${requestedId}». Biểu mẫu đang ở chế độ soạn bài học mới.`;
          seedDefaults();
          $("editor-note").textContent = "Nháp được tự lưu trong trình duyệt cho tới khi bạn đăng bài.";
          return;
        }
        if (record.ownerId && record.ownerId !== session.id && session.role === "teacher") {
          showGuard(
            `Bài học “${record.title}” do ${record.ownerName || "một giáo viên khác"} tạo. Chỉ quản trị viên mới sửa được bài của đồng nghiệp.`
          );
          return;
        }
        mode = "edit";
        lessonId = record.id;
        $("editor-title").textContent = "Sửa bài học";
        document.title = "Sửa bài học — EduMath LMS";
        applyRecord(record);
        $("editor-note").textContent = `Đang sửa bài ${record.id} · trạng thái hiện tại: ${record.status === "published" ? "đã đăng" : "nháp"}.`;
        showState("success");
        return;
      }

      mode = "new";
      const draft = readDraft();
      if (draft) {
        applyRecord(draft);
        $("discard-draft").hidden = false;
        LMS.toast("Đã khôi phục bản nháp chưa lưu", "success");
      } else {
        seedDefaults();
      }
      $("editor-note").textContent = "Nháp được tự lưu trong trình duyệt cho tới khi bạn đăng bài.";
      showState("success");
    } catch (err) {
      showState("error", `Không tải được dữ liệu: ${err && err.message ? err.message : "lỗi không xác định"}.`);
    }
  }

  // ---------- Gắn sự kiện ----------
  const focusNewRow = (kind) => () => {
    const row = addRow(kind);
    const first = row.querySelector("input, textarea");
    if (first) first.focus();
  };
  $("add-theory").addEventListener("click", focusNewRow("theory"));
  $("add-example").addEventListener("click", focusNewRow("examples"));
  $("add-exercise").addEventListener("click", focusNewRow("exercises"));
  $("add-formula").addEventListener("click", focusNewRow("formulas"));
  $("add-step").addEventListener("click", focusNewRow("steps"));

  $("g-kind").addEventListener("change", updateGraphFields);
  $("save-draft").addEventListener("click", () => save("draft"));
  $("publish").addEventListener("click", () => save("published"));
  $("discard-draft").addEventListener("click", discardDraft);
  $("retry-load").addEventListener("click", init);

  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("input", onEdit);
  form.addEventListener("change", onEdit);

  window.addEventListener("beforeunload", (event) => {
    if (!dirty) return;
    event.preventDefault();
    event.returnValue = "";
  });

  init();
})();

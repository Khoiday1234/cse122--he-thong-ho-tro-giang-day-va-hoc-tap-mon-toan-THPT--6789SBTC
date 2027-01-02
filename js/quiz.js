// EduMath LMS — logic trang trắc nghiệm (pages/quiz.html)
// IIFE, chỉ dùng LMSApi (js/api.js) và helper LMS (js/main.js).
(() => {
  "use strict";

  const DRAFT_KEY = "edumath-quiz-draft-v1";
  const LETTERS = ["A", "B", "C", "D"];

  const els = {
    loading: document.getElementById("state-loading"),
    error: document.getElementById("state-error"),
    empty: document.getElementById("state-empty"),
    success: document.getElementById("state-success"),
    picker: document.getElementById("quiz-select"),
    pinForm: document.getElementById("quiz-pin-form"),
    pinInput: document.getElementById("quiz-pin-input"),
    title: document.getElementById("quiz-title"),
    counter: document.getElementById("answered-count"),
    wrap: document.getElementById("answered-wrap"),
    bar: document.getElementById("answered-progress"),
    timer: document.getElementById("timer"),
    questions: document.getElementById("questions"),
    submitBtn: document.getElementById("submit-btn"),
    resetBtn: document.getElementById("reset-btn"),
    sessionAlert: document.getElementById("session-alert"),
    result: document.getElementById("result"),
  };

  let quizzes = [];
  let quiz = null;        // đề đang làm
  let answers = {};       // { questionId: index }
  let totalSec = 0;       // durationMin * 60
  let remaining = 0;      // giây còn lại
  let timerId = null;
  let submitted = false;

  // ---------- Trạng thái hiển thị ----------
  const showState = (name) => {
    els.loading.hidden = name !== "loading";
    els.error.hidden = name !== "error";
    els.empty.hidden = name !== "empty";
    els.success.hidden = name !== "success";
  };

  const fmtClock = (sec) => {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const setBarWidth = (pct) => {
    els.bar.style.width = `${Math.round(pct)}%`;
    els.wrap.setAttribute("aria-valuenow", String(Math.round(pct)));
  };

  // ---------- Bản nháp trong sessionStorage ----------
  const loadDrafts = () => {
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  };

  let drafts = loadDrafts();

  const saveDraft = () => {
    if (!quiz || submitted) return;
    drafts[quiz.id] = { answers, remaining };
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(drafts));
    } catch {
      /* sessionStorage đầy hoặc bị chặn — bỏ qua, quiz vẫn chạy */
    }
  };

  const clearDraft = () => {
    if (quiz) delete drafts[quiz.id];
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(drafts));
    } catch {
      /* bỏ qua */
    }
  };

  // ---------- Đồng hồ ----------
  const stopTimer = () => {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  };

  const renderTimer = () => {
    els.timer.textContent = fmtClock(remaining);
    const ratio = totalSec > 0 ? remaining / totalSec : 0;
    els.timer.classList.toggle("is-danger", ratio < 0.1);
    els.timer.classList.toggle("is-warning", ratio >= 0.1 && ratio < 0.25);
  };

  const startTimer = () => {
    stopTimer(); // không để hai interval chạy song song khi đổi đề
    if (!quiz || submitted) return;
    renderTimer();
    timerId = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        remaining = 0;
        renderTimer();
        saveDraft();
        submit("timeout");
        return;
      }
      renderTimer();
      saveDraft();
    }, 1000);
  };

  // ---------- Bộ chọn đề ----------
  const renderPicker = () => {
    els.picker.textContent = "";
    const grades = [...new Set(quizzes.map((item) => item.grade))].sort(
      (a, b) => Number(a) - Number(b)
    );
    grades.forEach((grade) => {
      const group = document.createElement("optgroup");
      group.label = `Toán ${grade}`;
      quizzes
        .filter((item) => String(item.grade) === String(grade))
        .forEach((item) => {
          const option = document.createElement("option");
          option.value = item.id;
          option.textContent = item.title;
          group.append(option);
        });
      els.picker.append(group);
    });
    els.picker.addEventListener("change", () => selectQuiz(els.picker.value));
  };

  const syncPicker = () => {
    if (els.picker && quiz) els.picker.value = quiz.id;
  };

  // ---------- Render câu hỏi ----------
  const renderQuiz = () => {
    els.questions.textContent = "";
    els.title.textContent = quiz.title;

    quiz.questions.forEach((question, qIndex) => {
      const legend = LMS.el("legend", { class: "question__title" }, [
        LMS.el("span", { class: "question__no", text: `Câu ${qIndex + 1}.` }),
        question.prompt,
      ]);

      const optionsBox = LMS.el("div", { class: "options" });
      question.options.forEach((text, oIndex) => {
        const input = LMS.el("input", {
          type: "radio",
          name: `q-${question.id}`,
          value: String(oIndex),
          onchange: () => {
            if (submitted) return;
            answers[question.id] = oIndex;
            updateCounter();
            saveDraft();
          },
        });
        if (answers[question.id] === oIndex) input.checked = true;

        const label = LMS.el("label", { class: "option" }, [
          input,
          LMS.el("span", { text: `${LETTERS[oIndex]}. ${text}` }),
        ]);
        label.dataset.qid = question.id;
        label.dataset.idx = String(oIndex);
        optionsBox.append(label);
      });

      const fieldset = LMS.el("fieldset", { class: "question" }, [legend, optionsBox]);
      fieldset.dataset.qid = question.id;
      els.questions.append(fieldset);
    });
  };

  const updateCounter = () => {
    const total = quiz ? quiz.questions.length : 0;
    const answered = Object.keys(answers).length;
    els.counter.textContent = `Đã trả lời ${answered}/${total}`;
    setBarWidth(total > 0 ? (answered / total) * 100 : 0);
    const blocked = answered === 0;
    els.submitBtn.disabled = blocked;
    els.submitBtn.setAttribute("aria-disabled", String(blocked));
  };

  // ---------- Chấm điểm cục bộ (khi chưa đăng nhập / API lỗi) ----------
  const gradeLocally = () => {
    const detail = quiz.questions.map((question) => {
      const chosen = answers[question.id];
      return {
        questionId: question.id,
        chosen: chosen === undefined ? null : chosen,
        correct: question.correct,
        isCorrect: chosen === question.correct,
      };
    });
    const score = detail.filter((d) => d.isCorrect).length;
    const total = quiz.questions.length;
    return { score, total, percent: Math.round((score / total) * 100), detail };
  };

  const revealGrading = (detail) => {
    const byId = {};
    detail.forEach((d) => { byId[d.questionId] = d; });

    els.questions.querySelectorAll("fieldset.question").forEach((fieldset) => {
      const qid = fieldset.dataset.qid;
      const result = byId[qid];
      if (!result) return;
      fieldset.disabled = true;

      const question = quiz.questions.find((q) => q.id === qid);
      fieldset.querySelectorAll("label.option").forEach((label) => {
        const idx = Number(label.dataset.idx);
        if (idx === result.correct) {
          label.classList.add("is-correct");
          label.append(LMS.el("span", {
            class: "option__explain",
            text: `Giải thích: ${question.explain}`,
          }));
        } else if (idx === result.chosen) {
          label.classList.add("is-wrong");
        }
      });
    });
  };

  const verdictFor = (percent) => {
    if (percent >= 80) return "Xuất sắc! Bạn đạt mức Giỏi — hãy thử đề khó hơn.";
    if (percent >= 50) return "Khá! Nắm lại vài câu sai là sẽ đạt Giỏi ở lần sau.";
    return "Bạn còn yếu phần này — hãy xem lại bài học rồi làm lại đề.";
  };

  const renderResult = (attempt) => {
    els.result.textContent = "";

    const tone = attempt.percent >= 50 ? "success" : "danger";
    const bar = LMS.el("div", { class: "progress__bar", "data-tone": tone });
    bar.style.width = `${attempt.percent}%`;

    const children = [
      LMS.el("h2", { text: "Kết quả làm bài" }),
      LMS.el("p", { class: "score", text: `${attempt.score}/${attempt.total}` }),
      LMS.el("p", { text: `Điểm đạt được: ${attempt.percent}%` }),
      LMS.el("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(attempt.percent), "aria-label": "Tỉ lệ điểm đúng" }, [bar]),
      LMS.el("p", { text: verdictFor(attempt.percent) }),
    ];

    const wrongs = attempt.detail.filter((d) => !d.isCorrect);
    if (wrongs.length > 0) {
      const list = LMS.el("ul", { class: "stack" });
      wrongs.forEach((d) => {
        const qIndex = quiz.questions.findIndex((q) => q.id === d.questionId);
        list.append(
          LMS.el("li", {}, [
            `Câu ${qIndex + 1}: `,
            LMS.el("a", {
              class: "card__link",
              href: `lesson.html?id=${encodeURIComponent(quiz.lessonId || "")}`,
              text: "Xem lại bài học",
            }),
          ])
        );
      });
      children.push(LMS.el("h3", { text: "Câu cần xem lại" }), list);
    }

    children.push(
      LMS.el("div", { class: "row" }, [
        LMS.el("button", { type: "button", class: "btn btn--primary", text: "Làm lại", onclick: restart }),
        LMS.el("a", { class: "btn btn--ghost", href: "dashboard.html", text: "Xem tiến độ của tôi" }),
      ])
    );

    children.forEach((node) => els.result.append(node));
    els.result.hidden = false;
    els.result.focus();
  };

  // ---------- Nộp bài ----------
  const submit = async (reason) => {
    if (!quiz || submitted) return;
    submitted = true;
    stopTimer();

    const durationUsed = totalSec - remaining;
    els.timer.textContent = "00:00";

    let attempt = null;
    try {
      const session = await LMSApi.currentSession();
      if (!session) throw new Error("no-session");
      attempt = await LMSApi.submitAttempt({ quizId: quiz.id, answers, durationUsed });
    } catch (err) {
      attempt = gradeLocally();
      if (err && err.message === "no-session") {
        els.sessionAlert.hidden = false;
      } else {
        LMS.toast("Không lưu được kết quả lên server — đã chấm điểm cục bộ.", "error");
      }
    }

    revealGrading(attempt.detail);
    renderResult(attempt);
    els.submitBtn.disabled = true;
    els.submitBtn.setAttribute("aria-disabled", "true");
    clearDraft();

    if (reason === "timeout") {
      LMS.toast("Đã hết thời gian làm bài — hệ thống tự động nộp bài và chấm điểm.", "success");
    }
  };

  // ---------- Chọn lại / làm lại ----------
  const restart = () => {
    submitted = false;
    answers = {};
    remaining = totalSec;
    clearDraft();
    els.result.hidden = true;
    els.sessionAlert.hidden = true;
    renderQuiz();
    updateCounter();
    startTimer();
  };

  const selectQuiz = (quizId) => {
    const next = quizzes.find((q) => q.id === quizId);
    if (!next) return;
    stopTimer();

    quiz = next;
    totalSec = Math.max(1, Number(quiz.durationMin) || 10) * 60;
    submitted = false;
    answers = {};
    remaining = totalSec;

    const draft = drafts[quiz.id];
    if (draft && typeof draft === "object" && draft.answers && Number.isFinite(draft.remaining) && draft.remaining > 0 && draft.remaining <= totalSec) {
      answers = { ...draft.answers };
      remaining = Math.floor(draft.remaining);
    }

    els.result.hidden = true;
    els.sessionAlert.hidden = true;
    renderQuiz();
    updateCounter();
    startTimer();
    syncPicker();

    try {
      history.replaceState(null, "", `quiz.html?quiz=${encodeURIComponent(quiz.id)}`);
    } catch {
      /* file:// hoặc chế độ riêng tư chặn history — bỏ qua */
    }
  };

  // ---------- Chặn rời trang khi còn bài làm ----------
  window.addEventListener("beforeunload", (event) => {
    if (quiz && !submitted && Object.keys(answers).length > 0) {
      event.preventDefault();
    }
  });

  els.submitBtn.addEventListener("click", () => submit("manual"));
  els.resetBtn.addEventListener("click", restart);
  els.pinForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const raw = (els.pinInput?.value || "").trim();
    const idx = quizzes.findIndex((q, i) => String(1001 + i) === raw || q.id.toLowerCase() === raw.toLowerCase());
    if (idx === -1) {
      LMS.toast(`Không tìm thấy đề với mã PIN «${raw}» (thử: 1001, 1002, 1003).`, "warning");
      els.pinInput?.focus();
      return;
    }
    selectQuiz(quizzes[idx].id);
    els.pinInput.value = "";
    LMS.toast(`Đã mở đề: ${quizzes[idx].title}`, "success");
  });

  // ---------- Khởi tạo ----------
  (async () => {
    showState("loading");
    try {
      quizzes = await LMSApi.list("quizzes");
    } catch {
      showState("error");
      return;
    }
    if (!Array.isArray(quizzes) || quizzes.length === 0) {
      showState("empty");
      return;
    }
    showState("success");
    renderPicker();

    const wanted = new URLSearchParams(location.search).get("quiz");
    const initial = quizzes.find((q) => q.id === wanted) || quizzes[0];
    selectQuiz(initial.id);
  })();
})();

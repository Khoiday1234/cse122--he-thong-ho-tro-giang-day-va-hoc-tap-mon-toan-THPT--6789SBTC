// EduMath LMS — tầng dữ liệu giả lập (mock API)
// Nguồn chuẩn: data/db.json. Lần chạy đầu sẽ nạp vào localStorage;
// các thao tác CRUD ghi vào localStorage nên dữ liệu vẫn còn sau khi reload.
(() => {
  "use strict";

  const DB_KEY = "edumath-db-v2";
  const CONTENT_PATCH_KEY = "edumath-content-g10-v1";
  const QUIZ_PATCH_KEY = "edumath-quizzes-v1";
  const G10_CHAPTER_IDS = [
    "l07", "l08", "l09", "l10", "l11", "l12", "l13",
    "l14", "l15", "l16", "l17", "l18", "l19", "l20",
  ];
  const SESSION_KEY = "edumath-session-v1";
  const LATENCY = 260; // mô phỏng độ trễ mạng để thấy trạng thái "đang tải"

  const isRoot = document.body.dataset.root === "root";
  const DB_URL = `${isRoot ? "" : "../"}data/db.json`;

  const HOME = { student: "dashboard.html", teacher: "teacher.html", admin: "admin.html" };
  const homeFor = (role) => `${isRoot ? "pages/" : ""}${HOME[role] || "dashboard.html"}`;

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const clone = (value) => JSON.parse(JSON.stringify(value));

  const readSession = () => {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  };

  // DB_KEY đổi sang v2 vì bài học có thêm ownerId/ownerName — dọn bản cache cũ để nạp lại seed.
  localStorage.removeItem("edumath-db-v1");

  const publicUser = (user) => {
    if (!user) return null;
    const { password, ...rest } = user;
    return rest;
  };

  // ---------- Nạp / lưu DB ----------
  async function loadDb() {
    const cached = localStorage.getItem(DB_KEY);
    if (cached) {
      const data = JSON.parse(cached);
      if (!localStorage.getItem(CONTENT_PATCH_KEY) || !localStorage.getItem(QUIZ_PATCH_KEY)) {
        try {
          const response = await fetch(DB_URL, { cache: "no-store" });
          if (response.ok) {
            const seed = await response.json();
            let changed = false;
            const existing = new Set((data.lessons || []).map((row) => row.id));
            const additions = (seed.lessons || []).filter(
              (row) => G10_CHAPTER_IDS.includes(row.id) && !existing.has(row.id)
            );
            if (additions.length) {
              data.lessons = [...(data.lessons || []), ...additions];
              changed = true;
            }
            const existingQuizzes = new Set((data.quizzes || []).map((row) => row.id));
            const quizAdditions = (seed.quizzes || []).filter(
              (row) => !existingQuizzes.has(row.id)
            );
            if (quizAdditions.length) {
              data.quizzes = [...(data.quizzes || []), ...quizAdditions];
              changed = true;
            }
            if (changed) localStorage.setItem(DB_KEY, JSON.stringify(data));
            localStorage.setItem(CONTENT_PATCH_KEY, "1");
            localStorage.setItem(QUIZ_PATCH_KEY, "1");
          }
        } catch (_) {
          // Mất kết nối: dùng bản cache hiện có.
        }
      }
      return data;
    }

    const response = await fetch(DB_URL, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    localStorage.setItem(DB_KEY, JSON.stringify(data));
    localStorage.setItem(CONTENT_PATCH_KEY, "1");
    localStorage.setItem(QUIZ_PATCH_KEY, "1");
    return data;
  }

  const saveDb = (db) => localStorage.setItem(DB_KEY, JSON.stringify(db));

  async function mutate(fn) {
    await wait(LATENCY);
    const db = await loadDb();
    const result = fn(db);
    saveDb(db);
    return result;
  }

  const nextId = (list, prefix) =>
    `${prefix}${String(list.length + 1).padStart(2, "0")}${Date.now().toString().slice(-3)}`;

  const matches = (value, filter) => {
    if (filter === undefined || filter === null || filter === "") return true;
    if (filter.q) {
      const q = String(filter.q).toLowerCase();
      return Object.values(value).some((f) => String(f).toLowerCase().includes(q));
    }
    return Object.entries(filter).every(([key, expected]) => expected === "" || value[key] === expected);
  };

  // ---------- API công khai ----------
  const LMSApi = (window.LMSApi = {
    homeFor,

    async list(resource, filter = {}) {
      const db = await loadDb();
      const rows = (db[resource] || []).filter((row) => matches(row, filter));
      return clone(rows);
    },

    async find(resource, id) {
      const db = await loadDb();
      return clone((db[resource] || []).find((row) => row.id === id) || null);
    },

    async create(resource, payload, prefix = "x") {
      return mutate((db) => {
        const row = { ...payload, id: payload.id || nextId(db[resource] || [], prefix) };
        if (resource === "lessons" && !row.ownerId) {
          const author = readSession();
          if (author) {
            row.ownerId = author.id;
            row.ownerName = author.name;
          }
        }
        db[resource] = db[resource] || [];
        db[resource].unshift(row);
        return clone(row);
      });
    },

    async update(resource, id, patch) {
      return mutate((db) => {
        const row = (db[resource] || []).find((item) => item.id === id);
        if (!row) throw new Error("Không tìm thấy bản ghi");
        Object.assign(row, patch);
        return clone(row);
      });
    },

    async remove(resource, id) {
      return mutate((db) => {
        const before = (db[resource] || []).length;
        db[resource] = (db[resource] || []).filter((item) => item.id !== id);
        return db[resource].length < before;
      });
    },

    // Xuất toàn bộ DB hiện hành (đang nằm trong localStorage) thành chuỗi JSON đẹp,
    // để dán ngược vào data/db.json và commit — biến nội dung demo thành nội dung của repo.
    async exportDb() {
      const db = await loadDb();
      db.meta = { ...(db.meta || {}), exportedAt: new Date().toISOString() };
      return JSON.stringify(db, null, 2);
    },

    async resetDemoData() {
      localStorage.removeItem(DB_KEY);
      localStorage.removeItem("edumath-flips-v1");
      localStorage.removeItem("edumath-flip-seen-v1");
      sessionStorage.removeItem("edumath-quiz-draft-v1");
      const db = await loadDb();
      return clone(Object.keys(db));
    },

    // ---------- Phiên đăng nhập ----------
    async login(identifier, password) {
      const db = await loadDb();
      const key = String(identifier).trim().toLowerCase();
      const user = db.users.find(
        (u) => (u.email || "").toLowerCase() === key || (u.username || "").toLowerCase() === key
      );
      if (!user) throw new Error("Tài khoản không tồn tại");
      if (!user.active) throw new Error("Tài khoản đã bị khoá, liên hệ quản trị viên");
      if (user.password !== password) throw new Error("Mật khẩu không đúng");
      if (user.role === "student" && user.classLocked) throw new Error("Lớp của bạn đang tạm khoá");

      const session = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        grade: user.grade || null,
        home: homeFor(user.role),
        loginAt: new Date().toISOString(),
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      return clone(session);
    },

    async register(payload) {
      const db = await loadDb();
      const email = payload.email.trim().toLowerCase();
      if (db.users.some((u) => (u.email || "").toLowerCase() === email))
        throw new Error("Email này đã được sử dụng");

      const created = await mutate((store) => {
        const user = {
          id: nextId(store.users, "u"),
          name: payload.name.trim(),
          email,
          username: email.split("@")[0],
          password: payload.password,
          role: payload.role || "student",
          grade: payload.grade ? Number(payload.grade) : null,
          active: true,
          createdAt: new Date().toISOString(),
        };
        store.users.unshift(user);
        return publicUser(user);
      });
      return created;
    },

    async currentSession() {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const session = JSON.parse(raw);
      session.home = homeFor(session.role);
      return session;
    },

    clearSession() {
      localStorage.removeItem(SESSION_KEY);
    },

    // ---------- Nghiệp vụ quiz & tiến độ ----------
    async submitAttempt({ quizId, answers, durationUsed }) {
      const session = await this.currentSession();
      if (!session) throw new Error("Phiên đăng nhập đã hết hạn");
      const db = await loadDb();
      const quiz = db.quizzes.find((q) => q.id === quizId);
      if (!quiz) throw new Error("Không tìm thấy đề thi");

      const detail = quiz.questions.map((question) => {
        const chosen = answers[question.id];
        return {
          questionId: question.id,
          chosen: chosen === undefined ? null : chosen,
          correct: question.correct,
          isCorrect: chosen === question.correct,
        };
      });
      const score = detail.filter((item) => item.isCorrect).length;
      const total = quiz.questions.length;

      return mutate((store) => {
        const attempt = {
          id: nextId(store.attempts, "a"),
          quizId,
          quizTitle: quiz.title,
          userId: session.id,
          userName: session.name,
          score,
          total,
          percent: Math.round((score / total) * 100),
          durationUsed,
          detail,
          submittedAt: new Date().toISOString(),
        };
        store.attempts.unshift(attempt);
        return clone(attempt);
      });
    },

    // ---------- AI mở rộng: chấm lời giải nhập tay ----------
    async explainStep(input) {
      await wait(420);
      const expression = String(input).trim();
      if (!expression) return { status: "rejected", reason: "empty" };

      // Suy luận mô phỏng: nhận diện phương trình bậc hai ax^2+bx+c=0
      const match = expression
        .replace(/\s+/g, "")
        .match(/^(-?\d*)x\^2([+-]\d*)x([+-]\d*)=0$/);
      if (!match) {
        return {
          status: "need-input",
          message: "Mình chưa nhận ra dạng toán. Hãy nhập phương trình dạng a·x² + b·x + c = 0.",
        };
      }
      const a = Number(match[1] || 1) || 1;
      const b = Number(match[2]) || 0;
      const c = Number(match[3]) || 0;
      const delta = b * b - 4 * a * c;
      const steps = [
        { title: "Xác định hệ số", expr: `a = ${a}, b = ${b}, c = ${c}` },
        { title: "Tính biệt thức", expr: `Δ = b² − 4ac = ${b}² − 4·${a}·${c} = ${delta}` },
      ];
      if (delta > 0) {
        const x1 = (-b - Math.sqrt(delta)) / (2 * a);
        const x2 = (-b + Math.sqrt(delta)) / (2 * a);
        steps.push(
          { title: "Δ > 0 nên phương trình có hai nghiệm phân biệt", expr: `√Δ = ${Math.sqrt(delta).toFixed(3)}` },
          { title: "Áp dụng công thức nghiệm", expr: `x₁ = ${x1.toFixed(3)}, x₂ = ${x2.toFixed(3)}` }
        );
      } else if (delta === 0) {
        steps.push({ title: "Δ = 0 nên phương trình có nghiệm kép", expr: `x = −b / (2a) = ${(-b / (2 * a)).toFixed(3)}` });
      } else {
        steps.push({ title: "Δ < 0 nên phương trình vô nghiệm trên ℝ", expr: `Δ = ${delta}` });
      }
      return { status: "result", input: expression, steps, explanation: `Hệ số a = ${a} ≠ 0 nên đây là phương trình bậc hai một ẩn.` };
    },
  });
})();

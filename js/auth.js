// EduMath LMS — module đăng nhập / đăng ký (pages/login.html, pages/register.html)
// Chỉ dùng LMSApi (js/api.js) làm nguồn dữ liệu; render an toàn bằng textContent.
(() => {
  "use strict";

  const page = document.body.dataset.page;
  const REMEMBER_KEY = "edumath-remember-login-v1";

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const DIGIT_RE = /\d/;
  const LETTER_RE = /[A-Za-zÀ-ÿ]/;
  const SYMBOL_RE = /[^A-Za-z0-9\s]/;

  // ---------- Trạng thái trang (loading / error / empty / success) ----------
  const states = () => ({
    loading: document.getElementById("state-loading"),
    error: document.getElementById("state-error"),
    empty: document.getElementById("state-empty"),
    success: document.getElementById("state-success"),
  });

  const show = (name) => {
    const s = states();
    Object.entries(s).forEach(([key, node]) => {
      if (node) node.hidden = key !== name;
    });
  };

  // ---------- Validate field ----------
  // rules: { required, requiredMessage, email, minLength, minLengthMessage,
  //          needDigit, needDigitMessage, mustMatch (id), checkedMessage, custom(value) -> "" | lỗi }
  // Trả về chuỗi lỗi ("" = hợp lệ). Ghi lỗi vào #<id>-error và toggling aria-invalid.
  function validateField(input, rules = {}) {
    const value = input.type === "checkbox" ? input.checked : input.value.trim();
    let message = "";

    if (rules.required && (value === "" || value === false)) {
      message = rules.requiredMessage || "Vui lòng điền trường này.";
    } else if (rules.email && value && !EMAIL_RE.test(value)) {
      message = "Email chưa đúng định dạng (ví dụ: ban@truong.edu.vn).";
    } else if (rules.minLength && value && value.length < rules.minLength) {
      message = rules.minLengthMessage || `Cần tối thiểu ${rules.minLength} ký tự.`;
    } else if (rules.needDigit && value && !DIGIT_RE.test(value)) {
      message = rules.needDigitMessage || "Cần ít nhất 1 chữ số.";
    } else if (rules.mustMatch) {
      const other = document.getElementById(rules.mustMatch);
      if (!value) message = rules.requiredMessage || "Vui lòng điền trường này.";
      else if (other && value !== other.value.trim())
        message = rules.matchMessage || "Hai trường nhập không khớp nhau.";
    }

    if (!message && typeof rules.custom === "function") message = rules.custom(value) || "";

    setFieldError(input, message);
    return message;
  }

  function setFieldError(input, message) {
    const errorNode = document.getElementById(`${input.id}-error`);
    if (errorNode) errorNode.textContent = message || "";
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  const clearErrors = (form) => {
    form.querySelectorAll("input, select, textarea").forEach((input) => setFieldError(input, ""));
  };

  const focusFirstInvalid = (inputs) => {
    const bad = inputs.find((input) => input.getAttribute("aria-invalid") === "true");
    if (bad) bad.focus();
    return Boolean(bad);
  };

  const setAlert = (alertId, textId, message) => {
    const box = document.getElementById(alertId);
    const text = document.getElementById(textId);
    if (!box || !text) return;
    text.textContent = message || "";
    box.hidden = !message;
  };

  const setBusy = (button, label) => {
    if (!button) return;
    if (button.disabled) return; // đang tải rồi, không đụng tới nút
    button.dataset.idleText = button.textContent;
    button.textContent = label;
    button.disabled = true;
  };

  const setIdle = (button) => {
    if (!button) return;
    if (button.dataset.idleText) button.textContent = button.dataset.idleText;
    button.disabled = false;
  };

  // ---------- Hiện / ẩn mật khẩu ----------
  function wirePasswordToggle(buttonId, inputId) {
    const button = document.getElementById(buttonId);
    const input = document.getElementById(inputId);
    if (!button || !input) return;
    const glyph = button.querySelector("span");
    button.addEventListener("click", () => {
      const reveal = input.type === "password";
      input.type = reveal ? "text" : "password";
      button.setAttribute("aria-pressed", String(reveal));
      button.setAttribute("aria-label", reveal ? "An mật khẩu" : "Hiện mật khẩu");
      if (glyph) glyph.textContent = reveal ? "🙈" : "👁️";
      input.focus();
    });
  }

  // ---------- Thanh đo độ mạnh mật khẩu ----------
  const STRENGTH_LABELS = { 1: "Yếu", 2: "Trung bình", 3: "Mạnh" };

  function strengthLevel(value) {
    if (!value) return 0;
    let score = 0;
    if (value.length >= 8) score += 1;
    if (DIGIT_RE.test(value)) score += 1;
    if (LETTER_RE.test(value)) score += 1;
    if (SYMBOL_RE.test(value)) score += 1;
    if (score <= 2) return 1;
    if (score === 3) return 2;
    return 3;
  }

  function wireStrengthMeter(inputId, barId, hintId) {
    const input = document.getElementById(inputId);
    const bar = document.getElementById(barId);
    const hint = document.getElementById(hintId);
    if (!input || !bar) return;

    const render = () => {
      const level = strengthLevel(input.value);
      if (level === 0) bar.removeAttribute("data-level");
      else bar.setAttribute("data-level", String(level));
      if (hint) {
        hint.textContent = level === 0
          ? "Độ mạnh: chưa nhập. Mật khẩu cần tối thiểu 8 ký tự và có ít nhất 1 chữ số."
          : `Độ mạnh: ${STRENGTH_LABELS[level]}. Mật khẩu cần tối thiểu 8 ký tự và có ít nhất 1 chữ số.`;
      }
    };

    input.addEventListener("input", render);
    render();
  }

  // ---------- Đã có phiên → về trang vai trò ----------
  async function redirectIfLoggedIn() {
    if (!window.LMSApi || !window.LMS) return false;
    let session = null;
    try {
      session = await LMSApi.currentSession();
    } catch (err) {
      show("error");
      const retry = document.querySelector("#state-error [data-retry]");
      retry?.addEventListener("click", () => location.reload());
      throw err;
    }
    if (session) {
      show("loading");
      LMS.toast(`Bạn đang đăng nhập với tên ${session.name}. Đang chuyển tới trang cá nhân…`, "success");
      location.href = session.home;
      return true;
    }
    return false;
  }

  // ---------- Trang đăng nhập ----------
  function initLogin() {
    const form = document.getElementById("login-form");
    const identifier = document.getElementById("login-identifier");
    const password = document.getElementById("login-password");
    const remember = document.getElementById("login-remember");
    const submit = document.getElementById("login-submit");
    if (!form || !identifier || !password) return;

    const saved = localStorage.getItem(REMEMBER_KEY);
    if (saved) {
      identifier.value = saved;
      if (remember) remember.checked = true;
    }

    wirePasswordToggle("login-pw-toggle", "login-password");

    const rulesFor = (input) => {
      if (input === identifier)
        return { required: true, requiredMessage: "Vui lòng nhập email hoặc tên đăng nhập." };
      return { required: true, requiredMessage: "Vui lòng nhập mật khẩu." };
    };

    [identifier, password].forEach((input) => {
      input.addEventListener("blur", () => validateField(input, rulesFor(input)));
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") validateField(input, rulesFor(input));
      });
    });

    document.getElementById("forgot-link")?.addEventListener("click", (event) => {
      event.preventDefault();
      LMS.toast("Bản demo chưa có đặt lại mật khẩu. Hãy liên hệ giáo viên hoặc quản trị viên.", "info");
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      setAlert("login-alert", "login-alert-text", "");
      clearErrors(form);

      validateField(identifier, rulesFor(identifier));
      validateField(password, rulesFor(password));
      if (focusFirstInvalid([identifier, password])) return;

      setBusy(submit, "Đang đăng nhập…");
      try {
        const session = await LMSApi.login(identifier.value, password.value);
        if (remember && remember.checked) localStorage.setItem(REMEMBER_KEY, identifier.value.trim());
        else localStorage.removeItem(REMEMBER_KEY);
        LMS.toast(`Xin chào ${session.name}! Đăng nhập thành công.`, "success");
        location.href = session.home;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Có lỗi xảy ra, thử lại sau.";
        setAlert("login-alert", "login-alert-text", message);
        // Gán lỗi cho đúng trường theo thông báo trả về từ API.
        if (/mật khẩu/i.test(message)) setFieldError(password, "Mật khẩu không đúng. Kiểm tra lại Caps Lock.");
        else if (/tài khoản/i.test(message)) setFieldError(identifier, "Không tìm thấy tài khoản này.");
        focusFirstInvalid([identifier, password]);
        setIdle(submit);
      }
    });
  }

  // ---------- Trang đăng ký ----------
  function initRegister() {
    const form = document.getElementById("register-form");
    const name = document.getElementById("reg-name");
    const email = document.getElementById("reg-email");
    const grade = document.getElementById("reg-grade");
    const password = document.getElementById("reg-password");
    const confirm = document.getElementById("reg-password2");
    const terms = document.getElementById("reg-terms");
    const submit = document.getElementById("register-submit");
    if (!form || !name || !email || !grade || !password || !confirm || !terms) return;

    wirePasswordToggle("reg-pw-toggle", "reg-password");
    wireStrengthMeter("reg-password", "reg-pw-bar", "reg-password-hint");

    const rulesFor = (input) => {
      switch (input) {
        case name:
          return { required: true, requiredMessage: "Vui lòng nhập họ và tên." };
        case email:
          return { required: true, requiredMessage: "Vui lòng nhập email.", email: true };
        case grade:
          return { required: true, requiredMessage: "Vui lòng chọn lớp (10, 11 hoặc 12)." };
        case password:
          return {
            required: true,
            requiredMessage: "Vui lòng nhập mật khẩu.",
            minLength: 8,
            minLengthMessage: "Mật khẩu phải có ít nhất 8 ký tự.",
            needDigit: true,
            needDigitMessage: "Mật khẩu phải có ít nhất 1 chữ số.",
          };
        case confirm:
          return { mustMatch: "reg-password", matchMessage: "Mật khẩu nhập lại không khớp." };
        case terms:
          return {
            required: true,
            requiredMessage: "Bạn cần đồng ý điều khoản sử dụng để đăng ký.",
          };
        default:
          return {};
      }
    };

    const fields = [name, email, grade, password, confirm, terms];

    fields.forEach((input) => {
      const event = input.tagName === "SELECT" || input.type === "checkbox" ? "change" : "blur";
      input.addEventListener(event, () => validateField(input, rulesFor(input)));
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") validateField(input, rulesFor(input));
        // Khi sửa mật khẩu, kiểm tra lại ô nhập lại nếu người dùng đã điền.
        if (input === password && confirm.value) validateField(confirm, rulesFor(confirm));
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      setAlert("register-alert", "register-alert-text", "");
      clearErrors(form);

      fields.forEach((input) => validateField(input, rulesFor(input)));
      if (focusFirstInvalid(fields)) return;

      setBusy(submit, "Đang tạo tài khoản…");
      try {
        await LMSApi.register({
          name: name.value,
          email: email.value,
          password: password.value,
          role: "student",
          grade: grade.value,
        });
        submit.textContent = "Đang đăng nhập…";
        const session = await LMSApi.login(email.value, password.value);
        LMS.toast(`Đăng ký thành công! Chào ${session.name}, bạn đang vào trang học sinh.`, "success");
        location.href = session.home;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Có lỗi xảy ra, thử lại sau.";
        setAlert("register-alert", "register-alert-text", message);
        if (/email/i.test(message)) setFieldError(email, message);
        focusFirstInvalid(fields);
        setIdle(submit);
      }
    });
  }

  // ---------- Khởi động theo trang ----------
  document.addEventListener("DOMContentLoaded", async () => {
    if (page !== "login" && page !== "register") return;
    show("loading");
    try {
      const redirected = await redirectIfLoggedIn();
      if (redirected) return;
      show("success");
      if (page === "login") initLogin();
      else initRegister();
    } catch (err) {
      // redirectIfLoggedIn đã bật state-error và gắn nút Thử lại.
      show("error");
    }
  });
})();

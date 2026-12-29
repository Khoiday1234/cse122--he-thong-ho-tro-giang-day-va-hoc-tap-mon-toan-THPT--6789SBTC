# Quy ước code trang trong `pages/`

Mọi trang dùng chung design system ở `css/` và tầng dữ liệu giả lập ở `js/api.js`.
**Không viết CSS inline, không thêm class mới tuỳ tiện** — nếu thiếu class, ghi chú lại để leader bổ sung vào `css/style.css`.

## 1. Phần head và shell (copy nguyên mẫu từ `index.html`)

```html
<!DOCTYPE html>
<html lang="vi" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Mô tả ngắn đúng nội dung trang." />
  <title>Tên trang — EduMath LMS</title>
  <link rel="stylesheet" href="../css/reset.css" />
  <link rel="stylesheet" href="../css/style.css" />
  <link rel="stylesheet" href="../css/responsive.css" />
  <script src="../js/api.js" defer></script>
  <script src="../js/main.js" defer></script>
  <script src="../js/ten-module.js" defer></script>
</head>
<body data-page="ten-trang">
  <a class="skip-link" href="#main">Bỏ qua tới nội dung chính</a>
  <header class="site-header">...</header>
  <main id="main" class="container">...</main>
  <footer class="site-footer">...</footer>
  <div class="toast-stack" role="status" aria-live="polite"></div>
</body>
</html>
```

- Đường dẫn từ `pages/` luôn bắt đầu bằng `../`.
- Trong nav, giữ nguyên `id="nav-auth"` (chỗ trống cho nút Đăng nhập / chip người dùng) và thuộc tính `data-role="student,teacher,admin"` trên những link chỉ hiện theo vai trò. `js/main.js` tự đánh dấu link đang xem bằng class `is-active`.
- Nút Đăng xuất dùng `data-logout`, không cần viết JS.
- Ba trang của học sinh (`dashboard.html`, `lessons.html`, `quiz.html`) dùng chung **khung cổng** lấy từ `portal.html`: `.topbar` → `header.site-header` (brand, `.header-search`, `.header-promo`, `.header-actions`) → `.grade-nav` chứa `#primary-nav` → trong `main` là `.service-band` + `.catalog--wide`. Khi sửa khung, sửa ở `portal.html` rồi đồng bộ sang ba trang này; đừng thêm class mới ngoài bảng ở mục 4. Ô `.header-search` có danh sách gợi ý bài học do `js/search-suggest.js` dựng (class `.search-suggest`), đọc từ `LMSApi.list("lessons")`.
- `lesson-detail.html` là **màn hình học rút gọn**, không theo khung cổng: bỏ `.topbar`, `.grade-nav`, `.header-search`, `.header-promo`, `.service-band`, `.catalog` và cả `js/search-suggest.js`. Header chỉ còn brand + `#nav-auth` + `#theme-toggle`; sau đó là `.breadcrumb`, `.page-head` (có nút `← Danh sách bài học`), bốn khối `state-*` và các tab nội dung. `js/main.js` tự bỏ qua `#nav-toggle` / `#primary-nav` khi hai node này không có trên trang.

## 2. Bốn trạng thái bắt buộc có trên mỗi trang dữ liệu

```html
<div id="state-loading">
  <div class="skeleton skeleton--card"></div>
  <div class="skeleton skeleton--line"></div>
</div>

<div id="state-error" class="alert alert--error" hidden>
  <span aria-hidden="true">⚠️</span>
  <p>Không tải được dữ liệu. Kiểm tra lại server hoặc bấm thử lại.</p>
</div>

<div id="state-empty" class="empty-state" hidden>
  <p class="empty-state__icon" aria-hidden="true">📭</p>
  <h3>Chưa có dữ liệu</h3>
  <p>Đổi từ khoá hoặc bỏ bớt bộ lọc.</p>
</div>

<div id="state-success" hidden><!-- nội dung chính --></div>
```

Quy tắc: bật/ẩn bằng `node.hidden = true/false`, không xoá node.

Trang có thêm khối riêng theo vai trò thì dùng bộ id riêng, không trùng `state-*`: `role-panel`, `role-loading`, `role-error`, `role-empty`, `role-success`. Nội dung do `js/portal.js` dựng bằng `LMS.el`; khi chưa đăng nhập thì `role-panel` ẩn hẳn.

## 3. Tầng dữ liệu — API có sẵn trong `js/api.js`

| Hàm | Kết quả |
| --- | --- |
| `LMSApi.list(resource, filter)` | mảng; `resource` ∈ `users`, `lessons`, `quizzes`, `attempts`, `progress`, `announcements`. `filter` dạng `{ grade: 11 }` hoặc `{ q: "parabol" }` để tìm kiếm tự do |
| `LMSApi.find(resource, id)` | một bản ghi hoặc `null` |
| `LMSApi.create(resource, payload, prefix)` | bản ghi mới. Với `resource === "lessons"`, nếu `payload` thiếu `ownerId` thì api.js tự stamp `ownerId`/`ownerName` từ phiên đang đăng nhập |
| `LMSApi.update(resource, id, patch)` | bản ghi đã sửa |
| `LMSApi.remove(resource, id)` | `true`/`false` |
| `LMSApi.login(dangNhapHoacEmail, matKhau)` | session `{ id, name, email, role, grade, home }` hoặc ném `Error` có `message` tiếng Việt |
| `LMSApi.register({ name, email, password, role, grade })` | user mới (không kèm password) |
| `LMSApi.currentSession()` | session hoặc `null` |
| `LMSApi.submitAttempt({ quizId, answers, durationUsed })` | `{ score, total, percent, detail }` |
| `LMSApi.explainStep("x^2-5x+6=0")` | `{ status: "result" \| "need-input" \| "rejected", steps, explanation, message }` |
| `LMSApi.resetDemoData()` | reset localStorage về `data/db.json` |
| `LMSApi.exportDb()` | chuỗi JSON đã thụt lề 2 space của toàn bộ DB hiện hành (có `meta.exportedAt`) — dùng cho nút `#export-db` |

Helper trong `js/main.js`: `LMS.el(tag, props, children)` tạo DOM an toàn (dùng `text:` thay vì `innerHTML`), `LMS.fmtDate(iso)`, `LMS.toast(message, "success"|"error")`.

**Không dùng `innerHTML` với dữ liệu lấy từ DB** — dùng `LMS.el` hay gán `textContent` để tránh XSS.

**Quy ước quyền sở hữu bài học.** Mỗi bản ghi trong `lessons` có `ownerId` (id user) và `ownerName` (để hiển thị, không cần join bảng `users`). Bài do ai tạo người đó sửa/xoá; các giáo viên khác chỉ xem. Trang `teacher.html` dùng select `#owner-filter` với ba giá trị `mine` (mặc định) / `all` / `others`, in số liệu ra `#lessons-count` và `#lessons-author-hint`; hộp thoại thêm/sửa ghi rõ tài khoản sở hữu vào `#f-owner-note`. Trang `lessons.html` và `lesson-detail.html` chỉ hiển thị `ownerName` như thông tin tác giả, không lọc theo owner.

## 4. Class có sẵn (không tự chế thêm)

| Nhóm | Class |
| --- | --- |
| Bố cục | `.container`, `.container--narrow`, `.page`, `.page-head`, `.section`, `.section--alt`, `.grid`, `.grid--2/3/4`, `.stack`, `.stack--tight`, `.row`, `.split`, `.breadcrumb` |
| Nút | `.btn`, `.btn--primary`, `.btn--ghost`, `.btn--danger`, `.btn--sm`, `.btn--block`, `.icon-btn` |
| Card | `.card`, `.card--static`, `.card--role`, `.card__icon`, `.card__title`, `.card__text`, `.card__link`, `.card__meta` |
| Label | `.badge`, `.badge--accent`, `.badge--success`, `.badge--danger`, `.avatar`, `.user-chip` |
| Form | `.form`, `.field`, `.field__label`, `.field__hint`, `.field__error`, `.field--check`, `.input`, `.select`, `.textarea`, `.form__foot`, `.auth-card`, `.auth-aside`, `.auth-split`, `.demo-account`, `.pw-strength`, `.pw-strength__bar` |
| Lọc | `.toolbar`, `.chips`, `.chip` (`aria-pressed="true"` khi chọn), `.toolbar__result` |
| Tabs | `.tabs`, `.tab` (`aria-selected`), `.tabpanel`, `.prose`, `.formula` |
| Trực quan | `.flipcard`, `.flipcard__face`, `.flipcard__front`, `.flipcard__back`, `.flipcard__nav`, `.graph`, `.graph__canvas-wrap`, `.graph__controls`, `.graph__legend`, `.steps`, `.step`, `.step__no`, `.step__body`, `.is-current`, `.is-done` |
| Quiz | `.quiz`, `.quiz__bar`, `.timer` (+ `.is-warning`, `.is-danger`), `.question`, `.question__title`, `.question__no`, `.options`, `.option` (+ `.is-correct`, `.is-wrong`), `.option__explain`, `.quiz__result`, `.score`, `.progress`, `.progress__bar` (`data-tone="success|danger"`) |
| Bảng | `.table-wrap`, `.table`, `.table__actions` |
| Soạn bài | `.editor-list`, `.editor-row`, `.editor-row__head`, `.editor-row__index`, `.editor-group`, `.editor-group__head`, `.editor-actions`, `.editor-actions__note` |
| Phân trang | `.pagination`, `.page-btn` |
| Portal (kiểu trang giáo dục) | `.topbar` (+ `__inner`, `__list`, `__support`), `.header-search` (+ `__input`) + danh sách gợi ý `.search-suggest` (+ `__item`, `__title`, `__meta`, `__all`, `__empty`, `.is-active`), `.header-utils` / `.header-util` (+ `__icon`), `.header-promo` (+ `__icon`, `__title`), `.mobile-search`, `.grade-nav` (+ `__inner`, `__nav`, `__list`, `__item`, `__item--home`, `__link`, `__caret`), `.mega-menu` (+ `__col`, `__title`, `__list`), `.layout` / `.layout--wide` (+ `__left`, `__main`, `__right`), `.aside-box` (+ `__head`, `__body`, `__list`), `.catalog` (+ `__group`, `__toggle`, `__panel`, `__panel--rich`, `__note`) và bản chiếm nguyên hàng `.catalog--wide` + `.catalog__badge` (`--a/--b/--c/--d`), `.service-band`, `.service-strip`, `.service-item` (+ `__icon`, `__badge`), `.section-head--start`, `.intro-link`, `.lesson-list`, `.lesson-row` (+ `__thumb`, `__body`, `__title`, `__excerpt`, `__meta`), `.rank-list` (+ `__item`, `__no`), `.ad-slot`, `.tag-cloud`, `.tag-pill`, `.promo-vip` (+ `__title`, `__price`, `__list`) — xem bản mẫu ở `portal.html` |
| Bài viết chi tiết | `.article` (+ `__title`, `__meta`, `__foot`), `.toc` (+ `__list`), `.pager` (+ `__link`, `__label`, `--next`), `.comments`, `.comment` (+ `__head`, `__author`, `__date`), `.related`, `.related__grid` |
| Phủ | `.modal`, `.modal__dialog`, `.modal__head`, `.modal__foot`, `.toast-stack`, `.toast`, `.toast--success`, `.toast--error` |
| Trạng thái | `.alert`, `.alert--success/--warning/--error`, `.empty-state`, `.empty-state__icon`, `.skeleton`, `.skeleton--line`, `.skeleton--card`, `.visually-hidden` |

## 5. Bài tập mẫu để test nhanh

Tài khoản demo: `student@edumath.vn` / `teacher@edumath.vn` / `admin@edumath.vn`, mật khẩu `123456`.
Bài học: `l01`→`l06` (l06 đang `draft`). Quiz: `q01`, `q02`, `q03`.

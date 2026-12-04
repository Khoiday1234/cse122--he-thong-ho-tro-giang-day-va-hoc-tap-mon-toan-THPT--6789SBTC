# EduMath LMS

Đồ án học phần **CSE122** — hệ thống quản lý học tập (LMS) môn Toán phổ thông, hỗ trợ ba vai trò: học sinh, giáo viên, quản trị.

Chỉ dùng **HTML5 + CSS3 + JavaScript thuần (ES6+)**, không framework, build không cần bước trung gian.

---

## Chạy dự án

Cách 1 — mở trực tiếp:

```
Mở index.html bằng trình duyệt
```

Cách 2 — dùng Live Server (khuyên dùng, VS Code):

```
Install extension "Live Server" → chuột phải index.html → Open with Live Server
```

Cách 3 — dùng Node:

```bash
npx serve .
```

Cách 4 — bản một file để xem nhanh (double-click là chạy, không cần thư mục `css/`, `js/`):

```
Mở demo.html
```

`demo.html` được tổng hợp cơ học từ `index.html` + `css/style.css` + `css/responsive.css` + `js/main.js`. **Bản chuẩn để nộp và review vẫn là `index.html` cùng các file `.css`/`.js` tách riêng** (đề bài Mốc 2 yêu cầu không viết CSS inline). Khi sửa giao diện, sửa ở file nguồn rồi tạo lại `demo.html`, không sửa ngược trong `demo.html`.

```bash
awk -f scripts/bundle-demo.awk index.html > demo.html
```

---

## Cấu trúc thư mục

```
.
├── index.html              # Trang chủ — đã code
├── demo.html               # Bản gộp 1 file, sinh tự động, không sửa tay
├── assets/                 # Ảnh, font
├── css/
│   ├── reset.css           # (trống) reset tách riêng nếu cần
│   ├── style.css           # Design tokens + layout + components
│   └── responsive.css      # Media queries (1024 / 860 / 640 / 420)
├── js/
│   ├── main.js             # Menu responsive, dark mode
│   ├── auth.js             # (trống) validate form login/register — Mốc 3
│   ├── lessons.js          # (trống) danh sách + chi tiết bài học — Mốc 3
│   └── quiz.js             # (trống) chấm điểm, hẹn giờ — Mốc 3
├── pages/                  # login, register, lessons, lesson-detail, quiz — file trống, cần code ở Mốc 2
├── scripts/
│   └── bundle-demo.awk     # Script gộp demo.html
├── docs/
│   ├── report.md           # (trống) báo cáo đồ án
│   └── ai-usage-report.md  # Khung báo cáo sử dụng AI — Mốc 4
└── db.json                 # (Mốc 3) dữ liệu giả lập cho JSON Server
```

File ghi `(trống)` là placeholder đã tạo trong commit `feat: tạo cấu trúc thư mục dự án HTML/CSS/JS` trên `main`, chưa có nội dung.

Quy ước: **tên file và thư mục bằng tiếng Anh**, **nội dung hiển thị bằng tiếng Việt**, **không viết CSS inline** — mọi style nằm trong `css/`.

---

## Design system

Toàn bộ màu sắc, khoảng cách, bo góc, đổ bóng định nghĩa bằng CSS custom properties trong [`css/style.css`](css/style.css). Dark mode chỉ ghi đè biến màu qua `[data-theme="dark"]`, không viết lại rule riêng.

| Token | Dùng cho |
| --- | --- |
| `--color-primary` | nút chính, liên kết, tiêu đề nhấn |
| `--color-surface` / `--color-surface-muted` | nền card / nền phụ |
| `--color-success` `--color-warning` `--color-danger` | trạng thái báo cáo |
| `--space-1` … `--space-8` | padding, margin, gap |
| `--radius-sm/md/lg/full` | bo góc |

Các lớp trạng thái dùng chung cho mọi trang trong `pages/`: `.alert--success`, `.alert--warning`, `.alert--error`, `.empty-state`, `.skeleton` — xem mục "UI states" cuối `css/style.css`.

---

## Quy trình Git

1. **Không code trực tiếp trên `main` hoặc `dev`.** Tạo nhánh feature từ `dev`:
   ```bash
   git checkout dev
   git pull origin dev
   git checkout -b feature/ten-nhanh
   ```
2. Commit thường xuyên theo Conventional Commits:
   | Prefix | Khi nào | Ví dụ |
   | --- | --- | --- |
   | `feat:` | thêm tính năng mới | `feat: thêm menu responsive` |
   | `fix:` | sửa lỗi | `fix: sửa lỗi nút đăng nhập` |
   | `style:` | thay đổi giao diện | `style: đổi màu header` |
   | `docs:` | tài liệu | `docs: thêm hướng dẫn cài đặt` |
   | `chore:` | cấu trúc, cấu hình | `chore: khởi tạo cấu trúc thư mục` |

   ❌ Không dùng: `update`, `done`, `fix code`, `abc`.
3. Đặt tên nhánh rõ nghĩa: `feature/trang-chu`, `feature/dang-nhap`, `feature/bai-hoc`, `feature/quiz`, `fix/loi-menu`.
4. Push và mở Pull Request vào `dev`:
   ```bash
   git push origin feature/ten-nhanh
   ```
5. Thành viên khác review → merge → xóa nhánh feature.

---

## Phân công

| Thành viên | Nhiệm vụ | Nhánh |
| --- | --- | --- |
| **Khoiday1234** (leader) | Trang chủ, menu responsive, dark mode, merge PR, báo cáo | `feature/trang-chu` |
| **Tronhuyg** | `pages/login.html`, `pages/register.html`, form validation JS, video OBS | `feature/dang-nhap` |

---

## Tiến độ mốc

- [x] **Mốc 2** — HTML/CSS chuẩn ngữ nghĩa, responsive, design system — *deadline 20/12/2026*
  - [x] Cấu trúc thư mục + design tokens
  - [x] `index.html` (header/nav/hero/features/roles/CTA/footer)
  - [x] `css/style.css` + `css/responsive.css`
  - [x] Menu responsive + dark mode
  - [ ] `pages/login.html`, `pages/register.html` — Tronhuyg
  - [ ] `pages/lessons.html`, `pages/lesson-detail.html`, `pages/quiz.html`
  - [ ] Test responsive trên thiết bị thật
- [ ] **Mốc 3** — JavaScript, mock API, trực quan hóa — *deadline 03/01/2027*
- [ ] **Mốc 4** — video OBS, báo cáo AI, deploy demo — *deadline 15/01/2027*

---

## Screenshots

_(Bổ sung ở Mốc 4 — chụp trang chủ và các trang trong `pages/` trên desktop 1440px và mobile 390px.)_

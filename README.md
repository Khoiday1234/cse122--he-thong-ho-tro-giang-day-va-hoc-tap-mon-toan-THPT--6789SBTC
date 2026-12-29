# EduMath LMS

Đồ án học phần **CSE122** — hệ thống quản lý học tập môn Toán phổ thông (lớp 10, 11, 12) hỗ trợ ba vai trò: **học sinh**, **giáo viên**, **quản trị**.

Chỉ dùng **HTML5 + CSS3 + JavaScript thuần (ES6+)**, không framework, không bước build. Dữ liệu giả lập lấy từ `data/db.json` rồi lưu vào `localStorage`.

---

## Demo công khai

<https://khoiday1234.github.io/cse122--he-thong-ho-tro-giang-day-va-hoc-tap-mon-toan-THPT--6789SBTC/>

Mở link là dùng được ngay, không cần cài gì — đăng nhập bằng tài khoản demo bên dưới. Trang chạy trên GitHub Pages (giao thức `https`) nên `fetch("data/db.json")` hoạt động bình thường.

| Trang | Đường dẫn |
| --- | --- |
| Trang chủ | `…/cse122--…-6789SBTC/` |
| Danh sách bài học | `…/pages/lessons.html` |
| Chi tiết bài học | `…/pages/lesson-detail.html?id=l01` |
| Trắc nghiệm | `…/pages/quiz.html` |
| Tiến độ học sinh | `…/pages/dashboard.html` |
| Bảng giảng dạy | `…/pages/teacher.html` |
| Soạn bài | `…/pages/lesson-editor.html` |
| Quản trị | `…/pages/admin.html` |
| Đăng nhập / đăng ký | `…/pages/login.html`, `…/pages/register.html` |
| Trang cổng kiểu portal | `…/portal.html` |
| Bản một file | `…/demo.html` |

> Nguồn Pages nên trỏ về `feature/code-chung` (hoặc `main` sau khi merge PR vào `dev` và `main` trong **Settings → Pages**) để demo luôn gắn với bản mới nhất.

---

## Chạy dự án

Cách 1 — **Live Server (khuyến nghị, cần thiết cho các trang có dữ liệu)**:

```
VS Code → cài extension "Live Server" → chuột phải index.html → Open with Live Server
```

Cách 2 — Node:

```bash
npx serve .
```

Cách 3 — JSON Server cho mock API thật sự (mốc 3 yêu cầu):

```bash
npm install -g json-server
json-server --watch data/db.json --port 3000
```

Cách 4 — bản một file không cần thư mục: mở `demo.html` bằng double-click. Xem mục "Bản gộp một file" bên dưới.

> Các trang `pages/lessons.html`, `lesson-detail.html`, `quiz.html`, `dashboard.html`, `teacher.html`, `admin.html` gọi `fetch("data/db.json")`. Trình duyệt chặn `fetch` trên giao thức `file://`, nên **phải chạy qua Live Server / npx serve**, nếu mở trực tiếp trang sẽ hiện khối "Không tải được dữ liệu".

### Tài khoản demo

| Vai trò | Email / tên đăng nhập | Mật khẩu | Về sau |
| --- | --- | --- | --- |
| Học sinh | `student@edumath.vn` (`student`) | `123456` | `pages/dashboard.html` |
| Giáo viên | `teacher@edumath.vn` (`teacher`) | `123456` | `pages/teacher.html` |
| Quản trị | `admin@edumath.vn` (`admin`) | `123456` | `pages/admin.html` |

Dữ liệu mẫu gồm 6 bài học (`l01`–`l06`, trong đó `l06` ở trạng thái bản nháp), 3 đề quiz (`q01`–`q03`), 6 người dùng, 3 lượt làm bài. Mỗi bài học có `ownerId` + `ownerName` để gắn với tài khoản giáo viên đã tạo ra nó (`l01`, `l02`, `l06` → cô Lê Thị Hương; `l03`–`l05` → cô Võ Gia Hân). Nút **"Khôi phục dữ liệu mẫu"** ở trang quản trị xoá `localStorage` và nạp lại `data/db.json`.

### Đưa nội dung giáo viên thêm vào mã nguồn

Mọi thao tác CRUD chỉ ghi vào `localStorage` của trình duyệt đang dùng. Để bài do giáo viên tạo xuất hiện với mọi máy (và trên bản deploy):

1. Đăng nhập giáo viên → tạo/sửa bài như bình thường.
2. Bấm **"Xuất dữ liệu ra file JSON"** ở trang `pages/teacher.html` hoặc `pages/admin.html` → tải về file `db.json`.
3. Thay nội dung file đó cho `data/db.json` trong repo.
4. Kiểm tra `data/db.json` mở được bằng JSON (`node -e "require('./data/db.json')"`), rồi commit `feat:`.

Bước 2–4 chỉ là cầu nối cho tới khi có backend thật; mật khẩu trong file vẫn là văn bản rõ vì đây là dữ liệu demo.

---

## Cấu trúc thư mục

```
.
├── index.html                  # Trang chủ
├── portal.html                 # Bản trang chủ layout kiểu portal giáo dục (3 cột)
├── demo.html                   # Bản gộp một file, sinh tự động
├── assets/                     # Ảnh, font
├── css/
│   ├── reset.css               # Chuẩn hoá hành vi mặc định của trình duyệt
│   ├── style.css               # Design tokens + layout + components
│   └── responsive.css          # Media queries (1024 / 860 / 640 / 420)
├── js/
│   ├── api.js                  # Tầng mock API: fetch db.json + localStorage + phiên đăng nhập
│   ├── main.js                 # Shell: theme, menu responsive, nav theo vai trò, toast
│   ├── auth.js                 # Validation form đăng nhập / đăng ký
│   ├── lessons.js              # Danh sách bài học: tìm kiếm, lọc, phân trang
│   ├── lesson-detail.js        # Tabs, flashcard, vẽ đồ thị Canvas, mô phỏng từng bước
│   ├── quiz.js                 # Đề quiz, hẹn giờ, chấm điểm, lưu lượt làm
│   ├── dashboard.js            # Ba bảng điều khiển học sinh / giáo viên / quản trị
│   ├── lesson-editor.js        # Trang soạn bài của giáo viên (lý thuyết, ví dụ, bài tập, flashcard, đồ thị)
│   ├── portal.js               # Khối trang chủ đổi nội dung theo vai trò đang đăng nhập
│   └── search-suggest.js       # Gợi ý bài học khi gõ vào ô tìm kiếm ở header
├── pages/
│   ├── login.html   register.html
│   ├── lessons.html  lesson-detail.html  quiz.html
│   ├── dashboard.html  teacher.html  admin.html
│   └── lesson-editor.html
├── data/db.json                # Dữ liệu giả lập (nguồn cho JSON Server và fetch)
├── scripts/bundle-demo.awk      # Script gộp demo.html
└── docs/
    ├── report.md               # Báo cáo đồ án
    └── ai-usage-report.md      # Báo cáo sử dụng AI (mốc 4)
```

Quy ước: **tên file và thư mục bằng tiếng Anh**, **nội dung hiển thị bằng tiếng Việt**, **không viết CSS inline** — mọi style nằm trong `css/`. Chi tiết cho từng trang ở [`pages/README.md`](pages/README.md).

---

## Bản gộp một file (`demo.html`)

`demo.html` chứa toàn bộ CSS và JS của **trang chủ** trong một file, double-click là chạy. Nó được sinh cơ học:

```bash
awk -f scripts/bundle-demo.awk index.html > demo.html
```

- Nguồn chuẩn vẫn là `index.html` + `css/` + `js/` (đề bài yêu cầu file `.css` riêng). **Không sửa tay `demo.html`.**
- Chỉ trang chủ mới gộp được một file, vì các trang khác cần `fetch("data/db.json")`.

---

## Design system

Toàn bộ màu, khoảng cách, bo góc, đổ bóng là CSS custom properties trong [`css/style.css`](css/style.css). Dark mode chỉ ghi đè biến màu qua `[data-theme="dark"]`, không viết lại rule riêng.

| Token | Dùng cho |
| --- | --- |
| `--color-primary` | nút chính, liên kết, đồ thị |
| `--color-surface` / `--color-surface-muted` | nền card / nền phụ |
| `--color-success` `--color-warning` `--color-danger` | trạng thái, điểm, lỗi |
| `--space-1` … `--space-8` | padding, margin, gap |
| `--radius-sm/md/lg/full` | bo góc |
| `--header-height` | sticky header, offset cho quiz bar và menu mobile |

Lớp trạng thái dùng chung: `.skeleton` (đang tải), `.empty-state` (rỗng), `.alert--success` / `.alert--warning` / `.alert--error` (thành công, cảnh báo, lỗi). Mỗi trang dữ liệu đều có đủ 4 khối `#state-loading`, `#state-error`, `#state-empty`, `#state-success`.

---

## Màn hình và chức năng

| # | Màn hình | Chức năng chính |
| --- | --- | --- |
| 1 | `index.html` | Hero, tính năng nổi bật, ba vai trò, menu responsive, dark mode |
| 2 | `pages/login.html` | Đăng nhập theo email/tài khoản, show/hide mật khẩu, thông báo lỗi tiếng Việt |
| 3 | `pages/register.html` | Validation từng trường, thanh đo độ mạnh mật khẩu, chọn lớp, tự đăng ký + đăng nhập |
| 4 | `pages/lessons.html` | Tìm kiếm debounce, lọc theo lớp và chủ đề, card bài học, phân trang |
| 5 | `pages/lesson-detail.html` | Màn hình học rút gọn (không có topbar/dải menu/danh mục): 5 tab — lý thuyết, ví dụ, bài tập, flashcard lật, đồ thị Canvas + mô phỏng từng bước |
| 6 | `pages/quiz.html` | Chọn đề, hẹn giờ đếm ngược, chấm và tô màu đáp án, giải thích, lưu lượt làm |
| 7 | `pages/dashboard.html` | KPI học sinh, bài học theo lớp, bảng kết quả quiz |
| 8 | `pages/teacher.html` | CRUD bài học qua modal, bài mới tự gắn vào tài khoản đang đăng nhập, lọc *Bài của tôi / Tất cả / Bài của đồng nghiệp*, bảng lượt làm bài |
| 9 | `pages/admin.html` | Bảng người dùng, đổi vai trò, khoá/mở khoá, thống kê, khôi phục dữ liệu mẫu, xuất `db.json` |
| 10 | `pages/lesson-editor.html` | Giáo viên soạn nội dung bài học: lý thuyết, ví dụ, bài tập, flashcard, các bước mô phỏng, hệ số đồ thị; tự lưu nháp, sửa lại bài đã đăng |

Trực quan hoá môn học: **đồ thị hàm số bằng Canvas** (bậc hai, sin, bậc nhất, bậc ba — kéo slider đổi hệ số, vẽ lại theo dark mode), **flashcard công thức** lật được, **mô phỏng từng bước** giải phương trình bậc hai, **mini-quiz** có giải thích từng câu.

Module AI mở rộng: `LMSApi.explainStep()` nhận biểu thức → kiểm tra đầu vào → tách các bước giải → sinh lời giải và giải thích, người dùng chấp nhận hoặc nhập lại.

---

## Quy trình Git

1. **Không code trực tiếp trên `main` hoặc `dev`.** Tạo nhánh feature từ `dev`:
   ```bash
   git checkout dev
   git pull origin dev
   git checkout -b feature/ten-nhanh
   ```
2. Commit theo Conventional Commits:

   | Prefix | Khi nào | Ví dụ |
   | --- | --- | --- |
   | `feat:` | thêm tính năng mới | `feat: thêm menu responsive` |
   | `fix:` | sửa lỗi | `fix: sửa lỗi nút đăng nhập` |
   | `style:` | thay đổi giao diện | `style: đổi màu header` |
   | `docs:` | tài liệu | `docs: thêm hướng dẫn cài đặt` |

   ❌ Không dùng: `update`, `done`, `fix code`, `abc`.
3. Đặt tên nhánh rõ nghĩa theo 4 nhánh `feature/` của nhóm:
   - `feature/code-chung`: code nền tảng dùng chung (`css/`, `js/api.js`, `js/main.js`, `data/db.json`, khung cổng `portal.html`)
   - `feature/khoiday1234`: phần riêng của **Khoiday1234**
   - `feature/tronhuyg`: phần riêng của **Tronhuyg**
   - `feature/congan2512`: phần riêng của **CongAn2512**
4. Push rồi mở Pull Request vào `dev`:
   ```bash
   git push origin feature/ten-nhanh
   ```
5. Thành viên khác review → merge → xóa nhánh feature.

Nhánh code chung hiện tại: `feature/code-chung` (đã gộp toàn bộ code từ `feature/trang-chu` và `feature/giao-dien-portal`).

---

## Phân công

Phân công theo **3 đối tượng (vai trò)** của hệ thống kết hợp nhánh code chung:

| Thành viên / Phạm vi | Đối tượng | Nhiệm vụ chính | Nhánh |
| --- | --- | --- | --- |
| **Code chung** (cả nhóm) | Nền tảng chung | `index.html`, `portal.html`, `pages/login.html`, `pages/register.html`, design system (`css/`), `js/api.js`, `js/main.js`, `js/auth.js`, `js/search-suggest.js`, `data/db.json` | `feature/code-chung` |
| **Khoiday1234** (leader) | **Học sinh** (`student`) | `pages/lessons.html`, `pages/lesson-detail.html`, `pages/quiz.html`, `pages/dashboard.html`; `js/lessons.js`, `js/lesson-detail.js`, `js/quiz.js`, khối học sinh trong `js/dashboard.js` & `js/portal.js`; bình luận bài học (`comments`), merge PR, báo cáo | `feature/khoiday1234` |
| **CongAn2512** | **Giáo viên** (`teacher`) | `pages/teacher.html`, `pages/lesson-editor.html`, `js/lesson-editor.js`, khối giáo viên trong `js/dashboard.js` & `js/portal.js` (CRUD bài học, soạn bài chi tiết, lọc bài của tôi/đồng nghiệp, xuất `db.json`); test responsive 390px và chụp screenshots | `feature/congan2512` |
| **Tronhuyg** | **Quản trị** (`admin`) | `pages/admin.html`, khối quản trị trong `js/dashboard.js` & `js/portal.js` (quản lý người dùng, đổi vai trò, khoá/mở khoá, thống kê, khôi phục dữ liệu mẫu); quay video OBS | `feature/tronhuyg` |

Cả ba nhánh riêng (`feature/khoiday1234`, `feature/tronhuyg`, `feature/congan2512`) đều tách từ `feature/code-chung`. Khi có thay đổi dùng chung, cập nhật trên `feature/code-chung` rồi merge/rebase sang 3 nhánh riêng. Khi PR #1 được duyệt và merge lên `dev`, tạo nhánh mới từ `dev`.

---

## Checklist tiến độ

### Mốc 2 — deadline 20/12/2026
- [x] Cấu trúc thư mục + design tokens
- [x] Đủ 10/10 màn hình trong `index.html` + `pages/` (yêu cầu tối thiểu 70%)
- [x] `css/style.css` + `css/responsive.css` + `css/reset.css`, không CSS inline
- [x] Bốn trạng thái rỗng / đang tải / thành công / lỗi trên mọi trang dữ liệu
- [x] Menu responsive + dark mode
- [ ] Test responsive trên thiết bị thật (mobile 390px) — CongAn2512
- [x] PR giao diện: #1

### Mốc 3 — deadline 03/01/2027
- [x] Tầng JavaScript: `js/api.js`, `js/main.js`, `js/auth.js`, `js/lessons.js`, `js/lesson-detail.js`, `js/quiz.js`, `js/dashboard.js`
- [x] Mock data `data/db.json` + LocalStorage (tuỳ chọn JSON Server)
- [x] CRUD bài học (giáo viên), CRUD người dùng (quản trị), lưu tiến độ và lượt làm quiz
- [x] Tìm kiếm, lọc, phân trang
- [x] Trực quan hoá: đồ thị Canvas, flashcard, mô phỏng từng bước, mini-quiz
- [x] AI mở rộng: input → validation → processing → result → explanation → accept/edit → save
- [ ] Mọi thành viên có commit JavaScript
- [ ] `pages/lessons.html` + `pages/lesson-detail.html` theo layout portal, thêm khối bình luận dùng `LMSApi` (CongAn2512)
- [ ] Bảng `comments` trong `data/db.json` rồi xuất lại ra file (CongAn2512)

### Mốc 4 — deadline 15/01/2027
- [ ] Video OBS từng màn hình (`SV1-01-home.mp4`, …)
- [x] Khung `docs/ai-usage-report.md`
- [x] `README.md` hướng dẫn chạy + phân công
- [ ] Screenshots giao diện
- [ ] Merge `dev` → `main`
- [x] Deploy Demo — GitHub Pages: <https://khoiday1234.github.io/cse122--he-thong-ho-tro-giang-day-va-hoc-tap-mon-toan-THPT--6789SBTC/> (đồng bộ từ `feature/code-chung` / `main`)
- [ ] Cập nhật link GitHub, Figma, Demo trên LMS

---

## Screenshots

_(Bổ sung ở Mốc 4 — mỗi màn hình chụp ở desktop 1440px và mobile 390px, cả nền sáng và nền tối.)_

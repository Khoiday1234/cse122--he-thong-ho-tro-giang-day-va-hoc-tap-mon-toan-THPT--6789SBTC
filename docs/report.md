# Báo cáo đồ án — EduMath LMS

**Học phần:** CSE122 · **Nhóm:** Khoiday1234 (leader), Tronhuyg, CongAn2512
**Đề tài:** Hệ thống hỗ trợ giảng dạy và học tập môn Toán THPT
**GitHub:** https://github.com/Khoiday1234/cse122--he-thong-ho-tro-giang-day-va-hoc-tap-mon-toan-THPT--6789SBTC
**Demo:** <https://khoiday1234.github.io/cse122--he-thong-ho-tro-giang-day-va-hoc-tap-mon-toan-THPT--6789SBTC/> — GitHub Pages, nguồn đang là nhánh `feature/trang-chu`, chuyển sang `main` sau khi merge cuối kỳ

---

## 1. Bài toán và mục tiêu

Học sinh phổ thông học Toán phân tán giữa sách giáo khoa, video và app luyện quiz; giáo viên thiếu nơi giao bài và theo dõi kết quả. Nhóm xây một LMS gọn, chạy thuần phía client, đáp ứng ba vai trò:

- **Học sinh**: duyệt bài học theo lớp/chủ đề, học lý thuyết, xem ví dụ, làm bài tập, lật flashcard, xem đồ thị và lời giải từng bước, làm quiz có hẹn giờ.
- **Giáo viên**: tạo/sửa/xóa bài học, xem lượt làm bài của lớp.
- **Quản trị**: quản lý tài khoản, phân quyền, khóa/mở tài khoản, thống kê.

## 2. Quyết định kỹ thuật

| Quyết định | Lý do |
| --- | --- |
| HTML/CSS/JS thuần, không framework | Đề bài yêu cầu; dễ đọc khi bảo vệ đồ án, không phụ thuộc build |
| Design tokens bằng CSS custom properties | Dark mode chỉ cần ghi đè biến màu, không nhân đôi rule |
| Tách `reset.css` / `style.css` / `responsive.css` | Tách trách nhiệm: chuẩn trình duyệt, components, breakpoint |
| Mock API trong `js/api.js` đọc `data/db.json` rồi lưu `localStorage` | Có CRUD thật sự mà không cần backend; vẫn chuyển sang JSON Server/API thật được |
|Render bằng DOM API (`LMS.el`, `textContent`) | Tránh XSS khi dữ liệu có thể sửa qua trang giáo viên/quản trị |
| Độ trễ giả lập 260 ms trong API | Cho phép thấy rõ trạng thái "đang tải" khi demo |

## 3. Kiến trúc

```
data/db.json  ──fetch──▶  js/api.js  ──persist──▶  localStorage
                             ▲
   js/main.js (shell)        │  CRUD, phiên đăng nhập, chấm quiz, giải bước
        │ theme, menu,       │
        │ nav theo vai trò   │
        ▼                    │
pages/*.html  ◀────  js/auth.js · lessons.js · lesson-detail.js · quiz.js · dashboard.js
```

Mỗi trang chỉ chịu trách nhiệm render phần nội dung của mình; header/footer/nav/theme/menu do `js/main.js` quản lý nên toàn hệ thống thống nhất. Vai trò quyết định link nào hiện trên nav (`data-role`) và trang đích sau khi đăng nhập (`homeFor`).

## 4. Chức năng đã hoàn thành

**Giao diện (Mốc 2)** — 10/10 màn hình, HTML ngữ nghĩa (`header`, `nav`, `main`, `section`, `article`, `footer`), responsive 4 breakpoint, dark mode, đủ 4 trạng thái dữ liệu, không CSS inline.

**Tương tác & nghiệp vụ (Mốc 3)**
- Đăng ký/đăng nhập: validate từng trường, đo độ mạnh mật khẩu, lỗi tiếng Việt, phân hướng theo vai trò.
- Danh sách bài học: tìm kiếm debounce, lọc lớp + chủ đề, phân trang, deep link `?grade=11&q=…`.
- Chi tiết bài học: tabs bàn phím điều hướng được, ví dụ ẩn/hiện lời giải, bài tập tự chấm, flashcard lật theo bộ, đồ thị Canvas theo hệ số, mô phỏng từng bước.
- Quiz: chọn đề, đếm ngược, tự nộp khi hết giờ, tô màu đúng/sai kèm giải thích, lưu lượt làm.
- Giáo viên: CRUD bài học qua modal có xác nhận xóa. Mỗi bài học lưu thêm `ownerId`/`ownerName`; bài tạo mới tự gắn vào tài khoản đang đăng nhập (`LMSApi.create` stamp), bảng giảng dạy lọc được *Bài của tôi / Tất cả / Bài của đồng nghiệp* và khoá nút Sửa–Xoá với bài của người khác.
- Soạn bài (`pages/lesson-editor.html` + `js/lesson-editor.js`): giáo viên viết trực tiếp lý thuyết, ví dụ kèm lời giải, bài tập tự luyện, cặp flashcard, các bước mô phỏng và hệ số đồ thị; form kiểm tra từng khối (không cho tồn tại ví dụ thiếu lời giải, hệ số `a = 0` với parabol…), tự lưu nháp vào `sessionStorage` và xác nhận trước khi rời trang khi chưa lưu.
- Quản trị: đổi vai trò, khóa/mở tài khoản, thống kê, khôi phục dữ liệu mẫu.
- AI mở rộng (`LMSApi.explainStep`): input → validate → xử lý → kết quả theo bước → giải thích → người dùng chấp nhận/nhập lại.

## 5. Kiểm thử

| Loại | Cách tiến hành | Kết quả |
| --- | --- | --- |
| Tĩnh | Soi `style=`, `<style`, đối chiếu class dùng trong HTML với `css/style.css`, đếm cặp thẻ và cặp `{}` | Cân bằng, không CSS inline |
| Luồng | Đăng ký → đăng nhập 3 vai trò → học bài → làm quiz → xem lại kết quả | _(chạy thủ công bằng Live Server)_ |
| Phân quyền nội dung | Harness DOM bằng Node `vm` nạp `js/api.js` + `js/dashboard.js` rồi mô phỏng hai tài khoản giáo viên (`u02`, `u06`) | Lọc đúng theo tác giả; bài của đồng nghiệp bị khoá Sửa/Xoá; tạo mới sinh `ownerId` và xoá qua modal chạy đúng |
| Responsive | Co cửa sổ 1440 → 1024 → 860 → 640 → 390 px | _(cần chụp minh chứng)_ |
| Trạng thái | Lọc từ khoá không tồn tại (rỗng), tắt server (lỗi), thao tác CRUD (thành công) | _(cần chụp minh chứng)_ |
| Accessibility | Skip link, `aria-expanded`, `aria-selected`, `role="timer"`, label cho mọi input | Đã gắn |

## 6. Hạn chế và hướng phát triển

- Chưa có backend thật; `password` lưu ở dạng văn bản rõ trong `data/db.json` phục vụ demo, sản phẩm thật phải băm mật khẩu phía server.
- Toàn bộ dữ liệu (kể cả `ownerId`) chỉ bền trong `localStorage` của từng trình duyệt: hai giáo viên trên hai máy không thấy bài của nhau, và bài giáo viên tạo sẽ mất khi xoá dữ liệu duyệt web. Trang quản trị và bảng giảng dạy có nút **"Xuất dữ liệu ra file JSON"** (`LMSApi.exportDb`) tải toàn bộ DB hiện hành ra file; thay file đó cho `data/db.json` rồi commit thì nội dung được cố định trong mã nguồn. Hướng lâu dài là thay mock API bằng backend thật (JSON Server ở bước phát triển, Supabase/Firebase khi triển khai).
- Đồ thị vẽ bằng Canvas tự viết, chưa có MathJax/Chart.js; hàm lượng giác chưa hỗ trợ cos và tiếp tuyến.
- Chưa có phần mềm nhập công thức, chưa có nhập vai bởi quản trị, chưa có biểu đồ phân bố điểm.
- Video OBS, screenshots và deploy demo nằm ở Mốc 4.

# Báo cáo sử dụng AI

**Học phần:** CSE122 · **Nhóm:** Khoiday1234, Tronhuyg, CongAn2512
**Nguyên tắc:** AI chỉ soạn nội dung ban đầu. Nhóm đọc lại từng file, chạy thử, sửa và tự giải thích được trong video OBS.

---

## 1. Công cụ AI đã sử dụng

| Công cụ | Phiên bản / link | Dùng cho |
| --- | --- | --- |
| Qoder (agent mode, Desktop) | https://qoder.com | Dựng cấu trúc dự án, HTML/CSS, JavaScript, mock data, tài liệu |
| Qoder subagent (song song) |内置 trong Qoder agent | Soạn các trang `pages/` và module JS độc lập theo hợp đồng `pages/README.md` |
| GitHub API (không AI) | https://api.github.com | Kiểm tra trạng thái nhánh và Pull Request #1 |

## 2. Prompt chính đã dùng

| # | Prompt (rút gọn) | Mục tiêu | Kết quả nhận được |
| --- | --- | --- | --- |
| 1 | Dán toàn bộ đặc tả đồ án (nhánh, commit, mốc 2–4, danh sách trang) + "hãy làm hết tất cả để được web hoàn thiện" | Sinh khung dự án và trang chủ | `index.html`, `css/style.css`, `css/responsive.css`, `css/reset.css`, `js/main.js` |
| 2 | "hãy cho hết vào 1 file" | Bản tự chứa để xem nhanh | `demo.html` + `scripts/bundle-demo.awk` |
| 3 | "hãy lưu vào đây <link GitHub>" | Đẩy code lên repo nhóm | Commit `feat:` trên `feature/trang-chu`, cập nhật PR #1 |
| 4 | Prompt giao việc cho subagent: hợp đồng shell, bảng class CSS, API `LMSApi`, 4 trạng thái bắt buộc, cấm CSS inline, cấm innerHTML với dữ liệu | Sinh các trang còn lại | `pages/login.html`, `register.html`, `lessons.html`, `lesson-detail.html`, `quiz.html`, `dashboard.html`, `teacher.html`, `admin.html` + `js/auth.js`, `lessons.js`, `lesson-detail.js`, `quiz.js`, `dashboard.js` |
| 5 | "viết `data/db.json` với 6 bài học Toán 10–12, 3 đề quiz, 6 người dùng, lượt làm và tiến độ" | Dữ liệu giả lập | `data/db.json` |

## 3. Phần AI sinh

- `index.html` — toàn bộ layout hero, tính năng, ba vai trò, CTA, footer.
- `css/` — design tokens, components (form, tabs, quiz, bảng, modal, toast, trạng thái), media queries.
- `js/api.js` — tầng mock API, phiên đăng nhập, chấm quiz, `explainStep`.
- `js/main.js` — theme, menu responsive, nav theo vai trò, helper DOM.
- `pages/*.html` + `js/*.js` — do subagent soạn theo hợp đồng.
- `data/db.json` — nội dung lý thuyết, ví dụ, bài tập, công thức, câu hỏi quiz.
- `README.md`, `pages/README.md`, `docs/report.md`, `docs/ai-usage-report.md`.

## 4. Phần nhóm tự sửa / tự quyết định

Cần từng thành viên điền xác nhận của mình trước khi nộp:

- Nội dung Toán (lý thuyết, ví dụ, đáp án quiz) — đối chiếu sách giáo khoa, sửa chỗ AI diễn đạt sai.
- Cấu trúc thư mục ban đầu do nhóm tạo trên GitHub (`feat: tạo cấu trúc thư mục dự án HTML/CSS/JS`, 28/11); AI đặt code lên trên khung đó, không xoá lịch sử.
- Quy ước commit và tên nhánh: nhóm đặt ra, AI bám theo (`feat:` / `fix:` / `style:` / `docs:`).
- Các đoạn AI viết chưa đạt và đã sửa: _(liệt kê cụ thể, ví dụ màu sắc so với Figma, câu hỏi quiz khó/dễ chưa hợp lý, nhãn tiếng Việt)_
- Phần tự code thêm: _(nếu có)_

## 5. Cách kiểm chứng

1. **Kiểm tra tĩnh**: quét `style=` và `<style` trong HTML; đối chiếu mọi `class` dùng trong HTML với selector trong `css/`; đếm cặp thẻ và cặp `{}` trong CSS.
2. **Chạy thật**: Live Server trên desktop 1440px và mobile 390px; bật/tắt dark mode; thử 4 trạng thái (rỗng bằng từ khoá không tồn tại, đang tải, thành công, lỗi bằng cách tắt server).
3. **Luồng nghiệp vụ**: đăng ký → đăng nhập 3 vai trò → CRUD bài học → làm quiz có hẹn giờ → xem lại kết quả → khôi phục dữ liệu mẫu.
4. **An toàn**: mọi dữ liệu từ DB render qua `textContent`/`LMS.el`, thử nhập `<script>` vào tiêu đề bài học ở trang giáo viên để xác nhận không chạy script.
5. **Hiểu lại được**: mỗi thành viên quay video OBS giải thích code màn hình mình phụ trách và thực hiện một sửa đổi nhỏ tại chỗ có commit.

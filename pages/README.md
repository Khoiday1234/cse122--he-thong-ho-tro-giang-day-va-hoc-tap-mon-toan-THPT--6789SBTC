# pages/

Mỗi trang trong thư mục này là một file HTML độc lập, dùng chung stylesheet đặt ở `../css/`:

```html
<link rel="stylesheet" href="../css/style.css" />
<link rel="stylesheet" href="../css/responsive.css" />
<script src="../js/main.js" defer></script>
```

| File | Màn hình | Phụ trách | Mốc |
| --- | --- | --- | --- |
| `login.html` | Đăng nhập | Tronhuyg | 2 |
| `register.html` | Đăng ký | Tronhuyg | 2 |
| `lessons.html` | Danh sách bài học |  | 2 |
| `lesson-detail.html` | Chi tiết bài học |  | 2 |
| `quiz.html` | Trắc nghiệm |  | 2 |
| `admin-dashboard.html` | Bảng điều hành quản trị (chưa có trong skeleton) |  | 2 |

Quy ước chung:

- Thẻ ngữ nghĩa: `<header> <nav> <main> <section> <article> <footer>`.
- `class` giống trang chủ để reuse design system (`.container`, `.card`, `.btn`, `.alert`, `.empty-state`, `.skeleton`).
- Mọi form phải có đủ 4 trạng thái: **đang tải** (`.skeleton`), **rỗng** (`.empty-state`), **thành công** (`.alert--success`), **lỗi** (`.alert--error`).
- Không viết CSS inline; style mới thêm vào `../css/style.css`.
- Header/footer copy từ `index.html` rồi đổi `is-active` / `aria-current` sang trang hiện tại.

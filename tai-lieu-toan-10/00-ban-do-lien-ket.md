# BẢN ĐỒ LIÊN KẾT TOÁN 10: TỪ LOGIC ĐẾN XÁC SUẤT

Thứ tự đọc: **00 (file này)** → Chương 1 (đã có trong cuộc trò chuyện) → 2 → 3 → 4 → 5 → 6 → Xem thêm → 7 → 8 → 9.

---

## 1. Toàn cảnh: 9 chương là một câu chuyện

Toán 10 không phải 9 mảnh rời. Có thể đọc nó như **5 giai đoạn**:

| Giai đoạn | Chương | Câu hỏi trung tâm |
|---|---|---|
| **Ngôn ngữ** | 1 Mệnh đề | Nói "đúng/sai" sao cho chính xác? |
| **Mô hình hóa** | 2 BPT hai ẩn, 6 Hàm số, Xem thêm (PT – BPT) | Diễn tả điều kiện và mục tiêu bằng công thức thế nào? |
| **Hình học** | 3 Hệ thức lượng, 4 Vectơ, 7 Tọa độ | Đo đạc, tính toán hình học bằng số ra sao? |
| **Dữ liệu** | 5 Số đặc trưng | Tóm tắt một đống số liệu thế nào? |
| **Bất định** | 8 Tổ hợp, 9 Xác suất | Đếm các khả năng và đo "mức dễ xảy ra" thế nào? |

```mermaid
flowchart TD
    C1["Ch1. Mệnh đề<br/>(ngôn ngữ logic)"]
    C2["Ch2. BPT hai ẩn<br/>(điều kiện, tối ưu)"]
    C3["Ch3. Hệ thức lượng<br/>(cạnh, góc)"]
    C4["Ch4. Vectơ<br/>(hướng, tích vô hướng)"]
    C5["Ch5. Số đặc trưng<br/>(tóm tắt dữ liệu)"]
    C6["Ch6. Hàm số, parabol<br/>(quan hệ x, y)"]
    CX["Xem thêm: PT, HPT, BPT<br/>(giải điều kiện)"]
    C7["Ch7. Tọa độ<br/>(hình học bằng đại số)"]
    C8["Ch8. Tổ hợp<br/>(đếm)"]
    C9["Ch9. Xác suất<br/>(đo khả năng)"]

    C1 --> C2
    C1 --> C8
    C1 --> C9
    C2 --> C6
    C2 --> C7
    C3 --> C4
    C4 --> C7
    C3 --> C7
    C5 --> C6
    C5 --> C9
    C6 --> CX
    CX --> C7
    C6 --> C7
    C8 --> C9
```

---

## 2. Sợi chỉ đỏ: dự án "Mở quán trà sữa"

Một tình huống duy nhất đi qua cả 9 chương. Mỗi chương giải quyết **một bài toán nảy sinh ở bước trước**.

| Bước | Chương | Bài toán của quán | Công cụ toán |
|---|---|---|---|
| 1 | **Ch1. Mệnh đề** | Đặt quy tắc: "**Nếu** là học sinh **và** mua từ 2 ly **thì** giảm 10%". Khi nào quy tắc bị phá vỡ? | "và", "nếu...thì", phủ định, phản ví dụ |
| 2 | **Ch2. BPT hai ẩn** | Vốn 100 triệu, bột và trà có hạn. Làm x ly trà, y bánh sao cho **không vượt giới hạn** và **lãi cao nhất**? | miền nghiệm, đỉnh đa giác, tối ưu |
| 3 | **Ch3. Hệ thức lượng** | Mặt bằng hình tam giác, không đo được chiều cao: **diện tích bao nhiêu**? Biển hiệu cao bao nhiêu? | cosin, sin, Heron, tỉ số lượng giác |
| 4 | **Ch4. Vectơ** | Hai shipper chạy hai hướng, gió thổi ngang: **tổng hợp chuyển động** ra sao? | tổng vectơ, tích vô hướng |
| 5 | **Ch5. Số đặc trưng** | Sau 30 ngày bán, có bảng doanh thu: **"ngày bình thường"** là bao nhiêu? Ngày nào bất thường? | trung bình, trung vị, độ lệch chuẩn, ngoại lệ |
| 6 | **Ch6. Hàm số** | Giá bán thay đổi thì lợi nhuận thay đổi thế nào? **Giá nào lãi nhất?** | parabol, đỉnh, dấu tam thức |
| 6+ | **Xem thêm: PT, BPT** | Lãi phải ≥ 1 triệu/ngày: **giá nằm trong khoảng nào?** Hòa vốn ở giá nào? | PT bậc hai, BPT bậc hai, hệ PT |
| 7 | **Ch7. Tọa độ** | Đặt quán ở đâu để **khách trong bán kính 500 m** nhiều nhất? Khoảng cách từ quán đến đường lớn? | đường thẳng, đường tròn, khoảng cách |
| 8 | **Ch8. Tổ hợp** | Menu có 6 loại trà, 4 topping: **có bao nhiêu combo**? Chọn 3 nhân viên từ 10 người? | quy tắc nhân, tổ hợp, chỉnh hợp |
| 9 | **Ch9. Xác suất** | Khuyến mãi bốc thăm: **khách trúng thưởng với xác suất bao nhiêu**? Hôm nay ít nhất 1 khách mua combo đặc biệt? | P(A) = n(A)/n(Ω), biến cố đối |

**Đọc lại theo mạch:** đặt quy tắc (1) → lập ràng buộc và tối ưu (2) → đo mặt bằng (3, 4) → nhìn dữ liệu bán hàng (5) → mô hình giá–lợi nhuận (6, Xem thêm) → định vị bằng tọa độ (7) → đếm và dự đoán khách (8, 9).

---

## 3. Các "cầu nối" giữa các chương (điều khiến kiến thức liền mạch)

| Từ | Đến | Mối liên hệ cốt lõi |
|---|---|---|
| Ch1 "và / hoặc / phủ định" | Ch2 hệ bất phương trình | Hệ BPT là phép **"và"**: miền nghiệm = **giao** các miền. |
| Ch1 "∀ / ∃" | Ch6 "với mọi x" | "Tam thức > 0 với mọi x" là mệnh đề **∀**, bác bỏ bằng **một phản ví dụ**. |
| Ch1 phản chứng | Ch9 biến cố đối | "Ít nhất một" = 1 − "không có cái nào" (cùng ý **phủ định**). |
| Ch3 định lí cosin | Ch4 tích vô hướng | Từ BC⃗ = AC⃗ − AB⃗, bình phương hai vế ⇒ a² = b² + c² − 2bc·cos A. **Hai chương là một.** |
| Ch3 góc, khoảng cách | Ch7 tọa độ | cos góc giữa hai đường thẳng = cos góc giữa hai VTPT (tích vô hướng). |
| Ch4 vectơ | Ch7 tọa độ | Vectơ **có tọa độ (x; y)**, tích vô hướng a⃗·b⃗ = xx' + yy', nên hình học thành phép tính. |
| Ch2 đường thẳng biên ax + by = c | Ch7 phương trình đường thẳng | Bờ của miền nghiệm **chính là** đường thẳng Ax + By + C = 0. |
| Ch5 phương sai | Ch6 parabol | f(t) = Σ(xᵢ − t)² là **tam thức bậc hai theo t**, nhỏ nhất tại **t = x̄**. Vì sao trung bình là "tâm" của dữ liệu? Đỉnh parabol trả lời. |
| Ch6 parabol y = ax² | Ch7 conic | y² = 2px là parabol "nằm ngang": cùng họ với hàm bậc hai, cùng tiêu điểm phản xạ. |
| Ch6 nghiệm tam thức | Xem thêm | "Giải phương trình, bất phương trình bậc hai" = **đọc đồ thị parabol** cắt Ox. |
| Ch8 tổ hợp | Ch9 xác suất | n(Ω), n(A) đều **đếm bằng hoán vị, chỉnh hợp, tổ hợp**. |
| Ch5 tần suất | Ch9 xác suất | Làm thí nghiệm càng nhiều, **tần suất ⇒ xác suất** (dữ liệu dẫn tới lý thuyết). |
| Ch9 hợp, giao, đối | Ch1 hoặc, và, phủ định | A ∪ B ↔ "hoặc", A ∩ B ↔ "và", Ā ↔ "không". **Vòng về Chương 1.** |

---

## 4. Ba "mô-típ tư duy" xuất hiện xuyên suốt

1. **Đổi ngôn ngữ để dễ giải:** hình → số (Ch7), dữ kiện → phương trình (Ch2, 6), khả năng → phân số (Ch9).
2. **Tìm "cái đặc biệt" thay vì xét tất cả:** đỉnh đa giác (Ch2), đỉnh parabol (Ch6), phản ví dụ (Ch1), phần bù (Ch8, 9).
3. **Luôn kiểm tra điều kiện và thử lại:** điều kiện mệnh đề (Ch1), nghiệm ngoại lai (Ch6, Xem thêm), đồng khả năng (Ch9).

---

## 5. Lộ trình ôn tập đề xuất

| Tuần | Nội dung | Mục tiêu |
|---|---|---|
| 1 | Ch1 → Ch2 | Nắm logic, chuyển điều kiện thành bất phương trình |
| 2 | Ch3 → Ch4 | Hiểu hình học bằng cosin, sin, vectơ |
| 3 | Ch5 → Ch6 → Xem thêm | Dữ liệu, hàm bậc hai, giải PT, BPT |
| 4 | Ch7 | Dùng tọa độ giải mọi bài hình |
| 5 | Ch8 → Ch9 | Đếm và xác suất |
| 6 | Tổng ôn | Làm bài **liên chương** (mục 3) |

> [!TIP]
> Mỗi khi học bài mới, hãy tự hỏi: **"Bài này giải quyết vấn đề gì mà bài trước chưa giải được?"** Câu trả lời chính là mối liên kết.

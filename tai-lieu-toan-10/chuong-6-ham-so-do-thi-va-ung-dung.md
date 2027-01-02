# CHƯƠNG 6. HÀM SỐ – ĐỒ THỊ VÀ ỨNG DỤNG

---

## 1. ĐỊNH NGHĨA CỐT LÕI

**Hàm số** là một "cỗ máy": bỏ vào một số x, cỗ máy trả ra **đúng một** số y. Quy tắc biến x thành y chính là hàm số y = f(x). **Đồ thị** là bức tranh mọi cặp (x; y) của cỗ máy đó.

Chương này đi từ hàm số nói chung đến **hàm bậc hai** (đồ thị parabol) và **dấu của tam thức bậc hai** (giải bất phương trình bậc hai).

---

## 2. LÝ THUYẾT KHUNG

### 2.1. Hàm số và đồ thị

| Khái niệm | Nội dung |
|---|---|
| Hàm số | mỗi x ∈ D có **đúng một** y = f(x); D: tập xác định |
| Cách cho hàm số | bảng, biểu đồ, **công thức**, mô tả bằng lời |
| Tập xác định | tập các x để biểu thức f(x) **có nghĩa** |
| Đồ thị | tập mọi điểm M(x; f(x)) với x ∈ D |
| Đồng biến trên (a; b) | x₁ < x₂ ⇒ f(x₁) < f(x₂) (đồ thị **đi lên**) |
| Nghịch biến trên (a; b) | x₁ < x₂ ⇒ f(x₁) > f(x₂) (đồ thị **đi xuống**) |

**Điều kiện tìm tập xác định:**
- Phân thức 1/A: **A ≠ 0**.
- Căn bậc hai √A: **A ≥ 0**.
- Căn ở mẫu 1/√A: **A > 0**.

**Hàm số cho bởi nhiều công thức** (hàm từng phần): mỗi khoảng của x dùng một công thức riêng (vd cước taxi, bậc thuế).

### 2.2. Hàm số bậc hai y = ax² + bx + c (a ≠ 0)

| Yếu tố | Công thức |
|---|---|
| Đồ thị | **parabol** |
| Đỉnh I | I(−b/2a ; −Δ/4a), với Δ = b² − 4ac |
| Trục đối xứng | đường thẳng **x = −b/2a** |
| Giao Oy | (0; c) |
| Giao Ox | nghiệm của ax² + bx + c = 0 (nếu có) |

**Chiều biến thiên và giá trị cực trị:**

| | a > 0 | a < 0 |
|---|---|---|
| Bề lõm | **hướng lên** ∪ | **hướng xuống** ∩ |
| Nghịch biến | (−∞; −b/2a) | (−b/2a; +∞) |
| Đồng biến | (−b/2a; +∞) | (−∞; −b/2a) |
| Cực trị | **GTNN** = −Δ/4a tại đỉnh | **GTLN** = −Δ/4a tại đỉnh |

**Các bước vẽ parabol:** (1) đỉnh; (2) trục đối xứng; (3) giao trục Oy, Ox; (4) lấy thêm điểm đối xứng qua trục; (5) nối đường cong trơn.

**Lập công thức parabol:** dùng 3 điều kiện (qua 3 điểm) hoặc dạng đỉnh **y = a(x − x_I)² + y_I**.

### 2.3. Dấu của tam thức bậc hai f(x) = ax² + bx + c (a ≠ 0)

| Δ | Dấu của f(x) |
|---|---|
| **Δ < 0** | f(x) **cùng dấu a** với mọi x |
| **Δ = 0** | f(x) cùng dấu a với mọi x ≠ −b/2a (tại x = −b/2a thì f = 0) |
| **Δ > 0** (2 nghiệm x₁ < x₂) | cùng dấu a khi **x ngoài** [x₁; x₂]; **trái dấu a** khi x **trong** (x₁; x₂) |

> [!TIP]
> Câu thần chú: "**Trong trái, ngoài cùng**" (trong khoảng hai nghiệm thì trái dấu với a, ngoài thì cùng dấu).

### 2.4. Bất phương trình bậc hai một ẩn
Dạng ax² + bx + c > 0 (hoặc <, ≥, ≤). Giải: tìm nghiệm của tam thức, lập bảng xét dấu, chọn khoảng thích hợp.

**Điều kiện cho mọi x (tham số m):**
- ax² + bx + c > 0 với mọi x ⇔ **a > 0 và Δ < 0**.
- ax² + bx + c < 0 với mọi x ⇔ **a < 0 và Δ < 0**.

### 2.5. Phương trình chứa căn bậc hai (quy về bậc hai)

| Dạng | Cách giải |
|---|---|
| √f(x) = √g(x) | bình phương: f = g (điều kiện f ≥ 0 hoặc g ≥ 0), **thử lại** |
| √f(x) = g(x) | điều kiện **g(x) ≥ 0**; bình phương: f = g² |

### 2.6. Ví dụ giải mẫu

**Ví dụ A (tập xác định).** y = √(x − 2)/(x − 3): cần x − 2 ≥ 0 và x − 3 ≠ 0 ⇒ **D = [2; +∞) \ {3}**.

**Ví dụ B (khảo sát parabol).** y = x² − 4x + 3:
- a = 1 > 0 ⇒ bề lõm lên; trục x = 2; đỉnh **I(2; −1)**; GTNN = −1.
- Giao Oy: (0; 3); giao Ox: x² − 4x + 3 = 0 ⇒ x = 1, x = 3.
- Nghịch biến trên (−∞; 2), đồng biến trên (2; +∞).

**Ví dụ C (lập công thức).** Parabol có đỉnh I(1; 2) và qua A(0; 1):
- y = a(x − 1)² + 2; thay A: a + 2 = 1 ⇒ a = −1 ⇒ **y = −x² + 2x + 1**.

**Ví dụ D (tam thức tham số).** Tìm m để x² − 2mx + m + 2 > 0 với mọi x:
- a = 1 > 0; Δ' = m² − (m + 2) = m² − m − 2 < 0 ⇔ **−1 < m < 2**.

---

## 3. VÍ DỤ THỰC TẾ

### Ví dụ 1: Cước taxi (hàm số cho bởi nhiều công thức)
Mở cửa (1 km đầu) giá 10 nghìn; từ km thứ 2 mỗi km thêm 12 nghìn.

f(x) = 10 nếu 0 < x ≤ 1; f(x) = 10 + 12(x − 1) nếu x > 1.

Đi 5 km: f(5) = 10 + 12·4 = **58 nghìn**. Đồ thị là **đường gấp khúc** (phẳng rồi đi lên). Hàm số không chỉ là "y = 2x + 1", nó mô tả mọi quy tắc tính tiền quanh ta (bậc thuế thu nhập, giá điện bậc thang).

### Ví dụ 2: Quả bóng ném lên (parabol, đỉnh là độ cao tối đa)
Độ cao h(t) = −5t² + 20t + 1 (m), t tính bằng giây.

- a = −5 < 0 ⇒ có **GTLN**; đỉnh t = −20/(2·(−5)) = **2 s**, h = −20 + 40 + 1 = **21 m** (độ cao tối đa).
- Chạm đất: −5t² + 20t + 1 = 0 ⇒ t = (20 + √420)/10 ≈ **4,05 s**.
- Bóng ở độ cao trên 16 m khi: −5t² + 20t + 1 > 16 ⇔ t² − 4t + 3 < 0 ⇔ **1 < t < 3** (áp dụng "trong trái").

### Ví dụ 3: Định giá quán trà sữa để lãi cao nhất
Giá 20 nghìn thì bán 100 ly/ngày; cứ tăng 1 nghìn thì bán ít đi 5 ly. Giá vốn 10 nghìn/ly. Gọi x là giá bán (nghìn):

- Số ly bán: 200 − 5x. Lợi nhuận: L(x) = (x − 10)(200 − 5x) = **−5x² + 250x − 2000**.
- Đỉnh: x = −250/(2·(−5)) = **25**; L = −5·625 + 6250 − 2000 = **1125** nghìn.

**Kết luận:** bán giá **25 nghìn** (75 ly) thì lãi tối đa **1 125 000 đồng/ngày**. Đặt giá rẻ quá hay đắt quá đều lỗ. Người kinh doanh chính là đang tìm **đỉnh parabol**.

---

## 4. GÓC NHÌN KHÁC BIỆT: HỌC HIỂU HAY HỌC VẸT?

### 4.1. So sánh

| Học vẹt | Học hiểu (ứng dụng) |
|---|---|
| Thuộc công thức đỉnh −b/2a | Hiểu: đỉnh là **trung điểm hai nghiệm** (trục đối xứng) |
| Thuộc "trong trái, ngoài cùng" | Vẽ nhanh parabol (a > 0: ∪, phần dưới trục Ox nằm giữa hai nghiệm) |
| Nhớ quy tắc tập xác định | Hiểu: "**phép toán nào không thực hiện được** thì loại" |
| Giải bất phương trình bằng mẹo | Phác đồ thị parabol rồi **nhìn** |

### 4.2. Bẫy thường gặp
1. Giải phương trình chứa căn mà **quên điều kiện** hoặc **quên thử lại** nghiệm (nghiệm ngoại lai).
2. Quên lấy điều kiện g(x) ≥ 0 với √f = g.
3. Nhầm đỉnh −b/2a với −Δ/4a (hoành độ và tung độ).
4. Áp "trong trái, ngoài cùng" khi Δ ≤ 0 (không có hai nghiệm phân biệt).
5. Sai dấu khi bất phương trình có a < 0.
6. Với tham số: quên xét **a = 0** nếu đề chưa nói rõ bậc hai.
7. Khi bài thực tế nói "số ly, số người", quên **ràng buộc nguyên, không âm**.

### 4.3. Lợi ích thực tế
- **Kinh tế, kinh doanh:** tối ưu lợi nhuận, doanh thu, chi phí (tìm đỉnh parabol).
- **Vật lí:** ném xiên, quỹ đạo, cầu vòm, ăng-ten parabol.
- **Kỹ thuật, AI:** hầu hết bài toán "tìm giá trị nhỏ nhất" (giảm sai số) đều xuất phát từ ý tưởng tìm cực trị.
- **Tư duy:** hàm số dạy cách **mô hình hóa** quan hệ "nếu thay đổi A thì B thay đổi thế nào".

---

## 5. BÀI TẬP

### Dạng 1: Tập xác định
Tìm tập xác định: (a) y = √(x − 2)/(x − 3); (b) y = 1/√(4 − x²); (c) y = (x + 1)/(x² − 5x + 6).

### Dạng 2: Khảo sát parabol
Cho y = x² − 4x + 3. Tìm đỉnh, trục đối xứng, giao trục, GTNN, khoảng đồng biến/nghịch biến.

### Dạng 3: Lập công thức hàm bậc hai
1. Parabol có đỉnh I(1; 2) và đi qua A(0; 1).
2. Parabol y = ax² + bx + 2 đi qua A(1; 0) và B(2; 2)? Tìm a, b.

### Dạng 4: Dấu tam thức, bất phương trình bậc hai
1. Giải: x² − 5x + 6 > 0; −x² + 2x + 3 ≥ 0.
2. Tìm m để x² − 2mx + m + 2 > 0 với mọi x.

### Dạng 5: Phương trình chứa căn
Giải: (a) √(2x − 3) = x − 3; (b) √(x² − x − 2) = √(x + 1).

### Dạng 6: Bài toán thực tế
Rào một mảnh vườn hình chữ nhật dựa vào bức tường (chỉ cần rào 3 cạnh) bằng 40 m lưới. Tìm kích thước để diện tích lớn nhất.

### Dạng 7: Trắc nghiệm
**Câu 1.** Đỉnh của parabol y = −2x² + 4x + 1 là: A. (1; 3) B. (−1; −5) C. (2; 1) D. (1; −1)

**Câu 2.** Tập nghiệm của x² − 4 ≤ 0 là: A. (−2; 2) B. [−2; 2] C. (−∞; −2] ∪ [2; +∞) D. ∅

**Câu 3.** Hàm số y = x² − 2x + 3 có GTNN bằng: A. 3 B. 2 C. 1 D. 0

---

## ĐÁP ÁN

**Dạng 1:**
- (a) x ≥ 2 và x ≠ 3 ⇒ **[2; +∞) \ {3}**.
- (b) 4 − x² > 0 ⇒ **(−2; 2)**.
- (c) x² − 5x + 6 ≠ 0 ⇒ **ℝ \ {2; 3}**.

**Dạng 2:** Đỉnh (2; −1), trục x = 2, giao Oy (0; 3), giao Ox (1; 0) và (3; 0), GTNN = −1 (tại x = 2); nghịch biến (−∞; 2), đồng biến (2; +∞).

**Dạng 3:**
1. **y = −x² + 2x + 1**.
2. Từ A: a + b + 2 = 0; từ B: 4a + 2b + 2 = 2 ⇒ 2a + b = 0. Giải: a = 2, b = −4. Kiểm tra A: 2 − 4 + 2 = 0 ✓. **y = 2x² − 4x + 2**.

**Dạng 4:**
1. x² − 5x + 6 > 0 ⇔ **x < 2 hoặc x > 3**. −x² + 2x + 3 ≥ 0 ⇔ **−1 ≤ x ≤ 3**.
2. **−1 < m < 2**.

**Dạng 5:**
- (a) Điều kiện x ≥ 3 (vì x − 3 ≥ 0). Bình phương: 2x − 3 = x² − 6x + 9 ⇔ x² − 8x + 12 = 0 ⇒ x = 2 (loại) hoặc x = 6. Thử: √9 = 3 = 6 − 3 ✓. **x = 6**.
- (b) x² − x − 2 = x + 1 ⇔ x² − 2x − 3 = 0 ⇒ x = 3 hoặc x = −1. Thử x = 3: √4 = √4 ✓. Thử x = −1: √0 = √0 ✓. **x = −1; x = 3**.

**Dạng 6:** Gọi chiều dài (song song tường) là x, chiều rộng y: x + 2y = 40 ⇒ x = 40 − 2y. Diện tích S = y(40 − 2y) = −2y² + 40y, đỉnh y = 10 ⇒ x = 20. **S max = 200 m²** với kích thước 20 m × 10 m.

**Dạng 7:** Câu 1: **A** (x = 1, y = −2 + 4 + 1 = 3). Câu 2: **B**. Câu 3: **B** (đỉnh (1; 2)).


---

## NỐI BÀI

- **Từ Chương 2:** bất phương trình bậc nhất hai ẩn mô tả miền; giờ xét quan hệ giữa hai đại lượng bằng **hàm số**.
- **Từ Chương 5:** phương sai là tam thức bậc hai, đỉnh parabol giải thích vì sao trung bình là tâm dữ liệu.
- **Từ Chương 1:** "tam thức > 0 với mọi x" là mệnh đề **∀**, bác bỏ bằng một phản ví dụ.
- **Sang phần Xem thêm:** giải phương trình, bất phương trình bậc hai = **đọc đồ thị parabol**.
- **Sang Chương 7:** parabol y² = 2px cùng họ với y = ax², cùng tính chất tiêu điểm.
- **Sợi chỉ đỏ:** giá bán nào thì lợi nhuận quán cao nhất? Đó là tìm đỉnh parabol.



---

## GIẢI THÍCH THỰC TẾ NGOÀI ĐỜI SỐNG

### 1. Hàm số là gì khi bỏ hết chữ?
Hàm số là **quy tắc "đầu vào → đầu ra"** mà bạn gặp mỗi ngày:
- Nhập số km ⇒ ra **tiền taxi**.
- Nhập số kWh ⇒ ra **tiền điện**.
- Nhập số giờ học ⇒ ra **điểm dự kiến** (mô hình đơn giản).
- Nhập giá bán ⇒ ra **lợi nhuận**.

Điều kiện "**mỗi đầu vào chỉ có một đầu ra**" giống máy bán hàng tự động: bấm đúng một nút thì ra đúng một món.

### 2. Vì sao tập xác định quan trọng ngoài đời?
Mỗi mô hình thực tế chỉ đúng trong một **khoảng hợp lí**:
- Số ly bán được không thể âm; thời gian không thể âm; giá không thể bằng 0 và số lượng không thể là 2,7 người.
- Công thức quãng đường rơi h = 5t² chỉ đúng từ lúc thả đến lúc chạm đất.
- Mô hình dự báo cho "giá từ 15 đến 40 nghìn" **không đáng tin** nếu bạn đặt giá 500 nghìn.

Khi dùng công thức, bạn luôn hỏi: "**x được phép nhận những giá trị nào?**".

### 3. Đồng biến, nghịch biến trong đời sống
- **Đồng biến:** học nhiều hơn ⇒ kiến thức nhiều hơn (trong một khoảng), đi xa hơn ⇒ tiền taxi cao hơn.
- **Nghịch biến:** càng lên cao áp suất không khí càng giảm; giá càng cao thì số người mua càng ít.
- **Đổi chiều tại đỉnh:** hàm bậc hai mô tả những thứ **tăng rồi giảm** (hoặc ngược lại), như lợi nhuận theo giá, độ cao của bóng theo thời gian, hiệu quả học tập theo giờ thức khuya (thức thêm một chút giúp ôn, thức quá nhiều thì hiệu quả giảm).

### 4. Hàm từng phần: cách thế giới thật tính tiền
- **Bậc thang điện/nước:** dùng càng nhiều, **đơn giá mỗi đơn vị** ở các bậc cao càng lớn. Đồ thị là đường gấp khúc ngày càng dốc.
- **Thuế thu nhập cá nhân lũy tiến:** mỗi phần thu nhập bị đánh mức thuế khác nhau. Vì vậy tăng lương **không bao giờ** làm thu nhập thực nhận giảm, vì chỉ phần **vượt ngưỡng** mới chịu mức thuế cao hơn.
- **Cước gửi hàng theo cân nặng, bảng giá gửi xe theo giờ.**

### 5. Tốc độ xe và quãng đường phanh: toán học cứu mạng
Quãng đường phanh gần tỉ lệ với **bình phương** vận tốc: s ≈ k·v². Đây là hàm bậc hai.
- Từ 40 km/h lên 80 km/h (gấp 2) thì quãng phanh **gấp 4**.
- Từ 50 km/h lên 70 km/h (gấp 1,4) thì quãng phanh gấp khoảng **2**.

Vậy "chỉ nhanh hơn một chút" có thể khiến xe **không dừng kịp**. Đó là lý do các biển giới hạn tốc độ gần trường học rất chặt.

### 6. Parabol quanh ta
- **Vòi phun nước, quả bóng rổ, cú sút phạt:** quỹ đạo là parabol (bỏ qua sức cản không khí).
- **Cổng vòm, cầu treo, mái vòm:** hình parabol chịu lực tốt.
- **Chảo ăng-ten, đèn pha, bếp năng lượng mặt trời:** mặt cắt parabol gom (hoặc phát) tia về **tiêu điểm**.
- **Đường cong lợi nhuận:** giá quá rẻ thì lãi mỏng, giá quá đắt thì mất khách, **đỉnh parabol là "điểm ngọt"**.

### 7. Bài toán rào đất: vì sao hình vuông "lợi" nhất?
Có 40 m lưới rào **cả 4 cạnh** thành hình chữ nhật. Gọi một cạnh x, cạnh kia 20 − x:

S = x(20 − x) = −x² + 20x, đỉnh tại **x = 10** ⇒ S max = **100 m²** (hình vuông).

Nếu rào thành 2 × 18 m thì diện tích chỉ 36 m². **Cùng lượng lưới, hình dáng quyết định diện tích.** Thiết kế lưu trữ, bao bì, vườn, phòng học đều cân nhắc điều này.

### 8. Giải phương trình và bất phương trình chính là "đọc đồ thị"
- Phương trình f(x) = 0: **đồ thị cắt trục hoành ở đâu?** (điểm hòa vốn).
- Bất phương trình f(x) > 0: **phần đồ thị nằm trên trục hoành** (khoảng giá để có lãi).
- Bài toán lợi nhuận quán trà sữa: L(x) = −5x² + 250x − 2000 > 0 ⇔ x² − 50x + 400 < 0 ⇔ **10 < x < 40**. Tức chỉ khi giá nằm giữa 10 và 40 nghìn thì quán **có lãi**; dưới 10 là lỗ vốn, trên 40 hết khách.

### 9. Sai lầm hay gặp khi dùng hàm số ngoài đời
1. **Ngoại suy quá xa:** mô hình đúng trong khoảng dữ liệu bạn có, không đúng khi kéo ra xa (bóng ném không bay mãi theo parabol vì còn sức cản không khí, gió).
2. **Tin mô hình tuyệt đối:** mô hình chỉ là **bản đơn giản hóa** của thực tế.
3. **Bỏ qua ràng buộc thực tế** (số nguyên, không âm) khi lấy đỉnh parabol.

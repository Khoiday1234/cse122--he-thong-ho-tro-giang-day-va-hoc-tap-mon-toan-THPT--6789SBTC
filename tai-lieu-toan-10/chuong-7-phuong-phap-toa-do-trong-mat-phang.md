# CHƯƠNG 7. PHƯƠNG PHÁP TOẠ ĐỘ TRONG MẶT PHẲNG

Quy ước: AB⃗ là vectơ từ A đến B; |a⃗| là độ dài vectơ a⃗.

---

## 1. ĐỊNH NGHĨA CỐT LÕI

**Phương pháp tọa độ** là cách biến hình học thành đại số: đặt hệ trục Oxy, mỗi điểm thành một cặp số (x; y), mỗi đường thẳng, đường tròn thành một **phương trình**. Nhờ vậy, ta giải bài hình học bằng cách tính toán, không cần nhìn hình.

---

## 2. LÝ THUYẾT KHUNG

### 2.1. Tọa độ điểm và vectơ

Cho A(x_A; y_A), B(x_B; y_B), a⃗ = (x; y), b⃗ = (x'; y').

| Nội dung | Công thức |
|---|---|
| Vectơ AB⃗ | AB⃗ = (x_B − x_A; y_B − y_A) |
| Độ dài đoạn AB | AB = √[(x_B − x_A)² + (y_B − y_A)²] |
| Độ dài vectơ | \|a⃗\| = √(x² + y²) |
| Tổng, hiệu | a⃗ ± b⃗ = (x ± x'; y ± y') |
| Nhân số | k·a⃗ = (kx; ky) |
| Trung điểm M của AB | M((x_A + x_B)/2 ; (y_A + y_B)/2) |
| Trọng tâm G của ABC | G((x_A + x_B + x_C)/3 ; (y_A + y_B + y_C)/3) |
| Tích vô hướng | a⃗·b⃗ = xx' + yy' |
| Cos góc | cos(a⃗, b⃗) = (xx' + yy')/(\|a⃗\|\|b⃗\|) |
| Vuông góc | a⃗ ⊥ b⃗ ⇔ xx' + yy' = 0 |
| Cùng phương | a⃗ ∥ b⃗ ⇔ xy' − x'y = 0 |

### 2.2. Đường thẳng

| Khái niệm | Nội dung |
|---|---|
| **VTCP** u⃗ = (a; b) | vectơ có giá song song hoặc trùng đường thẳng |
| **VTPT** n⃗ = (A; B) | vectơ vuông góc với đường thẳng (VTPT ⊥ VTCP) |
| Liên hệ | VTCP (a; b) ⇒ VTPT (b; −a) hoặc (−b; a) |
| **PT tham số** | x = x₀ + at; y = y₀ + bt (đi qua M₀(x₀; y₀), VTCP (a; b)) |
| **PT tổng quát** | Ax + By + C = 0 (A² + B² ≠ 0), VTPT (A; B) |
| Đi qua M₀ với VTPT (A; B) | A(x − x₀) + B(y − y₀) = 0 |
| Đi qua hai điểm A, B | VTCP = AB⃗, rồi lập phương trình |
| Đường cắt hai trục (a; 0), (0; b) | x/a + y/b = 1 |

**Vị trí tương đối hai đường thẳng** d₁: A₁x + B₁y + C₁ = 0 và d₂: A₂x + B₂y + C₂ = 0:

| Điều kiện | Vị trí |
|---|---|
| A₁B₂ − A₂B₁ ≠ 0 | **cắt nhau** (giao điểm là nghiệm hệ hai phương trình) |
| A₁/A₂ = B₁/B₂ ≠ C₁/C₂ | **song song** |
| A₁/A₂ = B₁/B₂ = C₁/C₂ | **trùng nhau** |

**Góc giữa hai đường thẳng:** cos φ = |n⃗₁·n⃗₂| / (|n⃗₁|·|n⃗₂|) (φ ∈ [0°; 90°]). Vuông góc ⇔ A₁A₂ + B₁B₂ = 0.

**Khoảng cách từ M₀(x₀; y₀) đến Δ: Ax + By + C = 0:**

**d(M₀, Δ) = |Ax₀ + By₀ + C| / √(A² + B²)**

### 2.3. Đường tròn

| Dạng | Phương trình |
|---|---|
| Tâm I(a; b), bán kính R | **(x − a)² + (y − b)² = R²** |
| Dạng khai triển | x² + y² − 2ax − 2by + c = 0, với R = √(a² + b² − c) (điều kiện **a² + b² − c > 0**) |
| Tiếp tuyến tại M₀(x₀; y₀) thuộc đường tròn | (x₀ − a)(x − x₀) + (y₀ − b)(y − y₀) = 0 |
| Điều kiện tiếp xúc (đường thẳng Δ) | d(I, Δ) = R |

**Vị trí điểm M và đường tròn:** IM < R: trong; IM = R: trên; IM > R: ngoài.

**Vị trí đường thẳng và đường tròn:** d(I, Δ) < R: cắt (2 điểm chung); = R: tiếp xúc; > R: không cắt.

### 2.4. Ba đường conic

| | Elip | Hypebol | Parabol |
|---|---|---|---|
| **Phương trình chính tắc** | x²/a² + y²/b² = 1 (a > b > 0) | x²/a² − y²/b² = 1 | y² = 2px (p > 0) |
| Quan hệ | c² = a² − b² | c² = a² + b² | |
| **Tiêu điểm** | F₁(−c; 0), F₂(c; 0) | F₁(−c; 0), F₂(c; 0) | F(p/2; 0) |
| **Định nghĩa** | MF₁ + MF₂ = 2a | \|MF₁ − MF₂\| = 2a | MF = khoảng cách từ M đến đường chuẩn |
| Yếu tố khác | độ dài trục lớn 2a, trục nhỏ 2b; tâm sai e = c/a < 1 | tiệm cận y = ±(b/a)x; e = c/a > 1 | đường chuẩn x = −p/2 |

### 2.5. Ví dụ giải mẫu

**Ví dụ A (vectơ, điểm).** A(1; 2), B(4; 6), C(0; 5):
- AB⃗ = (3; 4) ⇒ AB = 5; trung điểm AB: (5/2; 4); trọng tâm ABC: (5/3; 13/3).
- AC⃗ = (−1; 3) ⇒ AB⃗·AC⃗ = −3 + 12 = 9.

**Ví dụ B (lập phương trình đường thẳng).** Qua A(1; 2), B(3; 5):
- AB⃗ = (2; 3) là VTCP ⇒ VTPT (3; −2) ⇒ 3(x − 1) − 2(y − 2) = 0 ⇔ **3x − 2y + 1 = 0**.
- Phương trình tham số: x = 1 + 2t, y = 2 + 3t.

**Ví dụ C (vị trí tương đối).** d₁: x + 2y − 3 = 0; d₂: 2x + 4y + 1 = 0 ⇒ 1/2 = 2/4 ≠ −3/1 ⇒ **song song**.

**Ví dụ D (tiếp tuyến).** Đường tròn (x − 1)² + (y + 2)² = 25 và M(4; 2): 9 + 16 = 25 ⇒ M thuộc đường tròn. Tiếp tuyến: 3(x − 4) + 4(y − 2) = 0 ⇔ **3x + 4y − 20 = 0**.

**Ví dụ E (tìm tâm, bán kính).** x² + y² − 4x + 6y − 12 = 0 ⇒ a = 2, b = −3, c = −12 ⇒ R = √(4 + 9 + 12) = **5**, tâm **I(2; −3)**.

---

## 3. VÍ DỤ THỰC TẾ

### Ví dụ 1: Vùng phủ sóng wifi (đường tròn)
Router đặt tại I(2; 3) (đơn vị mét), phát sóng trong bán kính 5 m. Vùng phủ sóng: (x − 2)² + (y − 3)² ≤ 25.

- Điểm (0; 0): 4 + 9 = 13 < 25 ⇒ **bắt được sóng** (nằm trong).
- Điểm (5; 7): 9 + 16 = 25 ⇒ nằm **trên biên**, sóng chập chờn.
- Điểm (8; 3): 36 > 25 ⇒ **ngoài vùng phủ**.

Các hãng viễn thông dùng cùng mô hình để bố trí trạm phát sóng.

### Ví dụ 2: Khoảng cách từ nhà đến đường quốc lộ (khoảng cách điểm-đường thẳng)
Chọn hệ tọa độ sao cho quốc lộ là đường thẳng Δ: 3x + 4y − 12 = 0 (đơn vị km), nhà ở O(0; 0).

d = |3·0 + 4·0 − 12|/√(9 + 16) = 12/5 = **2,4 km**.

Đây là cách ứng dụng bản đồ tìm "đường ngắn nhất đến tuyến đường gần nhất". Nếu nhà là M(4; 1): d = |12 + 4 − 12|/5 = 0,8 km.

### Ví dụ 3: Chảo ăng-ten và đèn pha (parabol), quỹ đạo hành tinh (elip)
- **Chảo ăng-ten parabol** y² = 2px: mọi tia sóng song song trục, khi chạm chảo sẽ **phản xạ qua tiêu điểm F(p/2; 0)**; đặt bộ thu tại F để gom tín hiệu. Đèn pha ô tô làm ngược lại (bóng đèn ở tiêu điểm, tia sáng ra song song).
- **Quỹ đạo Trái Đất quanh Mặt Trời** là elip với Mặt Trời ở một tiêu điểm.
- **Phòng thì thầm (whispering gallery)** hình elip: nói nhỏ ở tiêu điểm này, người đứng ở tiêu điểm kia nghe rõ vì tổng đường đi MF₁ + MF₂ = 2a luôn bằng nhau.

---

## 4. GÓC NHÌN KHÁC BIỆT: HỌC HIỂU HAY HỌC VẸT?

### 4.1. So sánh

| Học vẹt | Học hiểu (ứng dụng) |
|---|---|
| Nhớ công thức khoảng cách điểm–đường thẳng | Hiểu: là **độ dài hình chiếu vuông góc**, nên chia cho |n⃗| |
| Nhớ PT đường tròn từng dạng | Hiểu: đường tròn = **tập điểm cách tâm một khoảng R**, viết công thức khoảng cách rồi bình phương |
| Học riêng ba đường conic | Nhìn chung: "tập điểm có **tổng/hiệu khoảng cách đến hai điểm cố định** không đổi" |
| Vẽ hình tay để giải | Dùng tọa độ để biến mọi dữ kiện thành **phương trình** |

### 4.2. Bẫy thường gặp
1. Nhầm **VTCP và VTPT** (nhớ: đổi chỗ, đổi dấu một tọa độ).
2. Quên điều kiện a² + b² − c > 0 khi cho phương trình đường tròn dạng khai triển.
3. Tính sai dấu tọa độ vectơ (điểm cuối **trừ** điểm đầu).
4. Quên **trị tuyệt đối** ở công thức khoảng cách và góc giữa hai đường thẳng.
5. Trong elip, nhầm c² = a² − b² (nhớ: a lớn nhất) và hypebol c² = a² + b².
6. Khi tìm tiếp tuyến, quên kiểm tra **điểm có thuộc đường tròn** hay không (nếu không thuộc, có thể có 2 tiếp tuyến, dùng d(I, Δ) = R).

### 4.3. Lợi ích thực tế
- **Bản đồ, GPS, game, robot:** mọi vị trí là tọa độ, mọi khoảng cách là công thức khoảng cách.
- **Khoa học máy tính:** đồ họa 2D/3D, thị giác máy tính, thuật toán tìm đường.
- **Thiết kế, kiến trúc, cơ khí:** vẽ kỹ thuật, gia công CNC dựa trên tọa độ.
- **Tư duy:** cách "**dịch bài toán sang ngôn ngữ số**" giúp giải quyết các bài toán không trực quan.

---

## 5. BÀI TẬP

### Dạng 1: Tọa độ điểm, vectơ
Cho A(1; 2), B(4; 6), C(0; 5). Tính AB, trung điểm AB, trọng tâm tam giác ABC, cos góc A.

### Dạng 2: Lập phương trình đường thẳng
1. Qua A(1; 2), VTPT n⃗ = (2; −1).
2. Qua A(1; 2), B(3; 5) (viết cả dạng tham số).
3. Qua M(2; 1) và song song với đường 3x − y + 5 = 0.
4. Qua M(2; 1) và vuông góc với đường 3x − y + 5 = 0.

### Dạng 3: Vị trí tương đối, góc, khoảng cách
1. Xét vị trí d₁: x + 2y − 3 = 0 và d₂: 2x + 4y + 1 = 0; d₃: 2x − y + 1 = 0.
2. Tính khoảng cách từ (1; −2) đến 3x + 4y − 5 = 0.
3. Tính góc giữa x − y = 0 và y = 0.

### Dạng 4: Đường tròn
1. Viết phương trình đường tròn tâm I(1; −2), R = 3.
2. Xác định tâm, bán kính của x² + y² − 4x + 6y − 12 = 0.
3. Đường tròn đường kính AB với A(1; 1), B(5; 5).
4. Tiếp tuyến của (x − 1)² + (y + 2)² = 25 tại M(4; 2).
5. Đường thẳng 3x + 4y + m = 0 tiếp xúc với đường tròn x² + y² = 4. Tìm m.

### Dạng 5: Conic
Tìm tiêu điểm, trục, tâm sai / tiệm cận / đường chuẩn của:
(a) 9x² + 25y² = 225; (b) x²/16 − y²/9 = 1; (c) y² = 8x.

### Dạng 6: Trắc nghiệm
**Câu 1.** Đường thẳng qua A(1; 2) nhận n⃗ = (3; −1) làm VTPT có phương trình: A. 3x − y − 1 = 0 B. 3x − y + 1 = 0 C. x + 3y − 7 = 0 D. 3x + y − 5 = 0

**Câu 2.** Khoảng cách từ O đến 3x + 4y − 10 = 0 là: A. 1 B. 2 C. 5 D. 10

**Câu 3.** Đường tròn x² + y² − 2x + 4y − 4 = 0 có bán kính: A. 2 B. 3 C. 4 D. 9

---

## ĐÁP ÁN

**Dạng 1:** AB⃗ = (3; 4) ⇒ **AB = 5**; trung điểm **(5/2; 4)**; trọng tâm **(5/3; 13/3)**. AC⃗ = (−1; 3), |AC⃗| = √10; AB⃗·AC⃗ = 9 ⇒ **cos A = 9/(5√10) ≈ 0,569** (A ≈ 55,3°).

**Dạng 2:**
1. 2(x − 1) − (y − 2) = 0 ⇔ **2x − y = 0**.
2. **3x − 2y + 1 = 0**; tham số x = 1 + 2t, y = 2 + 3t.
3. Song song ⇒ cùng VTPT (3; −1): 3(x − 2) − (y − 1) = 0 ⇔ **3x − y − 5 = 0**.
4. Vuông góc ⇒ VTPT (1; 3): (x − 2) + 3(y − 1) = 0 ⇔ **x + 3y − 5 = 0**.

**Dạng 3:**
1. d₁ ∥ d₂ (song song). d₁ ⊥ d₃ (1·2 + 2·(−1) = 0), giao điểm: (1/5; 7/5).
2. d = |3 − 8 − 5|/5 = **2**.
3. n⃗₁ = (1; −1), n⃗₂ = (0; 1): cos = 1/√2 ⇒ **45°**.

**Dạng 4:**
1. **(x − 1)² + (y + 2)² = 9**.
2. Tâm **(2; −3)**, R = √(4 + 9 + 12) = **5**.
3. Tâm (3; 3), R = AB/2 = √32/2 = 2√2 ⇒ **(x − 3)² + (y − 3)² = 8**.
4. Kiểm tra: 9 + 16 = 25 ✓. Tiếp tuyến: **3x + 4y − 20 = 0**.
5. Tâm O, R = 2: |m|/5 = 2 ⇒ **m = ±10**.

**Dạng 5:**
- (a) x²/25 + y²/9 = 1: a = 5, b = 3, c = 4 ⇒ **F(±4; 0), tâm sai e = 4/5**, trục lớn 10, trục nhỏ 6.
- (b) a = 4, b = 3, c = 5 ⇒ **F(±5; 0)**, tiệm cận **y = ±(3/4)x**, e = 5/4.
- (c) 2p = 8 ⇒ p = 4 ⇒ **F(2; 0)**, đường chuẩn **x = −2**.

**Dạng 6:** Câu 1: **A** (3(x − 1) − (y − 2) = 0 ⇔ 3x − y − 1 = 0). Câu 2: **B** (10/5). Câu 3: **B** (tâm (1; −2), R² = 1 + 4 + 4 = 9).


---

## NỐI BÀI

- **Từ Chương 4:** vectơ có tọa độ, tích vô hướng thành xx' + yy'.
- **Từ Chương 3:** công thức cos góc, khoảng cách dựa trên cosin, sin.
- **Từ Chương 2 và Xem thêm:** bờ miền nghiệm là đường thẳng; giao điểm hai đường là nghiệm hệ phương trình.
- **Từ Chương 6:** parabol y² = 2px cùng họ với y = ax².
- **Sang Chương 8:** đếm số đường thẳng qua 2 trong n điểm là C(n, 2).
- **Sợi chỉ đỏ:** đặt quán ở đâu để trong bán kính 500 m có nhiều khách nhất?



---

## GIẢI THÍCH THỰC TẾ NGOÀI ĐỜI SỐNG

### 1. Tọa độ là "địa chỉ" của mọi thứ
- **Kinh độ, vĩ độ** là tọa độ trên Trái Đất. Điện thoại của bạn luôn biết mình đang ở "(x; y)" nào.
- **Ô cờ vua "e4", bàn cờ caro, ghế rạp chiếu phim "hàng G, ghế 12", ô Excel "B7"** đều là tọa độ.
- **Màn hình điện thoại** là lưới điểm ảnh, mỗi lần chạm có tọa độ (x; y).

Khi mọi vật có tọa độ, hình học biến thành **tính toán**. Máy tính không "nhìn" hình mà chỉ xử lý các con số.

### 2. Khoảng cách: chim bay hay đường phố?
Công thức AB = √[(x_B − x_A)² + (y_B − y_A)²] là khoảng cách **đường thẳng (chim bay)**. Trong thành phố có các dãy nhà, bạn phải đi theo đường phố nên quãng đường thực tế gần với |Δx| + |Δy| (gọi là **khoảng cách Manhattan**). Ví dụ từ A(0; 0) đến B(3; 4): chim bay 5 km, đi đường phố ngang 3 và dọc 4 tổng cộng 7 km. App gọi xe ước tính quãng đường và thời gian bằng cách kết hợp cả hai ý tưởng.

### 3. Đường thẳng trong đời sống
- **Phương trình đường thẳng y = kx + b:** **k là độ dốc** (mỗi 1 đơn vị sang phải thì lên bao nhiêu), **b là giá trị ban đầu**. Cước taxi = 12 nghìn × km + 10 nghìn mở cửa là đường thẳng với k = 12, b = 10.
- **Hai đường thẳng cắt nhau = "điểm hòa vốn, điểm gặp nhau".** Gói cước A: 100 nghìn cố định + 1 nghìn/GB; gói B: 40 nghìn cố định + 3 nghìn/GB. Hai đường cắt tại 100 + x = 40 + 3x ⇒ **x = 30 GB**. Dưới 30 GB gói B rẻ hơn, trên 30 GB gói A rẻ hơn. Đây là cách chọn gói cước thông minh.
- **Hai đường vuông góc:** đường đi mới xây **ngắn nhất** nối từ nhà đến quốc lộ là đoạn vuông góc với quốc lộ, độ dài chính là khoảng cách từ điểm đến đường thẳng.

### 4. Đường tròn: "cách tâm một khoảng không đổi"
- **Vùng phủ sóng wifi, trạm phát sóng, vòi tưới cây phun tròn, vùng báo động còi hú.**
- **Tâm chấn động đất:** mỗi trạm đo biết khoảng cách đến tâm chấn (nhờ độ trễ giữa sóng P và sóng S). Mỗi trạm cho **một đường tròn**. **Ba đường tròn từ ba trạm cắt nhau tại một điểm** chính là tâm chấn.
- **GPS trên điện thoại** dùng ý tưởng tương tự: khoảng cách đến vài vệ tinh xác định vị trí (trong không gian là mặt cầu thay vì đường tròn).
- **Game:** hai vật hình tròn chạm nhau khi **khoảng cách hai tâm ≤ tổng hai bán kính**.

### 5. Elip, hypebol, parabol: ba đường cong của công nghệ và thiên nhiên
| Đường | Tính chất gốc | Ứng dụng |
|---|---|---|
| **Elip** | tổng khoảng cách đến hai tiêu điểm không đổi | quỹ đạo hành tinh quanh Mặt Trời (Mặt Trời ở một tiêu điểm); phòng thì thầm (nói nhỏ ở tiêu điểm này, nghe rõ ở tiêu điểm kia); máy tán sỏi thận dùng sóng hội tụ tại một tiêu điểm |
| **Hypebol** | **hiệu** khoảng cách đến hai tiêu điểm không đổi | định vị hàng hải bằng chênh lệch thời gian tín hiệu (hệ thống LORAN); dấu vết sóng âm thanh của máy bay siêu thanh |
| **Parabol** | cách đều tiêu điểm và đường chuẩn | chảo ăng-ten, đèn pha xe, gương kính thiên văn, bếp mặt trời |

### 6. Trong giao tiếp với máy: tọa độ hóa mọi bài toán
Muốn chương trình vẽ một hình tròn, tìm đường ngắn nhất, kiểm tra hai vật có va chạm không, ta phải:
1. Đặt hệ trục và **gán tọa độ** cho mọi vật.
2. Viết điều kiện hình học thành **phương trình, bất phương trình**.
3. Để máy tính giải.

Đây chính là "phương pháp tọa độ" mà Chương 7 dạy. Mỗi app bản đồ, game, phần mềm thiết kế đều là kết quả của ba bước trên.

### 7. Ví dụ đời thường: chọn vị trí đặt quán
Nhà bạn ở gốc O, hai con đường chính là Δ₁: x = 3 và Δ₂: y = 4 (đơn vị km). Muốn đặt quán sao cho cách **cả hai đường bằng nhau** và gần nhà nhất? Quán nằm trên đường phân giác, tức |x − 3| = |y − 4|. Ứng dụng tương tự: đặt điểm giao hàng sao cho cách hai kho bằng nhau (trung trực của hai điểm).

### 8. Sai lầm hay gặp khi dùng tọa độ ngoài đời
1. **Chọn hệ trục và đơn vị không nhất quán** (x tính bằng km, y tính bằng m).
2. **Quên bản đồ là mặt cong:** với khoảng cách ngắn, công thức phẳng chính xác; với khoảng cách rất xa (Hà Nội – TP.HCM), phải tính trên mặt cầu.
3. **Nhầm khoảng cách chim bay với thời gian đi lại** (phải tính cả đường phố, kẹt xe).

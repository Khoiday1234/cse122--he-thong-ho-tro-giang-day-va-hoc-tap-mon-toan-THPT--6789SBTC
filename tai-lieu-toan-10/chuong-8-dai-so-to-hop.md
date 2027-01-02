# CHƯƠNG 8. ĐẠI SỐ TỔ HỢP

Ký hiệu: n! (giai thừa), Aₙᵏ (chỉnh hợp), Cₙᵏ (tổ hợp), Pₙ (hoán vị).

---

## 1. ĐỊNH NGHĨA CỐT LÕI

**Đại số tổ hợp** là môn "**đếm thông minh**": đếm xem có bao nhiêu cách chọn, xếp, sắp đặt mà **không cần liệt kê từng cách**. Có hai câu hỏi cốt lõi: (1) **thứ tự có quan trọng không?** (2) **có được lặp lại không?**

---

## 2. LÝ THUYẾT KHUNG

### 2.1. Hai quy tắc đếm nền tảng

| Quy tắc | Khi dùng | Công thức |
|---|---|---|
| **Cộng** | công việc làm theo **phương án A HOẶC B** (không đồng thời) | m + n |
| **Nhân** | công việc gồm **bước 1 VÀ bước 2** (liên tiếp) | m × n |

> [!TIP]
> Mẹo nhớ: "**hoặc**" thì **cộng**, "**và**/**rồi**" thì **nhân**.

### 2.2. Giai thừa
**n! = 1·2·3·...·n**, quy ước **0! = 1**. Ví dụ 5! = 120; n! = n·(n − 1)!.

### 2.3. Hoán vị, chỉnh hợp, tổ hợp (không lặp)

| | Hoán vị Pₙ | Chỉnh hợp Aₙᵏ | Tổ hợp Cₙᵏ |
|---|---|---|---|
| **Ý nghĩa** | xếp **tất cả** n phần tử | chọn k trong n rồi **xếp thứ tự** | chọn k trong n, **không quan tâm thứ tự** |
| **Công thức** | **n!** | **n!/(n − k)!** = n(n − 1)...(n − k + 1) | **n!/(k!(n − k)!)** |
| **Thứ tự** | có | có | **không** |
| **Quan hệ** | | Aₙᵏ = k!·Cₙᵏ | Cₙᵏ = Aₙᵏ/k! |

**Tính chất của tổ hợp:**
- Cₙᵏ = Cₙⁿ⁻ᵏ (chọn k người đi = chọn n − k người ở lại).
- Cₙᵏ + Cₙᵏ⁺¹ = Cₙ₊₁ᵏ⁺¹ (công thức Pascal).
- Cₙ⁰ = Cₙⁿ = 1; Cₙ¹ = n.

### 2.4. Cây quyết định chọn công thức

1. Chọn **tất cả** phần tử và xếp lại → **hoán vị** n!.
2. Chọn **một phần** và **thứ tự quan trọng** (vị trí, chức danh khác nhau) → **chỉnh hợp**.
3. Chọn **một phần** và **thứ tự không quan trọng** (chỉ là một nhóm) → **tổ hợp**.
4. Có thể **lặp lại** (mật khẩu, số điện thoại) → **quy tắc nhân** (nᵏ).

### 2.5. Một số dạng đếm thường gặp

| Dạng | Cách làm |
|---|---|
| Hai phần tử luôn kề nhau | **gộp** thành một khối, nhân thêm 2! hoán đổi trong khối |
| Hai phần tử **không** kề nhau | **tổng − số cách kề nhau** |
| Xếp quanh bàn tròn n người | **(n − 1)!** |
| "Ít nhất một" | **tổng − "không có"** (phần bù) |
| Số có chữ số 0 đứng đầu | chữ số đầu **khác 0** (9 cách) |

### 2.6. Nhị thức Newton

**(a + b)ⁿ = Σ Cₙᵏ · aⁿ⁻ᵏ · bᵏ** (k từ 0 đến n)

- Có **n + 1** số hạng; **số hạng tổng quát** Tₖ₊₁ = Cₙᵏ·aⁿ⁻ᵏ·bᵏ.
- Hệ số cách đều hai đầu bằng nhau; tổng các hệ số (a = b = 1) bằng **2ⁿ**.
- **Tam giác Pascal** cho hệ số: hàng n gồm Cₙ⁰, Cₙ¹, ..., Cₙⁿ.

| n | Các hệ số |
|---|---|
| 0 | 1 |
| 1 | 1 1 |
| 2 | 1 2 1 |
| 3 | 1 3 3 1 |
| 4 | 1 4 6 4 1 |
| 5 | 1 5 10 10 5 1 |

### 2.7. Ví dụ giải mẫu

**Ví dụ A (tính nhanh).** C₈³ = 8·7·6/(3·2·1) = **56**; A₆² = 6·5 = **30**; C₁₀⁸ = C₁₀² = **45**.

**Ví dụ B (hệ số).** Hệ số của x² trong (1 + 2x)⁵: C₅²·2² = 10·4 = **40**.

**Ví dụ C (số hạng không chứa x).** (x + 1/x)⁴: Tₖ₊₁ = C₄ᵏ·x⁴⁻ᵏ·x⁻ᵏ = C₄ᵏ·x⁴⁻²ᵏ; không chứa x ⇔ 4 − 2k = 0 ⇔ k = 2 ⇒ **C₄² = 6**.

---

## 3. VÍ DỤ THỰC TẾ

### Ví dụ 1: Mật khẩu và mã PIN (quy tắc nhân, chỉnh hợp)
- PIN 4 chữ số (được lặp): 10·10·10·10 = **10 000** cách.
- PIN 4 chữ số **đôi một khác nhau**: A₁₀⁴ = 10·9·8·7 = **5 040** cách.
- Mật khẩu 8 ký tự từ 62 ký tự (chữ hoa, thường, số): 62⁸ ≈ **2,18·10¹⁴** cách. Vì vậy độ dài mật khẩu quan trọng hơn vài ký tự đặc biệt.

**Bài học:** số cách **tăng theo cấp số nhân** theo độ dài, nên mật khẩu dài an toàn hơn mật khẩu phức tạp nhưng ngắn.

### Ví dụ 2: Xếp chỗ, chọn đội hình (hoán vị, tổ hợp, chỉnh hợp)
- 5 bạn ngồi vào 5 ghế dài: 5! = **120** cách.
- Trong đó hai bạn thân luôn ngồi cạnh nhau: 2·4! = **48** cách; không ngồi cạnh nhau: 120 − 48 = **72** cách.
- Chọn **3 bạn đi thi** từ 10 bạn (không phân biệt vai): C₁₀³ = **120**.
- Chọn **lớp trưởng, lớp phó, thư kí** từ 10 bạn (vai khác nhau): A₁₀³ = **720** = 6 × 120 (mỗi nhóm 3 người có 3! cách phân vai).

### Ví dụ 3: Xổ số và "vì sao khó trúng"
Xổ số Lotto 6/45: chọn 6 số từ 45 số (không quan tâm thứ tự):

C₄₅⁶ = **8 145 060** cách ⇒ xác suất trúng giải độc đắc chỉ **1/8 145 060**.

Ngoài ra: chọn **đội 3 nam 2 nữ** từ 6 nam, 4 nữ: C₆³·C₄² = 20·6 = **120** cách (quy tắc nhân). Tổ hợp còn dùng trong di truyền học, thiết kế thí nghiệm, lịch thi đấu vòng tròn (n đội đấu vòng tròn một lượt có Cₙ² trận).

---

## 4. GÓC NHÌN KHÁC BIỆT: HỌC HIỂU HAY HỌC VẸT?

### 4.1. So sánh

| Học vẹt | Học hiểu (ứng dụng) |
|---|---|
| Thuộc 3 công thức A, C, P rồi chọn bừa | Tự hỏi **"thứ tự có quan trọng không?"** |
| Quên cách tính "ít nhất một" | Hiểu: "**ít nhất một = tất cả − không có cái nào**" |
| Học thuộc (a + b)ⁿ | Hiểu: mỗi số hạng là cách **chọn k thừa số b** trong n ngoặc |
| Tính toán bằng tay rất lâu | Hiểu công thức **rút gọn** (nhờ Aₙᵏ = n(n − 1)...) |

### 4.2. Bẫy thường gặp
1. **Nhầm chỉnh hợp và tổ hợp** (hỏi "có chức danh khác nhau?").
2. **Đếm trùng** hoặc **đếm thiếu** khi chia trường hợp.
3. Quên điều kiện **chữ số đầu khác 0** khi lập số.
4. Bài "ít nhất": tính trực tiếp rườm rà trong khi dùng **phần bù** nhanh hơn.
5. Dùng cộng thay vì nhân (hoặc ngược lại).
6. Xếp bàn tròn nhưng dùng n! thay vì **(n − 1)!**.
7. Nhầm Cₙᵏ với Cₙⁿ⁻ᵏ khi tính nhanh (đúng là bằng nhau, nhưng dễ chọn sai để tính).

### 4.3. Lợi ích thực tế
- **An ninh mạng:** đo độ mạnh mật khẩu bằng số tổ hợp.
- **Lập trình, thuật toán:** độ phức tạp, vét cạn, sinh hoán vị/tổ hợp, xếp lịch, tối ưu.
- **Xác suất, thống kê** (Chương 9) đều dựa trên đếm.
- **Đời sống:** đánh giá cơ hội trúng thưởng, lên lịch, ghép nhóm công bằng.

---

## 5. BÀI TẬP

### Dạng 1: Tính toán cơ bản
Tính: 5!; A₆²; C₈³; C₁₀⁸; và giải C_n² = 10; A_n² = 30.

### Dạng 2: Lập số
Từ các chữ số 1, 2, 3, 4, 5:
1. Có bao nhiêu số tự nhiên gồm 3 chữ số **khác nhau**?
2. Trong đó có bao nhiêu số **chẵn**?
3. Bao nhiêu số **lớn hơn 400**?
Ngoài ra: có bao nhiêu số tự nhiên có 3 chữ số (có thể lặp) lập từ 0 đến 9?

### Dạng 3: Chọn người
Lớp có 40 học sinh (25 nam, 15 nữ), chọn 4 bạn:
1. Có bao nhiêu cách chọn tùy ý?
2. Có **đúng 2 nữ**?
3. Có **ít nhất 1 nữ**?

### Dạng 4: Xếp chỗ
1. 6 người ngồi hàng ngang; A và B ngồi cạnh nhau; A và B không ngồi cạnh nhau.
2. 5 người ngồi quanh bàn tròn.

### Dạng 5: Nhị thức Newton
1. Khai triển (x + 1)⁴ và (2x − 1)³.
2. Tìm hệ số của x² trong (1 + 2x)⁵.
3. Tìm số hạng không chứa x trong (x + 1/x)⁴.

### Dạng 6: Trắc nghiệm
**Câu 1.** Có bao nhiêu cách xếp 4 học sinh vào 4 ghế thành hàng? A. 4 B. 16 C. 24 D. 12

**Câu 2.** Có 10 bạn, chọn ra 2 bạn làm lớp trưởng và lớp phó. Số cách là: A. 45 B. 90 C. 100 D. 20

**Câu 3.** Tổng C₅⁰ + C₅¹ + C₅² + C₅³ + C₅⁴ + C₅⁵ bằng: A. 10 B. 25 C. 32 D. 120

---

## ĐÁP ÁN

**Dạng 1:** 5! = **120**; A₆² = **30**; C₈³ = **56**; C₁₀⁸ = **45**; C_n² = 10 ⇔ n(n − 1) = 20 ⇒ **n = 5**; A_n² = 30 ⇔ n(n − 1) = 30 ⇒ **n = 6**.

**Dạng 2:**
1. A₅³ = **60**.
2. Chữ số cuối là 2 hoặc 4 (2 cách), còn lại A₄² = 12 ⇒ 2·12 = **24**.
3. Chữ số hàng trăm là 4 hoặc 5 (2 cách), hai chữ số còn lại A₄² = 12 ⇒ **24**.
4. 9·10·10 = **900**.

**Dạng 3:**
1. C₄₀⁴ = **91 390**.
2. C₂₅²·C₁₅² = 300·105 = **31 500**.
3. Tất cả − không có nữ = 91 390 − C₂₅⁴ = 91 390 − 12 650 = **78 740**.

**Dạng 4:**
1. Cạnh nhau: 2·5! = **240**; không cạnh nhau: 720 − 240 = **480**.
2. (5 − 1)! = **24**.

**Dạng 5:**
1. (x + 1)⁴ = **x⁴ + 4x³ + 6x² + 4x + 1**; (2x − 1)³ = **8x³ − 12x² + 6x − 1**.
2. C₅²·2² = **40**.
3. **6**.

**Dạng 6:** Câu 1: **C** (4! = 24). Câu 2: **B** (A₁₀² = 90, vai khác nhau). Câu 3: **C** (2⁵ = 32).


---

## NỐI BÀI

- **Từ Chương 1:** quy tắc cộng ứng với **"hoặc"**, quy tắc nhân ứng với **"và"**. Phần bù ("ít nhất một" = tất cả − "không có") cùng tinh thần **phủ định**.
- **Từ Chương 7:** số đường thẳng qua 2 trong n điểm là C(n, 2).
- **Sang Chương 9:** n(Ω), n(A) đều đếm bằng hoán vị, chỉnh hợp, tổ hợp. **Xác suất = đếm thuận lợi ÷ đếm tất cả.**
- **Sợi chỉ đỏ:** menu 6 trà × 4 topping có bao nhiêu combo? Chọn 3 nhân viên từ 10 người.



---

## GIẢI THÍCH THỰC TẾ NGOÀI ĐỜI SỐNG

### 1. Câu hỏi vàng: "Thứ tự có quan trọng không?"
| Tình huống | Thứ tự quan trọng? | Công thức |
|---|---|---|
| Chọn 3 bạn đi dự hội thảo | Không (nhóm như nhau) | **Tổ hợp** C(10, 3) = 120 |
| Chọn lớp trưởng, lớp phó, bí thư | **Có** (vai khác nhau) | **Chỉnh hợp** A(10, 3) = 720 |
| Xếp 5 bạn vào 5 ghế | Có (ghế khác nhau), dùng hết người | **Hoán vị** 5! = 120 |
| Bắt tay: mỗi cặp một lần | Không (A bắt B = B bắt A) | C(n, 2) |

### 2. "Khóa số" thật ra là khóa chỉnh hợp!
Tiếng Anh gọi là *combination lock* (khóa tổ hợp), nhưng mã **4-8-2 khác 2-8-4**, tức **thứ tự quan trọng và có thể lặp**. Khóa 3 chữ số có 10³ = **1 000** khả năng. Đây là ví dụ cho thấy **tên gọi đời thường có thể sai về mặt toán**.

### 3. Những con số đếm quen thuộc
- **Bắt tay:** 30 người trong phòng, mỗi cặp bắt tay một lần ⇒ C(30, 2) = 30·29/2 = **435 cái bắt tay**.
- **Giải bóng đá vòng tròn hai lượt, 20 đội (như Ngoại hạng Anh):** mỗi đội gặp 19 đội còn lại, mỗi cặp đấu 2 trận (sân nhà, sân khách) ⇒ 20·19 = **380 trận**.
- **Bộ bài 52 lá, chia 5 lá (poker):** C(52, 5) = **2 598 960** bộ bài khác nhau.
- **Xếp lịch, nhóm học tập:** chia 12 bạn thành các nhóm, phân công trực nhật.
- **Mã DNA:** 4 loại bazơ, một đoạn dài n vị trí có 4ⁿ khả năng, vì vậy bộ gen người đa dạng vô cùng.

### 4. Bùng nổ tổ hợp: vì sao mật khẩu dài mạnh hơn mật khẩu phức tạp?
| Mật khẩu | Số khả năng |
|---|---|
| 6 chữ số | 10⁶ = **1 triệu** |
| 8 ký tự chữ thường (26 chữ cái) | 26⁸ ≈ **209 tỉ** |
| 8 ký tự gồm chữ hoa, thường, số (62 ký tự) | 62⁸ ≈ **218 nghìn tỉ** |
| 12 ký tự gồm chữ hoa, thường, số | 62¹² ≈ **3,2·10²¹** |

Mỗi ký tự thêm vào **nhân** số khả năng lên 62 lần. Vì vậy cụm từ dài dễ nhớ ("ToiThichAnPhoBoBuoiSang") an toàn hơn mật khẩu ngắn kiểu "P@ss1". Quy tắc nhân là lý do.

### 5. Ứng dụng trong công việc
- **An ninh mạng:** ước lượng thời gian một kẻ tấn công thử hết mọi mật khẩu.
- **Lập trình viên:** cân nhắc thuật toán "vét cạn" có chạy nổi không (n! tăng rất nhanh: 10! = 3,6 triệu, 20! ≈ 2,4·10¹⁸).
- **Nhà sản xuất:** đếm số biến thể sản phẩm (màu × cỡ × chất liệu).
- **Kiểm thử phần mềm, thí nghiệm khoa học:** chọn tổ hợp các yếu tố cần kiểm tra.

### 6. Ví dụ: bao nhiêu cách xếp chỗ tiệc?
- 6 người ngồi hàng dài: 6! = **720**.
- Hai người yêu nhau luôn ngồi cạnh: gộp thành 1 khối ⇒ 2·5! = **240**.
- Hai người đang giận nhau **không** ngồi cạnh: 720 − 240 = **480**.
- Ngồi quanh **bàn tròn** 6 người: (6 − 1)! = **120** (xoay vòng không tính là khác).

### 7. Mẹo "ít nhất một" giúp tiết kiệm thời gian cả ngoài đời
Trong 40 người chọn 4, "ít nhất 1 nữ" phải chia 4 trường hợp. Dùng phần bù: **tất cả − (không có nữ)**. Ngoài đời, khi bạn tự hỏi "có ít nhất một lỗi trong hệ thống không?", cách nhanh nhất thường là tính xác suất "**không có lỗi nào**" rồi lấy 1 trừ đi.

### 8. Sai lầm hay gặp khi đếm ngoài đời
1. **Đếm trùng:** đếm "chọn A rồi chọn B" và "chọn B rồi chọn A" như hai cách khác nhau khi thực ra là một nhóm.
2. **Quên điều kiện ràng buộc** (số không bắt đầu bằng 0, hai người không ngồi cạnh nhau).
3. Dùng quy tắc **cộng** khi cần **nhân**: nhớ "hoặc thì cộng, và thì nhân".
4. Cho rằng "nhiều khả năng" nghĩa là "dễ xảy ra". Có nhiều cách không có nghĩa là xác suất cao, phải so với **tổng số khả năng** (xem Chương 9).

# XEM THÊM. PHƯƠNG TRÌNH – HỆ PHƯƠNG TRÌNH – BẤT PHƯƠNG TRÌNH

---

## 1. ĐỊNH NGHĨA CỐT LÕI

- **Phương trình**: câu hỏi "**x bằng bao nhiêu thì hai vế bằng nhau?**" (f(x) = g(x)). Các x thỏa là **nghiệm**.
- **Hệ phương trình**: nhiều phương trình phải thỏa **cùng lúc**, thường để tìm nhiều ẩn.
- **Bất phương trình**: câu hỏi "**x nằm trong khoảng nào thì một vế lớn hơn/nhỏ hơn vế kia?**". Đáp án là **một khoảng** thay vì vài số.

---

## 2. LÝ THUYẾT KHUNG

### 2.1. Phương trình, bất phương trình bậc nhất một ẩn

| Dạng | Cách giải |
|---|---|
| ax + b = 0 | a ≠ 0: x = −b/a; a = 0, b ≠ 0: vô nghiệm; a = 0, b = 0: vô số nghiệm |
| ax + b > 0 | a > 0: x > −b/a; a < 0: x < −b/a (**đổi chiều** khi nhân/chia số âm) |

**Phép biến đổi tương đương:** cộng/trừ hai vế cùng một biểu thức; nhân/chia hai vế với số khác 0 (với bất phương trình: **số âm thì đổi chiều**).

### 2.2. Phương trình bậc hai ax² + bx + c = 0 (a ≠ 0)

Δ = b² − 4ac (hoặc Δ' = b'² − ac với b = 2b').

| Δ | Nghiệm |
|---|---|
| Δ > 0 | hai nghiệm phân biệt x₁,₂ = (−b ± √Δ)/(2a) |
| Δ = 0 | nghiệm kép x = −b/(2a) |
| Δ < 0 | vô nghiệm (trong ℝ) |

**Định lí Vi-ét** (có nghiệm x₁, x₂): **S = x₁ + x₂ = −b/a; P = x₁x₂ = c/a.**

Hệ quả hay dùng:
- x₁² + x₂² = S² − 2P
- (x₁ − x₂)² = S² − 4P
- 1/x₁ + 1/x₂ = S/P (P ≠ 0)
- Hai số có tổng S, tích P là nghiệm của **x² − Sx + P = 0**.
- Nhẩm nghiệm: a + b + c = 0 ⇒ x = 1 và x = c/a; a − b + c = 0 ⇒ x = −1 và x = −c/a.

### 2.3. Phương trình quy về bậc hai

| Loại | Cách giải |
|---|---|
| **Trùng phương** ax⁴ + bx² + c = 0 | đặt t = x² (t ≥ 0) |
| **Chứa ẩn ở mẫu** | tìm **điều kiện mẫu ≠ 0**, quy đồng, **đối chiếu điều kiện** |
| **Chứa căn** | xem Chương 6 (điều kiện + bình phương + thử lại) |
| **Chứa giá trị tuyệt đối** | \|f\| = a (a ≥ 0) ⇔ f = ±a; \|f\| = \|g\| ⇔ f = ±g |

### 2.4. Bất phương trình chứa giá trị tuyệt đối
- |f(x)| < a (a > 0) ⇔ **−a < f(x) < a**
- |f(x)| > a (a > 0) ⇔ **f(x) < −a hoặc f(x) > a**

### 2.5. Bất phương trình tích, thương (lập bảng xét dấu)
1. Tìm các **nghiệm** của tử và mẫu, xếp trên trục số.
2. Xét dấu từng nhân tử trong từng khoảng.
3. Nhân dấu, chọn khoảng thỏa.
4. Chú ý: giá trị làm **mẫu = 0** luôn bị loại (dấu "ngoặc tròn").

### 2.6. Hệ phương trình bậc nhất hai ẩn

| Phương pháp | Ý tưởng |
|---|---|
| **Thế** | rút một ẩn từ phương trình này, thay vào phương trình kia |
| **Cộng đại số** | nhân hệ số cho hai hệ số cùng ẩn bằng nhau/đối nhau rồi cộng/trừ |
| **Định thức (Cramer)** | D = a₁b₂ − a₂b₁; Dₓ = c₁b₂ − c₂b₁; D_y = a₁c₂ − a₂c₁; D ≠ 0: x = Dₓ/D, y = D_y/D |

Số nghiệm: D ≠ 0: **duy nhất**; D = 0: vô nghiệm hoặc vô số nghiệm. Về hình học: hai đường thẳng **cắt / song song / trùng nhau**.

### 2.7. Hệ phương trình bậc nhất ba ẩn (phương pháp khử Gauss)
Dùng phép cộng đại số để **khử dần ẩn**, đưa về dạng "bậc thang" rồi thế ngược lên.

### 2.8. Ví dụ giải mẫu

**Ví dụ A (Vi-ét).** Phương trình x² − 5x + 3 = 0 có nghiệm x₁, x₂. Tính x₁² + x₂²:
S = 5, P = 3 ⇒ x₁² + x₂² = 25 − 6 = **19**.

**Ví dụ B (trùng phương).** x⁴ − 5x² + 4 = 0: đặt t = x² ≥ 0: t² − 5t + 4 = 0 ⇒ t = 1 hoặc t = 4 ⇒ **x = ±1; x = ±2**.

**Ví dụ C (hệ ba ẩn).** x + y + z = 6; x − y + z = 2; 2x + y − z = 1.
- Cộng (1) và (2): 2x + 2z = 8 ⇒ x + z = 4 ⇒ từ (1): **y = 2**.
- (3): 2x + 2 − z = 1 ⇒ 2x − z = −1. Cộng với x + z = 4: 3x = 3 ⇒ **x = 1, z = 3**.
- Nghiệm **(1; 2; 3)**. Thử (2): 1 − 2 + 3 = 2 ✓; (3): 2 + 2 − 3 = 1 ✓.

**Ví dụ D (bảng xét dấu).** Giải (x − 1)(x + 2)/(x − 3) ≥ 0:
Các điểm: −2, 1, 3. Xét dấu: x < −2: (−); (−2; 1): (+); (1; 3): (−); x > 3: (+).
Tập nghiệm: **[−2; 1] ∪ (3; +∞)** (3 bị loại vì làm mẫu bằng 0).

---

## 3. VÍ DỤ THỰC TẾ

### Ví dụ 1: Tính giá món ăn (hệ phương trình bậc nhất hai ẩn)
Quán có hai món: trà (t nghìn) và bánh (b nghìn).
- Nhóm 1: 2 trà + 3 bánh = 85 nghìn.
- Nhóm 2: 3 trà + 1 bánh = 75 nghìn.

Từ (2): b = 75 − 3t. Thế vào (1): 2t + 225 − 9t = 85 ⇒ −7t = −140 ⇒ **t = 20; b = 15**. Bạn biết giá từng món dù thực đơn không ghi rõ.

### Ví dụ 2: Tìm kích thước khu vườn (Vi-ét)
Khu vườn hình chữ nhật có chu vi 20 m, diện tích 24 m². Hai cạnh a, b thỏa a + b = 10, ab = 24.

⇒ a, b là nghiệm của x² − 10x + 24 = 0 ⇒ **x = 4 và x = 6**. Vườn 4 m × 6 m. Không cần "thử từng số".

### Ví dụ 3: Hai vòi nước (phương trình chứa ẩn ở mẫu)
Vòi A chảy đầy bể chậm hơn vòi B 3 giờ. Mở cả hai thì sau 2 giờ đầy bể. Gọi x là số giờ vòi A chảy một mình (x > 3):

1/x + 1/(x − 3) = 1/2 ⇒ 2(x − 3) + 2x = x(x − 3) ⇒ x² − 7x + 6 = 0 ⇒ x = 6 hoặc x = 1.

Điều kiện x > 3 nên **x = 6** (vòi A mất 6 giờ, vòi B mất 3 giờ). Nghiệm x = 1 bị loại: đó là bài học "**phải kiểm tra điều kiện**".

---

## 4. GÓC NHÌN KHÁC BIỆT: HỌC HIỂU HAY HỌC VẸT?

### 4.1. So sánh

| Học vẹt | Học hiểu (ứng dụng) |
|---|---|
| Học thuộc từng "dạng" phương trình | Hiểu: mọi dạng đều quy về **phương trình đơn giản hơn** |
| Quên đổi chiều bất phương trình | Hiểu: nhân số âm **đảo thứ tự** trên trục số |
| Giải xong là xong | Luôn **thử lại/đối chiếu điều kiện** (giống kiểm tra đáp án thực tế) |
| Đặt ẩn bừa | Đặt ẩn theo **đại lượng cần tìm** và ghi điều kiện rõ |

### 4.2. Bẫy thường gặp
1. Chia hai vế cho biểu thức có thể bằng 0 (mất nghiệm).
2. Quên **điều kiện xác định** (mẫu, căn).
3. Nhân chéo bất phương trình có ẩn ở mẫu (không biết dấu của mẫu).
4. Phương trình trùng phương: quên điều kiện **t ≥ 0**.
5. Đặt ẩn phụ rồi **quên quay lại ẩn ban đầu**.
6. Giải bài toán có lời văn xong nhưng **không đối chiếu điều kiện thực tế** (số âm, số thập phân khi cần số nguyên).

### 4.3. Lợi ích thực tế
- **Mô hình hóa đời sống:** hầu hết bài toán "tìm điều chưa biết" đều là một phương trình.
- **Kinh tế:** hệ phương trình tìm điểm hòa vốn, cân bằng cung cầu.
- **Lập trình, AI:** hệ phương trình tuyến tính là nền của đồ họa, học máy (giải hệ nhiều ẩn).
- **Ra quyết định:** bất phương trình cho biết **miền chấp nhận được** thay vì một con số duy nhất.

---

## 5. BÀI TẬP

### Dạng 1: Phương trình bậc hai, Vi-ét
1. Giải 2x² − 7x + 3 = 0.
2. Tìm m để x² − 2(m − 1)x + m² − 3 = 0 có hai nghiệm phân biệt.
3. Cho x² − 5x + 3 = 0 có hai nghiệm x₁, x₂. Tính x₁² + x₂² và 1/x₁ + 1/x₂.

### Dạng 2: Phương trình quy về bậc hai
1. x⁴ − 5x² + 4 = 0.
2. (x + 1)/(x − 1) = 2.
3. |2x − 1| = 3.

### Dạng 3: Bất phương trình
1. 3x − 5 ≤ x + 1.
2. |x − 2| < 3.
3. |x − 1| ≥ 2.
4. (x − 1)(x + 2)/(x − 3) ≥ 0.

### Dạng 4: Hệ phương trình
1. Giải: 2x + y = 5; x − y = 1.
2. Giải: x + y + z = 6; x − y + z = 2; 2x + y − z = 1.

### Dạng 5: Bài toán lời văn
Mua 3 quyển vở và 2 cây bút hết 40 nghìn; mua 2 vở và 3 bút hết 35 nghìn. Tính giá mỗi loại.

### Dạng 6: Trắc nghiệm
**Câu 1.** Tổng hai nghiệm của x² − 7x + 10 = 0 là: A. −7 B. 7 C. 10 D. −10

**Câu 2.** Phương trình x² + 2x + 3 = 0: A. vô nghiệm B. có 1 nghiệm kép C. có 2 nghiệm phân biệt D. có vô số nghiệm

**Câu 3.** Tập nghiệm của |x| < 2 là: A. (−2; 2) B. [−2; 2] C. (−∞; −2) ∪ (2; +∞) D. ∅

---

## ĐÁP ÁN

**Dạng 1:**
1. Δ = 49 − 24 = 25 ⇒ x = (7 ± 5)/4 ⇒ **x = 3; x = 1/2**.
2. Δ' = (m − 1)² − (m² − 3) = −2m + 4 > 0 ⇒ **m < 2**.
3. S = 5, P = 3 ⇒ x₁² + x₂² = **19**; 1/x₁ + 1/x₂ = **5/3**.

**Dạng 2:**
1. **x = ±1; ±2**.
2. Điều kiện x ≠ 1; x + 1 = 2x − 2 ⇒ **x = 3** (thỏa).
3. 2x − 1 = 3 hoặc 2x − 1 = −3 ⇒ **x = 2; x = −1**.

**Dạng 3:**
1. 2x ≤ 6 ⇒ **x ≤ 3**.
2. −3 < x − 2 < 3 ⇒ **−1 < x < 5**.
3. x − 1 ≤ −2 hoặc x − 1 ≥ 2 ⇒ **x ≤ −1 hoặc x ≥ 3**.
4. **[−2; 1] ∪ (3; +∞)**.

**Dạng 4:** 1. Cộng hai phương trình: 3x = 6 ⇒ **(2; 1)**. 2. **(1; 2; 3)**.

**Dạng 5:** Hệ 3v + 2b = 40; 2v + 3b = 35. Nhân (1) với 2, (2) với 3: 6v + 4b = 80; 6v + 9b = 105 ⇒ 5b = 25 ⇒ **b = 5**, v = (40 − 10)/3 = **10**. Vậy vở **10 nghìn**, bút **5 nghìn**. Thử (2): 20 + 15 = 35 ✓.

**Dạng 6:** Câu 1: **B** (S = 7). Câu 2: **A** (Δ = 4 − 12 < 0). Câu 3: **A**.


---

## NỐI BÀI

- **Từ Chương 6:** nghiệm phương trình bậc hai là hoành độ giao điểm parabol với Ox; bất phương trình bậc hai là đọc phần parabol nằm trên/dưới Ox.
- **Từ Chương 2:** hệ hai phương trình bậc nhất là giao điểm hai đường thẳng (hai bờ của miền nghiệm).
- **Sang Chương 7:** tìm giao điểm đường thẳng, đường tròn, parabol thực chất là **giải hệ phương trình**.
- **Sợi chỉ đỏ:** lãi phải ≥ 1 triệu/ngày thì giá nằm trong khoảng nào? Hòa vốn ở giá nào?



---

## GIẢI THÍCH THỰC TẾ NGOÀI ĐỜI SỐNG

### 1. Phương trình là "câu hỏi ngược"
Bình thường ta hỏi: "Biết giá, tính tiền?". Phương trình hỏi ngược lại: "**Biết tổng tiền, tính giá**" hoặc "**Muốn lãi 2 triệu thì phải bán bao nhiêu ly?**". Mỗi khi bạn nói "**phải... bao nhiêu thì vừa đủ**", bạn đang giải một phương trình.

### 2. Phương trình bậc nhất: điểm hòa vốn
Quán có chi phí cố định (thuê mặt bằng, lương) 30 triệu/tháng, mỗi ly lãi gộp 15 nghìn. Gọi x là số ly:

15 000x − 30 000 000 = 0 ⇒ **x = 2 000 ly/tháng** (khoảng 67 ly/ngày).

Bán dưới 2 000 ly thì lỗ, trên thì lãi. Chủ quán, người làm freelance, người khởi nghiệp đều tính **điểm hòa vốn** đầu tiên.

### 3. Hai người gặp nhau, đuổi kịp nhau
Xe máy chạy 40 km/h xuất phát trước ô tô 30 phút. Ô tô chạy 60 km/h đuổi theo. Gọi t là thời gian ô tô chạy (giờ):

40(t + 0,5) = 60t ⇒ 20 = 20t ⇒ **t = 1 giờ**. Ô tô bắt kịp sau 1 giờ, tại vị trí cách xuất phát 60 km.

### 4. Hệ phương trình: khi có hai ẩn chưa biết
- **Tính giá món:** hai nhóm bạn gọi món khác nhau, biết hóa đơn từng nhóm ⇒ tìm giá từng món.
- **Pha chế:** trộn dung dịch nước muối 10% và 30% để được 200 g nước muối 25%:
  x + y = 200 và 0,1x + 0,3y = 50 ⇒ **x = 50 g (loại 10%), y = 150 g (loại 30%)**. Dược sĩ, đầu bếp, thợ pha sơn đều dùng cách này.
- **Chia tiền, đầu tư:** 100 triệu chia vào hai kênh lãi 6% và 9% để thu 7,5 triệu/năm: x + y = 100 và 0,06x + 0,09y = 7,5 ⇒ **x = 50, y = 50**.

Nguyên tắc: **có bao nhiêu ẩn thì cần ít nhất bấy nhiêu phương trình độc lập** (thông tin đủ thì mới tìm được đáp án duy nhất).

### 5. Định lí Vi-ét ngoài đời: biết tổng và tích, tìm hai số
Hai cạnh mảnh vườn có chu vi 20 m, diện tích 24 m²: a + b = 10, ab = 24. Bạn không cần giải hệ, chỉ cần nghĩ "**hai số có tổng 10, tích 24 là 4 và 6**". Vi-ét là "mẹo nhẩm" của thợ đo đạc, người phân chia đất.

### 6. Bất phương trình: "khoảng chấp nhận được" trong đời sống
| Câu nói đời thường | Bất phương trình |
|---|---|
| "Tiền trả góp không nên vượt 1/3 thu nhập" | trả góp ≤ thu nhập/3 |
| "Thang máy chở tối đa 630 kg" | tổng khối lượng ≤ 630 |
| "Nhiệt độ bảo quản vắc xin từ 2 đến 8 °C" | 2 ≤ T ≤ 8 (tương đương \|T − 5\| ≤ 3) |
| "Sai số cho phép ±0,5 mm" | \|x − x₀\| ≤ 0,5 |
| "Ngủ ít nhất 7 giờ" | giờ ngủ ≥ 7 |

**Giá trị tuyệt đối** nghĩa là "**cách mốc bao xa**". |x − 5| < 3 tức x cách 5 không quá 3 đơn vị. Đây là ngôn ngữ của **dung sai** trong sản xuất: bu lông đường kính 10 mm, sai số ±0,1 mm nghĩa là |d − 10| ≤ 0,1.

### 7. Phương trình chứa ẩn ở mẫu: vì sao phải loại nghiệm?
Trong bài hai vòi nước ta tìm được x = 6 và x = 1, nhưng x = 1 bị loại vì nó làm "thời gian vòi B chảy một mình" x − 3 = −2 (âm), **vô lí ngoài đời**. Đây là bài học lớn: **nghiệm của phương trình chưa chắc là đáp án của bài toán thực tế**. Luôn đối chiếu với bối cảnh (số âm, số lẻ người, thời gian âm, mẫu bằng 0).

### 8. Ứng dụng công nghệ
- **Bảng tính, phần mềm kế toán:** giải hệ phương trình để cân đối.
- **Đồ họa, robot, kỹ thuật:** giải **hệ hàng trăm phương trình** để tính lực trong cầu, điện áp trong mạch (định luật Kirchhoff).
- **Học máy:** huấn luyện mô hình là giải hệ phương trình rất lớn (hồi quy tuyến tính).

### 9. Sai lầm hay gặp khi dùng phương trình ngoài đời
1. **Đặt ẩn không rõ** ("x là gì?" phải nói được cả đơn vị).
2. **Thiếu dữ kiện** (ít phương trình hơn số ẩn) mà vẫn cố tìm một đáp án.
3. Không **thử lại** kết quả trong bối cảnh thật.
4. Nhầm **đơn vị** (phút với giờ, nghìn với triệu).

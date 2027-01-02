# CHƯƠNG 3. HỆ THỨC LƯỢNG TRONG TAM GIÁC

---

## 1. ĐỊNH NGHĨA CỐT LÕI

**Hệ thức lượng trong tam giác** là các công thức nối **cạnh, góc, diện tích** của tam giác với nhau. Biết vài yếu tố (ví dụ 2 cạnh và 1 góc), ta tính được các yếu tố còn lại mà **không cần đo trực tiếp**.

Đây chính là công cụ để đo chiều cao cây, khoảng cách qua hồ, diện tích mảnh đất hình tam giác.

---

## 2. LÝ THUYẾT KHUNG

### 2.1. Giá trị lượng giác của góc α (0° ≤ α ≤ 180°)

Trên nửa đường tròn đơn vị, điểm M(x₀; y₀) ứng với góc α:
- **sin α = y₀**, **cos α = x₀**
- **tan α = y₀/x₀** (x₀ ≠ 0, tức α ≠ 90°)
- **cot α = x₀/y₀** (y₀ ≠ 0, tức α ≠ 0°, 180°)

**Bảng giá trị góc đặc biệt:**

| α | 0° | 30° | 45° | 60° | 90° | 120° | 135° | 150° | 180° |
|---|---|---|---|---|---|---|---|---|---|
| sin α | 0 | 1/2 | √2/2 | √3/2 | 1 | √3/2 | √2/2 | 1/2 | 0 |
| cos α | 1 | √3/2 | √2/2 | 1/2 | 0 | −1/2 | −√2/2 | −√3/2 | −1 |
| tan α | 0 | √3/3 | 1 | √3 | ∄ | −√3 | −1 | −√3/3 | 0 |
| cot α | ∄ | √3 | 1 | √3/3 | 0 | −√3/3 | −1 | −√3 | ∄ |

**Hai góc bù nhau (α và 180° − α):**
- sin(180° − α) = sin α
- cos(180° − α) = −cos α
- tan(180° − α) = −tan α
- cot(180° − α) = −cot α

**Hệ thức cơ bản:**
- sin²α + cos²α = 1
- tan α · cot α = 1
- 1 + tan²α = 1/cos²α (cos α ≠ 0)
- 1 + cot²α = 1/sin²α (sin α ≠ 0)

> [!TIP]
> Mẹo: góc **tù** (90° < α < 180°) thì cos, tan, cot **âm**, còn sin vẫn dương.

### 2.2. Ký hiệu tam giác ABC
a = BC, b = CA, c = AB; p = (a + b + c)/2 (nửa chu vi); R: bán kính đường tròn ngoại tiếp; r: bán kính đường tròn nội tiếp; h_a: đường cao hạ từ A; m_a: trung tuyến từ A.

### 2.3. Định lí cosin
- **a² = b² + c² − 2bc·cos A** (tương tự cho b², c²)
- Hệ quả: **cos A = (b² + c² − a²)/(2bc)**
- Khi A = 90° thì trở thành **định lí Pythagore**.
- *Dùng khi:* biết **2 cạnh + góc xen giữa** (tính cạnh thứ ba) hoặc biết **3 cạnh** (tính góc).

### 2.4. Định lí sin
- **a/sin A = b/sin B = c/sin C = 2R**
- *Dùng khi:* biết **1 cạnh + 2 góc**, hoặc **2 cạnh + góc đối** của một cạnh đó.

### 2.5. Công thức tính diện tích

| Công thức | Khi dùng |
|---|---|
| S = ½·a·h_a | biết cạnh và đường cao |
| S = ½·ab·sin C = ½·bc·sin A = ½·ca·sin B | biết 2 cạnh và góc xen giữa |
| S = abc/(4R) | biết 3 cạnh và R |
| S = p·r | biết nửa chu vi và r |
| **S = √[p(p−a)(p−b)(p−c)]** (Heron) | biết 3 cạnh |

### 2.6. Độ dài đường trung tuyến
**m_a² = (2b² + 2c² − a²)/4** (tương tự m_b², m_c²)

### 2.7. Giải tam giác
**Giải tam giác** là tìm mọi cạnh và góc còn lại khi đã biết vài yếu tố. Ba trường hợp thường gặp:

| Đề cho | Bước 1 | Bước 2 |
|---|---|---|
| 2 cạnh + góc xen giữa | cosin tìm cạnh còn lại | sin hoặc cosin tìm góc |
| 3 cạnh | cosin tìm góc lớn nhất | sin hoặc cosin tìm góc còn lại |
| 1 cạnh + 2 góc | tổng 3 góc = 180° tìm góc thứ ba | sin tìm các cạnh |

### 2.8. Ví dụ giải mẫu

**Ví dụ A (cosin).** Tam giác ABC có AB = 5, AC = 8, góc A = 60°. Tính BC, S, R.
- BC² = 5² + 8² − 2·5·8·cos 60° = 25 + 64 − 40 = 49 ⇒ **BC = 7**.
- S = ½·5·8·sin 60° = **10√3**.
- R = BC/(2 sin A) = 7/(2·√3/2) = **7√3/3**.

**Ví dụ B (Heron).** Tam giác a = 13, b = 14, c = 15.
- p = 21; S = √(21·8·7·6) = √7056 = **84**.
- R = abc/(4S) = 2730/336 = **8,125**; r = S/p = **4**.
- Đường cao h_b = 2S/b = 12.

**Ví dụ C (tìm góc từ 3 cạnh).** Tam giác có các cạnh 5, 7, 8. Góc đối diện cạnh 7:
cos = (5² + 8² − 7²)/(2·5·8) = 40/80 = 1/2 ⇒ góc = **60°**.

---

## 3. VÍ DỤ THỰC TẾ

### Ví dụ 1: Đo khoảng cách qua hồ (định lí cosin)
Hai điểm A, B ở hai bên hồ. Từ điểm C trên bờ, đo được CA = 200 m, CB = 300 m, góc ACB = 60°.

AB² = 200² + 300² − 2·200·300·cos 60° = 40 000 + 90 000 − 60 000 = 70 000 ⇒ **AB ≈ 264,6 m**.

Không cần bơi qua hồ vẫn biết được khoảng cách.

### Ví dụ 2: Đo chiều cao tòa nhà/tháp (tỉ số lượng giác)
Đứng cách chân tháp 50 m, ngắm đỉnh tháp với góc nâng 30°.

Chiều cao = 50 · tan 30° = 50√3/3 ≈ **28,9 m** (cộng thêm chiều cao mắt nếu cần).

Nếu không đo được khoảng cách đến chân tháp, ta đo từ hai vị trí A và B (AB = d) với hai góc nâng, rồi dùng **định lí sin** để tìm độ cao.

### Ví dụ 3: Tính diện tích mảnh đất hình tam giác (công thức Heron)
Mảnh đất có ba cạnh 13 m, 14 m, 15 m. Không cần đo đường cao:

p = 21, **S = 84 m²**. Giá đất 20 triệu/m² thì mảnh đất trị giá 1,68 tỉ đồng.

Các kỹ sư đo đạc dùng cách này với mảnh đất có hình dạng bất kỳ (chia thành các tam giác).

---

## 4. GÓC NHÌN KHÁC BIỆT: HỌC HIỂU HAY HỌC VẸT?

### 4.1. So sánh

| Học vẹt | Học hiểu (ứng dụng) |
|---|---|
| Thuộc lòng 9 công thức diện tích | Hiểu: mọi công thức đều xuất phát từ S = ½·đáy·cao |
| Nhớ cosin và sin là hai định lí "khác nhau" | Hiểu: cosin là **Pythagore mở rộng**, sin nối cạnh và góc đối |
| Chọn công thức bừa | Nhìn "đề cho gì" để chọn định lí (xem bảng 2.7) |
| Quên bảng giá trị | Vẽ nửa đường tròn, đọc tọa độ điểm |

### 4.2. Bẫy thường gặp
1. **Quên đổi chế độ máy tính** (độ/radian).
2. Dùng định lí sin khi tìm góc nhưng **bỏ sót trường hợp góc tù** (sin α = sin (180° − α)).
3. Áp dụng cosin sai góc (góc phải nằm **giữa** hai cạnh đã dùng).
4. Nhầm công thức trung tuyến (có chia 4).
5. Quên tổng ba góc bằng 180°.
6. Kết quả có cạnh âm hoặc cos ngoài [−1; 1] là tín hiệu **đã tính sai**.

### 4.3. Lợi ích thực tế
- **Đo đạc, xây dựng, trắc địa, định vị GPS** đều dựa trên tam giác.
- **Đồ họa/game 3D:** tính góc, khoảng cách giữa các điểm.
- **Vật lí:** phân tích lực, vận tốc (hợp lực bằng cosin).
- **Rèn tư duy** "chọn công cụ phù hợp với dữ kiện".

---

## 5. BÀI TẬP

### Dạng 1: Giá trị lượng giác
1. Tính sin 150°, cos 120°, tan 135°.
2. Cho sin α = 3/5 và α là góc tù. Tính cos α, tan α.
3. Chứng minh: sin²α + cos²α = 1 với α = 120°.

### Dạng 2: Định lí cosin, sin
1. Tam giác ABC có b = 8, c = 5, A = 60°. Tính a.
2. Tam giác ABC có A = 60°, B = 45°, a = 10. Tính b.
3. Tam giác có ba cạnh 5, 7, 8. Tìm góc lớn nhất.

### Dạng 3: Diện tích, bán kính
1. Tam giác cạnh 13, 14, 15. Tính S, R, r.
2. Tam giác ABC có b = 6, c = 8, A = 30°. Tính S.

### Dạng 4: Trung tuyến
Tam giác ABC vuông tại A, AB = 3, AC = 4. Tính trung tuyến AM và trung tuyến kẻ từ B.

### Dạng 5: Bài toán thực tế
Hai tàu rời cảng cùng lúc: tàu A đi theo hướng Bắc với vận tốc 30 km/h, tàu B đi hướng lệch 120° so với tàu A với vận tốc 40 km/h. Sau 2 giờ hai tàu cách nhau bao nhiêu km?

### Dạng 6: Trắc nghiệm
**Câu 1.** sin 150° bằng: A. −1/2 B. 1/2 C. √3/2 D. −√3/2

**Câu 2.** Tam giác có a = 4, b = 5, c = 6 thì cos C bằng: A. 1/8 B. 3/4 C. 1/2 D. −1/8

**Câu 3.** Tam giác có a = 6, b = 8, c = 10 có bán kính đường tròn ngoại tiếp R bằng: A. 3 B. 4 C. 5 D. 10

---

## ĐÁP ÁN

**Dạng 1:**
1. sin 150° = 1/2; cos 120° = −1/2; tan 135° = −1.
2. cos² = 1 − 9/25 = 16/25; góc tù nên **cos α = −4/5**, tan α = sin/cos = **−3/4**.
3. (√3/2)² + (−1/2)² = 3/4 + 1/4 = 1 ✓.

**Dạng 2:**
1. a² = 64 + 25 − 2·8·5·(1/2) = 49 ⇒ **a = 7**.
2. C = 75° (không cần). b = a·sin B/sin A = 10·(√2/2)/(√3/2) = **10√6/3 ≈ 8,16**.
3. Góc lớn nhất đối cạnh lớn nhất (8): cos = (25 + 49 − 64)/(2·5·7) = 10/70 = 1/7 ⇒ góc ≈ **81,8°**.

**Dạng 3:**
1. S = 84; R = 8,125; r = 4.
2. S = ½·6·8·sin 30° = **12**.

**Dạng 4:** BC = 5. AM = BC/2 = **2,5** (trung tuyến ứng cạnh huyền). Trung tuyến từ B: m_b² = (2a² + 2c² − b²)/4 với a = BC = 5, c = AB = 3, b = AC = 4: (50 + 18 − 16)/4 = 13 ⇒ **m_b = √13 ≈ 3,61**.

**Dạng 5:** Sau 2 giờ: OA = 60 km, OB = 80 km, góc AOB = 120°. AB² = 60² + 80² − 2·60·80·cos 120° = 3600 + 6400 + 4800 = 14 800 ⇒ **AB ≈ 121,7 km**.

**Dạng 6:**
- Câu 1: **B**.
- Câu 2: **A** (cos C = (16 + 25 − 36)/(2·4·5) = 5/40 = 1/8).
- Câu 3: **C** (tam giác vuông, R = cạnh huyền/2 = 5).


---

## NỐI BÀI

- **Từ lớp dưới:** định lí cosin là **Pythagore mở rộng** (góc A = 90° thì cos A = 0).
- **Sang Chương 4:** định lí cosin được chứng minh bằng vectơ: từ BC⃗ = AC⃗ − AB⃗, bình phương hai vế (tích vô hướng) ⇒ a² = b² + c² − 2bc·cos A. Hai chương là một.
- **Sang Chương 7:** công thức góc và khoảng cách giữa hai đường thẳng dựa trên cos và sin của chương này.
- **Sợi chỉ đỏ:** Mặt bằng quán hình tam giác, đo 3 cạnh rồi tính diện tích, dựng biển hiệu cao bao nhiêu.



---

## GIẢI THÍCH THỰC TẾ NGOÀI ĐỜI SỐNG

### 1. Sin, cos, tan nói bằng lời thường
- **tan α = "độ dốc"**: đi ngang 1 đơn vị thì lên cao bao nhiêu. Biển báo "**dốc 10%**" nghĩa là tan α = 0,1 ⇒ α ≈ **5,7°**. Dốc 100% tức tan α = 1 ⇒ 45°.
- **sin α** = độ cao chia đoạn đường **thực tế đi** (cạnh huyền). Đi 100 m trên dốc 30° thì bạn lên cao 100·sin 30° = **50 m**.
- **cos α** = phần "đi ngang thực sự" chia đoạn đường đi. Đi 100 m trên dốc 30° thì bạn tiến ngang 100·cos 30° ≈ 86,6 m.

### 2. Cầu thang: vì sao có cái dễ leo, có cái mệt?
Cầu thang có bậc cao 17 cm, rộng 28 cm: tan α = 17/28 ≈ 0,607 ⇒ α ≈ **31,3°**. Thiết kế thoải mái thường quanh 30° đến 35°. Cầu thang cao 20 cm, rộng 20 cm có tan α = 1 ⇒ **45°**, dốc đứng, dễ mỏi chân và nguy hiểm. Thợ xây dùng tan để chọn kích thước bậc.

### 3. Thợ xây kiểm tra góc vuông bằng tam giác 3 – 4 – 5
Muốn biết góc tường có vuông không, thợ đo 3 m trên cạnh này, 4 m trên cạnh kia, rồi đo đường chéo. Nếu đường chéo **đúng 5 m** thì 3² + 4² = 5² và góc vuông (định lí Pythagore đảo, trường hợp đặc biệt của định lí cosin với cos 90° = 0). Đây là cách làm ngoài công trường từ hàng nghìn năm nay, không cần thiết bị đắt tiền.

### 4. Đo cái không thể với tới
| Cần đo | Cách làm | Công cụ |
|---|---|---|
| Chiều cao cây, cột cờ | đo bóng và so với bóng cây gậy có độ cao biết trước; hoặc đứng cách gốc d, đo góc nâng α: h = d·tan α | tỉ số lượng giác |
| Bề rộng con sông | chọn hai điểm trên cùng một bờ, đo khoảng cách và hai góc tới một cây bên kia | định lí sin |
| Khoảng cách qua hồ, vực | đo hai cạnh và góc xen giữa từ một điểm trên bờ | định lí cosin |
| Diện tích mảnh đất | đo 3 cạnh (hoặc chia mảnh đất thành các tam giác) | công thức Heron |

### 5. Công nghệ bạn dùng mỗi ngày
- **GPS:** vệ tinh cho biết khoảng cách đến điện thoại của bạn. Từ ba khoảng cách, thiết bị tìm được vị trí (phương pháp tam giác hóa).
- **Bản đồ, đo đạc địa chính:** lưới tam giác phủ cả quốc gia (tam giác đạc).
- **Thiết kế mái nhà, cầu thang, đường dốc cho người khuyết tật:** độ dốc khuyến nghị thường nhỏ (ví dụ khoảng 1/12 ≈ 8,3%).
- **Game 3D và phim hoạt hình:** hiển thị vật thể dựa trên các tam giác nhỏ và góc ánh sáng (cos của góc tới quyết định độ sáng).
- **Năng lượng mặt trời:** tấm pin hứng nhiều nhất khi tia nắng vuông góc bề mặt. Tấm nghiêng α so với phương vuông góc thì hiệu suất giảm theo **cos α**.

### 6. Vì sao cos của góc tù lại âm? Hình dung đời thường
Khi bạn đi trên đường, thành phần chuyển động **theo hướng mục tiêu** là cos α. Nếu góc α > 90° (bạn đi lệch ra xa mục tiêu), bạn đang **đi lùi**, và cos α < 0 đúng là "tiến triển âm". Vì thế trong định lí cosin, góc tù làm cạnh đối diện **dài hơn** so với Pythagore.

### 7. Sai lầm hay gặp khi áp vào thực tế
1. **Sai số đo:** đo góc lệch 1° có thể làm chiều cao tính ra sai vài chục cm. Nên đo nhiều lần rồi lấy trung bình (Chương 5).
2. **Nhầm chế độ máy tính:** độ và radian cho kết quả khác hẳn.
3. **Quên chiều cao người đo** khi dùng h = d·tan α (phải cộng chiều cao từ mặt đất đến mắt).
4. **Mặt đất không bằng phẳng:** các công thức giả định tam giác nằm trong một mặt phẳng.

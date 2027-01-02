# CHƯƠNG 2. BẤT PHƯƠNG TRÌNH VÀ HỆ BẤT PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN

---

## 1. ĐỊNH NGHĨA CỐT LÕI

**Bất phương trình bậc nhất hai ẩn** là một "điều kiện" dạng `ax + by ≤ c` (hoặc `<`, `>`, `≥`), trong đó a, b không đồng thời bằng 0. Mỗi cặp số (x₀; y₀) thỏa điều kiện đó gọi là một **nghiệm**. Tập hợp tất cả nghiệm vẽ ra trên mặt phẳng Oxy là **một nửa mặt phẳng**.

**Hệ bất phương trình** là nhiều điều kiện cùng lúc, nên miền nghiệm là **phần chung (giao)** của các nửa mặt phẳng.

Hiểu đơn giản: mỗi bất phương trình là một "giới hạn" (ngân sách, thời gian, nguyên liệu), còn miền nghiệm là **mọi lựa chọn khả thi** nằm trong giới hạn đó.

---

## 2. LÝ THUYẾT KHUNG

### 2.1. Các khái niệm

| Khái niệm | Nội dung |
|---|---|
| Dạng tổng quát | ax + by < c; ax + by ≤ c; ax + by > c; ax + by ≥ c (a² + b² ≠ 0) |
| Nghiệm | Cặp (x₀; y₀) thay vào thì được mệnh đề đúng |
| Đường thẳng biên (bờ) | d: ax + by = c |
| Miền nghiệm | Nửa mặt phẳng bờ d (chứa hoặc không chứa d) |

### 2.2. Quy trình biểu diễn miền nghiệm (4 bước)

1. **Vẽ đường thẳng d**: ax + by = c (tìm 2 điểm, thường là giao với hai trục).
   - Dấu `≤`, `≥`: vẽ **nét liền** (bờ thuộc miền nghiệm).
   - Dấu `<`, `>`: vẽ **nét đứt** (bờ không thuộc miền nghiệm).
2. **Chọn điểm thử** không nằm trên d (ưu tiên gốc O(0; 0) nếu c ≠ 0).
3. **Thay tọa độ điểm thử** vào bất phương trình:
   - Đúng: miền nghiệm là nửa mặt phẳng **chứa** điểm thử.
   - Sai: miền nghiệm là nửa mặt phẳng **không chứa** điểm thử.
4. **Kết luận** (gạch bỏ phần không thuộc miền nghiệm, hoặc tô phần thuộc miền nghiệm).

### 2.3. Trường hợp đặc biệt (hay gặp)

| Bất phương trình | Bờ d | Miền nghiệm |
|---|---|---|
| x > 0 | trục Oy (nét đứt) | nửa mặt phẳng bên **phải** Oy |
| x ≥ 0 | trục Oy (nét liền) | bên phải Oy, gồm cả Oy |
| y ≥ 0 | trục Ox | nửa mặt phẳng **phía trên** Ox |
| x ≤ k | đường thẳng đứng x = k | bên trái đường x = k |
| y ≤ k | đường ngang y = k | phía dưới đường y = k |

### 2.4. Hệ bất phương trình bậc nhất hai ẩn
- Miền nghiệm của hệ = **giao** các miền nghiệm của từng bất phương trình.
- Cách làm: vẽ lần lượt từng bất phương trình trên **cùng một hệ trục**, phần được tô/gạch chung là miền nghiệm.
- Miền nghiệm có thể là: miền đa giác (lồi) **giới hạn**, miền **không giới hạn**, hoặc **rỗng** (vô nghiệm).

### 2.5. Bài toán tối ưu (ứng dụng quan trọng)

Tìm giá trị lớn nhất/nhỏ nhất của **F(x; y) = mx + ny** trên miền nghiệm là đa giác lồi.

> [!IMPORTANT]
> **Định lí:** F đạt giá trị lớn nhất và nhỏ nhất **tại các đỉnh** của đa giác miền nghiệm.

Quy trình:
1. Vẽ miền nghiệm của hệ ràng buộc.
2. Xác định **tọa độ các đỉnh** (giải hệ hai phương trình đường biên giao nhau).
3. Tính F tại từng đỉnh.
4. So sánh, chọn giá trị lớn nhất/nhỏ nhất.

### 2.6. Ví dụ giải mẫu

**Ví dụ A.** Biểu diễn miền nghiệm của `2x + y ≤ 4`.
- Bờ d: 2x + y = 4 đi qua (2; 0) và (0; 4), nét liền.
- Thử O(0; 0): 0 ≤ 4 (đúng) ⇒ miền nghiệm là nửa mặt phẳng bờ d **chứa gốc O**, kể cả bờ.

**Ví dụ B.** Tìm max, min của F = 3x + 2y trên miền nghiệm của hệ:
x ≥ 0, y ≥ 0, x + y ≤ 4, x ≤ 3.

- Các đỉnh của miền nghiệm: O(0; 0), A(3; 0), B(3; 1) (giao của x = 3 và x + y = 4), C(0; 4).
- Tính F:
  - F(O) = 0
  - F(A) = 9
  - F(B) = 3·3 + 2·1 = 11
  - F(C) = 8
- **Kết luận:** max F = 11 tại (3; 1); min F = 0 tại (0; 0).

---

## 3. VÍ DỤ THỰC TẾ

### Ví dụ 1: Ngân sách mua đồ dùng học tập
Bút xanh giá 4 nghìn, bút đỏ giá 6 nghìn. Bạn có tối đa 50 nghìn. Gọi x, y là số bút xanh, bút đỏ:

> 4x + 6y ≤ 50 ⇔ 2x + 3y ≤ 25, với x, y ∈ ℕ.

- Mua 5 bút xanh, 4 bút đỏ: 2·5 + 3·4 = 22 ≤ 25 ⇒ **khả thi** (tốn 44 nghìn).
- Mua 8 bút xanh, 5 bút đỏ: 16 + 15 = 31 > 25 ⇒ **vượt ngân sách**.

Miền nghiệm chính là tập mọi "giỏ hàng" mua nổi.

### Ví dụ 2: Lên thực đơn đủ dinh dưỡng (hệ bất phương trình)
Mỗi ngày bạn cần ít nhất 60 g protein và không quá 2000 kcal. Gọi x (suất cơm gà, 30 g protein, 600 kcal) và y (suất salad, 10 g protein, 200 kcal):

- 30x + 10y ≥ 60 ⇔ 3x + y ≥ 6 (đủ protein)
- 600x + 200y ≤ 2000 ⇔ 3x + y ≤ 10 (không quá calo)
- x ≥ 0, y ≥ 0

Hai điều kiện "kẹp" 3x + y giữa 6 và 10, tạo thành một **dải** miền nghiệm. Đây là cách các chuyên gia dinh dưỡng lập thực đơn.

### Ví dụ 3: Xưởng sản xuất tối đa hóa lợi nhuận (bài toán tối ưu)
Xưởng làm bánh làm x mẻ bánh quy và y mẻ bánh bông lan. Mỗi ngày tối đa 5 giờ lò nướng (mỗi mẻ cần 1 giờ) và 8 kg bột (quy: 2 kg, bông lan: 1 kg). Lãi: 2 triệu/mẻ quy, 3 triệu/mẻ bông lan.

- Ràng buộc: x ≥ 0, y ≥ 0, x + y ≤ 5, 2x + y ≤ 8.
- Các đỉnh: (0; 0), (4; 0), (3; 2) (giải x + y = 5 và 2x + y = 8), (0; 5).
- Lợi nhuận F = 2x + 3y:
  - F(0; 0) = 0
  - F(4; 0) = 8
  - F(3; 2) = 12
  - F(0; 5) = 15

**Kết luận:** làm 0 mẻ bánh quy và 5 mẻ bánh bông lan để lãi **15 triệu** là tối ưu.

---

## 4. GÓC NHÌN KHÁC BIỆT: HỌC HIỂU HAY HỌC VẸT?

### 4.1. So sánh

| Học vẹt | Học hiểu (ứng dụng) |
|---|---|
| Nhớ "nét liền/nét đứt" theo thuộc lòng | Hiểu: dấu có "bằng" thì bờ cũng là nghiệm ⇒ liền |
| Nhớ "thay điểm O rồi tô" máy móc | Hiểu: điểm thử chỉ để biết **phía nào** thỏa điều kiện |
| Gặp bài tối ưu thì tính sai các đỉnh | Hiểu: "đi tới biên là đạt cực trị" nên chỉ cần xét đỉnh |
| Đề đổi chữ là bí | Đổi bối cảnh vẫn mô hình hóa được |

### 4.2. Bẫy thường gặp
1. Quên điều kiện **x ≥ 0, y ≥ 0** khi đề nói về số lượng.
2. Đề yêu cầu **số nguyên** (số bút, số mẻ) nhưng lại lấy nghiệm thập phân.
3. Nhầm nét liền/nét đứt.
4. Thử điểm nằm **trên** đường biên.
5. Tính sai tọa độ đỉnh (giải hệ sai) rồi kết luận sai cực trị.
6. Quên so sánh **tất cả** các đỉnh.

### 4.3. Lợi ích thực tế
- **Ra quyết định có ràng buộc:** ngân sách, thời gian, công sức (tối đa hóa niềm vui trong giới hạn).
- **Nền tảng của "quy hoạch tuyến tính"** dùng trong kinh tế, vận tải, sản xuất, trí tuệ nhân tạo.
- **Rèn tư duy "khả thi":** chia bài toán thành *điều kiện* và *mục tiêu*.

---

## 5. BÀI TẬP

### Dạng 1: Kiểm tra cặp số có là nghiệm không
Cặp nào là nghiệm của `3x + y > 4`: (1; 1), (2; 0), (0; 3)?

### Dạng 2: Biểu diễn miền nghiệm
Biểu diễn miền nghiệm của: (a) `x − 2y < 4`; (b) `2x + 3y ≥ 6`.

### Dạng 3: Hệ bất phương trình
Xác định miền nghiệm của hệ `x ≥ 0; y ≥ 0; x + y ≤ 5; 2x + y ≤ 8`. Tìm GTLN và GTNN của F = 2x + 3y.

### Dạng 4: Bài toán thực tế
Bạn có 100 nghìn. Vở giá 8 nghìn, bút giá 5 nghìn. Gọi x là số vở, y là số bút. Lập bất phương trình biểu diễn giới hạn và kiểm tra (5; 10) có mua được không?

### Dạng 5: Trắc nghiệm
**Câu 1.** Cặp số nào là nghiệm của `x + 2y ≤ 3`?
A. (2; 1) B. (1; 1) C. (3; 1) D. (0; 2)

**Câu 2.** Miền nghiệm của `x + y ≤ 2` có chứa điểm nào?
A. (1; 2) B. (2; 1) C. (0; 0) D. (3; 0)

**Câu 3.** Miền nghiệm của `y > 0` là:
A. nửa mặt phẳng trên Ox, gồm cả Ox B. nửa mặt phẳng trên Ox, không gồm Ox C. nửa mặt phẳng dưới Ox D. cả mặt phẳng

---

## ĐÁP ÁN

**Dạng 1:** (1; 1): 3 + 1 = 4 > 4 sai. (2; 0): 6 > 4 đúng. (0; 3): 3 > 4 sai. Vậy chỉ có **(2; 0)** là nghiệm.

**Dạng 2:**
- (a) Bờ x − 2y = 4 đi qua (4; 0), (0; −2), nét đứt. Thử O: 0 < 4 đúng ⇒ miền chứa O, không kể bờ.
- (b) Bờ 2x + 3y = 6 đi qua (3; 0), (0; 2), nét liền. Thử O: 0 ≥ 6 sai ⇒ miền **không chứa O**, kể cả bờ.

**Dạng 3:** Đỉnh: (0; 0), (4; 0), (3; 2), (0; 5). F lần lượt: 0, 8, 12, 15. **Max F = 15 tại (0; 5); min F = 0 tại (0; 0).**

**Dạng 4:** 8x + 5y ≤ 100 (x, y ∈ ℕ). Với (5; 10): 40 + 50 = 90 ≤ 100 ⇒ **mua được**.

**Dạng 5:**
- Câu 1: **B** (1 + 2 = 3 ≤ 3).
- Câu 2: **C** (0 ≤ 2).
- Câu 3: **B** (dấu `>` nên không gồm bờ Ox).


---

## NỐI BÀI

- **Từ Chương 1:** hệ bất phương trình là phép **"và"**, nên miền nghiệm là **giao** các miền. Mỗi bất phương trình là một mệnh đề chứa biến, và cặp số (x; y) làm nó đúng là nghiệm.
- **Sang Chương 6:** bất phương trình **một ẩn** bậc hai là bản một chiều của bài này (miền nghiệm là khoảng trên trục số).
- **Sang Chương 7:** đường thẳng biên ax + by = c chính là phương trình đường thẳng, sẽ được khai thác kỹ bằng VTPT, khoảng cách.
- **Sợi chỉ đỏ:** Quán trà sữa bị giới hạn vốn, nguyên liệu, nên cần miền nghiệm để tìm phương án lãi nhất. Xem [00-ban-do-lien-ket.md](00-ban-do-lien-ket.md).



---

## GIẢI THÍCH THỰC TẾ NGOÀI ĐỜI SỐNG

### 1. Dịch lời nói đời thường sang dấu bất phương trình
| Bạn nghe thấy | Dấu |
|---|---|
| "tối đa", "không quá", "không vượt quá", "nhiều nhất" | **≤** |
| "tối thiểu", "ít nhất", "không dưới" | **≥** |
| "vượt quá", "hơn", "trên" | **>** |
| "dưới", "thấp hơn" | **<** |

Ví dụ: "Miễn phí vận chuyển cho đơn **từ** 300 nghìn" ⇒ giá trị đơn ≥ 300 (có dấu bằng). "Vé trẻ em cho bé **dưới** 1,2 m" ⇒ chiều cao < 1,2 (bé đúng 1,2 m thì chưa được miễn).

### 2. Vì sao miền nghiệm là "một vùng" chứ không phải một con số?
Ngoài đời, bạn hiếm khi có đúng **một** lựa chọn. Ngân sách 100 nghìn cho phép mua rất nhiều "tổ hợp" vở và bút. Miền nghiệm là **toàn bộ các lựa chọn khả thi**. Sau đó bạn chọn cái tốt nhất trong vùng đó dựa vào mục tiêu (rẻ nhất, vui nhất, lãi cao nhất).

### 3. Vì sao cực trị nằm ở "đỉnh"?
Mục tiêu dạng F = mx + ny thay đổi **đều đặn** (như một con dốc thẳng). Đứng giữa miền thì luôn có hướng đi mà F tốt lên, nên bạn cứ đi cho tới khi **chạm biên**, rồi trượt dọc biên tới **đỉnh**. Nói đời thường: **tối ưu thường xảy ra khi dùng hết một hoặc hai nguồn lực hạn chế** (hết vốn, hết giờ máy, hết nguyên liệu).

### 4. Ứng dụng thật ngoài đời
- **Hãng hàng không:** xếp lịch phi công, tổ bay, máy bay sao cho đủ người, đủ giờ nghỉ, chi phí thấp.
- **Nông nghiệp, chăn nuôi:** lập khẩu phần thức ăn đủ đạm, đủ năng lượng, **rẻ nhất** (bài toán khẩu phần là ví dụ kinh điển).
- **Quảng cáo:** chia ngân sách giữa Facebook, Google, TikTok sao cho đạt nhiều khách nhất mà không vượt ngân sách.
- **Logistics:** phân bổ đơn hàng cho kho, xe, shipper.
- **Bản thân bạn:** phân bổ thời gian ôn Toán và Văn trong 6 giờ/ngày khi mỗi môn cần tối thiểu một lượng giờ.

### 5. Bài toán đời thường: chia thời gian ôn thi
Một ngày bạn có tối đa 6 giờ. Gọi x là giờ ôn Toán, y là giờ ôn Văn:
- x + y ≤ 6 (tổng thời gian)
- x ≥ 2 (Toán cần ít nhất 2 giờ)
- y ≥ 1 (Văn cần ít nhất 1 giờ)

Mỗi cặp (x; y) nằm trong miền nghiệm là **một kế hoạch học hợp lệ**. Nếu điểm Toán "đáng giá" hơn (mỗi giờ Toán tăng 2 điểm, Văn tăng 1 điểm), F = 2x + y, thì tối ưu ở đỉnh x = 5, y = 1 (F = 11), tức dồn thời gian vào môn có hiệu quả cao hơn nhưng **vẫn giữ mức tối thiểu cho môn còn lại**.

### 6. Lưu ý khi đem mô hình vào thực tế
- Số lượng đồ vật, số người phải là **số nguyên**. Nếu đỉnh ra 3,5 ly thì phải kiểm tra các điểm nguyên lân cận.
- Mô hình chỉ đúng nếu các hệ số (giá, thời gian) **ổn định**. Giá nguyên liệu đổi thì phải tính lại.
- Mô hình **không tính yếu tố con người** (mệt mỏi, hứng thú). Hãy coi kết quả là gợi ý, không phải mệnh lệnh.

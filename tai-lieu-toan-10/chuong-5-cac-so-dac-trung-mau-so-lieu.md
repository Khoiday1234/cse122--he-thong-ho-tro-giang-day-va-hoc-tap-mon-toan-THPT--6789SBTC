# CHƯƠNG 5. CÁC SỐ ĐẶC TRƯNG CỦA MẪU SỐ LIỆU KHÔNG GHÉP NHÓM

---

## 1. ĐỊNH NGHĨA CỐT LÕI

**Các số đặc trưng** là vài con số "đại diện" giúp tóm tắt cả một bảng số liệu dài. Có hai nhóm:
- **Đo mức độ trung tâm** ("số liệu thường ở đâu?"): số trung bình, trung vị, mốt, tứ phân vị.
- **Đo mức độ phân tán** ("số liệu dao động nhiều hay ít?"): khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn.

---

## 2. LÝ THUYẾT KHUNG

Mẫu số liệu: x₁, x₂, ..., xₙ (n là cỡ mẫu).

### 2.1. Nhóm đo xu thế trung tâm

| Đại lượng | Định nghĩa / Công thức | Ưu điểm | Nhược điểm |
|---|---|---|---|
| **Số trung bình** x̄ | x̄ = (x₁ + ... + xₙ)/n | dùng mọi số liệu | **bị ảnh hưởng mạnh** bởi giá trị ngoại lệ |
| **Trung vị** Mₑ | sắp xếp tăng dần; n lẻ: số ở giữa; n chẵn: trung bình cộng hai số giữa | **không bị ảnh hưởng** bởi ngoại lệ | không dùng hết mọi giá trị |
| **Mốt** Mₒ | giá trị xuất hiện **nhiều nhất** (có thể có nhiều mốt hoặc không có) | dùng cho cả dữ liệu không phải số | không phản ánh độ lớn |
| **Tứ phân vị** | chia mẫu (đã sắp xếp) thành 4 phần bằng nhau về số lượng | xem hình dáng phân phối | cần sắp xếp |

**Cách tìm tứ phân vị (Q₁, Q₂, Q₃):**
1. Sắp xếp mẫu tăng dần.
2. **Q₂ = Mₑ** (trung vị cả mẫu).
3. **Q₁** = trung vị của **nửa dưới** (các số nhỏ hơn Q₂).
4. **Q₃** = trung vị của **nửa trên** (các số lớn hơn Q₂).
   - Nếu n lẻ, khi chia nửa thì **loại Q₂ ra** (nửa dưới và nửa trên không chứa Mₑ).

### 2.2. Nhóm đo độ phân tán

| Đại lượng | Công thức | Ý nghĩa |
|---|---|---|
| **Khoảng biến thiên** R | R = x_max − x_min | độ rộng của toàn mẫu |
| **Khoảng tứ phân vị** ΔQ | ΔQ = Q₃ − Q₁ | độ rộng của **50% dữ liệu ở giữa** |
| **Phương sai** s² | s² = (1/n)·Σ(xᵢ − x̄)² = **(1/n)·Σxᵢ² − x̄²** | độ lệch bình phương trung bình so với x̄ |
| **Độ lệch chuẩn** s | s = √(s²) | cùng đơn vị với dữ liệu, dễ hiểu hơn phương sai |

> [!TIP]
> Công thức rút gọn s² = (trung bình của bình phương) − (bình phương của trung bình) thường tính nhanh hơn.

### 2.3. Giá trị ngoại lệ (outlier)
Giá trị x bị coi là **ngoại lệ** nếu:

**x < Q₁ − 1,5·ΔQ** hoặc **x > Q₃ + 1,5·ΔQ**

### 2.4. Chọn đại lượng nào?

| Tình huống | Nên dùng |
|---|---|
| Dữ liệu cân đối, không ngoại lệ | Số trung bình, độ lệch chuẩn |
| Có ngoại lệ hoặc lệch mạnh (lương, giá nhà) | **Trung vị**, khoảng tứ phân vị |
| Dữ liệu phân loại (màu, size áo) | Mốt |
| So sánh độ ổn định hai nhóm cùng mức trung bình | Độ lệch chuẩn (nhỏ hơn thì **đều hơn**) |

### 2.5. Tính chất khi biến đổi dữ liệu
Nếu mỗi giá trị đổi thành **y = kx + c**:
- Trung bình: ȳ = k·x̄ + c
- Phương sai: s_y² = **k²·s_x²** (cộng c **không** đổi phương sai)
- Độ lệch chuẩn: s_y = |k|·s_x

### 2.6. Ví dụ giải mẫu

**Ví dụ A.** Mẫu (n = 8): 2, 4, 4, 5, 6, 7, 8, 8.
- x̄ = 44/8 = **5,5**.
- Mₑ = (5 + 6)/2 = **5,5**. Mốt: **4 và 8** (mỗi số xuất hiện 2 lần).
- Q₂ = 5,5; Q₁ = trung vị (2, 4, 4, 5) = **4**; Q₃ = trung vị (6, 7, 8, 8) = **7,5**.
- R = 8 − 2 = **6**; ΔQ = 7,5 − 4 = **3,5**.
- Độ lệch: −3,5; −1,5; −1,5; −0,5; 0,5; 1,5; 2,5; 2,5. Bình phương: 12,25; 2,25; 2,25; 0,25; 0,25; 2,25; 6,25; 6,25 (tổng 32). **s² = 32/8 = 4, s = 2.**
- Ngoại lệ: hàng rào dưới 4 − 5,25 = −1,25; hàng rào trên 7,5 + 5,25 = 12,75 ⇒ **không có ngoại lệ**.

**Ví dụ B (phát hiện ngoại lệ).** Mẫu (n = 9): 2, 3, 3, 4, 4, 5, 5, 6, 30.
- Q₂ = 4; Q₁ = trung vị (2, 3, 3, 4) = 3; Q₃ = trung vị (5, 5, 6, 30) = 5,5.
- ΔQ = 2,5; hàng rào trên = 5,5 + 3,75 = 9,25 ⇒ **30 là ngoại lệ**.
- Trung bình = 62/9 ≈ 6,9 (bị kéo lên), trong khi trung vị vẫn là 4.

---

## 3. VÍ DỤ THỰC TẾ

### Ví dụ 1: "Lương trung bình" có thể đánh lừa bạn
Công ty nhỏ có 7 người, lương (triệu/tháng): 8, 9, 9, 10, 10, 11, **100** (giám đốc).

- Trung bình = 157/7 ≈ **22,4 triệu** (nghe rất hấp dẫn).
- Trung vị = **10 triệu** (đúng với phần lớn nhân viên).
- Mốt = 9 và 10.

Quảng cáo tuyển dụng thường nói "lương trung bình 22 triệu". Người hiểu thống kê sẽ hỏi "**trung vị bao nhiêu?**".

### Ví dụ 2: Hai bạn cùng điểm trung bình nhưng ai ổn định hơn?
- Bạn An: 6, 7, 8, 9, 10 → x̄ = 8; s² = (4 + 1 + 0 + 1 + 4)/5 = 2; **s ≈ 1,41**.
- Bạn Bình: 2, 6, 8, 10, 14 → x̄ = 8; s² = (36 + 4 + 0 + 4 + 36)/5 = 16; **s = 4**.

Cùng trung bình 8, nhưng An **ổn định** hơn nhiều. Bình có lúc rất thấp, lúc rất cao. Người phụ trách tuyển chọn đội thi thường chọn người ổn định.

### Ví dụ 3: Thời gian di chuyển đến trường
Một bạn ghi lại 8 ngày đi học (phút): 20, 22, 22, 25, 25, 28, 30, 60 (hôm bị tắc đường).

- Trung bình = 232/8 = 29; trung vị = (25 + 25)/2 = **25**.
- Q₁ = 22, Q₃ = 29 (trung vị của 25, 28, 30, 60), ΔQ = 7; hàng rào trên = 29 + 10,5 = 39,5 ⇒ **60 là ngoại lệ** (tắc đường).

Muốn biết "đi học thường mất bao lâu", dùng trung vị 25 phút, còn khi lên kế hoạch "đề phòng", nhìn vào giá trị cao nhất (60). Hiểu sự khác biệt này giúp lên kế hoạch hợp lí hơn.

---

## 4. GÓC NHÌN KHÁC BIỆT: HỌC HIỂU HAY HỌC VẸT?

### 4.1. So sánh

| Học vẹt | Học hiểu (ứng dụng) |
|---|---|
| Học thuộc công thức phương sai | Hiểu: "**mỗi điểm lệch khỏi trung bình bao xa, lấy trung bình bình phương**" |
| Luôn dùng số trung bình | Biết **khi nào** dùng trung vị/mốt |
| Tính Q₁, Q₃ sai chỗ chia nửa | Hiểu: Q₁, Q₃ là "trung vị của nửa dưới/nửa trên" |
| Không hiểu vì sao bình phương | Hiểu: bình phương để không triệt tiêu số âm/dương và **phạt nặng** sai lệch lớn |

### 4.2. Bẫy thường gặp
1. **Quên sắp xếp** trước khi tìm trung vị, tứ phân vị.
2. Khi n lẻ, **quên loại Q₂** ra khi tìm Q₁, Q₃.
3. Nhầm phương sai với độ lệch chuẩn (nhớ khai căn).
4. Tính trung vị khi n chẵn nhưng lấy một số giữa thay vì trung bình hai số giữa.
5. Nhầm khoảng biến thiên R với khoảng tứ phân vị ΔQ.
6. Kết luận "phương sai nhỏ hơn ⇒ tốt hơn" mà quên xét **ngữ cảnh** (điểm số thì cao mới tốt).

### 4.3. Lợi ích thực tế
- **Đọc tin tức và quảng cáo tỉnh táo:** "lương trung bình", "giá nhà trung bình", "thời gian giao hàng trung bình".
- **Kinh doanh, đầu tư:** độ lệch chuẩn = **đo rủi ro** (lợi nhuận dao động).
- **Khoa học dữ liệu, AI:** chuẩn hóa dữ liệu, phát hiện bất thường (ngoại lệ) đều dùng các đại lượng này.
- **Đời sống:** đánh giá độ ổn định của bản thân (điểm, giờ ngủ, chi tiêu).

---

## 5. BÀI TẬP

### Dạng 1: Tính các số đặc trưng
Cho mẫu số liệu: 5, 7, 7, 8, 9, 10, 12, 14. Tính: x̄, Mₑ, Mₒ, Q₁, Q₂, Q₃, R, ΔQ, s², s.

### Dạng 2: Phát hiện ngoại lệ
Cho mẫu: 2, 3, 3, 4, 4, 5, 5, 6, 30. Tìm các giá trị ngoại lệ.

### Dạng 3: So sánh độ ổn định
Hai lô sản phẩm có kích thước: Lô 1: 10, 12, 14; Lô 2: 8, 12, 16. Lô nào đồng đều hơn?

### Dạng 4: Biến đổi dữ liệu
Mẫu có trung bình 6 và phương sai 4. Nếu mỗi giá trị được nhân 2 rồi cộng 1 thì trung bình, phương sai, độ lệch chuẩn mới là bao nhiêu?

### Dạng 5: Chọn đại lượng phù hợp
Một khu phố có 9 căn nhà, giá (tỉ đồng): 2, 2,2, 2,3, 2,5, 2,6, 2,8, 3, 3,2, **25** (biệt thự). Nên dùng số trung bình hay trung vị để mô tả "giá nhà điển hình"? Vì sao?

### Dạng 6: Trắc nghiệm
**Câu 1.** Trung vị của mẫu 2, 5, 1, 7, 9 là: A. 1 B. 2 C. 5 D. 7

**Câu 2.** Khoảng biến thiên của mẫu ở Câu 1 là: A. 6 B. 7 C. 8 D. 9

**Câu 3.** Phương sai của mẫu 1, 3, 5 là: A. 2 B. 8/3 C. 4 D. 3

---

## ĐÁP ÁN

**Dạng 1:** n = 8, tổng = 72.
- Dãy đã sắp xếp: 5, 7, 7, 8, 9, 10, 12, 14 ⇒ x̄ = 72/8 = **9**; Mₑ = (8 + 9)/2 = **8,5**; Mₒ = **7**.
- Q₁ = trung vị (5, 7, 7, 8) = **7**; Q₂ = 8,5; Q₃ = trung vị (9, 10, 12, 14) = **11**.
- R = 14 − 5 = **9**; ΔQ = 11 − 7 = **4**.
- Độ lệch: −4, −2, −2, −1, 0, 1, 3, 5 ⇒ bình phương: 16, 4, 4, 1, 0, 1, 9, 25 (tổng 60). **s² = 7,5; s ≈ 2,74.**

**Dạng 2:** Q₁ = 3, Q₃ = 5,5, ΔQ = 2,5. Hàng rào: dưới 3 − 3,75 = −0,75; trên 5,5 + 3,75 = 9,25. ⇒ **30 là ngoại lệ**.

**Dạng 3:** Cả hai có x̄ = 12. s₁² = (4 + 0 + 4)/3 = 8/3; s₂² = (16 + 0 + 16)/3 = 32/3. **Lô 1 đồng đều hơn.**

**Dạng 4:** Trung bình = 2·6 + 1 = **13**; phương sai = 2²·4 = **16**; độ lệch chuẩn = **4**.

**Dạng 5:** Nên dùng **trung vị** (= 2,6 tỉ), vì giá 25 tỉ là ngoại lệ kéo trung bình lên khoảng 5,07 tỉ (không đại diện cho đa số căn).

**Dạng 6:**
- Câu 1: sắp xếp 1, 2, 5, 7, 9 ⇒ **C** (5).
- Câu 2: 9 − 1 = **C** (8).
- Câu 3: x̄ = 3; s² = (4 + 0 + 4)/3 = **B** (8/3).


---

## NỐI BÀI

- **Sang Chương 6 (cầu nối hay):** f(t) = Σ(xᵢ − t)² là một **tam thức bậc hai theo t**, đạt nhỏ nhất tại **t = x̄**. Vì sao số trung bình là "tâm" của dữ liệu? Đỉnh parabol trả lời.
- **Sang Chương 9:** làm thí nghiệm nhiều lần, **tần suất** tiến gần **xác suất**. Thống kê là dữ liệu, xác suất là lý thuyết.
- **Từ Chương 1:** "x là ngoại lệ nếu x < Q₁ − 1,5ΔQ **hoặc** x > Q₃ + 1,5ΔQ" là mệnh đề dùng phép **hoặc**.
- **Sợi chỉ đỏ:** 30 ngày doanh thu quán cho biết ngày "bình thường" là bao nhiêu và ngày nào bất thường.



---

## GIẢI THÍCH THỰC TẾ NGOÀI ĐỜI SỐNG

### 1. Mỗi con số đặc trưng trả lời một câu hỏi đời thường
| Số | Câu hỏi đời thường | Ví dụ |
|---|---|---|
| Trung bình | "Nếu chia đều thì mỗi người được bao nhiêu?" | chia hóa đơn nhóm bạn |
| Trung vị | "Người **ở giữa** hàng có mức thế nào?" | thu nhập của người điển hình |
| Mốt | "Cái nào **phổ biến nhất**?" | cỡ áo bán chạy, món gọi nhiều nhất |
| Khoảng biến thiên | "Từ thấp nhất đến cao nhất cách nhau bao xa?" | nhiệt độ cao nhất và thấp nhất trong ngày |
| Tứ phân vị | "Một nửa số người nằm trong khoảng nào?" | 50% học sinh điểm từ Q₁ đến Q₃ |
| Độ lệch chuẩn | "Mọi người có **đồng đều** không hay chênh lệch lớn?" | độ ổn định |

### 2. "Trung bình" nói dối như thế nào?
- **Lương trung bình của cả nước** thường cao hơn **lương trung vị** vì một số ít người thu nhập rất cao kéo trung bình lên. Người lao động điển hình gần với trung vị hơn.
- **"Con sông sâu trung bình 1 m"** vẫn có chỗ sâu 3 m nhấn chìm bạn. Trung bình che mất **độ phân tán**.
- **Giá nhà "trung bình" của một khu** có thể bị kéo lên bởi vài căn biệt thự, trung vị phản ánh giá điển hình tốt hơn.
- **Thời gian chờ xe buýt "trung bình 10 phút"** có thể là lúc 2 phút, lúc 25 phút. Bạn cần biết độ lệch chuẩn để biết nên ra trạm sớm bao nhiêu.

Quy tắc đời thường: **luôn hỏi hai câu: "điển hình là bao nhiêu?" (trung tâm) và "dao động nhiều không?" (phân tán)**.

### 3. Độ lệch chuẩn = "rủi ro" và "độ ổn định"
- **Đầu tư:** hai quỹ có lãi trung bình 8%/năm, quỹ A dao động ±2%, quỹ B dao động ±15%. Độ lệch chuẩn lớn nghĩa là **rủi ro** lớn (có năm lãi cao, có năm lỗ nặng).
- **Sản xuất:** hộp sữa ghi 180 ml; nhà máy tốt có độ lệch chuẩn rất nhỏ (hộp nào cũng quanh 180 ml). Độ lệch chuẩn lớn nghĩa là có hộp thiếu, có hộp tràn, **kiểm soát chất lượng kém**.
- **Học tập:** hai bạn cùng điểm trung bình 8, bạn ổn định (lệch chuẩn nhỏ) là người **đáng tin cậy**, bạn dao động mạnh có thể rất giỏi lúc này, kém lúc khác.
- **Thể thao:** vận động viên có kết quả ổn định thường thắng giải dài hơi.

### 4. Ngoại lệ không phải lúc nào cũng là "rác dữ liệu"
Quy tắc 1,5·ΔQ chỉ **đánh dấu** giá trị bất thường. Bạn cần hỏi thêm **vì sao**:
- **Lỗi nhập liệu?** (gõ thừa số 0: điểm 100 thay vì 10.) ⇒ sửa hoặc loại.
- **Sự kiện đặc biệt?** (doanh thu tăng vọt dịp khuyến mãi, hôm mưa bão.) ⇒ giữ lại và ghi chú.
- **Dấu hiệu bất thường quan trọng?** (giao dịch thẻ ngân hàng bất thường ⇒ cảnh báo gian lận; nhịp tim bất thường ⇒ cảnh báo sức khỏe.)

Ngân hàng, bệnh viện, hệ thống an ninh mạng dùng chính ý tưởng này để **phát hiện điều bất thường**.

### 5. Ví dụ thực tế đọc số liệu
- **Kết quả xét nghiệm** thường ghi "khoảng tham chiếu" (ví dụ đường huyết lúc đói từ 3,9 đến 5,6 mmol/L). Khoảng này được xây từ phân bố của nhiều người khỏe mạnh (ý tưởng gần với tứ phân vị và độ lệch chuẩn), nên một chỉ số ra ngoài khoảng chỉ là **tín hiệu để bác sĩ xem xét**, không tự động là bệnh.
- **Biểu đồ hộp (boxplot)** trên báo và báo cáo: hộp là từ Q₁ đến Q₃, vạch giữa là trung vị, chấm lẻ là ngoại lệ.
- **Bảng xếp hạng:** "top 10%" nghĩa là điểm của bạn nằm trên phân vị thứ 90.

### 6. Mẹo chọn "con số đại diện" khi bạn báo cáo
| Tình huống | Nên báo cáo |
|---|---|
| Dữ liệu đối xứng, không ngoại lệ (chiều cao, điểm thi chuẩn) | trung bình + độ lệch chuẩn |
| Dữ liệu lệch, có ngoại lệ (lương, giá nhà, thời gian giao hàng) | trung vị + khoảng tứ phân vị |
| Dữ liệu dạng loại (màu, cỡ giày) | mốt |
| Quyết định có rủi ro | **thêm** giá trị nhỏ nhất, lớn nhất (tình huống xấu nhất) |

### 7. Sai lầm hay gặp khi dùng thống kê ngoài đời
1. Lấy **mẫu quá nhỏ** hoặc **thiên lệch** (chỉ hỏi bạn thân) rồi kết luận cho cả lớp.
2. Chỉ nhìn trung bình, **bỏ qua độ phân tán**.
3. So sánh trung bình của hai nhóm mà không xem có **ngoại lệ** kéo lệch.
4. Suy diễn **nhân quả** từ số liệu chỉ cho thấy **tương quan** (ăn kem nhiều và đuối nước cùng tăng vào mùa hè, không phải kem gây đuối nước).

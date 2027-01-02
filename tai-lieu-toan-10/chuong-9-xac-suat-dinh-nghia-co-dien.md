# CHƯƠNG 9. TÍNH XÁC SUẤT THEO ĐỊNH NGHĨA CỔ ĐIỂN

---

## 1. ĐỊNH NGHĨA CỐT LÕI

**Xác suất** là con số từ 0 đến 1 đo **mức độ "dễ xảy ra"** của một sự kiện. Khi mọi kết quả có cơ hội như nhau, xác suất = **(số kết quả thuận lợi) ÷ (tổng số kết quả có thể)**.

Xác suất 0 nghĩa là **không thể xảy ra**, xác suất 1 nghĩa là **chắc chắn xảy ra**.

---

## 2. LÝ THUYẾT KHUNG

### 2.1. Các khái niệm

| Khái niệm | Nội dung | Ví dụ (tung xúc xắc) |
|---|---|---|
| **Phép thử ngẫu nhiên** | hành động mà kết quả không đoán trước được | tung xúc xắc |
| **Không gian mẫu Ω** | tập **mọi kết quả** có thể | Ω = {1; 2; 3; 4; 5; 6}, n(Ω) = 6 |
| **Biến cố A** | tập con của Ω (các kết quả "thuận lợi") | A: "ra mặt chẵn" = {2; 4; 6} |
| **Biến cố đối Ā** | Ā = Ω \ A ("A không xảy ra") | "ra mặt lẻ" |
| **Biến cố chắc chắn / không thể** | Ω / ∅ | ra số ≤ 6 / ra số 7 |
| **Hợp A ∪ B** | "A **hoặc** B xảy ra" | |
| **Giao A ∩ B** (AB) | "A **và** B cùng xảy ra" | |
| **Xung khắc** | A ∩ B = ∅ (không cùng xảy ra) | "ra 1" và "ra 2" |
| **Độc lập** | A xảy ra hay không **không ảnh hưởng** B | hai lần tung liên tiếp |

### 2.2. Định nghĩa cổ điển của xác suất

**Điều kiện:** các kết quả trong Ω là **đồng khả năng** (khả năng xảy ra như nhau), Ω **hữu hạn**.

**P(A) = n(A) / n(Ω)**

### 2.3. Tính chất

| Tính chất | Công thức |
|---|---|
| Giới hạn | 0 ≤ P(A) ≤ 1 |
| Biến cố chắc chắn, không thể | P(Ω) = 1; P(∅) = 0 |
| **Biến cố đối** | **P(Ā) = 1 − P(A)** |
| **Cộng** (xung khắc) | P(A ∪ B) = P(A) + P(B) |
| **Cộng** (tổng quát) | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |
| **Nhân** (độc lập) | **P(A ∩ B) = P(A)·P(B)** |

### 2.4. Quy trình giải bài xác suất (4 bước)

1. **Xác định phép thử**, kiểm tra các kết quả có **đồng khả năng** không.
2. **Tính n(Ω)** (thường bằng hoán vị/chỉnh hợp/tổ hợp của Chương 8).
3. **Tính n(A)** (chia trường hợp hoặc dùng biến cố đối).
4. **Kết luận P(A) = n(A)/n(Ω)**, rút gọn phân số.

> [!TIP]
> Bài có "ít nhất một", hãy nghĩ ngay: **P = 1 − P(không có cái nào)**.

### 2.5. Ví dụ giải mẫu

**Ví dụ A (hai xúc xắc).** Tung hai xúc xắc cân đối: n(Ω) = 36.
- Tổng bằng 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) ⇒ 6 ⇒ **P = 1/6**.
- Tổng ≥ 10: (4,6), (5,5), (6,4), (5,6), (6,5), (6,6) ⇒ 6 ⇒ **P = 1/6**.
- Tổng chẵn: 18 ⇒ **P = 1/2**.

**Ví dụ B (túi bi).** Túi có 5 bi đỏ, 3 bi xanh; lấy ngẫu nhiên 2 viên: n(Ω) = C₈² = 28.
- Cùng màu: C₅² + C₃² = 10 + 3 = 13 ⇒ **P = 13/28**.
- Khác màu: 5·3 = 15 ⇒ **P = 15/28** (kiểm tra: 13/28 + 15/28 = 1 ✓).

**Ví dụ C (phần bù).** Hộp có 4 bi đỏ, 6 bi xanh; lấy 3 bi. P(ít nhất 1 đỏ) = 1 − P(cả 3 xanh) = 1 − C₆³/C₁₀³ = 1 − 20/120 = **5/6**.

---

## 3. VÍ DỤ THỰC TẾ

### Ví dụ 1: Bốc thăm chọn người trực nhật
Lớp có 40 bạn (25 nam, 15 nữ). Thầy bốc thăm ngẫu nhiên 4 bạn trực nhật. n(Ω) = C₄₀⁴ = 91 390.

- P(cả 4 đều nam) = C₂₅⁴/C₄₀⁴ = 12 650/91 390 ≈ **0,138**.
- P(ít nhất 1 nữ) = 1 − 0,138 ≈ **0,862** (rất cao, nên "trực nhật toàn nam" khó xảy ra).
- P(đúng 2 nữ) = C₂₅²·C₁₅²/C₄₀⁴ = 31 500/91 390 ≈ **0,345**.

Nếu một tổ toàn nam được chọn, có thể có điều gì đó không ngẫu nhiên. Thống kê dùng chính ý tưởng này để **phát hiện thiên vị**.

### Ví dụ 2: Xổ số, "có thể trúng không?"
Vé Lotto 6/45: n(Ω) = C₄₅⁶ = 8 145 060.
- P(trúng độc đắc) = **1/8 145 060 ≈ 0,0000123%**.

Để dễ hình dung: xác suất này **xấp xỉ** xác suất tung 23 lần đồng xu liên tiếp đều ngửa (1/2²³ = 1/8 388 608). Mua 1 vé mỗi tuần, trung bình phải chờ khoảng **156 000 năm** mới trúng độc đắc. Hiểu xác suất giúp bạn coi xổ số như giải trí, không phải kế hoạch làm giàu.

### Ví dụ 3: Hai xạ thủ và tình huống chọn đội (biến cố độc lập)
Hai xạ thủ bắn độc lập, xác suất trúng lần lượt 0,8 và 0,7:
- Cả hai cùng trúng: 0,8·0,7 = **0,56**.
- Ít nhất một người trúng: 1 − 0,2·0,3 = **0,94**.
- Đúng một người trúng: 0,8·0,3 + 0,2·0,7 = 0,24 + 0,14 = **0,38**.

Đây là nền tảng của việc **dự phòng**: thêm một hệ thống dự phòng độc lập (phanh dự phòng, máy chủ dự phòng) làm rủi ro thất bại giảm theo tích.

---

## 4. GÓC NHÌN KHÁC BIỆT: HỌC HIỂU HAY HỌC VẸT?

### 4.1. So sánh

| Học vẹt | Học hiểu (ứng dụng) |
|---|---|
| Thuộc P(A) = n(A)/n(Ω) rồi thế số | **Kiểm tra** các kết quả có đồng khả năng không |
| Đếm n(Ω) thiếu/thừa | Hiểu: **n(Ω) và n(A) phải đếm cùng một cách** (cùng xét thứ tự hoặc cùng không) |
| Nhớ "ít nhất" là cộng nhiều trường hợp | Nghĩ ngay **phần bù** |
| Coi "xác suất thấp" là "không thể" | Biết: **thấp không phải bằng 0**, và sự kiện hiếm vẫn xảy ra khi thử đủ nhiều lần |

### 4.2. Bẫy thường gặp
1. **Không đồng khả năng:** "Ngày mai trời mưa hay không? Xác suất 1/2" (sai, vì hai kết quả không đồng khả năng).
2. **Đếm Ω và A không cùng tiêu chuẩn:** Ω dùng tổ hợp mà A dùng chỉnh hợp.
3. Nhầm **xung khắc** với **độc lập** (hai biến cố xung khắc có xác suất dương thì **không độc lập**).
4. Quên trừ P(A ∩ B) khi hai biến cố **không xung khắc**.
5. **Ngụy biện con bạc:** đồng xu vừa ra ngửa 5 lần, lần sau vẫn 1/2 ngửa (các lần thử độc lập).
6. Hai xúc xắc: coi (1,6) và (6,1) là **một** kết quả (thực tế là hai).
7. Rút gọn phân số chưa hết, hoặc viết xác suất > 1.

### 4.3. Lợi ích thực tế
- **Quyết định dưới sự bất định:** bảo hiểm, đầu tư, y tế (tính rủi ro tác dụng phụ, độ chính xác xét nghiệm).
- **Lập trình, AI:** thuật toán ngẫu nhiên, học máy, lọc thư rác đều dựa trên xác suất.
- **Chống bị lừa:** nhận ra các chiêu trò "may mắn", "trúng thưởng", "bói toán".
- **Tư duy:** tập quen với "**mọi kết luận đều có mức độ chắc chắn**", không chỉ "đúng/sai".

---

## 5. BÀI TẬP

### Dạng 1: Không gian mẫu, biến cố
Tung đồng xu cân đối 3 lần liên tiếp. Tính n(Ω) và xác suất của các biến cố: (a) có ít nhất 2 mặt ngửa; (b) có đúng 1 mặt ngửa; (c) cả 3 lần giống nhau.

### Dạng 2: Hai xúc xắc
Tung hai xúc xắc. Tính xác suất: (a) tổng bằng 8; (b) tích là số chẵn; (c) hai mặt giống nhau.

### Dạng 3: Chọn vật, chọn người
Hộp có 4 bi đỏ và 6 bi xanh, lấy ngẫu nhiên 3 bi. Tính xác suất: (a) cả 3 bi xanh; (b) đúng 1 bi đỏ; (c) ít nhất 1 bi đỏ.

### Dạng 4: Chọn số
Chọn ngẫu nhiên một số từ 1 đến 20. Tính xác suất số đó: (a) chia hết cho 3; (b) chia hết cho 2 **hoặc** 3; (c) là số nguyên tố.

### Dạng 5: Lập số ngẫu nhiên
Chọn ngẫu nhiên một số tự nhiên có 3 chữ số. Tính xác suất số đó chia hết cho 5.

### Dạng 6: Biến cố độc lập
Hai xạ thủ bắn độc lập với xác suất trúng 0,8 và 0,7. Tính xác suất (a) cả hai trúng; (b) ít nhất một trúng; (c) đúng một trúng.

### Dạng 7: Trắc nghiệm
**Câu 1.** Tung xúc xắc, xác suất ra mặt có số chấm là số nguyên tố là: A. 1/6 B. 1/3 C. 1/2 D. 2/3

**Câu 2.** Nhóm có 3 nam, 2 nữ; chọn 2 người. Xác suất chọn được 2 nữ là: A. 1/10 B. 1/5 C. 2/5 D. 3/10

**Câu 3.** Nếu P(A) = 0,3 thì P(Ā) bằng: A. 0,3 B. 0,7 C. 1,3 D. −0,3

---

## ĐÁP ÁN

**Dạng 1:** n(Ω) = 2³ = 8.
- (a) HHH, HHT, HTH, THH ⇒ 4/8 = **1/2**.
- (b) HTT, THT, TTH ⇒ **3/8**.
- (c) HHH, TTT ⇒ 2/8 = **1/4**.

**Dạng 2:** n(Ω) = 36.
- (a) (2,6), (3,5), (4,4), (5,3), (6,2) ⇒ **5/36**.
- (b) P(tích lẻ) = (3·3)/36 = 1/4 ⇒ P(tích chẵn) = **3/4**.
- (c) 6/36 = **1/6**.

**Dạng 3:** n(Ω) = C₁₀³ = 120.
- (a) C₆³ = 20 ⇒ **1/6**.
- (b) 4·C₆² = 60 ⇒ **1/2**.
- (c) 1 − 1/6 = **5/6**.

**Dạng 4:** n(Ω) = 20.
- (a) 3, 6, 9, 12, 15, 18 ⇒ 6/20 = **3/10**.
- (b) 10 + 6 − 3 (trùng: 6, 12, 18) = 13 ⇒ **13/20**.
- (c) 2, 3, 5, 7, 11, 13, 17, 19 ⇒ 8/20 = **2/5**.

**Dạng 5:** n(Ω) = 900 (từ 100 đến 999); số chia hết cho 5: 100, 105, ..., 995 ⇒ 180 số ⇒ P = 180/900 = **1/5**.

**Dạng 6:** (a) 0,8·0,7 = **0,56**. (b) 1 − 0,2·0,3 = **0,94**. (c) 0,8·0,3 + 0,2·0,7 = **0,38**.

**Dạng 7:** Câu 1: **C** (2, 3, 5 ⇒ 3/6). Câu 2: **A** (C₂²/C₅² = 1/10). Câu 3: **B**.


---

## NỐI BÀI (ĐÓNG VÒNG VỀ CHƯƠNG 1)

- **Từ Chương 8:** mọi phép đếm n(Ω), n(A) dùng tổ hợp, chỉnh hợp.
- **Từ Chương 5:** tần suất trong thí nghiệm xấp xỉ xác suất.
- **Từ Chương 1 (vòng tròn khép lại):** biến cố là **mệnh đề về kết quả phép thử**.
  - A ∪ B ↔ "A **hoặc** B"
  - A ∩ B ↔ "A **và** B"
  - Ā ↔ "**không** A" (phủ định)
  - A xung khắc B ↔ "A và B không cùng đúng"
- **Sợi chỉ đỏ:** khuyến mãi bốc thăm trúng thưởng với xác suất bao nhiêu? Hôm nay ít nhất 1 khách mua combo?



---

## GIẢI THÍCH THỰC TẾ NGOÀI ĐỜI SỐNG

### 1. Xác suất nói bằng lời thường
| Xác suất | Nghĩa là | Cảm giác đời thường |
|---|---|---|
| 0 | không thể | sáng mai Mặt Trời mọc ở phía tây |
| 0,01 (1%) | rất hiếm | trúng giải nhỏ khi mua vài vé |
| 0,5 | tung đồng xu | "năm ăn năm thua" |
| 0,9 | rất có thể | gần như chắc |
| 1 | chắc chắn | tung xúc xắc ra số từ 1 đến 6 |

"70% mưa" không có nghĩa trời mưa 70% thời gian. Nó nghĩa là trong **100 ngày có điều kiện khí quyển giống hôm nay**, khoảng 70 ngày có mưa tại khu vực dự báo.

### 2. Nghịch lý sinh nhật: trực giác đánh lừa ta
Trong lớp chỉ **23 người**, xác suất có ít nhất hai người **trùng ngày sinh** đã vượt **50%** (khoảng 50,7%). Với 40 người là khoảng 89%.

Vì sao? Ta không so một người với một người (chỉ 1/365), mà có C(23, 2) = **253 cặp** để xét. Tính theo biến cố đối:

P(ít nhất hai người trùng) = 1 − P(không ai trùng) = 1 − (365·364·...·343)/365²³ ≈ 0,507.

Bài học: khi có nhiều cặp, **trùng hợp xảy ra thường xuyên hơn bạn nghĩ**. Đó là lý do "sao hôm nay mình gặp lại đúng người đó" không hề hiếm như cảm giác.

### 3. Hai đứa con: bài toán hay nhầm
Gia đình có hai con. Các khả năng đồng khả năng: (trai, trai), (trai, gái), (gái, trai), (gái, gái).
- Biết **con đầu là trai**: còn (trai, trai), (trai, gái) ⇒ xác suất con thứ hai là trai = **1/2**.
- Biết **ít nhất một con là trai**: còn ba khả năng ⇒ xác suất cả hai là trai = **1/3**.

Thông tin nhìn giống nhau nhưng cho xác suất khác nhau. Khi dùng xác suất cổ điển, **liệt kê đúng không gian mẫu** quan trọng hơn mọi công thức.

### 4. Xổ số, cờ bạc, "thần may mắn"
- **Mỗi lần quay độc lập.** Đồng xu vừa ngửa 5 lần, lần sau vẫn **50/50**. Tin rằng "phải đến lượt sấp" là **ngụy biện con bạc**.
- **Lotto 6/45:** xác suất trúng độc đắc 1/8 145 060. Nhà cái thiết kế sao cho **tổng tiền trả thưởng nhỏ hơn tổng tiền người chơi bỏ ra**, nên chơi lâu dài thì người chơi thường thua.
- **"Số lâu chưa về" hay "số đẹp":** với xổ số ngẫu nhiên, bộ số 1-2-3-4-5-6 có xác suất **bằng** bộ số bất kỳ. Chỉ khác ở chỗ nhiều người cùng chọn nên trúng thì phải chia giải.

### 5. Bảo hiểm và an toàn: xác suất nhỏ nhưng hậu quả lớn
- **Bảo hiểm** hoạt động vì công ty có dữ liệu để ước lượng xác suất rủi ro trên số đông; với hàng triệu khách, số vụ xảy ra khá ổn định dù từng người khó đoán.
- **Hậu quả, không chỉ xác suất:** tai nạn hàng không hiếm (xác suất nhỏ) nhưng hậu quả rất nặng, nên ngành hàng không đầu tư an toàn đặc biệt. Đội mũ bảo hiểm tốn vài giây, xác suất tai nạn mỗi chuyến nhỏ, nhưng hậu quả không đội là rất lớn.
- **Thiết bị dự phòng:** nếu một bộ phận hỏng với xác suất 0,01 và hai bộ phận hoạt động độc lập, xác suất cả hai cùng hỏng là 0,01·0,01 = **0,0001**. Máy bay, bệnh viện, máy chủ đều có hệ thống dự phòng theo nguyên tắc này.

### 6. Xác suất trong y tế: xét nghiệm "dương tính" chưa chắc là bệnh
Một bệnh hiếm gặp ở 1 trong 1 000 người. Xét nghiệm rất tốt nhưng vẫn có tỉ lệ dương tính giả nhỏ. Vì đa số người được xét nghiệm **không bệnh** (999 người), một tỉ lệ dương tính giả nhỏ trên số đông vẫn tạo ra **nhiều người dương tính mà không bệnh** hơn số người bệnh thật. Vì vậy bác sĩ thường xét nghiệm **lại hoặc bằng phương pháp khác** để xác nhận. (Đây là tiền đề của xác suất có điều kiện, ở lớp 12.)

### 7. Xác suất và thông tin trên mạng
- **"9/10 nha sĩ khuyên dùng"**: hỏi bao nhiêu nha sĩ? chọn thế nào? Mẫu nhỏ hoặc thiên lệch thì con số vô nghĩa.
- **"Xác suất thấp nên không sao"**: hỏi thêm **bao nhiêu lần thử**. Xác suất 1% mỗi lần, thử 100 lần thì xác suất xảy ra ít nhất một lần là 1 − 0,99¹⁰⁰ ≈ **63%**.
- **Tin đồn "ai cũng từng..."**: đây là mệnh đề ∀ (Chương 1), chỉ cần một phản ví dụ.

### 8. Mẹo ra quyết định bằng xác suất
1. **Liệt kê các khả năng** (không gian mẫu) trước khi tính.
2. Hỏi: các kết quả có **đồng khả năng** không? Không thì công thức cổ điển **không áp dụng**.
3. Tìm "ít nhất một" bằng **phần bù**.
4. Cân nhắc **cả xác suất lẫn hậu quả** khi quyết định.
5. Nhớ: xác suất cao **không phải chắc chắn**, xác suất thấp **không phải không thể**.

### 9. Sai lầm hay gặp khi dùng xác suất ngoài đời
1. Nhầm "**có hai khả năng**" với "**mỗi khả năng 50%**" ("mai hoặc mưa hoặc không mưa, 50/50").
2. Ngụy biện con bạc (cho rằng quá khứ ảnh hưởng lần thử độc lập).
3. Đánh giá thấp "trùng hợp" (nghịch lý sinh nhật).
4. Bỏ qua **cỡ mẫu** khi đọc số liệu quảng cáo.
5. Chỉ nhìn xác suất, bỏ qua **mức độ thiệt hại** khi sự cố xảy ra.

# CHƯƠNG 1. MỆNH ĐỀ

(Bản tóm tắt để nối với các chương sau. Bài tập đầy đủ và đáp án xem trong phần trả lời trước của cuộc trò chuyện.)

---

## 1. ĐỊNH NGHĨA CỐT LÕI
**Mệnh đề** là câu khẳng định mà ta xác định được **đúng** hoặc **sai** (không thể vừa đúng vừa sai). **Mệnh đề chứa biến** (như "x + 3 > 5") chỉ thành mệnh đề khi gán giá trị cho biến hoặc thêm "với mọi", "tồn tại".

## 2. LÝ THUYẾT KHUNG
| Nội dung | Kí hiệu | Khi nào đúng? |
|---|---|---|
| Phủ định | P̄ | P sai |
| Kéo theo "Nếu P thì Q" | P ⇒ Q | **Sai duy nhất** khi P đúng, Q sai |
| Đảo | Q ⇒ P | không tương đương với P ⇒ Q |
| Tương đương | P ⇔ Q | P ⇒ Q và Q ⇒ P cùng đúng |
| Với mọi | ∀ | phủ định: **∃** ... phần sau bị phủ định |
| Tồn tại | ∃ | phủ định: **∀** ... phần sau bị phủ định |

- P ⇒ Q: P là **điều kiện đủ** của Q; Q là **điều kiện cần** của P.
- Phản ví dụ: **một** trường hợp sai là đủ bác bỏ mệnh đề "∀".

---

## 3. GIẢI THÍCH THỰC TẾ NGOÀI ĐỜI SỐNG

### 3.1. Mệnh đề ở khắp nơi, chỉ là bạn chưa để ý
| Ngoài đời | Mệnh đề ẩn bên trong |
|---|---|
| Biển báo "Nếu đèn đỏ thì dừng lại" | P ⇒ Q, quy tắc pháp luật |
| Hợp đồng "Nếu trễ hạn quá 5 ngày thì phạt 2%" | P ⇒ Q, **chỉ ràng buộc khi P xảy ra** |
| Tìm kiếm Google: `mèo AND chó`, `mèo OR chó`, `mèo -chó` | hội, tuyển, phủ định |
| Bộ lọc mua hàng "còn hàng **và** giá dưới 500k" | hội (cả hai cùng đúng) |
| Báo cáo "**Mọi** khách hàng đều hài lòng" | ∀, một khách phàn nàn là đủ bác bỏ |

### 3.2. Vì sao "nếu không mưa thì đi chơi" không bị coi là thất hứa khi trời mưa?
Một lời hứa chỉ bị phá khi **điều kiện đã xảy ra mà lời hứa không được thực hiện**. Trời mưa thì điều kiện chưa xảy ra, nên không ai có thể nói bạn nói dối. Đó là lý do P sai thì P ⇒ Q vẫn đúng. Đời sống dùng logic này hằng ngày: bảo hành "hỏng trong 12 tháng thì đổi mới" không cam kết gì nếu máy hỏng ở tháng 13.

### 3.3. Điều kiện cần và điều kiện đủ qua ví dụ đời thường
- "Đủ 18 tuổi" là điều kiện **cần** để thi bằng lái ô tô, nhưng **chưa đủ** (còn phải qua kỳ thi).
- "Có vé" là điều kiện **đủ** để vào rạp (có vé thì vào được), nhưng **không cần** nếu bạn có thẻ nhân viên.
- "Có điện thoại" là điều kiện cần để dùng ứng dụng ngân hàng, nhưng chưa đủ (phải có tài khoản).

Mẹo: cần = "**thiếu nó là hỏng**", đủ = "**có nó là xong**".

### 3.4. Bẫy suy luận ngoài đời: nhầm mệnh đề đảo
| Câu đúng | Suy diễn sai (đảo) | Suy diễn đúng (phản đảo) |
|---|---|---|
| Uống rượu thì không được lái xe | Không uống thì được lái (chưa chắc, còn bằng lái, còn sức khỏe) | Đang lái xe thì không được uống rượu |
| Sốt xuất huyết thì sốt cao | Sốt cao thì là sốt xuất huyết | Không sốt cao thì không phải sốt xuất huyết |
| Người giỏi thì chăm chỉ | Người chăm chỉ thì giỏi | Người không chăm chỉ thì chưa giỏi |
| Thuốc A giúp da đẹp | Da đẹp là nhờ thuốc A | Da không đẹp thì thuốc A chưa có tác dụng |

Quảng cáo và tin đồn lợi dụng lỗi này rất nhiều. Hãy hỏi: **"Chiều ngược lại có chắc đúng không?"**.

### 3.5. Cách bác bỏ lời nói "tuyệt đối" bằng một phản ví dụ
Ai đó nói: "Sinh viên trường này **ai cũng** đi làm thêm." Bạn chỉ cần tìm **một** sinh viên không đi làm thêm là bác bỏ. Ngược lại, câu "**Có** sinh viên đi làm thêm" chỉ cần một ví dụ là đúng, nhưng để bác bỏ phải kiểm tra tất cả. Vì thế câu có "luôn luôn", "không bao giờ", "tất cả" rất dễ bị bắt bẻ.

### 3.6. Áp dụng ngay hôm nay
1. Nghe một phát ngôn, tách thành **P ⇒ Q** và hỏi "P có xảy ra không?".
2. Gặp "**và**" thì cần **cả hai** thỏa; gặp "**hoặc**" thì một trong hai là đủ (ngoài đời "hoặc" đôi khi hiểu là "chỉ một", trong toán thì gồm cả hai).
3. Muốn phủ định "A và B", nhớ là chỉ cần **không A hoặc không B** (ví dụ lọc nhà trọ "rẻ và gần trường": loại khi đắt **hoặc** xa).

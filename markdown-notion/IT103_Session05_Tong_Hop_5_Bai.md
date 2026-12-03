# Tổng hợp 5 Bài tập về nhà — Session 05: Thực chiến Auto Layout và AI Assets


---

# [Tên Lớp]_IT103_Session05_Ex01 — Lắp thẻ đặt lịch bác sĩ bằng ba tầng Auto Layout

- **Mã bài:** `6af12af6a9ae4dd12ebf322e` | **Độ khó:** `EASY`
- **File mẫu Figma:** [Mở node BT01](https://www.figma.com/design/D36DvIyVPIwcc3nurKXLij/IT103-BTVN---File-mau-S04-S08?node-id=27-4222) *(Duplicate → đặt tên `[Tên Lớp]_IT103_Session05_Ex01`)*

## Cây 3 tầng Auto Layout & Cài đặt `Fill container`
```text
Card/DoctorBooking        (Vertical, Gap 16, Padding 16, W: 360 Fixed, H: Hug)
├─ Row/DoctorProfile      (Horizontal, Gap 16, W: Fill container -> 328px)
│  ├─ Avatar/Doctor       (48 × 48 Fixed)
│  └─ Column/DoctorMeta   (Vertical, Gap 8, W: Fill container)
│     ├─ Text/DoctorName  (W: Fill container — thử tên dài xuống 2 dòng)
│     └─ Text/Specialty   (W: Fill container)
├─ Box/AppointmentInfo    (W: Fill container -> 328px)
└─ Button/Book            (W: Fill container -> 328px)
```
- **Điểm cộng (+10):** Đổi `W` của `Card/DoctorBooking` lên **`480px`** → mọi khối con tự giãn thành **`448px`** (`480 - 2 × 16`), chụp thêm 1 ảnh.


---

# [Tên Lớp]_IT103_Session05_Ex02 — Sửa hai thẻ tiếp nhận khám bệnh cho Desktop và Tablet

- **Mã bài:** `6af12b0ca9ae4dd12ebf343c` | **Độ khó:** `MEDIUM`
- **File mẫu Figma:** [Mở node BT02](https://www.figma.com/design/D36DvIyVPIwcc3nurKXLij/IT103-BTVN---File-mau-S04-S08?node-id=27-5124) *(Duplicate → đặt tên `[Tên Lớp]_IT103_Session05_Ex02`)*

## Đáp án số đo nộp LMS (`[VERIFIED]`)
- `W` của `Card/Appointment 1` trong **`Frame/Desktop`** (`1200px`): **`1136px`** *(1200 − 2 × 32)*.
- `W` của `Card/Appointment 1` trong **`Frame/Tablet`** (`768px`): **`704px`** *(768 − 2 × 32)*.

## Tóm tắt thao tác & Điểm cộng (+10)
1. Chọn cả `Card/Appointment 1` và `Card/Appointment 2` → **`W: Fill container`**.
2. Chọn `Button 2` trong `Card/Appointment 2` → **Swap instance** `Accept` → **`Full`** (`Khung giờ đã đầy`).
3. Nhân bản `Frame/Desktop` → đổi tên **`Frame/Tablet`**, đặt **`W = 768px`** và chụp ảnh.
4. **Điểm cộng (+10):** Hiện `Text/Hint 2` (`Ctrl + Shift + H`) để hiện `"Vui lòng chọn khung giờ khác"` — thẻ 2 tự cao thêm 1 dòng.


---

# [Tên Lớp]_IT103_Session05_Ex03 — Sửa bảng điều phối hàng chờ khám bệnh và kiểm nội dung AI viết

- **Mã bài:** `6af12b22a9ae4dd12ebf35a0` | **Độ khó:** `FAIR`
- **File mẫu Figma:** [Mở node BT03](https://www.figma.com/design/D36DvIyVPIwcc3nurKXLij/IT103-BTVN---File-mau-S04-S08?node-id=27-4775) *(Duplicate → đặt tên `[Tên Lớp]_IT103_Session05_Ex03`)*

## Trả lời 2 câu nộp LMS (`[VERIFIED]` từ file mẫu)
1. **Câu 1 (Thẻ AI viết sai):** Thẻ **`Q-002 Chị Đỗ Thu Hà`** *(29 tuổi, mang thai, **không có BHYT**)* bị AI viết sai là **`Thu 40.000đ`** (AI nhầm lẫn nhãn `Ưu tiên` lượt khám với chế độ có BHYT). Theo quy tắc không có BHYT thu `200.000đ`, sửa lại thành **`Thu 200.000đ`**.
2. **Câu 2 (Câu thêm vào Prompt):**
   > *"Quy tắc thu phí: Bệnh nhân có BHYT thu 40.000đ, không có BHYT thu 200.000đ; các trường hợp gắn nhãn Ưu tiên lượt khám (mang thai, người cao tuổi) nhưng không có BHYT vẫn bắt buộc thu đủ 200.000đ."*

## Số đo kiểm chứng & Điểm cộng (+10)
- `MainContainer = 1200px` → `Section/Queue` (`Fill container`) = **`692px`**, `Section/DoctorLoad` (`Fixed`) = **`420px`**.
- `Row/Capacity Doctor 1` sau khi `Ctrl + D` `Slot 4` → đủ 5 ô (`3` đặc, `2` rỗng), `W = 5 × 16 + 4 × 8 =` **`112px`**.
- **Điểm cộng (+10):** Hiện `Text/Suggest` (`Ctrl + Shift + H`) trong `Card/Doctor 2` → thẻ tự cao thêm.


---

# [Tên Lớp]_IT103_Session05_Ex04 — So sánh hai cấu trúc Auto Layout của thẻ xuất kho vật tư

- **Mã bài:** `6af12b39a9ae4dd12ebf36ae` | **Độ khó:** `GOOD`
- **File mẫu Figma:** [Mở node BT04](https://www.figma.com/design/D36DvIyVPIwcc3nurKXLij/IT103-BTVN---File-mau-S04-S08?node-id=27-4861) *(Duplicate → đặt tên `[Tên Lớp]_IT103_Session05_Ex04`)*

## 1. Bảng so sánh nộp LMS

| Tiêu chí | Cấu trúc A (`Card/Slot A`) | Cấu trúc B (`Card/Slot B`) |
| :--- | :---: | :---: |
| **Số tầng Auto Layout (từ thẻ xuống tới chữ `"Thiếu 1 kit"`)** | **`2 tầng`** *(Card/Slot A → Badge/Status A)* | **`3 tầng`** *(Card/Slot B → Row/Top B → Badge/Status B)* |
| **Ở `343px`, mất mấy phần tử?** | **Mất `2` phần tử** *(nhãn `Thiếu 1 kit` và nút `Xuất kho`)* | **Mất `0` phần tử** *(hiện đủ toàn bộ)* |
| **Tên dài: đọc đủ hay bị cắt?** | **Bị cắt** | **Đọc đủ** *(tự xuống 2 dòng)* |
| **H của thẻ ở `343px` với tên dài** | *(không cần)* | `~204px` *(đọc chính xác ô `H` trên bản sao Figma sau Bước 2)* |

## 2. Trả lời 2 câu bắt buộc
Cho màn hình điện thoại của điều dưỡng kho, tôi chọn **Cấu trúc B** *(xếp dọc kết hợp các khối con `Fill container`)* vì mọi thông tin cảnh báo tồn kho và nút hành động luôn hiển thị trọn vẹn ở bề rộng hẹp `343px`. Bằng chứng trong bảng là ở `343px`, Cấu trúc B **mất `0` phần tử** và **đọc đủ** tên vật tư dài, trong khi Cấu trúc A làm **mất tới `2` phần tử** quan trọng (nhãn `"Thiếu 1 kit"` và nút `"Xuất kho"`) đồng thời cắt mất phần cuối tên vật tư.

## 3. Điểm cộng (+10)
- Khung `08:00` bị khóa không trừ kho nên kho vẫn còn **`4` kit**.
- Khung `09:00 – 10:00` có 3 bệnh nhân (cần `3` kit): vì `4 ≥ 3` nên **CÓ xuất được**, và xuất xong kho còn lại `4 - 3 =` **`1 kit`**.


---

# [Tên Lớp]_IT103_Session05_Ex05 — Làm bản Mobile cho màn hình thanh toán viện phí từ bản Desktop

- **Mã bài:** `6af12b4fa9ae4dd12ebf389c` | **Độ khó:** `EXCELLENT`
- **File mẫu Figma:** [Mở node BT05](https://www.figma.com/design/D36DvIyVPIwcc3nurKXLij/IT103-BTVN---File-mau-S04-S08?node-id=28-5299) *(Duplicate → đặt tên `[Tên Lớp]_IT103_Session05_Ex05`)*

## Trả lời 2 câu nộp LMS (`[VERIFIED]`)
1. **Câu 1 (Bước 2 đổi thuộc tính gì & vì sao không cần vẽ lại bảng):**
   - Ở Bước 2, đổi hướng dòng chảy (**Flow / Direction**) của `Row/Content` từ **Horizontal (ngang)** sang **Vertical (dọc)**.
   - Không cần vẽ lại `Table/Cost` vì bảng và các hàng chi phí bên trong đã dựng sẵn bằng Auto Layout với `Fill container`, nên khi đặt `Table/Cost` & `Panel/Summary` là `Fill container` và giảm Padding của `Frame/Mobile` về `16px`, cả hai khối tự co về đúng **`343px`** (`375 - 2 × 16`) mà không vỡ chữ.
2. **Câu 2 (Tổng viện phí nếu bệnh nhân KHÔNG có BHYT):**
   `200.000đ (Khám) + 150.000đ (Xét nghiệm) + 85.000đ (Thuốc ngoài danh mục) =` **`435.000đ`**.

## Điểm cộng (+10)
- Xóa `Row/Cost 3` (dòng BHYT `-280.000đ`) bằng phím `Delete`, sửa `Text/Total` và `Text/PayLabel` thành **`435.000đ`** → `Table/Cost` tự ngắn lại 1 dòng, `Panel/Summary` tự dịch lên.

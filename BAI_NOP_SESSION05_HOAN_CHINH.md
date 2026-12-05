# Bài nộp hoàn chỉnh — Session 05: Thực chiến Auto Layout và AI Assets

- **Link file Figma bản sao (công khai — `Anyone · can view`, mở thẳng trang `IT103 BT S05`):**
  **https://www.figma.com/design/2EYeGJTYiL98VObPp1qJH7/IT103_Session04_PhanHung?node-id=26-4193**
- **Tên file Figma:** `IT103_Session04_PhanHung` (bản sao từ file mẫu `IT103-BTVN---File-mau-S04-S08`, trang **`IT103 BT S05`**, đã bật quyền chia sẻ `Anyone · can view`)
- **Thư mục ảnh chụp thật trực tiếp từ Figma:** [`anh-chup-that/`](./anh-chup-that/) (`7` ảnh PNG thật: tổng quan `IT103 BT S05` + đủ `5/5` bài `BT01`–`BT05`, kèm ảnh panel Layers `BT01` và ảnh điểm cộng `480px`).

---

## Tổng quan trang `IT103 BT S05` (`BT01`–`BT05`)

![Tổng quan trang IT103 BT S05](./anh-chup-that/Overview_IT103_BT_S05_Figma.png)

---

## Bài 01 — Lắp thẻ đặt lịch bác sĩ bằng ba tầng Auto Layout (`BT01`)

- **Đã thực hiện trực tiếp trên Figma (`IT103 BT S05 → BT01`):**
  1. Gom `Text/DoctorName` + `Text/Specialty` → `Column/DoctorMeta` (Auto Layout dọc, Gap `8`).
  2. Gom `Avatar/Doctor` + `Column/DoctorMeta` → `Row/DoctorProfile` (Auto Layout ngang, Gap `16`).
  3. Gom `Row/DoctorProfile` + `Box/AppointmentInfo` + `Button/Book` → `Card/DoctorBooking` (Auto Layout dọc, Gap `16`, Padding `16`, `W = 360`).
  4. Đặt `W = Fill container` cho cả 3 khối con của `Card/DoctorBooking`, `Column/DoctorMeta`, `Text/DoctorName`, `Text/Specialty`.
  5. Kiểm thử tên bác sĩ dài `Thạc sĩ, Bác sĩ chuyên khoa II Nguyễn Hoàng Minh Quân`: tên tự xuống dòng, thẻ tự giãn chiều cao không tràn.
  6. **Điểm cộng (+10):** Đổi `Card/DoctorBooking` sang `W = 480`, mọi khối bên trong tự giãn đều theo, sau đó trả lại `360px` đúng chuẩn đề.

![BT01 Card/DoctorBooking 360px và bảng Layers](./anh-chup-that/BT01_DoctorBooking_360px_Layers_Figma.png)
![BT01 Bonus Card/DoctorBooking 480px](./anh-chup-that/BT01_DoctorBooking_Bonus_480px_Figma.png)

---

## Bài 02 — Sửa hai thẻ tiếp nhận khám bệnh cho Desktop và Tablet (`BT02`)

- **Đã thực hiện trực tiếp trên Figma (`IT103 BT S05 → BT02`):**
  1. Đặt `W = Fill container` cho `Card/Appointment 1` và `Card/Appointment 2` trong `Frame/Desktop`.
  2. Trong `Card/Appointment 2 → Row/Footer 2`, Swap Instance `Button 2` từ `Button/Accept` sang `Button/Full` (màu xám "Khung giờ đã đầy").
  3. Nhân bản `Frame/Desktop` thành `Frame/Tablet` và đặt `W = 768`.
  4. **Điểm cộng (+10):** Trong `Frame/Tablet → Card/Appointment 2 → Row/Footer 2 → Column/Fee 2`, bật hiện `Text/Hint 2` ("Vui lòng chọn khung giờ khác"), thẻ tự tăng chiều cao thêm một dòng.

![BT02 Desktop và Tablet Figma](./anh-chup-that/BT02_Desktop_Tablet_Appointment_Figma.png)

**Số đo thật đọc từ bảng phải Figma:**
- `W` của `Card/Appointment 1` trong `Frame/Desktop` (`1200px`): **`1136px`** (`1200 − 32 × 2`).
- `W` của `Card/Appointment 1` trong `Frame/Tablet` (`768px`): **`704px`** (`768 − 32 × 2`).

---

## Bài 03 — Sửa bảng điều phối hàng chờ khám bệnh và kiểm nội dung AI viết (`BT03`)

- **Đã thực hiện trực tiếp trên Figma (`IT103 BT S05 → BT03`):**
  1. Thu hẹp `MainContainer` về `W = 1200`.
  2. Đặt `Section/Queue` (trong `Row/Content`) thành `W = Fill container` → tự co gọn còn `692px`, cột `Section/DoctorLoad` giữ `420px` không bị tràn.
  3. Trong `Card/Doctor 1 → Row/Capacity Doctor 1`, nhân bản `Slot 4` thành `Slot 5` để đủ 5 ô sức chứa (`3` đặc, `2` rỗng — `W = 112px`).
  4. Kiểm tra và sửa lỗi số tiền do AI viết sai trên thẻ bệnh nhân `Card/Patient Q-002`.

![BT03 Queue và DoctorLoad 1200px Figma](./anh-chup-that/BT03_Queue_DoctorLoad_1200px_Figma.png)

**Trả lời 2 câu hỏi:**
1. **Thẻ nào AI viết sai, sai thế nào, sửa thành gì?**
   - Thẻ viết sai là **`Card/Patient Q-002`** (**Chị Đỗ Thu Hà**, 29 tuổi, mang thai, **không có BHYT**).
   - AI ghi sai là **`Thu 40.000đ`** (mức phí của người có BHYT), đã sửa lại thành **`Thu 200.000đ`** đúng quy tắc không có BHYT.
2. **Câu bổ sung vào prompt để lần sau AI không sai nữa:**
   > *"Quy tắc thu phí bắt buộc: bệnh nhân có BHYT luôn ghi đúng `Thu 40.000đ`, bệnh nhân không có BHYT luôn ghi đúng `Thu 200.000đ`; kiểm tra khớp giữa trạng thái BHYT và số tiền trước khi xuất nội dung từng thẻ."*

---

## Bài 04 — So sánh hai cấu trúc Auto Layout của thẻ xuất kho vật tư (`BT04`)

- **Đã thực hiện trực tiếp trên Figma (`IT103 BT S05 → BT04`):**
  1. Thu `Card/Slot A` và `Card/Slot B` về `W = 343`.
  2. Đổi `Text/ItemName A` và `Text/ItemName B` thành `Bộ dụng cụ khám tai mũi họng dùng một lần, gói 10 chiếc, tiệt trùng`.
  3. Mở rộng cây Layers đếm tầng Auto Layout và đo chiều cao `H` thật của `Card/Slot B`.

![BT04 Card/Slot A vs Card/Slot B tại 343px Figma](./anh-chup-that/BT04_SlotA_vs_SlotB_343px_Figma.png)

**Bảng so sánh (đo trực tiếp trên Figma):**

| Tiêu chí | Cấu trúc A (`Card/Slot A`) | Cấu trúc B (`Card/Slot B`) |
|---|---|---|
| Số tầng Auto Layout (từ thẻ xuống tới chữ "Thiếu 1 kit") | **2 tầng** (`Card/Slot A` → `Badge/Status A`) | **3 tầng** (`Card/Slot B` → `Row/Top B` → `Badge/Status B`) |
| Ở 343px, mất mấy phần tử? | **Mất 2 phần tử** (nhãn "Thiếu 1 kit" và nút "Xuất kho" bị đẩy tràn ra ngoài và cắt mất) | **0 phần tử** (hiển thị đầy đủ) |
| Tên dài: đọc đủ hay bị cắt? | **Bị cắt** phần cuối tên vật tư | **Đọc đủ** (tự xuống dòng, thẻ tự cao thêm) |
| H của thẻ ở 343px với tên dài | (không cần) | **`196px`** |

- **Lựa chọn:** Chọn **Cấu trúc B** cho màn hình điện thoại của điều dưỡng kho vì dù nhiều hơn 1 tầng Auto Layout nhưng ở bề rộng `343px` không làm mất phần tử nào (**0 phần tử bị mất** so với **2 phần tử bị mất** ở Cấu trúc A) và tên vật tư dài vẫn đọc trọn vẹn (`H = 196px`), đảm bảo điều dưỡng không thao tác nhầm.
- **Điểm cộng (+10):** Khung 09:00 – 10:00 cần `3` kit và kho còn `4` kit (vì khung 08:00 bị khóa nên chưa trừ kho) → **có xuất được**, và xuất xong kho còn **`1` kit** (`4 − 3 = 1`).

---

## Bài 05 — Làm bản Mobile cho màn hình thanh toán viện phí từ bản Desktop (`BT05`)

- **Đã thực hiện trực tiếp trên Figma (`IT103 BT S05 → BT05`):**
  1. Nhân bản `Frame/Desktop` thành `Frame/Mobile` và đặt `W = 375`.
  2. Trong `Frame/Mobile`, đổi hướng (Flow) của `Row/Content` từ **Horizontal** sang **Vertical**.
  3. Đặt `W = Fill container` cho cả `Table/Cost` và `Panel/Summary` (`343px Fill`).
  4. Đặt Padding ngang và dọc của `Frame/Mobile` về `16px`.

![BT05 Payment Mobile 375px Figma](./anh-chup-that/BT05_Payment_Mobile_375px_Figma.png)

**Trả lời 2 câu hỏi:**
1. **Ở bước 2, đổi thuộc tính gì của `Row/Content`? Vì sao không cần vẽ lại bảng chi phí?**
   Đổi hướng bố cục **Auto Layout Flow** của `Row/Content` từ **Horizontal (ngang)** sang **Vertical (dọc)**. Không cần vẽ lại `Table/Cost` vì bảng và các dòng bên trong đã dùng Auto Layout + `Fill container`, khi xếp dọc và đặt `W = Fill` bảng tự co về `343px` gọn gàng.
2. **Nếu bệnh nhân không có BHYT, tổng phải trả là bao nhiêu?**
   - Phép tính: `200.000đ (Khám) + 150.000đ (Xét nghiệm) + 85.000đ (Thuốc ngoài danh mục) = 435.000đ`.
   - Tổng phải trả: **`435.000đ`**.

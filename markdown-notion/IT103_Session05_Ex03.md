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

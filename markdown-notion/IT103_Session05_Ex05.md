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

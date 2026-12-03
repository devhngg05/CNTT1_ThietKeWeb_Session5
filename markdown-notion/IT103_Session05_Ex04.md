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

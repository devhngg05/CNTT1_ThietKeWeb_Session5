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

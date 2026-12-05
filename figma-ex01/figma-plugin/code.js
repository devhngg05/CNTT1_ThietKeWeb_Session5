// IT103 Session 05 - Ex01: Auto-builds exact 3-tier Auto Layout Card/DoctorBooking (360px + Bonus 480px)
// Usage in Figma Desktop: Plugins -> Development -> Import plugin from manifest... -> Select manifest.json -> Run

function rgb(hex) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16) / 255,
    g: parseInt(h.slice(2, 4), 16) / 255,
    b: parseInt(h.slice(4, 6), 16) / 255,
  };
}

function solid(hex) {
  return [{ type: "SOLID", color: rgb(hex) }];
}

async function createDoctorCard(cardWidth, cardName, doctorNameText) {
  // --- Tier 3 (Outer): Card/DoctorBooking ---
  const card = figma.createFrame();
  card.name = cardName;
  card.layoutMode = "VERTICAL";
  card.itemSpacing = 16;
  card.paddingTop = 16;
  card.paddingBottom = 16;
  card.paddingLeft = 16;
  card.paddingRight = 16;
  card.cornerRadius = 12;
  card.fills = solid("#FFFFFF");
  card.strokes = solid("#E5E7EB");
  card.strokeWeight = 1;
  card.resize(cardWidth, 291);
  card.layoutSizingHorizontal = "FIXED";
  card.layoutSizingVertical = "HUG";

  // --- Tier 2: Row/DoctorProfile ---
  const rowProfile = figma.createFrame();
  rowProfile.name = "Row/DoctorProfile";
  rowProfile.layoutMode = "HORIZONTAL";
  rowProfile.itemSpacing = 16;
  rowProfile.counterAxisAlignItems = "MIN";
  rowProfile.fills = [];
  card.appendChild(rowProfile);
  rowProfile.layoutSizingHorizontal = "FILL";
  rowProfile.layoutSizingVertical = "HUG";

  // Avatar/Doctor (48x48 circle)
  const avatar = figma.createEllipse();
  avatar.name = "Avatar/Doctor";
  avatar.resize(48, 48);
  avatar.fills = solid("#BFDBFE");
  rowProfile.appendChild(avatar);
  avatar.layoutSizingHorizontal = "FIXED";
  avatar.layoutSizingVertical = "FIXED";

  // --- Tier 1 (Inner): Column/DoctorMeta ---
  const colMeta = figma.createFrame();
  colMeta.name = "Column/DoctorMeta";
  colMeta.layoutMode = "VERTICAL";
  colMeta.itemSpacing = 8;
  colMeta.fills = [];
  rowProfile.appendChild(colMeta);
  colMeta.layoutSizingHorizontal = "FILL";
  colMeta.layoutSizingVertical = "HUG";

  // Text/DoctorName
  const txtName = figma.createText();
  txtName.name = "Text/DoctorName";
  txtName.fontName = { family: "Inter", style: "Semi Bold" };
  txtName.fontSize = 15;
  txtName.lineHeight = { value: 21, unit: "PIXELS" };
  txtName.fills = solid("#111827");
  txtName.characters = doctorNameText;
  colMeta.appendChild(txtName);
  txtName.layoutSizingHorizontal = "FILL";
  txtName.layoutSizingVertical = "HUG";

  // Text/Specialty
  const txtSpec = figma.createText();
  txtSpec.name = "Text/Specialty";
  txtSpec.fontName = { family: "Inter", style: "Regular" };
  txtSpec.fontSize = 13;
  txtSpec.lineHeight = { value: 18, unit: "PIXELS" };
  txtSpec.fills = solid("#6B7280");
  txtSpec.characters = "Chuyên khoa Nội Tim mạch";
  colMeta.appendChild(txtSpec);
  txtSpec.layoutSizingHorizontal = "FILL";
  txtSpec.layoutSizingVertical = "HUG";

  // --- Box/AppointmentInfo ---
  const boxInfo = figma.createFrame();
  boxInfo.name = "Box/AppointmentInfo";
  boxInfo.layoutMode = "VERTICAL";
  boxInfo.itemSpacing = 6;
  boxInfo.paddingTop = 14;
  boxInfo.paddingBottom = 14;
  boxInfo.paddingLeft = 14;
  boxInfo.paddingRight = 14;
  boxInfo.cornerRadius = 8;
  boxInfo.fills = solid("#F3F4F6");
  card.appendChild(boxInfo);
  boxInfo.layoutSizingHorizontal = "FILL";
  boxInfo.layoutSizingVertical = "HUG";

  const infoLines = [
    { name: "Text/TimeSlot", text: "Khung giờ 08:00 - 09:00", style: "Semi Bold", size: 14, color: "#111827" },
    { name: "Text/SlotStatus", text: "Đã đăng ký 3/5, còn 2 chỗ", style: "Medium", size: 13, color: "#16A34A" },
    { name: "Text/FeeInfo", text: "Phí khám 40.000đ (giá gốc 200.000đ, có BHYT)", style: "Regular", size: 13, color: "#4B5563" },
  ];

  for (const item of infoLines) {
    const t = figma.createText();
    t.name = item.name;
    t.fontName = { family: "Inter", style: item.style };
    t.fontSize = item.size;
    t.lineHeight = { value: 19, unit: "PIXELS" };
    t.fills = solid(item.color);
    t.characters = item.text;
    boxInfo.appendChild(t);
    t.layoutSizingHorizontal = "FILL";
    t.layoutSizingVertical = "HUG";
  }

  // --- Button/Book ---
  const btn = figma.createFrame();
  btn.name = "Button/Book";
  btn.layoutMode = "HORIZONTAL";
  btn.primaryAxisAlignItems = "CENTER";
  btn.counterAxisAlignItems = "CENTER";
  btn.cornerRadius = 8;
  btn.fills = solid("#2563EB");
  btn.resize(328, 48);
  card.appendChild(btn);
  btn.layoutSizingHorizontal = "FILL";
  btn.layoutSizingVertical = "FIXED";

  const btnText = figma.createText();
  btnText.name = "Text/BookLabel";
  btnText.fontName = { family: "Inter", style: "Semi Bold" };
  btnText.fontSize = 14;
  btnText.fills = solid("#FFFFFF");
  btnText.characters = "Đặt lịch và lấy số thứ tự";
  btn.appendChild(btnText);

  return card;
}

(async () => {
  await Promise.all([
    figma.loadFontAsync({ family: "Inter", style: "Regular" }),
    figma.loadFontAsync({ family: "Inter", style: "Medium" }),
    figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
    figma.loadFontAsync({ family: "Inter", style: "Bold" }),
  ]);

  const page = figma.currentPage;
  page.name = "IT103 BT S05 - Ex01";

  const section = figma.createFrame();
  section.name = "BT01 - IT103_Session05_Ex01";
  section.layoutMode = "HORIZONTAL";
  section.itemSpacing = 48;
  section.paddingTop = 40;
  section.paddingBottom = 40;
  section.paddingLeft = 40;
  section.paddingRight = 40;
  section.fills = solid("#F8FAFC");
  section.layoutSizingHorizontal = "HUG";
  section.layoutSizingVertical = "HUG";

  const longName = "Thạc sĩ, Bác sĩ chuyên khoa II Nguyễn Hoàng Minh Quân";

  // 1. Main Deliverable (Step 5: W = 360px)
  const card360 = await createDoctorCard(360, "Card/DoctorBooking", longName);
  section.appendChild(card360);

  // 2. Bonus (+10): W = 480px
  const card480 = await createDoctorCard(480, "Card/DoctorBooking (Bonus 480px)", longName);
  section.appendChild(card480);

  page.appendChild(section);
  figma.viewport.scrollAndZoomIntoView([section]);
  figma.notify("Đã tạo xong Card/DoctorBooking (360px + Bonus 480px) với 3 tầng Auto Layout chuẩn!");
  figma.closePlugin();
})();

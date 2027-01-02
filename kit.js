// Danh mục chiêu thức, thông số cân bằng & combo chuẩn cho từng tướng (đọc số liệu trực tiếp từ CHARS và MV trong sim.js).
(() => {
  const r1 = v => Math.round(v * 10) / 10;

  // Mô tả chiêu riêng (U), biến thể (W+U / S+U / Air U) và tuyệt chiêu (I / W+I / S+I) khớp 100% logic trong sim.js
  const SP_INFO = {
    xanh:   { dmg:'8', rng:'Tầm xa (vòng cung)', frm:'14/34f', note:'Ném gạch theo đường cong, vỡ khi chạm đất.' },
    do:     { dmg:'8', rng:'Tầm xa (thẳng)', frm:'14/34f', note:'Bắn tim bay thẳng ngang tầm ngực, ép góc tốt.' },
    meo:    { dmg:'14 (tát trả)', rng:'Phản đòn 3–21f', frm:'3–21/34f', note:'Giơ mặt hứng đòn thường/đạn: miễn sát thương, +22% nộ, tát trả cực đau! (Không đỡ đòn thấp/Nộ).' },
    cam:    { dmg:'9', rng:'Lao 84px', frm:'11–18/34f', note:'Cúi né bất tử (khung 2–15) rồi lao móc hàm hất nhẹ.' },
    ca:     { dmg:'7', rng:'Tay dài 261px', frm:'14–23/34f', note:'Thò tay kéo đối thủ lại sát mặt để nối combo! (Ngồi xuống sẽ né được).' },
    ly:     { dmg:'8', rng:'100px · Phản đạn', frm:'5–22/34f', note:'Xua tay dội ngược đạn địch bay trả lại + đẩy văng cực xa.' },
    u:      { dmg:'8', rng:'Bánh cá nảy sàn', frm:'14/34f', note:'Quăng bánh cá nảy tưng tưng phá nhịp tiếp cận.' },
    vang:   { dmg:'9', rng:'Nhảy xoáy 82px', frm:'8–26/34f', note:'Nhảy xoay tròn vượt qua đòn thấp và đạn thấp.' },
    hong:   { dmg:'8', rng:'Chỉ tay 250px', frm:'14–17/34f', note:'Đòn tầm cực xa gần nửa màn hình, đánh đòn cao (high).' },
    cho:    { dmg:'8', rng:'Lướt tốc 8.6', frm:'8–25/34f', note:'Lao xe trượt tông thẳng áp sát siêu nhanh.' },
    gau:    { dmg:'11', rng:'104px · Cực đau', frm:'12–17/34f', note:'Bước tới vả bạt tai sát thương cao nhất nhóm chiêu thường.' },
    vit:    { dmg:'8', rng:'Sóng gió tầm trung', frm:'14/34f', note:'Chém luồng gió bay nhanh tầm trung, ép giữ khoảng cách.' },
    rach:   { dmg:'6 + 4', rng:'Boomerang 2 lượt', frm:'14/34f', note:'Ném dép bay ra (6 DMG) rồi vòng ngược về (4 DMG). Nội tại <30% máu: +15% DMG!' },
    que:    { dmg:'8', rng:'Lượn sóng', frm:'14/34f', note:'Phun chữ LOL lượn hình sin, bay càng xa chữ càng to.' },
    ech:    { dmg:'15.4 (5 hit)', rng:'100px · Bất tử đầu', frm:'12–28/34f', note:'Bất tử khung 4–10, lấn tới đấm liên thanh 5 cú dồn sát thương cực cao!' },
    chill:  { dmg:'8', rng:'Xuyên đòn 80px', frm:'14–25/34f', note:'Bất tử đi xuyên qua đòn (khung 3–20) rồi hích vai đẩy lùi.' },
    ham:    { dmg:'11 (5 hạt)', rng:'Liên thanh · CD 1.7s', frm:'13–29/34f', note:'Phun 5 hạt hướng dương liên thanh, sau đó nhét lại vô má (100f hồi chiêu).' },
    ngua:   { dmg:'8.5', rng:'126px · Quét đạn', frm:'10–15/34f', note:'Hất tóc quét rớt mọi đạn thường đang bay tới + đẩy lùi mạnh.' },
    tu:     { dmg:'7.5', rng:'Úp thùng choáng 38f', frm:'14/34f', note:'Quăng thùng giấy, trúng sẽ úp lên đầu gây choáng siêu lâu (38f) dễ nối combo!' },
    wukong: { dmg:'13.5 (x1.5 · 20.25 Phá Định · Không Choáng)', rng:'Vung gậy toàn màn 590px!', frm:'10–20/34f', note:'Phóng vung Gậy Như Ý TO TOÀN MÀN HÌNH phá sạch đạn, sát thương cực nặng x1.5 nhưng KHÔNG làm choáng đối thủ để giữ cân bằng! Đập địch đang ĐỊNH THÂN -> PHÁ ĐỊNH CHÍ MẠNG +1 Tiên Lực! Tầng 2+ gọi Phân Thân; MAX Hỏa Nhãn bắn thêm 2 tia lửa mắt vàng!' },
    mao:    { dmg:'7.6 (X2 khi thấp máu)', rng:'Tầm xa · Hút Nộ/HP · Nổ Lò', frm:'11/34f', note:'Ném Bát Cơm Sắt hút 12% Nộ (bắn trúng Lò Thép S+U sẽ KÍCH NỔ GANG NÓNG + ĐỐT!). Ưu đãi thấp máu hơn: ném ĐÚP 2 bát, hút 18% Nộ + hồi +10 HP!' },
    jesus:  { dmg:'8 + XỈN 2.5s', rng:'Nước → Rượu Vang', frm:'11/34f', note:'Ném ly nước lọc giữa đường hóa chai rượu vang đỏ: trúng địch làm XỈN (đảo ngược phím A↔D suốt 2.5 giây)!' },
    hcm:    { dmg:'9.8 (3 tia)', rng:'3 sóng chữ 29 tiếng', frm:'8–20/34f', note:'Bắn 3 luồng sóng chữ xoay vòng 29 thứ tiếng, có giọng đọc, nối combo rất mượt.' },
    khongminh: { dmg:'2.5 · Nổ lan x1→x5!', rng:'Sóng âm 330px · Đẩy x2', frm:'16/42f · Chậm', note:'Quạt sóng âm đẩy lùi x2 (giữ lùi+U để hút ngược)! Thổi trúng đồ trên sân sẽ KÍCH NỔ LAN CẢ BẢN ĐỒ và NHÂN DAME TOÀN BỘ VỤ NỔ x1→x5 theo số đồ trên sân!' },
    qin:    { dmg:'9.5 (+5 Vệ Kiếm)', rng:'Đại Kiếm + Phóng Kiếm Đồng', frm:'11/34f', note:'Chém kiếm & phóng Kiếm Đồng xuyên sân (từ tầng 1 Kiếm Đồng bắn thêm Vệ Kiếm dễ trúng cả tầm xa)!' },
    hoailinh: { dmg:'5.5 / 9.5 (x4 MAX)', rng:'Ôm túi -> Bị đánh vỡ', frm:'8–10/22f', note:'Bấm 1 ôm túi (+% Tổ); bị đánh = vỡ túi nổ đẩy lùi (+5%). Bấm 2 quẳng. 100%: ném Vali 14 Tỷ!' },
    kim:      { dmg:'5.0 (Không choáng · Đỡ được)', rng:'Phía trước 280px · +6% Nộ', frm:'12/24f', note:'Vẫy tay gọi đám đông khóc ròng phun sóng nước mắt phía trước: đẩy lùi nhẹ, KHÔNG gây choáng, chậm 2s & nạp nộ!' },
    brucelee: { dmg:'~14.8 (4 hit · Phá đạn)', rng:'118px · Hủy L/K', frm:'3–12 / 17f', note:'Quất côn nhị khúc 4 nhịp cực nhanh: xóa sạch đạn thường phía trước, ngắt chiêu đối thủ & hủy sang L/K cực mượt!' },
  };

  const SPU_INFO = {
    wukong: { name:'Định Thân Pháp ("ĐỊNH!")', dmg:'3.5 · Xuyên Đỡ · Tượng Đá 1.6s (2.2s MAX)', rng:'360–420px · CD 5s', frm:'7–14/26f', note:'Giơ tay hét "ĐỊNH!" phóng sóng phù chú XUYÊN ĐỠ hóa đối thủ thành TƯỢNG ĐÁ bất động nguyên tư thế (kể cả giữa trời)! Lúc đó ung dung ăn Đào Tiên (S+U), đập Miếu Thổ Địa (Air U) hoặc vung Gậy Phá Tượng x1.5 (địch chỉ có thể bấm O Nổ Tách để thoát!). Đang CD tự đổi Cân Đẩu Vân Phi Kích!' },
    mao:    { name:'Bơi Trường Giang (15km/65p)', dmg:'8.2 (2 hit · X2 thấp máu)', rng:'Lướt phao 142px · Hất tung', frm:'8/15 · 28f', note:'Cưỡi phao đỏ bơi ngửa rẽ sóng áp sát 2 hit rồi hất tung nối K -> Air U! Thấp máu hơn địch: lướt nhanh hơn + hút 6% Nộ!' },
    jesus:  { name:'Chìa Má Bên Kia', dmg:'11 (Phản sét) / 9', rng:'Parry 3–18f · Hất tung', frm:'3–18f / 20–25f', note:'Đưa má ra "Vả đê con!": địch đánh trúng sẽ ăn sét trời kèm câu "MÀY THÌ BIẾT CÁI CHÚA GÌ?!" + Chúa hồi +8 HP & +20% Nộ!' },
    hcm:    { name:'Hoa Sen Xung Thiên', dmg:'11 (3 hit)', rng:'114px · Hất cao', frm:'7/13/19 · 25f', note:'Đạp hoa sen bay lên 3 hit, bấm K nhảy đôi nối Mưa Cánh Sen cực đẹp.' },
    khongminh: { name:'Cài Bụi Phục Binh', dmg:'1.5 (20 nổ · x1→x5)', rng:'Hất tung cao + Chậm 3.5s', frm:'18/38f · Chậm', note:'Lưu MÃI trên sân! Địch chạm hoặc Quạt thổi sẽ PHÁT NỔ NGAY (20 DMG, HẤT TUNG CỰC CAO + LÀM CHẬM 3.5s), cộng dồn x1→x5 khi Quạt kích nổ nhiều đồ!' },
    qin:    { name:'Binh Mã Dũng Xuất Chinh', dmg:'10 + Lính 8.5–10.5', rng:'Triệu hồi quân + Hất tung', frm:'8/15 · 28f', note:'Hất tung nối K và triệu hồi Binh Mã Dũng đẩy địch mạnh về trước — đẩy đập Vạn Lý Trường Thành sẽ kích ÉP TƯỜNG (+8 DMG, +8 Nộ, +1 Thực Thể)!' },
    hoailinh: { name:'Sáu Bảnh Đấm Hài', dmg:'7.7 / 11.5 (x4 MAX)', rng:'Hất tung · +5.5% Tổ', frm:'10/18 · 30f', note:'Đầu game chậm dễ ngắt. 100%: sóng quạt rộng hất cao nối K.' },
    kim:      { name:'Nhìn Chằm Chằm · Flash', dmg:'10.5 (Không choáng)', rng:'Chặn 1 đòn · Chậm 2.3s', frm:'1–24 / 14f', note:'Khoanh tay nhìn, chặn 1 đòn phản Flash (+12% Nộ). CHỈ LÀM CHẬM 2.3s, không choáng (đỡ được)!' },
    brucelee: { name:'Long Thăng Đá', dmg:'~12.3 (2 hit)', rng:'Bật cao né đòn thấp · Anti-air', frm:'4/9 · 18f', note:'Bật vọt siêu cao né đòn quét/thấp, xóa đạn quanh thân và đá hất tung nối nhảy 3 trên không!' },
    _def:   { name:'Phi Không Kích', dmg:'7.4 (2 hit)', rng:'92px · Hất tung', frm:'7/13 · 25f', note:'Đánh hất lên trời 2 hit chống nhảy, bấm K nhảy đôi nối không chiến.' },
  };

  const SPD_INFO = {
    wukong: { name:'Trộm Đào Tiên · Ném Phá Giáp', dmg:'8.5–10.5 · Vỡ Giáp', rng:'+10/+18 HP · +1 Tiên Lực', frm:'10/18 · 34f · CD 5s', note:'Cắn Quả Đào Tiên hồi +10 HP (+18 HP khi MAX), +14–20% Nộ & +1 tầng Tiên Lực (bị đánh trước khung 10 sẽ rớt đào!), rồi ném Đào Tiên vỡ giáp 100%!' },
    mao:    { name:'Lò Luyện Thép Sân Sau 1958', dmg:'9.5 (Nổ Lò 10.5 · X2)', rng:'Công trình 6s · Vỡ Giáp', frm:'6/14–22/36f', note:'Dựng Lò Đất lưu 6s trên sân + nện gang vỡ giáp 100% (đứng gần hồi Nộ; bắn U trúng Lò hoặc địch đánh vào sẽ NỔ GANG + ĐỐT 3.5s!). Ưu đãi thấp máu hơn: bất tử đầu chiêu + Đốt 3.5s!' },
    jesus:  { name:'Đi Bộ Trên Mặt Nước', dmg:'10', rng:'Lướt sóng 146px · Vỡ Giáp', frm:'11–19/30f', note:'Trượt sóng ung dung trên mặt nước làm cá nhảy tung tóe, phá vỡ 100% giáp và hất tung nối K nhảy theo!' },
    hcm:    { name:'Hút Thuốc Lá Hồi Máu', dmg:'5 (hơi cuối)', rng:'Hồi +30 HP · CD 3.5s', frm:'12/26/40 · 48f', note:'Rít 3 hơi hồi tối đa +30 HP (bị đánh là ngắt chiêu!). Hơi thứ 3 nhả khói vỡ giáp gần.' },
    khongminh: { name:'Rải Bãi Cỏ Khô & Dầu Lửa', dmg:'1 (17 nổ · x1→x5)', rng:'ĐỐT 4s + Cháy lan', frm:'18/38f · Chậm', note:'Lưu MÃI trên sàn! Địch chạm hoặc Quạt thổi sẽ NỔ LỬA NGAY (17 DMG + hiệu ứng ĐỐT rút máu 4s), cộng dồn x1→x5 khi Quạt kích nổ nhiều đồ!' },
    qin:    { name:'Vạn Lý Trường Thành', dmg:'11 (Vỡ Giáp) + Ép Tường 8', rng:'Tường 8–9s (3–4 HP)', frm:'13/34f', note:'Dựng Tường phá giáp 100% (tự đặt sau lưng địch gần để dễ ép tường!), cản đạn địch. Địch bị hất/lính đẩy trúng tường sẽ nổ ÉP TƯỜNG +8 DMG & +1 Thực Thể!' },
    hoailinh: { name:'Góp Gạch Xây Tổ', dmg:'6.5 / 9 (x4 MAX)', rng:'+8% Tổ · +12 HP MAX', frm:'18/36f', note:'Chậm & dễ ngắt, +8% xây Tổ. 100%: phá giáp 100% + hồi 12 HP.' },
    kim:      { name:'Doạ Bấm Nút Red Button', dmg:'5.0 (Sóng cảnh báo)', rng:'Tự nạp +6% Nộ / lần', frm:'10–42 / 46f', note:'Ngồi ghế da cạnh nút đỏ tự nạp nộ (+6%). Bị đánh trúng sẽ rớt vali, dính nhọ nồi & mất 5% nộ.' },
    brucelee: { name:'Như Nước (Be Water)', dmg:'4.9 (11.8 khi phá chiêu)', rng:'Lướt sau lưng · Bất tử 14f', frm:'1/4 · 16f', note:'Lướt biến sau lưng địch bất tử 14f, xóa sạch đạn thường! Chọt trúng lúc địch đang ra chiêu sẽ phá chiêu & +14% Nộ.' },
    _def:   { name:'Phá Giáp Trảm', dmg:'9', rng:'110px · Vỡ Giáp', frm:'12–18/30f', note:'Chuyên trị đối thủ ôm thủ: phá 100% thanh giáp + hất tung nối K nhảy theo!' },
  };

  const SPA_INFO = {
    wukong: { name:'72 Biến: Miếu Thổ Địa (Cắm Cột Cờ!)', dmg:'9.2 / 13 Phản Bẫy (13.5 Phá Đá)', rng:'Đập đất + Bẫy Phản Đòn · +1 Tiên Lực', frm:'8/74f', note:'Biến thành Miếu Thổ Địa cắm cột cờ ĐUÔI KHỈ rơi sầm đập đất (Phá Tượng Đá x1.5) rồi NGỒI GIẢ VỜ LÀM MIẾU THẬT dụ địch gõ cửa! Địch đánh vào miếu -> BÙM! Ngộ Không xổ ra táng hất tung +6 HP +16% Nộ +1 Tiên Lực! (Bấm J/U/K để chủ động bật ra sớm!)' },
    mao:    { name:'Phóng Vệ Tinh +999,999% KPI', dmg:'8.2 (X2: 2 Tên Lửa)', rng:'Tên lửa lúa · Nảy đất', frm:'7/24f', note:'Phóng Tên Lửa Bông Lúa KPI lao chéo đập nảy đất (Ground Bounce). Ưu đãi thấp máu hơn: Khai khống sản lượng bắn liền 2 tên lửa song song!' },
    jesus:  { name:'Hóa 5 Bánh Mì 2 Cá', dmg:'10.4 (4 món)', rng:'Mưa Buffet · Nảy đất', frm:'6/9/12/15 · 24f', note:'Lơ lửng phát quà bánh mì & cá nướng rơi chéo rải thảm, miếng cuối đập nảy đất (Ground Bounce)!' },
    hcm:    { name:'Mưa Cánh Sen Vàng', dmg:'10.9 (3 bông)', rng:'3 bông chéo · Nảy đất', frm:'7/10/13 · 24f', note:'Lơ lửng thả 3 bông sen vàng liên tiếp, bông cuối đập nảy đất (Ground Bounce)!' },
    khongminh: { name:'Treo Đèn Trời Khổng Minh', dmg:'2 (13–15 nổ · x1→x5)', rng:'ĐỐT 3.5s + Hất tung', frm:'14/30f · Chậm', note:'Treo MÃI trên không! Địch chạm hoặc Quạt thổi rơi nổ 13–15 DMG (kèm ĐỐT 3.5s + HẤT TUNG), lan lửa cả bản đồ và nhân x1→x5 theo tổng số đồ!' },
    qin:    { name:'Uống Tiên Đan Thủy Ngân', dmg:'9 (Tự mất 2 HP · 0 HP từ tầng 3)', rng:'+12 Nộ (CD 5s) · Tốc +25% (4s)', frm:'9/28f · Nảy đất', note:'Tu Bầu Thủy Ngân đổi -2 HP lấy +12% Nộ (CD 5s) & tăng tốc 4s! Đạt tầng 3 (Bầu Thủy Ngân) sẽ MIỄN TỰ MẤT MÁU & làm chậm địch trúng đạn!' },
    hoailinh: { name:'Quăng Bao Bỏ Chạy', dmg:'4 / 3.5 (3 bao MAX)', rng:'Bật lùi · +5.5% Tổ', frm:'7/26f · Nảy đất', note:'Quăng bao tiền xuống nảy đất & lộn lùi né đòn. 100%: thả 3 bao!' },
    kim:      { name:'Ống Nhòm Ngắm Bắn Thử', dmg:'10.1 (Xịt: 4.8 +7% Nộ)', rng:'Không choáng · Đẩy lùi', frm:'4–13 / 26f', note:'Soi ống nhòm khóa địch thả tên lửa: KHÔNG choáng, chỉ đẩy lùi (đỡ được!). Quả 3 XỊT cắm đất +7% nộ!' },
    brucelee: { name:'Cước Xoáy Vượt Đầu', dmg:'~12.0 (3 hit · Cross-up)', rng:'Lướt ngang thoát góc · Phá đạn', frm:'3–11 / 17f', note:'Lướt ngang trên không vượt đầu địch 3 cước xoáy, phá đạn thường & thoát góc cực gọn!' },
    _def:   { name:'Không Trung Bổ Nhào', dmg:'8', rng:'Lao chéo 96px · Nảy đất', frm:'6–20/24f', note:'Lao thân chéo xuống mặt đất đập địch nảy lên để bồi thêm chiêu dưới đất.' },
  };

  const ULT_INFO = {
    xanh:   { dmg:'~36.6 (10 hit)', rng:'Quanh người 235px', note:'Lăn ra gào khóc tạo sóng xung kích xung quanh.' },
    do:     { dmg:'~35 (8 hit)', rng:'Cả màn hình', note:'Gọi 8 anh em lao từ sau lưng ủi thẳng qua sân.' },
    meo:    { dmg:'~40 (7 hit)', rng:'Laser hết màn', note:'Bắn tia sáng chân lý ngang tầm đầu (ngồi thấp hoặc nhảy cao né được).' },
    cam:    { dmg:'~42 (7 hit)', rng:'Lao 96px', note:'Trúng cú đầu sẽ khóa chuỗi 7 đấm bốc cực rát!' },
    ca:     { dmg:'~37 (7 hit)', rng:'Quay 2 bên 138px', note:'Ôm cá khổng lồ xoay tròn vừa đi vừa quét 2 phía.' },
    ly:     { dmg:'~36 (10 đợt)', rng:'Rơi theo địch', note:'Gọi mưa cọc tiền rơi thẳng xuống đầu đối thủ.' },
    u:      { dmg:'~36 (5 hit)', rng:'Lăn xuyên sàn', note:'Cuộn tròn thành xe lu lăn qua lăn lại (nhảy qua hoặc đỡ được).' },
    vang:   { dmg:'~36 (7+ hit)', rng:'Xe tải ủi sàn', note:'Lái xe tải vàng mất phanh ủi thẳng đối thủ vào góc.' },
    hong:   { dmg:'~37 (4 đợt)', rng:'Nổ rộng 205px', note:'Tụ sáng rồi nổ 4 vòng hào quang cực rộng quanh thân.' },
    cho:    { dmg:'~37.4 (9 hit)', rng:'Lao áp sát', note:'Hóa chó điên lao tới cắn liên hoàn không kịp thở.' },
    gau:    { dmg:'~37.4 (9 hit)', rng:'Lao áp sát', note:'Lao vào chuỗi bạt tai liên hoàn cực uy lực.' },
    vit:    { dmg:'~37.4 (9 hit)', rng:'Bất tử mài dao', note:'Ngồi mài dao bất tử đầu chiêu rồi lao chém liên hoàn.' },
    rach:   { dmg:'~36 (10 món)', rng:'Mưa đồ gia dụng', note:'Chìa bát xin ăn, cả xóm quăng xoong nồi bao gạo rơi chéo.' },
    que:    { dmg:'~36 (10 đợt)', rng:'Phun tầm xa', note:'Đầu phồng to phun liên hoàn chữ LOL khổng lồ.' },
    ech:    { dmg:'~34.9 (10 hit)', rng:'Sóng âm 290px', note:'Thét vỡ loa quét thẳng trước mặt (không nhảy qua được).' },
    chill:  { dmg:'~35 (6 hit)', rng:'Vòng lofi 230px', note:'Bật nhạc lofi làm chậm rồi tản bộ xuyên 2 bên đá từng phát.' },
    ham:    { dmg:'~36.4 (7 hit)', rng:'Flash 270px', note:'Đếm 3-2-1 nháy đèn làm đứng hình rồi in thành ảnh Polaroid.' },
    ngua:   { dmg:'~36.1 (10 hit)', rng:'Mây đuổi + Sét', note:'Mây buồn trôi bám đầu mưa liên tục rồi giáng sét cuối.' },
    tu:     { dmg:'~35 (7 đợt)', rng:'Rơi thẳng đầu', note:'6 dấu hỏi rơi đúng vị trí địch + dấu hỏi khổng lồ cuối.' },
    wukong: { dmg:'~36 (100 Phân Thân + Gậy 13.500 cân)', rng:'Nam Thiên Môn · +1 Tiên Lực', note:'Đổi nền Nam Thiên Môn + nhạc Kinh Kịch: thổi lông gọi ĐẠI QUÂN 100 PHÂN THÂN (108 khi MAX Hỏa Nhãn!) xếp hàng bủa vây mỗi con lao vào đập 1 cái -> Sư Huynh cưỡi mây giáng Gậy Như Ý 13.500 cân chốt sổ!' },
    mao:    { dmg:'~30 (X2 khi thấp máu!)', rng:'Mặt Trời Đỏ + Con Dấu Sắt', note:'Đổi nền Tranh Cổ Động + nhạc Red Sun in the Sky: 6 đợt hào quang trừ điểm Credit + Con Dấu Sắt giáng nứt sàn! Ưu đãi thấp máu hơn: X2 DMG + "TỊCH THU ĐỊA CHỦ" hút máu chia đều về cho Mao!' },
    jesus:  { dmg:'~68 gốc (x2 DMG · 11 đinh!)', rng:'Thánh Giá Khổng Lồ 380px', note:'Giáng Thánh Giá siêu khổng lồ ghim địch, đóng liên hoàn 11 cây đinh vàng (thời gian x1.5, sát thương x2!) rồi nổ cột sáng cầu vồng AMEN!' },
    hcm:    { dmg:'~42.8 (10 hit)', rng:'Sóng loa 500px', note:'Đứng bục Ba Đình đọc Tuyên Ngôn Độc Lập quét sóng ngang nửa sân!' },
    khongminh: { dmg:'18 (+13/đồ) + Giật 5s', rng:'Mưa Sấm + Bát Quái 320px', note:'Gọi MƯA RÀO & SẤM CHỚP, hút địch vào Bát Quái kích nổ toàn bộ đồ hội đồng (+13/món) và gắn hiệu ứng ĐIỆN GIẬT 5 GIÂY (giật khựng liên tục)!' },
    qin:    { dmg:'~40 (+8 & Xuyên Đỡ MAX Rồng)', rng:'Đốt 3s · Biển Lửa Hàm Dương', note:'Biến sân thành Biển Lửa Đốt Sách Chôn Nho: 4 nhịp lửa rộng + vụ nổ lớn gắn ĐỐT 3 giây (tầng 4 Rồng Đen: +8 DMG & xuyên đỡ)!' },
    hoailinh: { dmg:'~25 / ~44 (x4 MAX)', rng:'Hút XỈN + Guốc mộc khổng lồ', note:'Cô Ba thả thính hút địch làm XỈN (A↔D), chọi 3–5 guốc mộc liên hoàn rồi tung SIÊU GUỐC MỘC khổng lồ!' },
    kim:      { dmg:'~107 + Độc 10s + Quái Biến Dị', rng:'Vali → Radar → Hố Phóng Xạ', note:'Bấm nút đỏ gọi ICBM 310px nổ khói nấm cực đại, để lại Hố Phóng Xạ 10s, Độc Phóng Xạ 10s (+15% DMG & chậm) và gọi Quái Biến Dị 3 mắt săn địch!' },
    brucelee: { dmg:'~90 (Xuyên đỡ · Khó trúng!)', rng:'Tầm cực ngắn 106px', note:'Đứng sát mặt tung cú đấm 1 inch slow-stop bộc phá ván gỗ xuyên đỡ! Đứng xa là hụt thẳng.' },
  };

  function buildCombos(ch) {
    const id = ch.id;
    const spName = ch.sp;
    const spuName = (SPU_INFO[id] || SPU_INFO._def).name;
    const spdName = (SPD_INFO[id] || SPD_INFO._def).name;
    const spaName = (SPA_INFO[id] || SPA_INFO._def).name;

    // Mỗi bước trong seq: [số khung giữ, đối tượng phím giống sim.js (F = hướng về đối thủ)]
    const tap = (k, n = 6, o = {}) => [[2, { ...o, [k]:1 }], [n, { ...o }]];

    const list = [
      {
        name: 'Combo Cơ Bản → Hất Tung Không Chiến',
        tag: '6–7 HIT · 0% Nộ',
        keys: ['J', 'J', 'W/↑+J', 'K', 'J', 'J', 'S/↓+J'],
        note: 'Chuỗi chuẩn Bleach vs Naruto: J-J nối W/↑+J hất tung, bấm K nhảy đuổi theo rồi đánh 2 phát trên không + S/↓+J đập nảy đất!',
        seq: [...tap('p', 6), ...tap('p', 6), [2, { u:1, p:1 }], [6, {}], [2, { k:1, F:1 }], [7, { F:1 }], ...tap('p', 6, { F:1 }), ...tap('p', 6, { F:1 }), [2, { d:1, p:1 }], [14, {}]],
      },
      {
        name: `Combo Quét Thấp → ${spuName} → ${spaName}`,
        tag: '6–8 HIT · 0% Nộ',
        keys: ['S/↓+J', 'J', 'W/↑+U', 'K', 'Không+U'],
        note: 'Mở đòn thấp phá người đứng đỡ, nối W/↑+U bay lên trời rồi bấm K nhảy đôi + U thả Không Trung Kỹ đập nảy đất!',
        seq: [[2, { d:1, p:1 }], [8, {}], ...tap('p', 6), [2, { u:1, s:1 }], [14, {}], [2, { k:1, F:1 }], [5, { F:1 }], [2, { s:1 }], [18, {}]],
      },
    ];

    if (id === 'mao') {
      return [
        {
          name: 'Liên Hoàn 1958: Dựng Lò Luyện Thép → Bắn Nồi Cơm Nổ Lò!',
          tag: 'Nổ Gang + Đốt 3.5s · 0% Nộ',
          keys: ['S/↓+U', 'U'],
          note: 'Dựng Lò Thép Sân Sau vỡ giáp 100% rồi ném ngay Bát Cơm (U) xuyên vào Lò -> KÍCH NỔ GANG NÓNG + ĐỐT 3.5s (nhân đôi sát thương khi Mao thấp máu hơn địch)!',
          seq: [[2, { d:1, s:1 }], [34, {}], [2, { s:1 }], [24, {}]],
        },
        {
          name: 'Bơi Trường Giang → Không Chiến Tên Lửa KPI Nảy Đất',
          tag: '4–5 HIT · X2 Khi Thấp Máu',
          keys: ['W/↑+U', 'K', 'Không+U'],
          note: 'Lướt phao đỏ rẽ sóng 2 hit hất tung địch -> K nhảy theo phóng Tên Lửa Bông Lúa KPI đập nảy sàn!',
          seq: [[2, { u:1, s:1 }], [16, {}], [2, { k:1, F:1 }], [8, { F:1 }], [2, { s:1 }], [22, {}]],
        },
        {
          name: 'Mặt Trời Đỏ (Red Sun) · Tịch Thu Tài Sản Địa Chủ!',
          tag: 'X2 DMG + Hút Máu · 100% Nộ',
          keys: ['I'],
          note: 'Xả khi Mao thấp máu hơn địch để ăn trọn X2 DAME + Con Dấu Sắt "TỊCH THU ĐỊA CHỦ" chia đều hút máu về cho Mao!',
          needRage: 100,
          seq: [[2, { x:1 }], [16, {}]],
        },
        {
          name: 'Đấu Tố Đại Tự Báo · Búa Tạ Công Nghiệp',
          tag: 'Trói Xuyên Đỡ · 100% Nộ',
          keys: ['W/↑+I'],
          note: 'Bắc Loa Phóng Thanh dán giấy Đại Tự Báo trói địch đội mũ chóp -> 4 khối Tứ Cựu -> Búa Tạ Công Nghiệp bổ nứt sàn!',
          needRage: 100,
          seq: [[2, { u:1, x:1 }], [16, {}]],
        },
      ];
    }

    if (id === 'wukong') {
      return [
        {
          name: 'Bài Chủ Lực: Định Thân → Ăn Đào Tiên → Phá Định Gậy Như Ý',
          tag: 'Tích 2 Tiên Lực · 0% Nộ',
          keys: ['W/↑+U', 'S/↓+U', 'U'],
          note: 'Khóa cứng đối thủ bằng Định Thân Pháp, ung dung cắn Đào Tiên trước mặt địch (+HP/+Nộ/+1 Tiên Lực) rồi ném Đào vỡ giáp & chọc Gậy Phá Định Chí Mạng!',
          seq: [[2, { u:1, s:1 }], [26, {}], [2, { d:1, s:1 }], [34, {}], [2, { s:1 }], [24, {}]],
        },
        {
          name: 'Định Thân → Miếu Thổ Địa Nảy Đất → Không Chiến',
          tag: 'Phá Định x1.5 · +1 Tiên Lực',
          keys: ['W/↑+U', 'K', 'Không+U', 'K', 'J', 'S/↓+J'],
          note: 'Khóa địch đứng đơ -> nhảy lên hóa Miếu Thổ Địa đuôi khỉ đập sầm Phá Định Thân nảy đất -> K nhảy theo bồi Không Chiến!',
          seq: [[2, { u:1, s:1 }], [24, {}], [2, { k:1, F:1 }], [8, { F:1 }], [2, { s:1 }], [20, {}], [2, { k:1, F:1 }], [6, { F:1 }], ...tap('p', 6, { F:1 }), [2, { d:1, p:1 }], [14, {}]],
        },
        {
          name: 'Lò Bát Quái (Bật Thẳng MAX Hỏa Nhãn 12s) → Phóng Tia Mắt',
          tag: 'MAX Hỏa Nhãn · 100% Nộ',
          keys: ['W/↑+U', 'W/↑+I'],
          note: 'Định Thân khóa chắc mục tiêu rồi úp Lò Bát Quái nướng 49 ngày -> đá bung nắp lò bật thẳng MAX Hỏa Nhãn Kim Tinh 3/3 suốt 12 giây!',
          needRage: 100,
          seq: [[2, { u:1, s:1 }], [22, {}], [2, { u:1, x:1 }], [16, {}]],
        },
        {
          name: 'Cân Đẩu Vân 108.000 Dặm · Ngũ Hành Sơn Giáng Thế!',
          tag: 'Tất Sát · +4 DMG khi MAX',
          keys: ['S/↓+I'],
          note: 'Rồ ga Cân Đẩu Vân Turbo tông xuyên cả sân đấu rồi gọi Bàn Tay Phật Tổ / Ngũ Hành Sơn đè bẹp kèm bùa "ÚM MA NI BÁT MÊ HỒNG!"',
          needRage: 100,
          seq: [[2, { d:1, x:1 }], [16, {}]],
        },
      ];
    }

    if (id === 'brucelee') {
      return [
        { name:'Như Nước → Côn Nhị Khúc → L Hủy Đòn', tag:'Phá chiêu · Mạch Liên Hoàn', keys:['S/↓+U', 'U', 'L', 'W/↑+U'], note:'Lướt sau lưng phá chiêu, quất côn 4 hit rồi hủy L nối Long Thăng Đá hất tung!', seq:[[2, { d:1, s:1 }], [10, {}], [2, { s:1 }], [14, {}], [2, { g:1, r:1 }], [8, {}], [2, { u:1, s:1 }], [18, {}]] },
        { name:'Nhảy 3 → Cước Xoáy Vượt Đầu', tag:'Thoát góc · Phá đạn', keys:['K', 'K', 'Không+U'], note:'Tận dụng nhảy 3 lần cực cao rồi lướt ngang cross-up thoát góc!', seq:[[2, { k:1, r:1 }], [8, { r:1 }], [2, { k:1, r:1 }], [6, { r:1 }], [2, { s:1 }], [18, {}]] },
        { name:'Nhất Thốn Quyền (1-Inch Punch)', tag:'Tầm cực ngắn 106px · ~90 DMG', keys:['L', 'I'], note:'Tốc biến sát mặt mới tung I — đứng xa là hụt!', needRage:100, seq:[[2, { g:1, r:1 }], [8, {}], [2, { x:1 }], [14, {}]] },
        { name:'Tử Vong Hí (Phản Đòn)', tag:'Đợi địch đánh mới nổ!', keys:['S/↓+I'], note:'Vào thế Vịnh Xuân 0.9s: đối thủ đánh vào sẽ ăn phản công 12 hit chớp nhoáng!', needRage:100, seq:[[2, { d:1, x:1 }], [24, {}]] },
      ];
    }

    if (id === 'kim') {
      return [
        { name:'Dân Khóc Vỗ Tay → Soi Ống Nhòm', tag:'Auto khóa · Tích Nộ x3', keys:['U', 'K', 'Không+U'], note:'Phun sóng nước mắt đẩy lùi + chậm 2s rồi nhảy soi ống nhòm thả tên lửa (quả 3 xịt +12% nộ!).', seq:[[2, { s:1 }], [26, {}], [2, { k:1 }], [8, {}], [2, { s:1 }], [26, {}]] },
        { name:'Doạ Bấm Nút (Ghế Da)', tag:'+14% Nộ · Rớt khi bị đánh', keys:['S/↓+U'], note:'Ngồi ghế cạnh nút đỏ sạc nộ cực nhanh! Địch áp sát có thể đánh ngắt làm rớt vali.', seq:[[2, { d:1, s:1 }], [48, {}]] },
        { name:'Diễu Binh Quét Sân', tag:'~82 DMG (~1/3 máu · Đỡ được)', keys:['W/↑+I'], note:'Tàu hoả xanh & xe phóng tên lửa quét kín sân + pháo hoa nổ cuối gây ~1/3 cây máu!', needRage:100, seq:[[2, { u:1, x:1 }], [16, {}]] },
        { name:'Thử Tên Lửa (Buộc Địch)', tag:'KHÔNG đếm ngược · Full hiệu ứng 15s', keys:['S/↓+I'], note:'Cột chặt đối thủ vào tên lửa rồi phóng thẳng lên trời, rơi nổ KHÔNG gọi quái và dính ĐỦ mọi hiệu ứng bất lợi 15 giây!', needRage:100, seq:[[2, { d:1, x:1 }], [16, {}]] },
      ];
    }

    if (id === 'hoailinh') {
      return [
        { name:'Ôm 14 Tỷ → Góp Gạch Xây Tổ', tag:'Tích % Tổ · 0% Nộ', keys:['U', 'S/↓+U'], note:'Ôm túi lấy % (bị đánh sẽ nổ đẩy lùi) rồi góp gạch xây Tổ.', seq:[[2, { s:1 }], [26, {}], [2, { d:1, s:1 }], [38, {}]] },
        { name:'Sáu Bảnh → Quăng Bao Bỏ Chạy', tag:'Giữ khoảng cách · +7% Tổ', keys:['W/↑+U', 'K', 'Không+U'], note:'Hất tung rồi nhảy quăng bao né đòn câu giờ xây Tổ.', seq:[[2, { u:1, s:1 }], [22, {}], [2, { k:1 }], [8, {}], [2, { s:1 }], [26, {}]] },
        { name:'Linh Xe Ôm! ("Một mình tao chấp hết!")', tag:'Ủi xuyên sân · +9.5% Tổ', keys:['W/↑+I'], note:'Lao xe ôm ủi phá giáp (100%: 3 xe ôm, DMG x4!).', needRage:100, seq:[[2, { u:1, x:1 }], [16, {}]] },
        { name:'Thắp Nhang Triệu Hồi Chí Tài 15s', tag:'Điệp khúc "Nhỏ Ơi" · Cánh thiên sứ', keys:['S/↓+I'], note:'Anh Chí Tài đáp từ trời (cánh & hào quang) hát điệp khúc "Nhỏ Ơi" 15s, bắn sóng nhạc + hồi HP.', needRage:100, seq:[[2, { d:1, x:1 }], [16, {}]] },
      ];
    }

    if (id === 'qin') {
      return [
        {
          name: 'Dựng Trường Thành → Xuất Binh Mã Dũng → Phóng Vệ Kiếm',
          tag: 'Đổi nền · 3 Thực Thể',
          keys: ['S/↓+U', 'W/↑+U', 'U'],
          note: 'Dựng Vạn Lý Trường Thành vỡ giáp & chặn đường, gọi Binh Mã Dũng ép sát rồi phóng Kiếm Đồng + Vệ Kiếm trên nền trời!',
          seq: [[2, { d:1, s:1 }], [36, {}], [2, { u:1, s:1 }], [32, {}], [2, { s:1 }], [26, {}]],
        },
        {
          name: 'Uống Tiên Đan Thủy Ngân → Vạn Kiếm Quy Tông',
          tag: '+1 Thực Thể 15s · 100% Nộ',
          keys: ['K', 'Không+U', 'W/↑+I'],
          note: 'Nhảy tu bình Thủy Ngân cười điên 1998 (+28 Nộ & Cuồng Tốc), đáp đất xả ngay W/↑+I Đại Điện Rồng Đen để tích Thực Thể Bay Nền (15s)!',
          needRage: 75,
          seq: [[2, { k:1 }], [9, {}], [2, { s:1 }], [34, {}], [2, { u:1, x:1 }], [16, {}]],
        },
        {
          name: 'Đốt Sách Chôn Nho (Biển Lửa Hàm Dương)',
          tag: 'Đổi nền · +6 DMG khi MAX Rồng',
          keys: ['J', 'J', 'U', 'I'],
          note: 'Mở đòn tích Long Khí rồi xả I biến toàn sân thành Biển Lửa Hàm Dương với sách cổ cháy bay xoáy khắp trời!',
          needRage: 100,
          seq: [...tap('p', 6), ...tap('p', 6), [2, { s:1 }], [18, {}], [2, { x:1 }], [14, {}]],
        },
        {
          name: 'Lăng Mộ Thủy Ngân & Chiến Xa Đồng',
          tag: 'Đổi nền · Ủi toàn sân',
          keys: ['S/↓+I'],
          note: 'Đánh chìm sân xuống Địa Cung Sông Thủy Ngân, cưỡi Chiến Xa Đồng cùng đội quân Binh Mã Dũng kẹp nát đối thủ!',
          needRage: 100,
          seq: [[2, { d:1, x:1 }], [16, {}]],
        },
      ];
    }

    if (id === 'khongminh') {
      return [
        {
          name: 'Liên Hoàn Hỏa Công (Cỏ → Đèn Trời → Gió Đông)',
          tag: 'Dây chuyền · 0% Nộ',
          keys: ['S/↓+U', 'K', 'Không+U', 'U'],
          note: 'Rải Bãi Cỏ trước, nhảy treo Đèn Trời trên cao, chờ hồi chiêu rồi phẩy U Gió Đông thổi đèn rơi xuống đốt nổ cả bãi cỏ!',
          seq: [[2, { d:1, s:1 }], [85, {}], [2, { k:1 }], [9, {}], [2, { s:1 }], [88, {}], [2, { s:1 }], [28, {}]],
        },
        {
          name: 'Bày Phục Binh → Đẩy Gió Vào Tròng',
          tag: 'Phục kích · 44f Choáng',
          keys: ['W/↑+U', 'U'],
          note: 'Cài Bụi Phục Binh lưu trên sân, sau đó phẩy U Gió Đông đẩy bụi trượt thẳng vào mặt địch kích lính phục kích trói chân 44f!',
          seq: [[2, { u:1, s:1 }], [95, {}], [2, { s:1 }], [30, {}]],
        },
        {
          name: 'Không Thành Kế → Đại Hỏa Công Xích Bích',
          tag: 'Bày sẵn 3 đồ · 100% Nộ',
          keys: ['W/↑+I', 'U'],
          note: 'Bật Không Thành Kế làm địch chậm 55% và rải miễn phí 3 đồ (Cỏ + Phục Binh + Đèn Trời), xong phẩy U Gió Đông đốt nổ dây chuyền!',
          needRage: 100,
          seq: [[2, { u:1, x:1 }], [260, {}], [2, { s:1 }], [30, {}]],
        },
        {
          name: 'Đại Hỏa Công Xích Bích (Đốt Toàn Sân)',
          tag: 'Tất Sát · +7 DMG/đồ',
          keys: ['S/↓+I'],
          note: 'Bày càng nhiều đồ lưu trên sân trước khi xả S/↓+I, lửa Xích Bích nổ càng khủng (tối đa 5 đồ ≈ 49 DMG)!',
          needRage: 100,
          seq: [[2, { d:1, x:1 }], [16, {}]],
        },
      ];
    }

    if (id === 'hcm') {
      list.push({
        name: 'Combo 29 Thứ Tiếng → Tốc Biến → Tuyên Ngôn',
        tag: '14+ HIT · 100% Nộ',
        keys: ['J', 'J', 'U', 'L', 'I'],
        note: 'Đấm áp sát rồi bắn 3 sóng chữ 29 thứ tiếng, hủy L lướt áp sát rồi xả Tuyên Ngôn Độc Lập!',
        needRage: 100,
        seq: [...tap('p', 6), ...tap('p', 6), [2, { s:1 }], [18, {}], [2, { x:1 }], [10, {}]],
      });
    } else if (id === 'ca') {
      list.push({
        name: 'Lôi Cổ Từ Xa → Hất Tung → Không Chiến',
        tag: '6 HIT · 0% Nộ',
        keys: ['U', 'J', 'W/↑+J', 'K', 'J', 'S/↓+J'],
        note: 'Dùng Tay dài lôi cổ kéo địch lại sát mặt rồi nối thẳng combo hất tung lên trời!',
        seq: [[2, { s:1 }], [22, {}], ...tap('p', 6), [2, { u:1, p:1 }], [6, {}], [2, { k:1, F:1 }], [7, { F:1 }], ...tap('p', 6, { F:1 }), [2, { d:1, p:1 }], [14, {}]],
      });
    } else if (id === 'tu') {
      list.push({
        name: 'Úp Thùng Choáng 38f → Phá Giáp → Tất Sát',
        tag: '9+ HIT · 100% Nộ',
        keys: ['U', 'L', 'S/↓+U', 'I'],
        note: 'Quăng thùng úp đầu choáng cực lâu, lướt L áp sát rồi bồi S/↓+U + Tuyệt chiêu!',
        needRage: 100,
        seq: [[2, { s:1 }], [16, {}], [2, { g:1, F:1 }], [9, {}], [2, { d:1, s:1 }], [16, {}], [2, { x:1 }], [10, {}]],
      });
    } else {
      list.push({
        name: `Phá Giáp (${spdName}) → Hủy Nhảy → Tất Sát`,
        tag: 'Tất Sát · 100% Nộ',
        keys: ['S/↓+U', 'K', 'J', 'S/↓+J', 'I'],
        note: 'Chuyên trị địch ôm thủ: S/↓+U phá vỡ 100% giáp và hất lên, K nhảy theo đập nảy đất rồi xả I!',
        needRage: 100,
        seq: [[2, { d:1, s:1 }], [16, {}], [2, { k:1, F:1 }], [6, { F:1 }], ...tap('p', 6, { F:1 }), [2, { d:1, p:1 }], [16, {}], [2, { x:1 }], [10, {}]],
      });
    }

    list.push({
      name: `Combo ${spName} → Tốc Biến Hủy Đòn (Shunpo Cancel)`,
      tag: 'Ép góc · 15% Nộ',
      keys: ['J', 'J', 'U', 'L', 'J', 'J', 'J'],
      note: 'Hủy hoạt ảnh sau khi đánh trúng bằng L (tốn 15% nộ) để lướt dính sát người nối tiếp chuỗi J-J-J!',
      needRage: 30,
      seq: [...tap('p', 6), ...tap('p', 6), [2, { s:1 }], [14, {}], [2, { g:1, F:1 }], [8, {}], ...tap('p', 6), ...tap('p', 6), ...tap('p', 16)],
    });

    return list;
  }

  function getKit(ch) {
    if (typeof ch === 'number') ch = CHARS[ch] || CHARS[0];
    else if (typeof ch === 'string') ch = CHARS.find(x => x.id === ch) || CHARS[0];
    const id = ch.id;
    const p1 = mvOf(ch, 'p1'), p2 = mvOf(ch, 'p2'), p3 = mvOf(ch, 'p3');
    const up = mvOf(ch, 'up'), sj = mvOf(ch, 'sj');
    const jp = MV.jp, jp2 = MV.jp2, adive = MV.adive;
    const sp = SP_INFO[id] || { dmg:'8', rng:'Tầm trung', frm:'14/34f', note:'Chiêu thức đặc trưng của nhân vật.' };
    const spu = SPU_INFO[id] || SPU_INFO._def;
    const spd = SPD_INFO[id] || SPD_INFO._def;
    const spa = SPA_INFO[id] || SPA_INFO._def;
    const ult = ULT_INFO[id] || { dmg:'~35', rng:'Tầm rộng', note:'Tuyệt chiêu riêng tốn 100% nộ.' };

    const ultuName = ch.ultu || 'Thiên Phá Tuyệt Kích';
    const ultuMeta = id === 'hcm'
      ? { dmg:'~35.8 (5 bảng)', rng:'Khóa theo địch', note:'5 Điều Bác Hồ Dạy lần lượt giáng từ trên trời xuống đè địch, bảng 5 nổ Sao Vàng!' }
      : id === 'mao'
      ? { dmg:'~34 (X2 khi thấp máu!)', rng:'Dán Giấy Trói + Búa Tạ', note:'Bắc Loa Phóng Thanh dán Đại Tự Báo trói cứng địch + đội mũ chóp giấy -> 4 khối đá Tứ Cựu -> Búa Tạ Công Nghiệp bổ sầm nứt đất! (X2 DMG khi thấp máu hơn địch!)' }
      : id === 'jesus'
      ? { dmg:'~31.5 (5 hit)', rng:'Cổng Thiên Đường 380px', note:'Hút địch bay lên mây xét duyệt ở Cổng Thiên Đường -> báo RỚT HỒ SƠ -> đạp chiếc ủng vàng rơi sầm nổ cầu vồng!' }
      : id === 'khongminh'
      ? { dmg:'~13.2 (6 đợt đẩy lùi) + Chậm 4.5s', rng:'Lầu Thành Cao · Bày FULL 5 đồ!', note:'Leo lên Lầu Thành Cổ cao ngất gảy 6 đợt Cổ Cầm ĐẨY LÙI ĐỊCH RA XA (kể cả khi đỡ!), làm chậm 55% suốt 4.5s và tự rải miễn phí FULL 5 ĐỒ (2 Cỏ + 2 Phục Binh + 1 Đèn Trời) sẵn sàng kích nổ x5!' }
      : id === 'qin'
      ? { dmg:'~44 (+8 & Xuyên Đỡ MAX Rồng)', rng:'Đổi nền Đại Điện + Phá Giáp cuối', note:'Đại Điện Hắc Kim 1998: 5 nhịp Kiếm Đồng bám địch + Ấn Ngọc Truyền Quốc giáng trời PHÁ GIÁP (tầng 4 Rồng Đen: +8 DMG & xuyên đỡ)!' }
      : id === 'hoailinh'
      ? { dmg:'~36–48 gốc (x4 MAX)', rng:'Tông kéo lê ép tường · +9.5% Tổ', note:'Hét "Một mình tao chấp hết!" (giọng gốc!), ủi kéo lê địch ép tường (Đụng Tường + Say Xe), nổ bô hất văng & choáng khói xăng (100%: 3 xe ôm + xuyên đỡ cuối)!' }
      : id === 'kim'
      ? { dmg:'~98 + +26 HP + Giáp -28%', rng:'3 đợt Diễu Binh + Pháo hoa', note:'Tàu Bọc Thép → Kỵ Binh Ngựa Trắng → 2 Xe Tên Lửa + Pháo hoa hoàng gia! Hồi +26 HP, Giáp Đại Lễ -28% DMG (7s) & làm địch Xỉn/Chậm!' }
      : id === 'brucelee'
      ? { dmg:'~85 (Hụt là lướt qua!)', rng:'Lao 118px -> 8 liên hoàn cước', note:'Lao siêu tốc bắt địch: hụt là trượt lố qua đầu! Bắt trúng sẽ khóa 8 liên hoàn cước rồng vàng trên không.' }
      : id === 'wukong'
      ? { dmg:'~41 + Cháy 4s + Bật MAX Hỏa Nhãn!', rng:'Lò 10 Tấn Xuyên Đỡ · 49 Ngày', note:'Giáng Lò Bát Quái 10 tấn đập nứt sàn (xuyên đỡ!) úp gọn đối thủ -> nấu áp suất nhảy tưng tưng 1→49 ngày lên 9.999°C -> bắn 2 tia Hỏa Nhãn đá tung nắp lò bay lên trời & BẬT THẲNG MAX HỎA NHÃN 12s!' }
      : { dmg:'~35 (6 hit)', rng:'Bay trời + Tâm ngắm', note:'Bay lên trời bất tử bắn 5 tia năng lượng rồi lao sầm xuống nổ tung!' };

    const ultdName = ch.ultd || 'Địa Chấn Cực Đại';
    const ultdMeta = id === 'hcm'
      ? { dmg:'~44+ (ủi sàn)', rng:'Tàu Bến Nhà Rồng', note:'Còi tàu 1911 vang lên, lái tàu viễn dương rẽ sóng ủi xuyên sân rồi bùng nổ Sao Vàng!' }
      : id === 'mao'
      ? { dmg:'~46 gốc (X2 thấp máu · -20% Nộ)', rng:'Mưa Chim Sẻ + Bão Châu Chấu 2 phía', note:'ĐẠI NẠN 1958: Gõ chiêng tử thần 2 nhịp xuyên đỡ -> bầu trời tối sầm, mưa 8–10 Chim Sẻ rợp trời -> 3–4 đợt BÃO CHÂU CHẤU quét kẹp 2 phía phá giáp/xuyên đỡ -> cơn lốc đói kém rút -20% Nộ & làm kiệt sức (chậm 55% trong 2.5s)! Khi thấp máu hơn: X2 DMG + hút máu +12 HP!' }
      : id === 'jesus'
      ? { dmg:'~38.8 + Trói + XỈN 3.5s + -20% Nộ', rng:'Khống chế từ xa 480px', note:'Chúa đứng từ xa nâng Chén Thánh -> Bàn Tiệc Ly rơi trói địch vào ghế ăn tiệc -> Judas ôm túi chạy mất dép -> BILL 30$ đập mặt làm địch XỈN 3.5s (đảo phím) & mất 20% Nộ!' }
      : id === 'khongminh'
      ? { dmg:'18 (+14/đồ) + 5 Đèn rơi + CHÁY 10s', rng:'Xe Lăn Turbo + Mưa 5 Đèn Trời', note:'Ngồi Xe Lăn Gỗ ĐỘ LỬA TURBO phóng drift xuyên sân kéo theo chiến thuyền lửa & gọi 5 ĐÈN TRỜI KHỔNG MINH rơi rợp trời nổ lửa, đốt nổ mọi đồ (+14/món) & để lại hiệu ứng CHÁY 10 GIÂY!' }
      : id === 'qin'
      ? { dmg:'~40 (+8 & Xuyên Đỡ MAX Rồng)', rng:'Lao vỡ giáp + Gọi Binh Mã Dũng', note:'Địa Cung Sông Thủy Ngân: cưỡi Chiến Xa Đồng lao VỠ GIÁP, sát thương ổn định + gọi kèm 1 Binh Mã Dũng giữ áp lực!' }
      : id === 'hoailinh'
      ? { dmg:'~64+ gốc (15s) + Hồi HP', rng:'Thiên sứ · Điệp khúc "Nhỏ Ơi"', note:'Chí Tài đáp từ trời (cánh thiên sứ + vòng hào quang), đàn đoạn điệp khúc "Nhỏ Ơi" (15.2s), bắn sóng nhạc nhịp nhàng (5.4–5.8 DMG), hồi +2–3 HP/hit & +15% DMG!' }
      : id === 'kim'
      ? { dmg:'~63 + FULL HIỆU ỨNG 15s!', rng:'Cột vào tên lửa · KHÔNG quái', note:'Không đếm ngược, siêu giáp! Trói chặt địch lên tên lửa phóng vút lên trời, rơi nổ (KHÔNG gọi quái vật) gắn đủ Phóng Xạ, Đốt, Điện Giật, Chậm, Dầu & Xỉn trong 15 GIÂY!' }
      : id === 'brucelee'
      ? { dmg:'~88 (Phản đòn 12 hit)', rng:'Thủ Vịnh Xuân 0.9s · Xuyên đỡ', note:'Đứng thế Vịnh Xuân mắt vàng 0.9s (không tự đánh!). Địch đánh vào sẽ ăn phản công 12 hit xuyên đỡ cực gắt!' }
      : id === 'wukong'
      ? { dmg:'~38 (+6 DMG khi MAX Hỏa Nhãn)', rng:'Cân Đẩu Vân Vác Trời -> Quăng Cắm Đất -> Ngũ Hành Sơn', note:'Cưỡi Cân Đẩu Vân lướt mượt tóm cổ VÁC ĐỐI THỦ BAY VÚT LÊN TẦNG MÂY 108.000 dặm -> xoay vòng QUĂNG CẮM ĐẦU XUỐNG ĐẤT đập vỡ sàn -> thả Ngũ Hành Sơn đè nắp kèm bùa "ÚM MA NI BÁT MÊ HỒNG!"' }
      : { dmg:'~40.4 (7 cột)', rng:'Sóng dọc mặt đất', note:'Gọi 6 cột địa chấn nổ đuổi dọc sàn + cột nổ khổng lồ kết liễu!' };

    const dmText = `Hệ số DMG x${(ch.dm || 1).toFixed(2)}`;
    const qText = ch.q ? `${dmText} · ${ch.q.f < 0 ? `Ra đòn chậm +${-ch.q.f}f` : `Ra đòn nhanh -${ch.q.f}f`} · Tầm x${ch.q.rx}` : `${dmText} · Khung đòn chuẩn`;
    const PASSIVES = {
      qin:    'NỘI TẠI · 4 THỰC THỂ HỘ GIÁ (Ult / Ép Tường, giữ 18s & rớt dần từng tầng): 1) Kiếm Đồng: U bắn thêm Vệ Kiếm · 2) Ấn Ngọc: Tường 4 HP & Quân nhanh/trâu hơn · 3) Thủy Ngân: Đan 0 HP & làm chậm địch · 4) Rồng Đen: cả 3 Tuyệt chiêu +8 DMG & xuyên đỡ phát cuối! Kèm giọng cười 1998 & Fatality 20s.',
      hoailinh: 'NỘI TẠI · NHÀ THỜ TỔ 10 MỐC (0%→100%): Đầu game yếu & dễ bị ngắt. Tung chiêu trọn vẹn để xây Tổ. Đủ 100%: đổi áo vàng, DMG x4 & nâng toàn bộ 7 chiêu!',
      kim:      'NỘI TẠI · KHO NỘ x3 (0→300): Nạp chậm gấp 3 lần tướng khác (3 vạch 1/3·2/3·3/3). Đầy là bấm nút đỏ nổ ~1/3 cây máu! Mọi chiêu đều auto khóa địch (vẫn đỡ được!).',
      brucelee: 'NỘI TẠI · MẠCH LIÊN HOÀN (BE WATER): Máu mỏng & dame gốc bé nhưng cơ động nhất game — Tốc độ x1.5 (Tiến 6.15 / Lùi 5.25), Nhảy 3 lần cực cao, Tốc biến (L) xé gió CD 6–8f (hủy chỉ tốn 5% Nộ, bất tử 11f), ra đòn -3f & siêu giáp khởi động chiêu cuối. Từ hit combo tay thứ 3 trở lên, sát thương tự tăng +19%/hit (tối đa x2.25)!',
      khongminh: 'NỘI TẠI · TỨ LUÂN XA & KỲ MÔN TRẬN ĐỊA: Lướt (L), chạy nhanh & S+J đều ngồi XE LĂN GỖ drift cực mượt (đòn J giảm ½ dame), bày tối đa 5 đạo cụ vĩnh viễn (Cỏ→Đốt, Phục Binh→Hất+Chậm, Đèn→Đốt+Hất). Bấm U sóng âm đẩy x2 & kích nổ lan cả map x1→x5!',
      jesus:  'NỘI TẠI · 3 NGÀY SAU (1 lần/hiệp): Hết máu sẽ hóa tảng đá hang mộ rồi nổ tung PHỤC SINH với 25% HP + 25% Nộ (đẩy văng địch xung quanh)! Kèm Fatality Rửa Tội 20s khi thắng trận.',
      rach:   'NỘI TẠI · NGHÈO RÁCH: Dưới 30% máu kích ruồi bay quanh đầu và tăng +15% toàn bộ sát thương!',
      meo:    'NỘI TẠI · MẶT DÀY PHẢN ĐÒN: Đòn thường ra nhanh -2f; bấm U giơ mặt hứng trọn đòn/đạn miễn sát thương, +22% Nộ rồi tát trả cực đau!',
      ly:     'NỘI TẠI · THÔI XIN ĐẤY: Bấm U xua tay dội ngược mọi đạn thường của đối thủ bay trả về nơi sản xuất!',
      hcm:    'NỘI TẠI · BÌNH TĨNH HỒI SỨC: Chiêu S/↓+U Hút Thuốc Lá rít 3 hơi hồi tối đa +30 HP (hồi chiêu 3.5s, bị đánh sẽ ngắt chiêu).',
      mao:    'NỘI TẠI · CHIA ĐỀU TẬP THỂ (SỐ MÁU TƯƠNG ĐỐI): Khi % HP của Mao THẤP HƠN đối thủ ("Địa Chủ Giàu Máu"), Mao lập tức kích hoạt ƯU ĐÃI VÔ SẢN: X2 SÁT THƯƠNG toàn bộ đòn/chiêu cho tới khi kéo máu bằng nhau, đồng thời cường hóa mọi chiêu (U ném 2 bát + hồi HP, W+U bơi nhanh + hút Nộ, S+U Lò Thép đỏ rực bất tử đầu chiêu + Đốt, Air U bắn 2 Tên Lửa KPI, Ult I/S+I hút máu chia đều)! Kèm bộ âm thanh Loa Phát Thanh thật & Fatality 20s.',
      wukong: 'NỘI TẠI · 72 BIẾN & HỎA NHÃN KIM TINH (0→3 Tầng): Khóa địch bằng W+U ĐỊNH THÂN rồi Ăn Đào (S+U), đập Miếu Thổ Địa (Air U), Phá Định (U x1.5) hoặc Thế Thân Phân Thân (O) để tích Tiên Lực (0→3). Đạt 3/3 (hoặc xả W+I Lò Bát Quái) bùng HỎA NHÃN KIM TINH 12s: +14% tốc độ, U bắn 2 tia mắt vàng, W+U khóa 2.2s + gọi Phân Thân, cường hóa cả 3 Tuyệt chiêu! Kèm bộ âm thanh thật & Fatality 20s.',
      ham:    'NỘI TẠI · MÁ ĐẦY HẠT: Bấm U phun 5 hạt hướng dương liên thanh, sau đó nhét hạt lại vô má (hồi chiêu 1.7s).',
      tu:     'NỘI TẠI · ÚP THÙNG CHOÁNG LÂU: Quăng thùng giấy (U) trúng sẽ úp lên đầu làm địch choáng siêu lâu (38f) dễ mở combo!',
      ngua:   'NỘI TẠI · HẤT TÓC QUÉT ĐẠN: Đòn thường nhanh -1f (+8% DMG) và chiêu U hất tóc chém rớt mọi đạn thường bay tới.',
      ech:    'NỘI TẠI · ĐẤM KHÔNG KỊP NHÌN: Đòn thường nhanh -2f (+8% DMG) và chiêu U bất tử đầu chiêu đấm liên thanh 5 hit.',
      cam:    'NỘI TẠI · NÉ ĐÒN MÓC HÀM: Đòn thường nhanh -2f (+8% DMG) và chiêu U cúi né bất tử (khung 2–15) trước khi móc hàm.',
      chill:  'NỘI TẠI · KỆ ĐỜI XUYÊN ĐÒN: Chiêu U bất tử đi xuyên qua đòn đánh của đối thủ (khung 3–20) rồi hích vai đẩy văng.',
    };
    const passive = PASSIVES[id] || (ch.q
      ? `NỘI TẠI · LẸ TAY HƠN NGƯỜI: Đòn thường ra nhanh hơn -${ch.q.f} khung, tầm đánh x${ch.q.rx}, sát thương x${ch.q.dmg}.`
      : 'NỘI TẠI · KHUNG ĐÒN CHUẨN: Chỉ số cân bằng (1.0x), dễ làm quen chuỗi combo hất tung & không chiến.');

    const groups = [
      {
        title: 'Chiêu thức riêng (Phím U)',
        items: [
          { id:'sp',  keys:['U'],          name:ch.sp,    dmg:sp.dmg,  rng:sp.rng,  frm:sp.frm, tag:id === 'khongminh' ? 'Công tắc · Đẩy/Hút' : 'Chiêu riêng', note:sp.note, test:'sp' },
          { id:'spu', keys:['W/↑', 'U'],   name:spu.name, dmg:spu.dmg, rng:spu.rng, frm:spu.frm, tag:id === 'khongminh' ? 'Lưu vĩnh viễn · Phục kích' : 'Hất tung · K nối', note:spu.note, test:'spu' },
          { id:'spd', keys:['S/↓', 'U'],   name:spd.name, dmg:spd.dmg, rng:spd.rng, frm:spd.frm, tag:id === 'khongminh' ? 'Lưu vĩnh viễn · Cháy lan' : id === 'hcm' ? 'Hồi máu · Vỡ giáp' : 'Vỡ Giáp 100%', note:spd.note, test:'spd' },
          { id:'spa', keys:['Không', 'U'], name:spa.name, dmg:spa.dmg, rng:spa.rng, frm:spa.frm, tag:id === 'khongminh' ? 'Lưu vĩnh viễn · Châm lửa' : 'Nảy đất (Air)', note:spa.note, test:'spa' },
        ],
      },
      {
        title: '3 Tuyệt chiêu (100% Nộ · Phím I)',
        items: [
          { id:'ult',  keys:['I'],        name:ch.ult,   dmg:ult.dmg,      rng:ult.rng,      frm:'100% Nộ', tag:'Tuyệt chiêu 1', note:ult.note, test:'ult' },
          { id:'ultu', keys:['W/↑', 'I'], name:ultuName, dmg:ultuMeta.dmg, rng:ultuMeta.rng, frm:'100% Nộ', tag:'Tuyệt chiêu 2', note:ultuMeta.note, test:'ultu' },
          { id:'ultd', keys:['S/↓', 'I'], name:ultdName, dmg:ultdMeta.dmg, rng:ultdMeta.rng, frm:'100% Nộ', tag:'Tuyệt chiêu 3', note:ultdMeta.note, test:'ultd' },
        ],
      },
      {
        title: 'Đòn cơ bản & Di chuyển (J · K · L · O · Space)',
        items: [
          { id:'p123',  keys:['J', 'J', 'J'], name:'Combo 3 đòn liên hoàn', dmg:`${r1(p1.dmg)}+${r1(p2.dmg)}+${r1(p3.dmg)}`, rng:`${Math.round(p1.rx)}–${Math.round(p2.rx)}px`, frm:`${p1.on}f startup`, tag:'Cú 3 hất tung', note:'Đánh 3 nhịp cơ bản, cú thứ 3 hất tung lên trời — bấm K nhảy đuổi theo được!', test:'p123' },
          { id:'up',    keys:['W/↑', 'J'],    name:id === 'hcm' ? 'Gậy Trúc Xung Thiên' : 'Hất Tung Lên Trời', dmg:`${r1(up.dmg)}`, rng:`${Math.round(up.rx)}px · Cao`, frm:`${up.on}–${up.off}/${up.end}f`, tag:'Anti-Air · K nối', note:'Chống nhảy và mở không chiến chuẩn BVN. W/↑ không còn nhảy nên bấm cực chuẩn!', test:'up' },
          { id:'sj',    keys:['S/↓', 'J'],    name:id === 'hcm' ? 'Quét Dép Cao Su' : 'Đòn Quét Thấp', dmg:`${r1(sj.dmg)}`, rng:`${Math.round(sj.rx)}px · Low`, frm:`${sj.on}–${sj.off}/${sj.end}f`, tag:'Đòn thấp (Low)', note:'Bắt buộc địch phải ngồi đỡ. Trúng là nối tiếp được J hoặc W/↑+J!', test:'sj' },
          { id:'jump',  keys:['K', 'K'],      name:'Nhảy & Double Jump', dmg:'0', rng:'Nhảy 2 tầng', frm:'Tức thì', tag:'Hủy đòn trên không', note:'K lần 1: Nhảy. K lần 2 trên không: Double Jump đổi hướng hoặc đuổi theo combo!', test:'djump' },
          { id:'airj',  keys:['Không', 'J', 'J', 'S/↓+J'], name:'Không Chiến Nảy Đất', dmg:`${jp.dmg}+${jp2.dmg}+${adive.dmg}`, rng:'88–96px · Air', frm:'3f startup', tag:'Ground Bounce', note:'2 đòn đầu giữ lơ lửng trên không, cú S/↓+J (hoặc J thứ 3) đập đối thủ nảy bật khỏi sàn!', test:'airj' },
          { id:'shunpo',keys:['L'],           name:'Shunpo / Tức Bộ', dmg:'0', rng:'Lướt xuyên người', frm:'8f bất tử', tag:'Hủy đòn: 15% Nộ', note:'Lướt tốc biến xuyên qua đối thủ/đạn. Bấm giữa lúc đánh trúng (tốn 15% nộ) để nối combo dài!', test:'shunpo' },
          { id:'burst', keys:['O'],           name:'Nổ Tung Tách Hai Bên', dmg:'0', rng:'Xung kích 250px', frm:'22f bất tử', tag:'16.7% Nộ (1/6) · Cắt combo', note:'Chỉ tốn 1/6 cây nộ (16.7%). Dùng được NGAY CẢ KHI ĐANG BỊ ĐÁNH COMBO / CHOÁNG để đẩy bật 2 bên và xóa đạn!', test:'burst' },
          { id:'ki',    keys:['Space'],       name:'Vận Chiêu Tăng Nộ', dmg:'0', rng:'+0.48 Nộ/khung', frm:'Giữ phím', tag:'Dễ bị Phá (+20%)', note:'Giữ Space khi an toàn để nạp nộ nhanh. Bị đánh lúc đang vận sẽ dính Phá Vận Nộ (+20% DMG)!', test:'ki' },
        ],
      },
    ];

    return {
      ch,
      stats: { hp: ch.hp, spd: ch.spd, back: ch.back, qText, passive },
      groups,
      combos: buildCombos(ch),
    };
  }

  // Tạo chuỗi phím thử trực tiếp cho từng nút chiêu (chạy mượt cả chiêu mặt đất lẫn chiêu trên không!)
  function testSeqFor(id) {
    switch (id) {
      case 'p123':  return { seq: [[2,{p:1}],[6,{}],[2,{p:1}],[6,{}],[2,{p:1}],[18,{}]] };
      case 'up':    return { seq: [[2,{u:1,p:1}],[18,{}]] };
      case 'sj':    return { seq: [[2,{d:1,p:1}],[16,{}]] };
      case 'djump': return { seq: [[2,{k:1,F:1}],[12,{F:1}],[2,{k:1,F:1}],[18,{}]] };
      case 'airj':  return { seq: [[2,{k:1,F:1}],[8,{F:1}],[2,{p:1,F:1}],[7,{F:1}],[2,{p:1,F:1}],[7,{F:1}],[2,{d:1,p:1}],[16,{}]] };
      case 'shunpo':return { seq: [[2,{g:1,F:1}],[12,{}]] };
      case 'burst': return { needRage: 17, seq: [[2,{w:1}],[14,{}]] };
      case 'ki':    return { seq: [[36,{c:1}],[4,{}]] };
      case 'sp':    return { seq: [[2,{s:1}],[22,{}]] };
      case 'spu':   return { seq: [[2,{u:1,s:1}],[22,{}]] };
      case 'spd':   return { seq: [[2,{d:1,s:1}],[24,{}]] };
      case 'spa':   return { seq: [[2,{k:1,F:1}],[10,{F:1}],[2,{s:1}],[20,{}]] };
      case 'ult':   return { needRage: 100, seq: [[2,{x:1}],[14,{}]] };
      case 'ultu':  return { needRage: 100, seq: [[2,{u:1,x:1}],[14,{}]] };
      case 'ultd':  return { needRage: 100, seq: [[2,{d:1,x:1}],[14,{}]] };
      default: return null;
    }
  }

  // Slug URL chuẩn /phong-tap/<slug> cho đủ 24 nhân vật (hỗ trợ thêm alias tên ngắn/không dấu)
  const SLUGS = {
    xanh:'mat-xanh', do:'anh-do', meo:'meo-choi', cam:'meo-cam', ca:'meo-ca', ly:'hai-ly',
    u:'meo-u', vang:'tho-vang', hong:'tho-hong', cho:'cho-chi', gau:'gau-truc', vit:'vit-mai-dao',
    rach:'cho-rach', que:'que-cuoi-e', ech:'ech-xanh', chill:'chill-guy', ham:'hamster-hai-ngon',
    ngua:'ngua-dua-tuong', tu:'meo-ba-tu', wukong:'ton-ngo-khong', mao:'mao-trach-dong',
    jesus:'chua-gie-su', hcm:'ho-chi-minh', khongminh:'gia-cat-luong', qin:'tan-thuy-hoang', hoailinh:'hoai-linh', kim:'kim-jong-un', brucelee:'ly-tieu-long',
  };
  const ALIASES = {
    'bac-ho-chi-minh':'hcm', 'bac-ho':'hcm', 'ho-chi-minh':'hcm',
    'ngo-khong':'wukong', 'te-thien':'wukong', 'sun-wukong':'wukong',
    'gie-su':'jesus', 'chua-jesus':'jesus',
    'mao-ze-dong':'mao', 'mao-zedong':'mao',
    'khong-minh':'khongminh', 'zhuge-liang':'khongminh', 'gcl':'khongminh', 'luong':'khongminh',
    'qin-shi-huang':'qin', 'doanh-chinh':'qin', 'ying-zheng':'qin', 'tth':'qin', 'tan-vuong':'qin',
    'hoai-linh':'hoailinh', 'linh-xe-om':'hoailinh', 'sau-banh':'hoailinh', 'hl':'hoailinh',
    'kim-jong-un':'kim', 'kim':'kim', 'kju':'kim', 'rocket-man':'kim',
    'ly-tieu-long':'brucelee', 'bruce-lee':'brucelee', 'brucelee':'brucelee', 'lytieulong':'brucelee',
    'hamster':'ham', 'ngua':'ngua', 'vit':'vit', 'gau':'gau', 'chill':'chill',
  };
  const normSlug = s => String(s || '').trim().toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  function slugOf(ch) {
    if (typeof ch === 'number') ch = CHARS[ch] || CHARS[0];
    else if (typeof ch === 'string') ch = CHARS.find(x => x.id === ch) || CHARS[0];
    return SLUGS[ch.id] || normSlug(ch.name) || ch.id;
  }
  function findCharBySlug(raw) {
    const q = normSlug(raw);
    if (!q) return -1;
    if (ALIASES[q]) return CHARS.findIndex(c => c.id === ALIASES[q]);
    let i = CHARS.findIndex(c => SLUGS[c.id] === q || c.id === q || normSlug(c.name) === q);
    if (i >= 0) return i;
    return CHARS.findIndex(c => (SLUGS[c.id] || '').includes(q) || normSlug(c.name).includes(q));
  }

  window.KIT = { getKit, testSeqFor, slugOf, findCharBySlug, SLUGS };
})();

// Luật đối kháng, không đụng DOM. 60 bước mỗi giây. Mặt đất y=0, lên trên là số âm.
const CHARS = [
  // Cân bằng tổng thể: toàn bộ HP giảm 40% (~214–264 HP) để trận nhanh, dứt khoát; dm = hệ số sát thương tổng
  { id:'xanh', name:'Mặt Xanh', hp:240, spd:2.5, back:2.1, dm:1.28, sp:'Quăng gạch', ult:'Gào khóc ăn vạ' },
  { id:'do', name:'Anh Đơ', hp:240, spd:2.8, back:2.3, dm:1.28, sp:'Bắn tim', ult:'Cả làng ra đấm' },
  // q: đòn thường ra sớm hơn f khung, tầm và lực nhân theo rx, dmg
  { id:'meo', name:'Mèo Chói', hp:221, spd:3.3, back:2.8, dm:1.26, sp:'Giơ mặt phản đòn', ult:'Tia sáng chân lý', q:{ f:2, rx:.9, dmg:1.05 } },
  { id:'cam', name:'Mèo Cam', hp:240, spd:3, back:2.6, dm:1.08, sp:'Lách người móc hàm', ult:'Bảy cú vào mỏ', q:{ f:2, rx:1, dmg:1.08 } },
  { id:'ca', name:'Mèo Cá', hp:240, spd:2.7, back:2.3, dm:1.05, sp:'Tay dài lôi cổ', ult:'Quẩy cá tơi bời' },
  { id:'ly', name:'Hải Ly', hp:252, spd:2.9, back:2.4, dm:1.34, sp:'Thôi xin đấy', ult:'Đập tiền vào mặt' },
  { id:'u', name:'Mèo Ú', hp:245, spd:2.2, back:1.9, dm:1.14, sp:'Quăng bánh cá', ult:'Xe lu mèo ú' },
  { id:'vang', name:'Thỏ Vàng', hp:254, spd:3.2, back:2.7, dm:1.24, sp:'Phi thân xoay vòng', ult:'Xe tải mất phanh' },
  { id:'hong', name:'Thỏ Hồng', hp:247, spd:2.7, back:2.3, dm:1.26, sp:'Chỉ mặt đặt tên', ult:'Hào quang cực gắt' },
  { id:'cho', name:'Chó Chi', hp:262, spd:3.2, back:2.7, dm:1.16, sp:'Tông xe trượt', ult:'Chó điên mất xích' },
  { id:'gau', name:'Gấu Trúc', hp:264, spd:2.9, back:2.5, dm:1.12, sp:'Bạt tai', ult:'Vả cho tỉnh ngủ', q:{ f:2, rx:1.05, dmg:1.08 } },
  { id:'vit', name:'Vịt Mài Dao', hp:252, spd:2.9, back:2.5, dm:1.12, sp:'Chém gió', ult:'Mài xong rồi đó', q:{ f:1, rx:1.04, dmg:1.06 } },
  { id:'rach', name:'Chó Rách', hp:256, spd:3.0, back:2.6, dm:1.06, sp:'Đôi Dép Tổ Ong', ult:'Cả xóm góp gạo', ultu:'Mạnh Thường Quân!', ultd:'Bão Dép Toàn Hẻm!' }, // mất mỗi 25% máu +8% DMG (tối đa +24%) + thêm ruồi!
  { id:'que', name:'Que Cười Ẻ', hp:240, spd:3.1, back:2.6, dm:1.12, sp:'Phun chữ LOL', ult:'Cười ẻ vào mặt' },
  { id:'ech', name:'Ếch Xanh', hp:245, spd:2.8, back:2.4, dm:1.14, sp:'Đấm không kịp nhìn', ult:'Thét vỡ loa', q:{ f:2, rx:1.05, dmg:1.08 } },
  { id:'chill', name:'Chill Guy', hp:254, spd:2.5, back:2.2, dm:1.16, sp:'Kệ', ult:'Chill quá mức', q:{ f:1, rx:1.04, dmg:1.06 } },
  { id:'ham', name:'Hamster Hai Ngón', hp:235, spd:3.1, back:2.6, dm:1.14, sp:'Phun hạt', ult:'Chụp hình nào', q:{ f:1, rx:1.04, dmg:1.05 } },
  { id:'ngua', name:'Ngựa Dựa Tường', hp:257, spd:2.7, back:2.3, dm:1.05, sp:'Hất tóc', ult:'Suy', q:{ f:1, rx:1.05, dmg:1.08 } },
  { id:'tu', name:'Mèo Ba Tư', hp:240, spd:2.7, back:2.3, dm:1.02, sp:'Quăng thùng', ult:'Ủa gì vậy trời', q:{ f:1, rx:1.02, dmg:1.03 } },
  { id:'wukong', name:'Tôn Ngộ Không', hp:236, spd:3.3, back:2.8, dm:.63, sp:'Như Ý Phóng Gậy', ult:'72 Biến: Đại Náo Thiên Cung', ultu:'Lò Bát Quái: Luyện 49 Ngày!', ultd:'Cân Đẩu Vân · Ngũ Hành Sơn!', q:{ f:1, rx:1.1, dmg:1.05 } },
  { id:'mao', name:'Mao Trạch Đông', hp:248, spd:2.8, back:2.4, dm:.71, sp:'Nồi Cơm Chung', ult:'Mặt Trời Đỏ (Red Sun)', ultu:'Đấu Tố Đại Tự Báo', ultd:'Đại Nạn Chim Sẻ & Bão Châu Chấu', q:{ f:1, rx:1.05, dmg:1.06 } },
  { id:'jesus', name:'Chúa Giê-su', hp:220, spd:2.9, back:2.5, dm:.90, sp:'Biến Nước Thành Rượu', ult:'Đóng Đinh Thánh Giá Khổng Lồ', ultu:'Cổng Thiên Đường: Rớt Hồ Sơ', ultd:'Bữa Tiệc Ly: Bill 30$!', q:{ f:1, rx:1.06, dmg:1.06 } },
  { id:'khongminh', name:'Gia Cát Lượng', hp:226, spd:2.35, back:2.0, dm:.83, sp:'Quạt Gió Đông', ult:'Bát Quái Trận Đồ', ultu:'Không Thành Kế', ultd:'Tứ Luân Xa · Đại Hỏa Công', q:{ f:-1, rx:.96, dmg:.36 } },
  { id:'qin', name:'Tần Thủy Hoàng', hp:262, spd:2.8, back:2.4, dm:.83, sp:'Tần Kiếm & Vệ Kiếm', ult:'Đốt Sách Chôn Nho', ultu:'Nhất Thống · Vạn Kiếm Quy Tông', ultd:'Lăng Mộ Thủy Ngân & Binh Mã Dũng', q:{ f:1, rx:1.06, dmg:1.04 } },
  { id:'hoailinh', name:'Hoài Linh', hp:256, spd:2.8, back:2.4, dm:.42, sp:'Ngâm 14 Tỷ', ult:'Vua Giả Gái · Chọi Guốc!', ultu:'Linh Xe Ôm!', ultd:'Thắp Nhang · Chí Tài 15s', q:{ f:0, rx:.98, dmg:.92 } },
  { id:'kim', name:'Kim Jong Un', hp:276, spd:2.4, back:2.05, dm:.88, rageMul:1/4, sp:'Dân Khóc Vỗ Tay', ult:'Bấm Nút: Hwasong!', ultu:'Diễu Binh Quét Sân!', ultd:'Thử Tên Lửa: Buộc Địch!', q:{ f:0, rx:1.02, dmg:.98 } },
  { id:'brucelee', name:'Lý Tiểu Long', hp:206, spd:3.96, back:3.36, dm:.78, sp:'Côn Nhị Khúc Phá Chiêu', ult:'Nhất Thốn Quyền!', ultu:'Mãnh Long Quá Giang!', ultd:'Tử Vong Hí!', q:{ f:1, rx:1.0, dmg:.98 } },
];
// f: [đến khung, dáng]. on..off: khung gây sát thương. rx: tầm. hy: độ cao đòn. lv: low phải ngồi đỡ, high phải đứng đỡ.
// next: phím nối đòn (chuẩn combo Bleach vs Naruto: J-J-J, W+J hất tung nhảy theo Air Combo, S+J quét hất, L Shunpo hủy đòn, U/W+U/S+U/Air U chiêu biến thể, O Thế thân).
const MV = {
  p1:{ f:[[4,'pw'],[10,'punch'],[99,'pf']], on:5, off:8, end:17, dmg:4, rx:86, hy:-72, stun:20, kb:2.2, next:{ p:'p2', up:'up', dn:'sj' } },
  p2:{ f:[[4,'pw'],[10,'punch'],[99,'pf']], on:5, off:8, end:18, dmg:4.5, rx:90, hy:-72, stun:22, kb:2.4, next:{ p:'p3', up:'up', dn:'sj' } },
  p3:{ f:[[5,'crouch'],[20,'upper'],[99,'idle']], on:6, off:12, end:30, dmg:8, rx:82, hy:-80, stun:24, kb:1.8, lift:10, big:1, jc:1 },
  k1:{ f:[[6,'pw'],[15,'kick'],[99,'idle']], on:7, off:11, end:24, dmg:7, rx:98, hy:-84, stun:22, kb:3.2, next:{ p:'p2', up:'up', dn:'sj' } },
  k2:{ f:[[5,'pw'],[14,'kick'],[99,'idle']], on:6, off:10, end:23, dmg:6, rx:98, hy:-76, stun:22, kb:2.8, next:{ p:'p3', up:'up', dn:'sj' } },
  k3:{ f:[[6,'pw'],[18,'kick'],[99,'idle']], on:7, off:11, end:28, dmg:9, rx:104, hy:-76, stun:24, kb:7.6, lift:5.5, big:1 },
  up:{ f:[[4,'crouch'],[20,'upper'],[99,'idle']], on:5, off:13, end:32, dmg:7.5, rx:82, hy:-96, tall:1, stun:24, kb:1.5, lift:10.6, big:1, jc:1 },
  sj:{ f:[[4,'crouch'],[13,'sweep'],[99,'crouch']], on:5, off:10, end:23, dmg:5.5, rx:96, hy:-26, lv:'low', stun:22, kb:2.0, lift:5.6, duck:1, next:{ p:'p2', up:'up' } },
  sw:{ f:[[6,'crouch'],[17,'sweep'],[99,'crouch']], on:7, off:11, end:27, dmg:6, rx:104, hy:-14, lv:'low', stun:19, kb:2.5, lift:4.2, duck:1 },
  jp:{ f:[[4,'pw'],[14,'punch'],[99,'jump']], on:3, off:11, end:18, dmg:5, rx:88, hy:-50, lv:'high', stun:22, kb:1.5, lift:5.4, air:1, hover:1, jc:1, next:{ p:'jp2', dn:'adive' } },
  jp2:{ f:[[3,'pw'],[13,'kick'],[99,'jump']], on:3, off:11, end:19, dmg:5.5, rx:94, hy:-54, lv:'high', stun:23, kb:1.8, lift:5.2, air:1, hover:1, jc:1, next:{ p:'adive', dn:'adive' } },
  adive:{ f:[[4,'tw'],[18,'sweep'],[99,'jump']], on:5, off:17, end:99, dmg:7.5, rx:96, hy:-46, lv:'high', stun:26, kb:2.2, slam:1, big:1, air:1 },
  jk:{ f:[[99,'kick']], on:4, off:16, end:26, dmg:7, rx:92, hy:-45, lv:'high', stun:22, kb:4.8, lift:4.8, air:1 },
  fk:{ f:[[5,'crouch'],[99,'kick']], on:7, off:26, end:99, dmg:10, rx:88, hy:-55, stun:22, kb:6, lift:6, big:1, air:1, sp:1 },
  sp:{ f:[[13,'tw'],[27,'throw'],[99,'idle']], end:34, sp:1 },
  spu:{ f:[[5,'crouch'],[14,'upper'],[24,'kick'],[99,'jump']], end:25, sp:1, jc:1 }, // W+U: Phi Không Kích / Cân Đẩu Vân Phi Kích
  spd:{ f:[[11,'tw'],[21,'punch'],[99,'idle']], end:30, sp:1 }, // S+U: Phá Giáp Trảm / Gậy Như Ý Phá Giáp
  spa:{ f:[[6,'tw'],[22,'kick'],[99,'jump']], end:24, air:1, sp:1 }, // Air U: Không Trung Kỹ
  ult:{ end:110, sp:1 },
  ultu:{ end:122, sp:1 }, // W+I: Tuyệt chiêu trên trời / Bản Tuyên Ngôn Bất Hủ
  ultd:{ end:124, sp:1 }, // S+I: Tuyệt chiêu mặt đất / Lũy Tre Làng Bất Khuất
  slap:{ f:[[14,'slap'],[99,'idle']], on:2, off:8, end:26, dmg:14, rx:130, hy:-72, stun:24, kb:7, lift:6, big:1, sp:1 }, // tát trả sau khi Ăn trọn
};
const isUlt = k => k === 'ult' || k === 'ultu' || k === 'ultd';
const BURST = 16.7; // 1/6 cây nộ (16.7%): Nổ Tung Tách Hai Bên (O) chống bị đánh chay tới chết!
// Combo đấm bốc của Mèo Cam, nhịp lấy theo GIF gốc (1 khung GIF = 4 bước). [bước, dáng, sát thương nếu là đòn]
const BOX = [[0, 'idle'], [8, 'duck'], [16, 'wind'], [26, 'hookR', 5], [36, 'wind'], [46, 'upper', 5], [55, 'wind'], [60, 'hookR', 5], [70, 'duck'], [76, 'hookL', 5], [84, 'duck'], [88, 'upper', 5], [96, 'wind'], [100, 'hookL', 5], [109, 'wind'], [116, 'hay', 12], [130, 'idle']];
// Mèo Cá: độ dài cánh tay ở bước t của chiêu Tay dài, và các bước con cá quét trúng khi Cá quay (mỗi vòng 12 bước)
const armL = t => t < 14 || t > 32 ? 0 : t <= 20 ? (t - 13) * 33 : t <= 23 ? 231 : (32 - t) * 25;
// Tôn Ngộ Không: độ dài Gậy Như Ý phóng vung bổ khổng lồ toàn màn hình ở bước t của chiêu sp (tối đa 640px!)
const gayL = t => t < 8 || t > 26 ? 0 : t <= 12 ? (t - 7) * 128 : t <= 20 ? 640 : (26 - t) * 106;
const SPIN = [20, 32, 44, 56, 68, 80, 92];
const LECH = [0, -34, 30, 0, 38, -26, 14, -38, 24, 0]; // Mưa tiền: cọc tiền thứ n rơi lệch bao nhiêu so với đối thủ
const SONG = [14,14,13,12,11,10,8,6,4,2,0,-3,-5,-7,-9,-10,-12,-13,-14,-14,-14,-14,-13,-12,-11,-9,-7,-5,-3,-1,1,3,6,8,9,11,12,13,14,14,14,13,13,12,10,9,7,5,2,0,-2,-4,-6,-8,-10,-11,-13,-13,-14,-14,-14,-13,-12,-11,-10,-8,-6,-4,-2,1,3,5,7,9,10,12,13,14,14,14,14,13,12,11,9,7,5,3,1,-1,-4,-6,-8,-9,-11,-12,-13,-14,-14,-14,-13,-13]; // 14*cos(n*.16) làm tròn; ghi sẵn vì mỗi trình duyệt tính cos có thể lệch chút xíu
const MUA = p => p.k === 'man' || p.k === 'tien' || p.k === 'gao' || p.k === 'cuoi' || p.k === 'hoi' || p.k === 'km_sky_lantern' || p.k === 'chimse_ult' || p.k === 'chauchau_ult' || p.k === 'hl_note' || p.k === 'hl_clog' || p.k === 'hl_vali' || p.k === 'kim_rocket' || p.k === 'kim_dud' || p.k === 'dep_ult' || p.k === 'rach_aid'; // vật bay thuộc tuyệt chiêu/100%: không bị triệt tiêu, không dội được
const TUNE = {}; // bảng đòn đã chỉnh cho nhân vật có q, tính một lần
const mvOf = (c, k) => { const b = MV[k]; if (!b.dmg || k === 'slap') return b; if (b.air) { if (c.id !== 'khongminh') return b; const t = TUNE[c.id] ||= {}; return t[k] ||= { ...b, dmg:b.dmg * .5 }; } if (!c.q) return b; const t = TUNE[c.id] ||= {}; return t[k] ||= { ...b, on:Math.max(3, b.on - c.q.f), off:b.off - c.q.f, end:b.end - c.q.f * 2, rx:b.rx * c.q.rx, dmg:b.dmg * c.q.dmg }; };
// Nhân tay thay vì dùng luỹ thừa để mọi trình duyệt ra đúng một số (hai máy online phải tính giống hệt nhau)
const SCALE = [1]; for (let i = 1; i < 16; i++) SCALE.push(SCALE[i - 1] * .89);
const STAGE = 1000, G = .55, ATK_RATE = 75; // Giảm đều 25% tốc độ đánh toàn game (+33% thời gian phản ứng cho người chơi)
const atkRateOf = c => c.id === 'brucelee' ? 90 : ATK_RATE; // Lý Tiểu Long ra đòn nhanh hơn tướng nhanh nhất đúng 20% (75 * 1.2 = 90)

const mk = (c, x, face) => ({ c, x, y:0, vx:0, vy:0, face, hp:c.hp, rage:0, mv:null, t:0, at:0, did:0, stun:0, bs:0, down:0, fall:false, inv:0, combo:0, cdmg:0, jug:0, duck:false, dash:0, nap:0, walk:0, tok:[], pv:{}, inp:{}, name:'', sh:0, shDir:1, shCd:0, airSh:0, airSp:0, gd:0, bounce:0, bounced:0, ultX:500, ch:0, dirU:0, dirD:0, jt:0, dj:0, jk:0, ut:0, drunk:0, revived:0, revT:0, lastSp:'', spam:0, spamT:0, tired:0, spamMul:1, kmCd:0, oil:0, kmSlow:0, burn:0, shock:0, pullWind:0, qinAura:0, qinAuraT:0, qinSpdT:0, qinElixirCd:0, qinBg:0, qinBgT:0, ultArm:0, wkQi:0, wkEyeT:0, wkFreeze:0, wkFreezeMax:0, wkFreezePose:'', wkFreezeCd:0, wkPeachCd:0, wkShrine:0, wkFreezeMode:0, wkGrab:0, wkGrabX:0, wkGrabY:0, wkStartX:0, wkStartY:0, wkDir:1, maoBuff:0, maoUltX2:0, maoBind:0, hlBuild:0, hlMax:0, hlBag:0, hlBagT:0, kimShot:0, kimStare:0, kimSoot:0, kimRad:0, kimBuff:0, blCounter:0, rachBeg:0, rachJunk:0 });
const addRage = (f, amt) => { f.rage = Math.min(100, f.rage + amt * (f.c.rageMul || 1)); };
const SPAM_MV = new Set(['sp', 'spu', 'spd', 'spa', 'up', 'sj']);
const world = (a, b, view = 640) => ({ t:0, stop:0, dark:0, f:[mk(a, STAGE/2 - 85, 1), mk(b, STAGE/2 + 85, -1)], pr:[], traps:[], trapSeq:0, ev:[], time:600 * 60, over:false, view });
const KM_MAX_TRAPS = 5;
function placeTrap(w, A, k, x, y = 0) { // Đồ trận địa của Gia Cát Lượng (lưu vĩnh viễn, tối đa 5) & công trình/quân triệu hồi của Tần Thủy Hoàng!
  const cx = Math.max(54, Math.min(STAGE - 54, x));
  if (k === 'qwall' || k === 'qterra') {
    const maxN = k === 'qwall' ? 1 : 2;
    const same = w.traps.filter(tr => tr.o === A && tr.alive && tr.k === k);
    if (same.length >= maxN) same[0].alive = 0;
    const sealLv = (A.qinAura || 0) >= 2; // Tầng 2 (Ấn Ngọc Truyền Quốc): tường 4 HP + 9s, lính 3 HP + đi nhanh hơn!
    const hp = k === 'qwall' ? (sealLv ? 4 : 3) : (sealLv ? 3 : 2);
    const tr = { id:++w.trapSeq, k, o:A, x:cx, y:0, vx:k === 'qterra' ? A.face * (sealLv ? 3.1 : 2.6) : 0, vy:0, g:0, face:A.face, hp, maxHp:hp, life:k === 'qwall' ? (sealLv ? 540 : 480) : (sealLv ? 280 : 250), t:0, hitCd:0, crushCd:0, alive:1 };
    w.traps.push(tr);
    ev(w, k === 'qwall' ? 'qin_wall' : 'qin_terra', { x:cx, face:A.face, who:idx(w, A) });
    return tr;
  }
  if (k === 'mfurnace') { // Lò Luyện Thép Sân Sau 1958 của Mao Trạch Đông: đứng trên sân 6s, bắn Nồi Cơm (U) hoặc địch đánh trúng sẽ NỔ GANG NÓNG + ĐỐT!
    const same = w.traps.filter(tr => tr.o === A && tr.alive && tr.k === 'mfurnace');
    for (const old of same) old.alive = 0;
    const tr = { id:++w.trapSeq, k, o:A, x:cx, y:0, vx:0, vy:0, g:0, face:A.face, hp:2, life:360, hot:y ? 1 : 0, t:0, hitCd:0, alive:1 };
    w.traps.push(tr);
    ev(w, 'mao_furnace', { x:cx, hot:tr.hot, who:idx(w, A) });
    return tr;
  }
  if (k === 'chitai') { // Chí Tài đồng hành 15 giây (912f) khớp đoạn điệp khúc "Nhỏ Ơi" (15.2s): đáp từ trên trời mang đôi cánh thiên sứ + hào quang!
    const same = w.traps.filter(tr => tr.o === A && tr.alive && tr.k === 'chitai');
    for (const old of same) old.alive = 0;
    const tr = { id:++w.trapSeq, k, o:A, x:cx, y:-240, vx:0, vy:0, g:0, face:A.face, hp:99, life:912, t:0, hitCd:44, strumT:0, alive:1 };
    w.traps.push(tr);
    ev(w, 'hl_chitai_in', { x:cx, face:A.face, who:idx(w, A) });
    return tr;
  }
  if (k === 'kim_fallout') { // Hố phóng xạ xanh-vàng âm ỉ sau vụ nổ hạt nhân của Kim (10s)
    const mine = w.traps.filter(tr => tr.o === A && tr.alive && tr.k === 'kim_fallout');
    if (mine.length >= 2) mine[0].alive = 0;
    const tr = { id:++w.trapSeq, k, o:A, x:cx, y:0, vx:0, vy:0, g:0, hp:99, life:600, t:0, hitCd:26, alive:1 };
    w.traps.push(tr);
    ev(w, 'kim_fallout_in', { x:cx, who:idx(w, A) });
    return tr;
  }
  if (k === 'kim_mutant') { // Sinh vật biến dị phóng xạ đồng hành (11s): bò rầm rập đuổi cắn & phun độc hạt nhân!
    const same = w.traps.filter(tr => tr.o === A && tr.alive && tr.k === 'kim_mutant');
    for (const old of same) old.alive = 0;
    const tr = { id:++w.trapSeq, k, o:A, x:cx, y:0, vx:0, vy:0, g:0, face:A.face, hp:99, life:660, t:0, hitCd:52, biteT:0, alive:1 };
    w.traps.push(tr);
    ev(w, 'kim_mutant_in', { x:cx, who:idx(w, A) });
    return tr;
  }
  const mine = w.traps.filter(tr => tr.o === A && tr.alive && tr.k !== 'qwall' && tr.k !== 'qterra' && tr.k !== 'mfurnace' && tr.k !== 'chitai' && tr.k !== 'kim_fallout' && tr.k !== 'kim_mutant');
  if (mine.length >= KM_MAX_TRAPS) mine[0].alive = 0;
  const tr = { id:++w.trapSeq, k, o:A, x:cx, y, vx:0, vy:0, g:0, t:0, blown:0, alive:1 };
  w.traps.push(tr);
  ev(w, 'km_place', { k, x:cx, y, who:idx(w, A) });
  return tr;
}
function addHlBuild(w, A, amt) { // Hoài Linh: 10 mốc xây Nhà Thờ Tổ (0% -> 100%). Đủ 100% -> Đổi áo vàng + DMG x4 + cường hóa toàn bộ chiêu!
  if (A.c.id !== 'hoailinh' || A.hlMax || amt <= 0) return;
  const prevStep = Math.floor((A.hlBuild || 0) / 10);
  A.hlBuild = Math.min(100, (A.hlBuild || 0) + amt);
  const nextStep = Math.floor(A.hlBuild / 10);
  if (A.hlBuild >= 100) {
    A.hlMax = 1;
    ev(w, 'hl_max100', { x:A.x, who:idx(w, A) });
  } else if (nextStep > prevStep) {
    ev(w, 'hl_build', { x:A.x, pct:nextStep * 10, who:idx(w, A) });
  }
}
function addQinAura(w, A, n = 0, bg = 0, bgT = 60) { // Tích thực thể (Ult hoặc Ép Tường): 1 Kiếm Đồng -> 2 Ấn Ngọc -> 3 Thủy Ngân -> 4 Rồng Đen, giữ 18s (rớt dần từng tầng!)
  if (bg) { A.qinBg = bg; A.qinBgT = Math.max(A.qinBgT || 0, bgT); }
  if (n > 0) {
    A.qinAura = Math.min(4, (A.qinAura || 0) + n);
    A.qinAuraT = 1080; // 18 giây @ 60fps
    ev(w, 'qin_aura', { x:A.x, lv:A.qinAura, who:idx(w, A) });
  }
}
function addWkQi(w, A, n = 1, forceMax = false) { // Tôn Ngộ Không: tích 3 tầng Tiên Lực 72 Biến -> bùng HỎA NHÃN KIM TINH 12 giây (720f)!
  if (A.c.id !== 'wukong') return;
  const wasEye = A.wkEyeT > 0;
  A.wkQi = forceMax ? 3 : Math.min(3, (A.wkQi || 0) + n);
  if (A.wkQi >= 3) {
    A.wkEyeT = 720; // 12 giây Hỏa Nhãn Kim Tinh
    if (!wasEye || forceMax) ev(w, 'wukong_fireeyes', { x:A.x, who:idx(w, A) });
  } else {
    ev(w, 'wukong_qi', { x:A.x, lv:A.wkQi, who:idx(w, A) });
  }
}
function igniteAt(w, A, D, cx, rad = 160, depth = 0, mul = 1) { // Phản ứng dây chuyền: Lửa đốt Cỏ Khô (Đốt) & Bụi Phục Binh (Hất tung + Chậm) gần nhau nổ liên hoàn!
  if (depth > 5) return 0;
  let count = 0;
  for (const tr of w.traps) {
    if (!tr.alive || tr.o !== A || (tr.k !== 'grass' && tr.k !== 'bush')) continue;
    if (Math.abs(tr.x - cx) > rad) continue;
    tr.alive = 0; count++;
    const isBush = tr.k === 'bush';
    ev(w, isBush ? 'km_bush_fire' : 'km_fire', { x:tr.x, chain:depth, mul });
    if (D.hp > 0 && Math.abs(D.x - tr.x) < (isBush ? 92 : 82) && D.y > -126) {
      const hit = land(w, A, D, { dmg:(isBush ? 20 : 17) * mul, stun:isBush ? 36 : 30, kb:isBush ? 4.4 : 3.2, lift:isBush ? 13.5 : 7.8, big:1, sp:1 }, { proj:1, y:D.y - 58, smul:1 });
      if (hit === 1 && D.hp > 0) {
        if (isBush) D.kmSlow = Math.max(D.kmSlow, 210); // Bụi Phục Binh nổ: Hất tung cao + Làm chậm 3.5s!
        else D.burn = Math.max(D.burn, 240); // Bãi Cỏ Khô nổ: Hiệu ứng ĐỐT 4s!
      }
    }
    count += igniteAt(w, A, D, tr.x, 175, depth + 1, mul);
  }
  return count;
}
function spreadMapFire(w, A, originX, mul = 1) { // Quạt Gió Đông thổi nổ đồ -> Lửa cháy lan ra khắp cả bản đồ (trái + phải), nhân sát thương x1..x5 theo số đồ!
  if (w.kmSpreadAt === w.t) return;
  w.kmSpreadAt = w.t;
  ev(w, 'km_map_spread', { x:originX, who:idx(w, A), mul });
  for (const dir of [-1, 1]) {
    w.pr.push({ k:'km_spread', o:A, x:originX, y:-26, vx:dir * 13, vy:0, g:0, r:38, life:86, d:dir, n:0, mul, m:{ dmg:16 * mul, stun:32, kb:4.6, lift:9.2, big:1, sp:1 }, smul:1 });
  }
}
function detonateTrap(w, tr, A, D, fromWind = false, mul = 1) { // Kích nổ 1 trong 2 loại bụi cỏ (Cỏ Khô -> Đốt 4s | Bụi Phục Binh -> Hất tung + Chậm 3.5s)
  if (!tr.alive) return;
  tr.alive = 0;
  const isBush = tr.k === 'bush';
  const dir = Math.sign(D.x - tr.x) || A.face;
  if (isBush) {
    ev(w, 'km_ambush', { x:tr.x, dir, who:idx(w, A) });
    ev(w, 'km_bush_fire', { x:tr.x, chain:0, mul });
  } else {
    ev(w, 'km_fire', { x:tr.x, chain:0, mul });
  }
  if (D.hp > 0 && Math.abs(D.x - tr.x) < (isBush ? 98 : 90) && D.y > -126) {
    const hit = land(w, A, D, { dmg:(isBush ? 20 : 17) * mul, stun:isBush ? 38 : 30, kb:isBush ? 4.4 : 3.4, lift:isBush ? 13.8 : 7.8, big:1, sp:1 }, { proj:1, dir, y:D.y - 58, smul:1 });
    if (hit === 1 && D.hp > 0) {
      if (isBush) D.kmSlow = Math.max(D.kmSlow, 210);
      else D.burn = Math.max(D.burn, 240);
    }
  }
  igniteAt(w, A, D, tr.x, 185, 1, mul);
  if (fromWind) spreadMapFire(w, A, tr.x, mul);
}
function detonateLantern(w, tr, A, D, fromWind = false, mul = 1) { // Đèn Trời nổ lửa -> ĐỐT 3.5s + Hất tung + châm cháy toàn bộ Cỏ/Phục Binh bên dưới!
  if (!tr.alive) return;
  tr.alive = 0;
  const m = Math.max(mul, tr.windMul || 1);
  ev(w, 'km_lantern_boom', { x:tr.x, y:tr.y, fromWind, mul:m });
  if (D.hp > 0 && Math.hypot(D.x - tr.x, (D.y - 54) - tr.y) < 84) {
    const hit = land(w, A, D, { dmg:(fromWind ? 15 : 13) * m, stun:30, kb:2.6, lift:10.5, big:1, sp:1 }, { proj:1, y:tr.y, smul:1 });
    if (hit === 1 && D.hp > 0) D.burn = Math.max(D.burn, 210);
  }
  igniteAt(w, A, D, tr.x, 165, 0, m);
  if (fromWind) spreadMapFire(w, A, tr.x, m);
}
const ev = (w, t, o = {}) => w.ev.push({ t, ...o });
const idx = (w, f) => w.f.indexOf(f);
const bodyH = D => D.duck || D.bs && D.inp.d ? 74 : 112;

const ngheo = f => f.c.id === 'rach' && f.hp > 0 && f.hp < f.c.hp * .5; // Chó Rách: dưới 50% máu bắt đầu kích ruồi & ném đôi dép!
const rachMul = f => f.c.id === 'rach' && f.hp > 0 ? 1 + Math.min(3, Math.floor((1 - f.hp / f.c.hp) * 4)) * .08 : 1; // Mất mỗi 25% máu +8% DMG (tối đa +24%)!
const maoLow = (A, D) => A.c.id === 'mao' && A.hp > 0 && D.hp > 0 && (A.hp / A.c.hp) < (D.hp / D.c.hp) - .06; // Nội tại Mao Trạch Đông: THẤP MÁU HƠN ĐỊCH >=6% -> x1.8 DAME + ƯU ĐÃI CHIÊU!
function detonateMaoFurnace(w, tr, A, D, fromBowl = false) {
  if (!tr.alive) return;
  tr.alive = 0;
  const hot = !!(tr.hot || maoLow(A, D));
  const rad = hot || fromBowl ? 195 : 148;
  ev(w, 'mao_furnace_boom', { x:tr.x, big:hot || fromBowl, fromBowl, who:idx(w, A) });
  if (hot) A.rage = Math.min(100, A.rage + 10);
  if (D.hp > 0 && Math.abs(D.x - tr.x) < rad && D.y > -125) {
    const r = land(w, A, D, { dmg:hot || fromBowl ? 10.5 : 8.5, stun:32, kb:4.8, lift:8.8, big:1, sp:1, gb:1, hy:-54 }, { proj:1, dir:Math.sign(D.x - tr.x) || A.face, y:-46, smul:1 });
    if (r === 1 && D.hp > 0) D.burn = Math.max(D.burn, 210);
  }
}
function land(w, A, D, m, o = {}) { // đòn chạm đối thủ
  if (D.inv > 0 || D.down > 0 || D.hp <= 0 || (D.fall && D.jug >= 11 && !o.ult)) return 0;
  if (D.mv === 'sp' && D.c.id === 'meo' && D.t >= 3 && D.t <= 21 && D.y === 0 && m.lv !== 'low' && !o.ult) { // Ăn trọn: nhận đòn không mất máu, được nộ, tát trả. Đòn thấp và tuyệt chiêu thì không ăn được
    D.rage = Math.min(100, D.rage + 22); D.inv = 18; w.stop = 10; ev(w, 'parry', { x:D.x, y:D.y - 80, who:idx(w, D) });
    if (o.proj) D.t = 26; else { D.face = Math.sign(A.x - D.x) || D.face; D.mv = 'slap'; D.t = 0; D.did = 0; }
    return 2;
  }
  if (D.mv === 'spu' && D.c.id === 'jesus' && D.t >= 3 && D.t <= 18 && !o.ult) { // Chìa Má Bên Kia: hứng đòn không mất máu, hồi +8 HP & +20% Nộ, sét trời đánh thẳng đầu kẻ ra tay!
    D.did = 2; D.hp = Math.min(D.c.hp, D.hp + 8); D.rage = Math.min(100, D.rage + 20); D.inv = 26; w.stop = 10;
    const kdir = Math.sign(A.x - D.x) || -D.face;
    A.hp = Math.max(0, A.hp - 11 * (D.c.dm || 1)); A.mv = null; A.dash = 0; A.sh = 0; A.ch = 0; A.fall = true; A.y = Math.min(A.y, -1); A.vy = -10.5; A.vx = kdir * 3.8; A.stun = 30;
    ev(w, 'jesus_karma', { x:A.x, y:A.y - 84, who:idx(w, D), dx:D.x });
    return 2;
  }
  if (D.mv === 'spa' && D.c.id === 'wukong' && D.wkShrine === 2 && !o.ult) { // 72 Biến Bẫy Miếu Thổ Địa Cột Cờ Đuôi Khỉ: địch đánh vào cái miếu -> BÙM! Ngộ Không nhảy xổ ra táng hất tung + +1 Tiên Lực + hồi nhẹ!
    D.wkShrine = 3; D.t = 65; D.did = 1; D.inv = 24; w.stop = 10;
    D.hp = Math.min(D.c.hp, D.hp + 6); D.rage = Math.min(100, D.rage + 16); addWkQi(w, D, 1);
    const kdir = Math.sign(A.x - D.x) || D.face;
    D.face = kdir; D.y = -1; D.vy = -8.2; D.vx = kdir * 3.2;
    if (!o.proj || Math.abs(A.x - D.x) < 155) {
      A.hp = Math.max(0, A.hp - 13 * (D.c.dm || 1)); A.mv = null; A.dash = 0; A.sh = 0; A.ch = 0; A.fall = true; A.y = Math.min(A.y, -1); A.vy = -12.2; A.vx = kdir * 4.4; A.stun = 36;
    }
    ev(w, 'wukong_shrine_trap', { x:D.x, y:-48, ax:A.x, who:idx(w, D) });
    return 2;
  }
  if (D.c.id === 'hoailinh' && D.hlBag > 0 && !o.ult) { // Đang ôm túi 14 Tỷ mà bị đánh trúng = "BỊ PHÁT HIỆN!" -> túi vỡ bung đẩy lùi địch + +5% xây Tổ!
    D.hlBag = 0; D.hlBagT = 0;
    addHlBuild(w, D, 5);
    D.inv = Math.max(D.inv, 14);
    const kdir = Math.sign(A.x - D.x) || -D.face;
    const redDmg = m.dmg * .25 * (A.c.dm || 1);
    D.hp = Math.max(1, D.hp - redDmg);
    if (!o.proj || Math.abs(A.x - D.x) < 165) {
      A.hp = Math.max(0, A.hp - 6.5 * (D.hlMax ? 4 : 1) * (D.c.dm || 1));
      A.mv = null; A.dash = 0; A.sh = 0; A.ch = 0; A.fall = true; A.y = Math.min(A.y, -1); A.vy = -6.2; A.vx = kdir * 9.0; A.stun = 24;
    }
    w.stop = 8;
    ev(w, 'hl_bag_burst', { x:D.x, y:D.y - 68, who:idx(w, D) });
    return 2;
  }
  if (D.c.id === 'kim' && D.mv === 'spu' && D.kimStare > 0 && !o.ult) { // W+U Kim: Nhìn chằm chằm -> chặn 1 đòn & chụp flash làm CHẬM (không gây choáng!)
    D.kimStare = 0; D.did = 2; D.inv = 18; w.stop = 8;
    D.rage = Math.min(100, D.rage + 12);
    const kdir = Math.sign(A.x - D.x) || D.face;
    ev(w, 'kim_flash_parry', { x:D.x, y:D.y - 84, ax:A.x, who:idx(w, D) });
    if (A.hp > 0) {
      A.kmSlow = Math.max(A.kmSlow || 0, 140);
      A.hp = Math.max(0, A.hp - 12 * (D.c.dm || 1));
      A.x = Math.max(44, Math.min(STAGE - 44, A.x + kdir * 48));
    }
    return 2;
  }
  if (D.c.id === 'kim' && D.mv === 'spd' && !o.ult) { // Đang doạ bấm nút S+U mà bị đánh trúng -> RỚT VALI, DÍNH NHỌ NỒI, mất ít nộ!
    D.kimSoot = 90; D.rage = Math.max(0, D.rage - 5);
    ev(w, 'kim_drop', { x:D.x, y:D.y - 72, who:idx(w, D) });
  }
  if (D.c.id === 'brucelee' && D.mv === 'ultd' && D.blCounter > 0 && !o.ult) { // S+I Lý Tiểu Long: Tử Vong Hí — phản đòn Vịnh Xuân!
    D.blCounter = 0; D.did = 1; D.t = 60; D.inv = 88; w.stop = 12;
    D.face = Math.sign(A.x - D.x) || D.face;
    if (o.proj && Math.abs(A.x - D.x) > 150) {
      D.x = Math.max(54, Math.min(STAGE - 54, A.x - D.face * 68));
    }
    A.mv = null; A.dash = 0; A.sh = 0; A.ch = 0; A.stun = 76; A.fall = false; A.y = 0; A.vy = 0; A.vx = 0; A.inv = 0;
    ev(w, 'bl_counter', { x:D.x, y:D.y - 74, ax:A.x, who:idx(w, D) });
    return 2;
  }
  if (D.c.id === 'rach' && D.mv === 'spu' && D.rachBeg > 0 && !o.ult) { // W+U Chó Rách: Lăn ra ăn vạ — giảm 60% DMG, +15% Nộ, làm địch QUÊ ĐỘ khựng 32f!
    D.rachBeg = 0; D.did = 2; D.inv = 16; w.stop = 8;
    const red = m.dmg * .4 * (A.c.dm || 1);
    D.hp = Math.max(1, D.hp - red);
    D.rage = Math.min(100, D.rage + 15);
    const kdir = Math.sign(A.x - D.x) || -D.face;
    if (!o.proj || Math.abs(A.x - D.x) < 165) {
      A.mv = null; A.dash = 0; A.sh = 0; A.ch = 0; A.stun = 32; A.vx = kdir * 6.5;
    }
    ev(w, 'rach_shame', { x:D.x, y:D.y - 76, ax:A.x, who:idx(w, D) });
    return 2;
  }
  const dir = o.dir || Math.sign(D.x - A.x) || A.face;
  const away = dir > 0 ? D.inp.r : D.inp.l, low = !!D.inp.d;
  // Chuẩn BVN: giữ S (ngồi thủ) HOẶC giữ lùi ← đều đỡ được đòn (trừ lúc đang vận nộ Space hoặc đòn phép xuyên đỡ m.ub)! Đòn phá giáp (m.gb) hoặc thanh thủ đầy 100 sẽ VỠ GIÁP!
  const guarding = !m.ub && D.y === 0 && !D.mv && !D.stun && !D.ch && !D.wkFreeze && (away || low) && !(m.lv === 'low' && !low) && !(m.lv === 'high' && low && !away);
  if (guarding) {
    D.gd = Math.min(100, D.gd + (m.gb ? 100 : m.big || m.sp ? 24 : 12));
    if (D.gd >= 100) { // Vỡ giáp (Guard Break kiểu BVN!)
      D.gd = 0; D.bs = 0; D.duck = false; D.stun = 34; D.vx = dir * 4.5;
      D.hp = Math.max(1, D.hp - 4); D.rage = Math.min(100, D.rage + 10); A.rage = Math.min(100, A.rage + 8);
      w.stop = 9; ev(w, 'gbreak', { x:D.x, y:D.y - 76, who:idx(w, D) }); return 1;
    }
    D.bs = 13; D.duck = low; D.vx = dir * 3; addRage(D, 3); addRage(A, 2.2);
    if (m.sp || o.ult) D.hp = Math.max(1, D.hp - m.dmg * .18 * (A.c.dm || 1));
    if (!o.proj && !m.air) A.vx = -dir * 1.6;
    w.stop = 4; ev(w, 'block', { x:D.x - dir * 26, y:D.y - 72 }); return 2;
  }
  const ultArm = isUlt(D.mv) && D.ultArm; // 35% Siêu Giáp Chiêu Cuối: KHÔNG THỂ PHÁ CHIÊU cho mọi tướng!
  const hurtNow = D.stun > 0 || D.fall; if (!hurtNow && !ultArm) { D.combo = 0; D.cdmg = 0; D.jug = 0; D.bounce = 0; D.bounced = 0; }
  const broken = D.ch > 0; D.ch = 0;
  const counter = (D.mv || broken) && !hurtNow && !ultArm;
  if (!ultArm) { D.combo++; if (D.fall) D.jug++; }
  const smul = o.ult ? 1 : (o.smul ?? A.spamMul ?? 1);
  const maoX2 = maoLow(A, D) ? 1.8 : 1; // Nội tại Chia Đều Tập Thể: máu % Mao thấp hơn địch >=6% -> x1.8 DAME!
  const hlX4 = A.c.id === 'hoailinh' && A.hlMax ? 4 : 1; // Nhà Thờ Tổ 100%: DMG x4 toàn bộ bộ chiêu!
  const hlChi = A.c.id === 'hoailinh' && w.traps.some(tr => tr.alive && tr.o === A && tr.k === 'chitai') ? 1.15 : 1; // Chí Tài đang đồng hành +15% DMG!
  const kimRadBonus = A.c.id === 'kim' && D.kimRad > 0 ? 1.15 : 1; // Nhiễm phóng xạ mềm xương: +15% DMG!
  const kimDef = D.c.id === 'kim' && D.kimBuff > 0 ? .72 : 1; // Giáp Đại Lễ W+I: giảm 28% DMG nhận vào!
  const blFlow = A.c.id === 'brucelee' && !o.ult && D.combo >= 3 ? Math.min(2.25, 1 + (D.combo - 2) * .19) : 1; // Mạch Liên Hoàn: combo tay từ hit 3+ tăng vọt sát thương!
  let dmg = m.dmg * (o.ult ? 1 : Math.max(.34, SCALE[Math.min(15, Math.max(0, D.combo - 1))])) * smul * (counter ? 1.2 : 1) * (A.c.dm || 1) * maoX2 * hlX4 * hlChi * kimRadBonus * kimDef * blFlow * (A.c.pow || 1) * rachMul(A) * (ultArm ? .5 : 1); // dm: cân bằng dame từng tướng, pow: trùm đánh đau hơn, ultArm: giảm 50% sát thương & không ngắt chiêu cuối
  D.hp = Math.max(0, D.hp - dmg); if (!ultArm) D.cdmg += dmg;
  if (!o.ult && !o.proj && !m.sp && !SPAM_MV.has(A.mv) && A.spam > 0) {
    A.spam = Math.max(0, A.spam - 1);
    if (A.spam === 0) { A.lastSp = ''; A.spamT = 0; A.spamMul = 1; }
  }
  // Nội tại Chúa Giê-su: Phục Sinh ("3 NGÀY SAU...") — 1 lần/hiệp!
  if (D.c.id === 'jesus' && D.hp <= 0 && !D.revived) {
    D.revived = 1; D.hp = 1; D.revT = 66; D.inv = 88; D.mv = null; D.ultArm = 0; D.stun = 0; D.bs = 0; D.fall = false; D.down = 0; D.y = 0; D.vy = 0; D.vx = 0; D.drunk = 0; D.ch = 0; D.sh = 0; D.combo = 0; D.tired = 0; D.spam = 0; D.spamT = 0; D.lastSp = ''; D.spamMul = 1;
    w.stop = 10; ev(w, 'jesus_tomb', { x:D.x, who:idx(w, D) });
    return 1;
  }
  if (!o.ult) addRage(A, dmg * .85);
  addRage(D, dmg * (D.c.id === 'rach' ? .98 : .82)); // Chó Rách ăn đòn tích nộ nhanh hơn chút vì... thảm quá!
  if (ultArm && D.hp > 0) {
    // Siêu Giáp Chiêu Cuối: hứng đòn KHÔNG bị ngắt chiêu, KHÔNG bị choáng/đẩy văng!
    w.stop = 3;
    ev(w, 'ult_armor_hit', { x:D.x - dir * 14, y:Math.min(D.y - 30, o.y ?? A.y + (m.hy || -70)), who:idx(w, D) });
    return 1;
  }
  if (m.noStun && D.hp > 0) {
    // Đòn không gây choáng (như Gậy Như Ý gõ toàn màn): trừ đủ sát thương lớn nhưng không khóa stun/không hất tung đối thủ để giữ cân bằng!
    w.stop = m.big ? 6 : 4;
    ev(w, 'hit', { x:D.x - dir * 16, y:Math.min(D.y - 30, o.y ?? A.y + (m.hy || -70)), big:!!m.big || dmg > 8, who:idx(w, D), combo:D.combo, counter, broken, ult:!!o.ult });
    return 1;
  }
  D.up = 0; D.mv = null; D.ultArm = 0; D.dash = 0; D.sh = 0; D.gd = 0; D.stun = o.ult ? Math.max(m.stun, 46) : m.stun; D.vx = dir * m.kb;
  if (m.slam && (D.y < -10 || D.fall) && D.hp > 0) {
    D.fall = true; D.vy = 11.5; D.vx = dir * 2.2; if (!D.bounced) D.bounce = 1;
  } else if (m.lift || D.fall || D.y < 0 || D.hp <= 0) {
    D.fall = true; D.vy = -(m.lift || 4.8) * (D.jug > 3 ? .84 : 1) - (D.hp <= 0 ? 2 : 0); D.y = Math.min(D.y, -1);
  }
  if (m.hover && A.y < 0) { A.vy = Math.min(A.vy, -3.6); A.vx = A.face * 1.8; } // BVN không chiến: đánh trúng trên không sẽ hơi giữ người lơ lửng nối combo mượt!
  if (!o.proj && !m.air && (D.x < 60 || D.x > STAGE - 60)) A.vx = -dir * 3.2;
  w.stop = m.big ? 8 : 5;
  ev(w, 'hit', { x:D.x - dir * 16, y:Math.min(D.y - 30, o.y ?? A.y + (m.hy || -70)), big:!!m.big || dmg > 8, who:idx(w, D), combo:D.combo, counter, broken, ult:!!o.ult });
  return 1;
}

// nap: Hamster phun xong phải nhét hạt lại vô má, 100 khung (1,7 giây) kể từ lúc phun mới phun tiếp được
// Chống spam chiêu trùng (Stale Move / Quá Tải): lặp 1 chiêu đặc biệt/hất/quét liên tiếp trong 4 giây sẽ giảm sát thương (-25% -> -55%) và lần 4 bị Mệt 1.5s! Đổi chiêu khác hoặc nối đòn thường thì reset ngay.
function start(w, A, k) {
  if (isUlt(k)) {
    A.spam = 0; A.lastSp = ''; A.spamT = 0; A.spamMul = 1;
    // 35% tỉ lệ Siêu Giáp Chiêu Cuối (không thể phá) cho MỌI TƯỚNG — dùng hash xác định để 100% đồng bộ Online!
    const opp = w.f[0] === A ? w.f[1] : w.f[0];
    w.ultSeq = (w.ultSeq || 0) + 1;
    const roll = (((w.t * 2654435761) ^ ((A.x * 13 | 0) * 2246822519) ^ ((opp.x * 17 | 0) * 3266489917) ^ ((A.hp * 7 | 0) * 668265263) ^ (w.ultSeq * 374761393)) >>> 0) % 100;
    A.ultArm = A.c.id === 'kim' || roll < 35 ? 1 : 0; // Kim Jong Un: 100% KHÔNG THỂ PHÁ chiêu cuối! Tướng khác 35% Siêu Giáp!
    if (A.ultArm) ev(w, 'ult_armor_on', { x:A.x, y:A.y - 96, who:idx(w, A) });
  } else {
    A.ultArm = 0;
    if (SPAM_MV.has(k)) {
      if (A.lastSp === k && A.spamT > 0) {
        A.spam++; A.spamT = 240;
        if (A.spam >= 4) {
          A.tired = 90; A.spam = 0; A.lastSp = ''; A.spamT = 0; A.spamMul = 1;
          A.mv = null; A.duck = false; A.ch = 0; A.vx = 0; A.q = [];
          ev(w, 'exhausted', { x:A.x, y:A.y, who:idx(w, A) });
          return false;
        }
        A.spamMul = A.spam === 3 ? .45 : .75;
        ev(w, 'spam_warn', { x:A.x, y:A.y - 112, lv:A.spam - 1, who:idx(w, A) });
      } else {
        A.lastSp = k; A.spam = 1; A.spamT = 240; A.spamMul = 1;
      }
    } else {
      A.spamMul = 1;
    }
  }
  A.mv = k; A.t = 0; A.at = 100 - atkRateOf(A.c); A.did = 0; A.duck = !!MV[k].duck;
  if (k === 'sp' && A.c.id === 'ham') A.nap = w.t + 100;
  if (A.c.id === 'khongminh') {
    if (k === 'sp') A.kmCd = 70;
    else if (k === 'spd') A.kmCd = 82;
    else if (k === 'spu') A.kmCd = 92;
    else if (k === 'spa') A.kmCd = 86;
  }
  if (k === 'spa') A.airSp = 1;
  ev(w, 'move', { k, who:idx(w, A) });
  return true;
}
const seq = (A, w, a, b, n) => { const q = A.tok, y = q.at(-1), x = q.at(-2); return x && y && x.k === a && y.k === b && w.t - x.t < n; };

// ↓ rồi → trong 28 khung, cho phép bấm hơi lố tay (giữ song song với nút U chuẩn BVN!)
const qcf = (A, w) => { let i = A.tok.length; while (i-- && w.t - A.tok[i].t < 28) if (A.tok[i].k === 'D') return A.tok.slice(i + 1).some(z => z.k === 'F'); return false; };
const canSp = (w, A) => w.t >= A.nap && !w.pr.some(p => p.o === A && !MUA(p));
// Đọc phím thành chiêu (chuẩn BVN: W/↑ KHÔNG nhảy mà chỉ chọn hướng chiêu, K = Nhảy & Nhảy đôi Double Jump! Tuyệt chiêu I / W+I / S+I dùng được cả dưới đất lẫn trên không).
function command(w, A, e) {
  const up = !!(A.inp.u || A.dirU > 0), dn = !!(A.inp.d || A.dirD > 0);
  if (e.x && A.rage >= 100) {
    A.y = 0; A.vy = 0; A.jt = 0; A.dj = 0;
    return up ? 'ultu' : dn ? 'ultd' : 'ult';
  }
  if (A.y < 0) {
    if (e.s && !A.airSp && !(A.c.id === 'khongminh' && A.kmCd > 0)) return 'spa';
    if (e.p) return dn ? 'adive' : 'jp';
    return null;
  }
  if (e.s) {
    if (A.c.id === 'khongminh' && A.kmCd > 0) return null;
    if (up) return 'spu';
    if (dn) return 'spd';
    if (canSp(w, A)) return 'sp';
    return null;
  }
  if (e.p && qcf(A, w) && canSp(w, A) && !(A.c.id === 'khongminh' && A.kmCd > 0)) return 'sp';
  if (e.p) return up ? 'up' : dn ? 'sj' : 'p1';
  return null;
}
// Nhảy (K) & Nhảy đôi Double Jump (K lần 2 trên không)
function doJump(w, A, raw, cancel = false) {
  const air = A.y < 0, bl = A.c.id === 'brucelee', maxDj = bl ? 2 : 1;
  if (air && A.dj >= maxDj) return false;
  A.ch = 0; A.mv = null; A.duck = false; A.jk = 0;
  const dir = (raw.r ? 1 : 0) - (raw.l ? 1 : 0);
  if (air) {
    A.dj++; A.vy = bl ? (A.dj === 1 ? -11.4 : -10.4) : -9.8;
    A.vx = dir ? dir * (bl ? 5.2 : 4.2) : (cancel ? A.face * (bl ? 4.4 : 3.4) : A.vx * .5);
    ev(w, 'djump', { x:A.x, y:A.y });
  } else {
    A.dj = 0; A.jt = 1; A.vy = bl ? (cancel ? -13.2 : -13.0) : (cancel ? -10.8 : -10.6); A.y = -1;
    A.vx = dir ? dir * (bl ? 4.8 : 3.8) : (cancel ? A.face * (bl ? 4.8 : 3.8) : 0);
    ev(w, 'jump', { x:A.x });
  }
  return true;
}

// Nổ Tung Tách Hai Bên (Burst - nút O): tốn 1/3 cây nộ, tạo sóng xung kích đẩy bật 2 bên tách nhau ra, cắt đứt combo bị đánh chay tới chết!
function burst(w, A, D) {
  A.rage = Math.max(0, A.rage - BURST);
  const dir = Math.sign(D.x - A.x) || A.face;
  const wasFrzB = A.wkFreeze > 0;
  A.y = Math.min(A.y, -1); A.vx = -dir * 7.8; A.vy = -3.8; A.fall = false; A.stun = 0; A.bs = 0; A.down = 0; A.mv = null; A.duck = false; A.bounce = 0; A.gd = 0; A.ch = 0; A.sh = 0; A.tired = 0; A.spam = 0; A.spamT = 0; A.lastSp = ''; A.spamMul = 1; A.wkFreeze = 0; A.wkFreezeMax = 0;
  if (wasFrzB) ev(w, 'wukong_stone_break', { x:A.x, y:A.y - 54, who:idx(w, A) });
  A.inv = 22; A.shCd = 28; A.face = dir;
  for (const p of w.pr) if (p.o === D && !MUA(p) && Math.abs(p.x - A.x) < 230) p.life = 0;
  if (D.hp > 0 && Math.abs(D.x - A.x) < 250 && Math.abs(D.y - A.y) < 170) {
    if (isUlt(D.mv) && D.ultArm) {
      ev(w, 'ult_armor_hit', { x:D.x, y:D.y - 72, who:idx(w, D) });
    } else {
      if (!isUlt(D.mv) || D.did !== 1) D.mv = null;
      D.vx = dir * 14; D.vy = -7.2; D.y = Math.min(D.y, -1); D.fall = true; D.stun = 24; D.bs = 0; D.ch = 0; D.sh = 0; D.combo = 0; D.inv = Math.max(D.inv, 14);
    }
  }
  w.stop = 8;
  ev(w, 'burst', { x:A.x, y:A.y - 60, who:idx(w, A), id:A.c.id });
  if (A.c.id === 'wukong') { // 72 Biến Thế Thân: rớt phân thân khỉ cười chọc quê + tích +1 tầng Tiên Lực!
    ev(w, 'wukong_clone', { x:A.x + dir * 40, y:0, dir, who:idx(w, A), burst:1 });
    addWkQi(w, A, 1);
  }
}
// Shunpo / Tức Bộ (nút L kiểu Bleach vs Naruto): lướt chớp nhoáng có tàn ảnh, xuyên đối thủ, hủy đòn nối combo dài! Riêng Gia Cát Lượng phóng Xe Lăn Gỗ Tứ Luân Xa Drift xa hơn & tóe lửa!
function shunpo(w, A, cancel = false) {
  const bl = A.c.id === 'brucelee', km = A.c.id === 'khongminh';
  if (cancel) A.rage = Math.max(0, A.rage - (bl ? 5 : 15));
  A.mv = null; A.duck = false; A.sh = km ? 11 : bl ? 8 : 9; A.shCd = bl ? (cancel ? 6 : 8) : (cancel ? 18 : 26);
  A.shDir = A.inp.l ? -1 : A.inp.r ? 1 : A.face;
  A.inv = bl ? 11 : (cancel ? 6 : 8);
  if (A.y < 0) { A.airSh = 1; A.vy = Math.min(A.vy, -1.2); }
  ev(w, 'shunpo', { x:A.x, y:A.y, dir:A.shDir, who:idx(w, A), cancel:!!cancel });
  if (bl) ev(w, 'bl_dash', { x:A.x, y:A.y, dir:A.shDir });
  if (km) ev(w, 'km_wheel', { x:A.x - A.shDir * 24, dir:-A.shDir });
}

const lan = f => f.c.id === 'u' && f.mv === 'ult' && f.t > 14 && f.t < 122 && f.n < 5; // đang lăn thì đi xuyên qua đối thủ
const dao = f => f.did === 1 && f.c.id === 'chill' && f.mv === 'ult'; // Chill Guy đang tản bộ: đi xuyên qua đối thủ
const pass = f => lan(f) || dao(f) || f.sh > 0 || f.wkGrab > 0 || (f.c.id === 'brucelee' && (f.mv === 'spd' || f.mv === 'spa' || (f.mv === 'ultu' && f.t >= 5 && f.t < 28))) || (f.c.id === 'wukong' && ((f.mv === 'ult' && f.t >= 70) || (f.mv === 'ultd' && f.t >= 8 && f.t < 116))) || (f.c.id === 'hoailinh' && f.mv === 'ultu' && f.t >= 18 && f.t < 86) || (f.c.id === 'khongminh' && f.mv === 'ultd' && f.t >= 18 && f.t < 94) || (f.c.id === 'qin' && f.mv === 'ultd' && f.t >= 18 && f.t < 96) || (f.mv === 'ultu' && f.c.id !== 'mao' && f.c.id !== 'jesus' && f.c.id !== 'khongminh' && f.c.id !== 'qin' && f.c.id !== 'wukong' && f.c.id !== 'hoailinh' && f.c.id !== 'brucelee' && f.t >= 12 && f.t < 88);
const dung = (A, D) => { if (A.did === 1 && D.hp > 0) { D.y = 0; D.vy = 0; D.fall = false; } }; // giữ đối thủ đứng để dính trọn chuỗi
const het = (A, k, m) => { // bước kết thúc đòn
  if (A.c.id === 'khongminh') {
    if (k === 'sp') return 42;
    if (k === 'spu' || k === 'spd') return 38;
    if (k === 'spa') return 30;
    if (k === 'ult' || k === 'ultd') return 124;
    if (k === 'ultu') return 144;
  }
  if (A.c.id === 'qin') {
    if (k === 'spu') return 28;
    if (k === 'spd') return 34;
    if (k === 'spa') return 28;
    if (k === 'ult' || k === 'ultu' || k === 'ultd') return 124;
  }
  if (A.c.id === 'wukong') {
    if (k === 'spu') return 26;
    if (k === 'spd') return 34;
    if (k === 'spa') return 74;
    if (k === 'ultu') return A.did === 1 ? 124 : 54;
    if (k === 'ultd') return 124;
  }
  if (A.c.id === 'hoailinh') {
    if (k === 'sp') return A.hlMax ? 30 : 22;
    if (k === 'spu') return 30;
    if (k === 'spd') return A.hlMax ? 32 : 36;
    if (k === 'spa') return 26;
    if (k === 'ult') return 112;
    if (k === 'ultu') return 108;
    if (k === 'ultd') return 72;
  }
  if (A.c.id === 'kim') {
    if (k === 'sp') return 24;
    if (k === 'spu') return 26;
    if (k === 'spd') return 46;
    if (k === 'spa') return 26;
    if (k === 'ult') return 162;
    if (k === 'ultu') return 165;
    if (k === 'ultd') return 134;
  }
  if (A.c.id === 'brucelee') {
    if (k === 'sp') return 25;
    if (k === 'spu') return 25;
    if (k === 'spd') return 23;
    if (k === 'spa') return 24;
    if (k === 'ult') return A.did === 1 ? 82 : 42;
    if (k === 'ultu') return A.did === 1 ? 104 : 38;
    if (k === 'ultd') return A.did === 1 ? 124 : 64;
  }
  if (A.c.id === 'rach') {
    if (k === 'sp') return 26;
    if (k === 'spu') return 28;
    if (k === 'spd') return 28;
    if (k === 'spa') return 24;
    if (k === 'ult') return 118;
    if (k === 'ultu') return 108;
    if (k === 'ultd') return 124;
  }
  if (k === 'spu' && A.c.id === 'jesus') return 30;
  if (k === 'spu' && A.c.id === 'mao') return 28;
  if (k === 'spd' && A.c.id === 'mao') return 36;
  if (k === 'ultu') return A.c.id === 'mao' ? 122 : A.c.id === 'jesus' ? (A.did === 1 ? 118 : 54) : 112;
  if (k === 'ultd') return A.c.id === 'mao' ? 136 : A.c.id === 'jesus' ? (A.did === 1 ? 128 : 54) : 114;
  if (k !== 'ult') return m.end; const id = A.c.id, d = A.did;
  return id === 'wukong' ? 132 : id === 'mao' ? 124 : id === 'jesus' ? (d === 1 ? 196 : 56) : id === 'tu' ? 122 : id === 'ngua' ? (d === 1 ? 128 : 104) : id === 'ham' ? (d === 1 ? 132 : 100) : id === 'chill' ? (d === 1 ? 134 : 62) : id === 'cam' ? (d === 1 ? 136 : 58) : id === 'u' ? (A.n > 4 ? Math.min(126, A.ht + 24) : 126) : id === 'vang' ? (d === 1 ? 112 : d === 2 ? A.ht + 22 : 72) : id === 'hong' ? 94 : id === 'rach' || id === 'que' || id === 'ech' ? 118 : id === 'vit' ? (d === 1 ? 128 : 68) : id === 'cho' || id === 'gau' ? (d === 1 ? 116 : 56) : m.end;
};
function lao(w, A, D, t, dx) {
  const bark = A.c.id === 'cho' ? 'bark' : 'swing'; if (t === 14) ev(w, bark); if (t >= 16 && t <= 30 && !A.did && dx > 52) A.vx = A.face * 10;
  if (!A.did && t >= 19 && t <= 32 && dx > -14 && dx < 92 && D.y > -80) A.did = land(w, A, D, { dmg:5, stun:30, kb:0, sp:1, hy:-50 }, { ult:1 });
  if (A.did === 1) {
    A.inv = Math.max(A.inv, 2); if (D.hp > 0 && t < 100) A.vx = Math.max(-9, Math.min(9, (dx - 60) * .3)) * A.face;
    if (t === 100 || t >= 36 && t <= 92 && (t - 36) % 8 === 0) { const last = t === 100; dung(A, D); if (!last && t % 16 === 4) ev(w, bark); land(w, A, D, { dmg:last ? 10 : 2.8, stun:30, kb:last ? 10 : .5, lift:last ? 9 : 0, big:last, sp:1, hy:-50 }, { ult:1 }); }
  }
}
function wkCloudPos(A, D, ft) { // Nội suy quỹ đạo 60 FPS cực mượt cho Cân Đẩu Vân (S+I): lướt tóm -> vác lên trời -> quăng cắm đất -> hạ cánh êm!
  if (ft >= 8 && ft <= 26 && A.wkGrab === 0) {
    const q = Math.max(0, Math.min(1, (ft - 8) / 18));
    A.face = D.x >= A.x ? 1 : -1;
    const stepX = Math.max(-5.8, Math.min(5.8, (D.x - A.x) * .085));
    A.x = Math.max(56, Math.min(STAGE - 56, A.x + stepX));
    A.y = Math.min(0, -18 - Math.sin(q * Math.PI) * 18); A.vx = 0; A.vy = 0;
  } else if (ft >= 28 && ft < 72) {
    const q = Math.max(0, Math.min(1, (ft - 28) / 44)), smQ = q * q * (3 - 2 * q), rise = 1 - Math.pow(1 - q, 3);
    if (A.wkGrab === 1 && D.hp > 0) {
      const prevX = A.x, baseX = A.wkStartX + (A.ultX - A.wkStartX) * smQ;
      A.x = Math.max(84, Math.min(STAGE - 84, baseX + Math.sin(q * Math.PI * 2) * 105 * (A.wkDir || 1)));
      A.y = A.wkStartY * (1 - rise) + (-235) * rise + Math.sin(q * Math.PI * 3) * 8;
      A.vx = 0; A.vy = 0;
      if (Math.abs(A.x - prevX) > .25) A.face = A.x >= prevX ? 1 : -1;
      const lq = Math.max(0, Math.min(1, (ft - 28) / 5)), lEase = 1 - Math.pow(1 - lq, 2);
      D.x = A.wkGrabX + (A.x - (A.wkDir || 1) * 10 - A.wkGrabX) * lEase;
      D.y = A.wkGrabY + (A.y - 52 - A.wkGrabY) * lEase;
      D.vx = 0; D.vy = 0; D.fall = false; D.stun = 48; D.mv = null;
    } else {
      A.ultX = Math.max(100, Math.min(STAGE - 100, D.x));
      A.x += (A.ultX - A.face * 110 - A.x) * .038;
      A.y = A.wkStartY * (1 - rise) + (-185) * rise + Math.sin(q * Math.PI * 2) * 7;
      A.vx = 0; A.vy = 0; A.face = D.x >= A.x ? 1 : -1;
    }
  } else if (ft >= 72 && ft <= 86) {
    const fq = Math.max(0, Math.min(1, (ft - 72) / 14)), easeFall = fq * fq;
    const retreatX = Math.max(76, Math.min(STAGE - 76, A.ultX - (A.wkDir || 1) * 148));
    A.x += (retreatX - A.x) * .055;
    A.y = -215 + Math.sin(fq * Math.PI) * 14; A.vx = 0; A.vy = 0;
    A.face = A.ultX >= A.x ? 1 : -1;
    if (A.wkGrab === 2 && D.hp > 0) {
      D.x = A.wkGrabX + (A.ultX - A.wkGrabX) * fq;
      D.y = A.wkGrabY * (1 - easeFall);
      D.vx = 0; D.vy = 0; D.fall = true; D.stun = 50;
    }
  } else if (ft > 86 && ft <= 112) {
    const lq = Math.max(0, Math.min(1, (ft - 86) / 26)), easeLand = 1 - Math.pow(1 - lq, 3);
    A.y = Math.min(0, -215 * (1 - easeLand)); A.vy = 0; A.vx = 0;
  }
}
function act(w, A, D, e) {
  const k = A.mv, m = mvOf(A.c, k), dx = (D.x - A.x) * A.face;
  if (isUlt(k)) {
    A.ut = (A.ut || 0) + 1;
    if (A.ut % 4 !== 1) { // Kéo dài thời gian toàn bộ Tuyệt chiêu gấp đôi (x2 ~7-8s) cực đã mắt & vui nhộn; bị ngắt chiêu vẫn mất nộ như cũ!
      if (A.c.id === 'wukong' && k === 'ultd' && A.t >= 8 && A.t <= 112) {
        A.inv = Math.max(A.inv, A.t < 88 ? 2 : 0);
        wkCloudPos(A, D, A.t + ((A.ut - 1) % 4) * .25);
      } else if (A.c.id === 'wukong' && k === 'ult') {
        const ft = A.t + ((A.ut - 1) % 4) * .25;
        if (ft >= 14 && ft < 76) {
          const sd = A.x <= A.ultX ? -1 : 1, tx = Math.max(66, Math.min(STAGE - 66, A.ultX + sd * 145));
          A.x += (tx - A.x) * .06; A.face = A.ultX >= A.x ? 1 : -1;
        } else if (ft >= 76 && ft <= 110) {
          const q = Math.min(1, (ft - 76) / 14), ease = 1 - Math.pow(1 - q, 3);
          A.y = -132 * ease + Math.sin(ft * .35) * 4 * ease; A.vy = 0;
        } else if (ft > 110 && ft <= 126) {
          const q = Math.min(1, (ft - 110) / 16), ease = q * q;
          A.y = Math.min(0, -132 * (1 - ease)); A.vy = 0;
        }
      } else if (A.c.id === 'wukong' && k === 'ultu') {
        const ft = A.t + ((A.ut - 1) % 4) * .25;
        if (ft >= 10 && ft < 84) {
          const sd = A.x <= A.ultX ? -1 : 1, tx = Math.max(66, Math.min(STAGE - 66, A.ultX + sd * 142));
          A.x += (tx - A.x) * .07; A.face = A.ultX >= A.x ? 1 : -1;
        } else if (ft >= 84 && ft <= 90 && A.did === 1) {
          const sd = A.x <= A.ultX ? -1 : 1, tx = Math.max(66, Math.min(STAGE - 66, A.ultX + sd * 92));
          A.x += (tx - A.x) * .16; A.face = A.ultX >= A.x ? 1 : -1;
        }
      } else if (A.c.id === 'mao' && k === 'ultd' && A.t >= 18 && A.t < 92) {
        A.inv = Math.max(A.inv, 2);
        const spd = A.did === 1 ? (A.maoUltX2 ? 3.0 : 2.35) : (A.maoUltX2 ? 4.4 : 3.55);
        A.x = Math.max(46, Math.min(STAGE - 46, A.x + A.face * spd));
        A.y = -10 - Math.sin((A.ut || 0) * .22) * 7; A.vy = 0; A.vx = 0;
        if (A.did === 1 && D.hp > 0) {
          D.x = Math.max(46, Math.min(STAGE - 46, D.x + (A.x + A.face * 86 - D.x) * .28));
          D.y = -28 - Math.sin((A.ut || 0) * .32) * 14; D.vx = 0; D.vy = 0; D.fall = false;
        }
      } else if (A.c.id === 'mao' && k === 'ultu' && A.did === 1 && A.t >= 18 && A.t < 90 && D.hp > 0) {
        D.x = A.ultX; D.y = 0; D.vx = 0; D.vy = 0; D.fall = false; D.stun = Math.max(D.stun, 44);
      }
      if (A.did === 1 && D.hp > 0) {
        A.inv = Math.max(A.inv, 2);
        D.stun = Math.max(D.stun, 34);
        if (A.c.id === 'jesus' && k === 'ult' && A.t >= 22 && A.t < 162) { D.x = A.ultX; D.y = -68; D.vx = 0; D.vy = 0; D.fall = false; }
        else if (A.c.id === 'jesus' && k === 'ultu' && A.t >= 20 && A.t < 66) { D.x = A.ultX; D.vx = 0; D.vy = 0; D.fall = false; }
        else if (A.c.id === 'jesus' && k === 'ultd' && A.t >= 20 && A.t < 94) { D.x = A.ultX; D.y = 0; D.vx = 0; D.vy = 0; D.fall = false; }
        else if (A.c.id === 'wukong' && k === 'ultu' && A.t >= 20 && A.t < 88) { D.x = A.ultX; D.y = 0; D.vx = 0; D.vy = 0; D.fall = false; }
        else if ((A.c.id === 'vang' && k === 'ult' && A.t <= 92) || ((A.c.id === 'khongminh' || A.c.id === 'qin') && k === 'ultd' && A.t <= 92)) { D.x = Math.max(46, Math.min(STAGE - 46, D.x + (A.x + A.face * 88 - D.x) * .25)); D.vx = 0; }
      }
      return;
    }
  } else {
    A.at = (A.at || 0) + atkRateOf(A.c);
    if (A.at < 100) { // Khung giữ nhịp giảm tốc ra đòn đều toàn game: vẫn cho hủy đòn khi đã trúng (A.did) để combo mượt!
      if (A.did) {
        const blCost = A.c.id === 'brucelee' ? 5 : 15;
        if (e.g && A.rage >= blCost && ((k !== 'sp' && k !== 'spd') || A.did === 1 || A.c.id === 'brucelee')) { shunpo(w, A, true); return; }
        if (!m.sp) {
          const c = command(w, A, e);
          if (isUlt(c) || (c && MV[c].sp && (!m.air || c === 'spa'))) { fire(w, A, c); return; }
          const up = !!(A.inp.u || A.dirU > 0), dn = !!(A.inp.d || A.dirD > 0);
          const n = m.next && e.p ? (up && m.next.up ? m.next.up : dn && m.next.dn ? m.next.dn : m.next.p) : null;
          if (n) { start(w, A, n); return; }
          if (m.jc && e.k && doJump(w, A, A.inp, true)) return;
        } else {
          if ((k === 'spu' || ((k === 'spd' || k === 'sp') && A.did === 1)) && e.x && A.rage >= 100) { fire(w, A, A.inp.u ? 'ultu' : A.inp.d ? 'ultd' : 'ult'); return; }
          if ((k === 'spu' || (k === 'spd' && A.did === 1 && A.y === 0) || (A.c.id === 'brucelee' && (k === 'sp' || k === 'spd' || k === 'spa'))) && e.k && doJump(w, A, A.inp, true)) return;
        }
      }
      return;
    }
    A.at -= 100;
  }
  const t = ++A.t;
  if (k === 'spu') { // W+U: Binh Mã Dũng Xuất Chinh (qin) / Cài Bụi Phục Binh (khongminh) / Gõ Xoong (mao) / Chìa Má (jesus) / Phi Không Kích
    const wk = A.c.id === 'wukong', mao = A.c.id === 'mao', js = A.c.id === 'jesus', km = A.c.id === 'khongminh', qin = A.c.id === 'qin', hi = wk || mao || js;
    if (wk) { // W+U Tôn Ngộ Không: ĐỊNH THÂN PHÁP ("ĐỊNH!") — Phép thuật XUYÊN ĐỠ hóa đối thủ thành TƯỢNG ĐÁ bất động 1.6s (2.2s khi MAX Hỏa Nhãn) để Ăn Đào / Đập Miếu / Xả Ult chắc chắn 100%!
      if (t === 1) A.wkFreezeMode = A.wkFreezeCd <= 0 ? 1 : 0;
      if (A.wkFreezeMode) {
        A.vx *= .72;
        const eye = A.wkEyeT > 0, rng = eye ? 330 : 280;
        if (t === 7) ev(w, 'wukong_freeze_cast', { x:A.x + A.face * 42, face:A.face, rng, eye, who:idx(w, A) });
        if (!A.did && t >= 7 && t <= 14) {
          if (dx > -36 && dx < rng && Math.abs(D.y - A.y) < 165 && D.inv <= 0 && D.down <= 0 && D.hp > 0 && !(isUlt(D.mv) && D.ultArm)) {
            const freezePose = pose(w, D);
            const hit = land(w, A, D, { dmg:3.5, stun:0, kb:0, sp:1, ub:1, hy:-68 });
            if (hit === 1 && D.hp > 0) {
              const dur = eye ? 80 : 56; // Hóa tượng đá cứng đơ 0.93s (1.33s khi MAX Hỏa Nhãn!)
              D.wkFreeze = dur; D.wkFreezeMax = dur;
              D.wkFreezePose = freezePose === 'ko' || freezePose === 'down' ? 'hurt' : freezePose;
              D.vx = 0; D.vy = 0; D.fall = false; D.stun = 0; D.bs = 0; D.ch = 0; D.mv = null; D.duck = false;
              A.wkFreezeCd = 420; // Hồi chiêu 7.0 giây khi trúng
              w.stop = Math.max(w.stop, 6); // Hitstop "CẠCH!" cảm giác đông cứng thời gian tức thì!
              ev(w, 'wukong_freeze_hit', { x:D.x, y:D.y - 72, eye, dur, who:idx(w, D) });
              if (eye) ev(w, 'wukong_clone', { x:D.x, y:D.y, dir:A.face, who:idx(w, A) });
              A.did = 1;
            } else if (hit === 2) {
              A.wkFreezeCd = 150; A.did = 2;
            }
          }
        }
        if (t === 15 && !A.did) A.wkFreezeCd = 140; // Trượt hồi ~2.3s
      } else { // Đang hồi chiêu Định Thân -> tự đổi sang Cân Đẩu Vân Phi Kích hất tung nối không chiến!
        if (t === 5) { A.vy = -8.6; A.y = -1; A.vx = A.face * 5.2; ev(w, 'cloud', { x:A.x, y:A.y }); }
        if (t > 5) A.vx *= .94;
        if ((t === 7 || t === 13 || t === 19) && dx > -24 && dx < 114 && Math.abs((A.y - 54) - (D.y - 54)) < 76) {
          const last = t === 19;
          ev(w, 'swing');
          const z = land(w, A, D, { dmg:last ? 4.4 : 3.0, stun:24, kb:last ? 2.2 : 1.4, lift:last ? 8.8 : 6.4, big:last, sp:1, hy:-72 });
          if (z) A.did = z;
        }
      }
    } else if (qin) { // W+U Tần Thủy Hoàng: Triệu hồi Binh Mã Dũng hành quân đẩy địch vào Trường Thành + Chém hất tung nối K!
      if (t === 5) { A.vy = -7.6; A.y = -1; A.vx = A.face * 3.4; addQinAura(w, A, 0, 3, 55); }
      if (t > 5) A.vx *= .92;
      if (t === 10) placeTrap(w, A, 'qterra', A.x + A.face * 54, 0);
      if ((t === 8 || t === 15) && dx > -24 && dx < 118 && Math.abs((A.y - 54) - (D.y - 54)) < 80) {
        const last = t === 15;
        ev(w, 'qin_sword', { x:A.x + A.face * 44, y:A.y - 68 });
        const z = land(w, A, D, { dmg:last ? 5.6 : 4.4, stun:24, kb:2.4, lift:last ? 8.8 : 6.2, big:last, sp:1, hy:-72 });
        if (z) A.did = z;
      }
    } else if (km) { // W+U Gia Cát Lượng: Cài Bụi Phục Binh (tung chậm, dame trực tiếp siêu bé 1.5, lưu VĨNH VIỄN trên sân!)
      A.vx *= .76;
      if (t === 18) {
        placeTrap(w, A, 'bush', A.x + A.face * 96, 0);
        if (!A.did && dx > 16 && dx < 134 && D.y > -58) A.did = land(w, A, D, { dmg:1.5, stun:14, kb:1.8, sp:1, hy:-46 });
      }
      if (t === 19) A.vx = -A.face * 2.6;
    } else if (mao) { // W+U Mao Trạch Đông: Bơi Trường Giang (15km/65p) — lướt phao đỏ rẽ sóng áp sát 2 hit hất tung nối K -> Air U! (Thấp máu hơn: lướt nhanh hơn + hút nhẹ Nộ!)
      const low = maoLow(A, D);
      if (t === 4) { A.vx = A.face * (low ? 7.8 : 6.4); ev(w, 'mao_swim_sp', { x:A.x, face:A.face, low, who:idx(w, A) }); }
      if (t >= 4 && t <= 20) {
        A.vx = A.face * (low ? 7.8 : 6.4);
        if (t % 6 === 0) ev(w, 'mao_wave', { x:A.x + A.face * 42 });
      }
      if (t > 20) A.vx *= .84;
      if ((t === 8 || t === 15) && dx > -20 && dx < (low ? 142 : 124) && Math.abs((A.y - 46) - (D.y - 52)) < 82) {
        const last = t === 15;
        const z = land(w, A, D, { dmg:last ? 4.8 : 3.4, stun:24, kb:last ? 2.6 : 1.6, lift:last ? 8.6 : 5.4, big:last, sp:1, hy:-62 });
        if (z) {
          A.did = z;
          if (z === 1 && last && low && D.rage > 0) { const st = Math.min(6, D.rage); D.rage -= st; A.rage = Math.min(100, A.rage + st); }
        }
      }
    } else if (A.c.id === 'kim') { // W+U Kim: Nhìn Chằm Chằm + Flash — CHỈ LÀM CHẬM, KHÔNG CHOÁNG (chặn 1 đòn trước mặt, đỡ được!)
      A.vx *= .78;
      if (t === 1) { A.kimStare = 1; A.ultX = Math.max(60, Math.min(STAGE - 60, D.x)); ev(w, 'kim_stare', { x:A.x, who:idx(w, A) }); }
      if (t === 14 && A.did !== 2) {
        A.kimStare = 0;
        A.ultX = Math.max(60, Math.min(STAGE - 60, D.x));
        ev(w, 'kim_flash', { x:A.ultX, ax:A.x, who:idx(w, A) });
        if (D.hp > 0) {
          const z = land(w, A, D, { dmg:10.5, stun:0, kb:4.2, lift:0, big:0, sp:1, hy:-74 });
          if (z) A.did = z;
          if (z === 1 && D.hp > 0) { D.kmSlow = Math.max(D.kmSlow || 0, 140); A.rage = Math.min(100, A.rage + 6); }
          else if (z === 2) A.rage = Math.min(100, A.rage + 3);
        }
      }
      if (t === 24) A.kimStare = 0;
    } else if (A.c.id === 'brucelee') { // W+U Lý Tiểu Long: Long Thăng Đá — bật cao né đòn thấp, giảm ~30% tốc độ ra đòn so với bản cũ!
      if (t === 1) { A.vy = -12.8; A.y = -1; A.vx = A.face * 4.6; ev(w, 'bl_kick', { x:A.x, y:A.y - 68, up:1 }); }
      if (t >= 3 && t <= 14) for (const p of w.pr) if (p.o === D && !MUA(p) && p.life > 0 && Math.abs(p.x - A.x) < 76 && Math.abs(p.y - (A.y - 54)) < 76) { p.life = 0; ev(w, 'block', { x:p.x, y:p.y }); }
      if ((t === 6 || t === 13) && dx > -24 && dx < 112 && Math.abs((A.y - 54) - (D.y - 54)) < 94) {
        const last = t === 13;
        const z = land(w, A, D, { dmg:last ? 8.2 : 5.8, stun:28, kb:2.2, lift:last ? 10.6 : 6.4, big:last, sp:1, hy:-78 });
        if (z) A.did = z;
      }
      if (A.did && e.g && A.rage >= 5) { shunpo(w, A, true); return; }
      if (A.did && e.k && doJump(w, A, A.inp, true)) return;
    } else if (A.c.id === 'rach') { // W+U Chó Rách: Lăn Ra Ăn Vạ -> chặn đòn làm địch quê độ (+15% Nộ), không ai đánh thì tung Gà Hoảng hất tung!
      A.vx *= .76;
      if (t === 2) { A.rachBeg = 1; ev(w, 'rach_beg', { x:A.x, who:idx(w, A) }); }
      if (t === 18 && A.did !== 2) {
        A.rachBeg = 0;
        ev(w, 'rach_chicken', { x:A.x + A.face * 34, y:-58, face:A.face });
        w.pr.push({ k:'rach_chicken', o:A, x:A.x + A.face * 34, y:-48, vx:A.face * 5.2, vy:-9.2, g:.26, r:22, life:64, m:{ dmg:8.2, stun:26, kb:2.2, lift:9.8, big:1, sp:1 } });
      }
      if (t === 24) A.rachBeg = 0;
    } else if (A.c.id === 'hoailinh') { // W+U Hoài Linh: Sáu Bảnh Đấm Hài — đầu game chậm dễ ngắt, 100% Nhà Thờ Tổ: sóng rộng hất cao nối K!
      const mx = !!A.hlMax;
      if (t === 8) { A.vy = -7.8; A.y = -1; A.vx = A.face * (mx ? 4.4 : 3.2); ev(w, 'hl_fan', { x:A.x, y:A.y - 64, mx }); }
      if (t > 8) A.vx *= .92;
      if ((t === 10 || t === 18) && dx > -24 && dx < (mx ? 152 : 108) && Math.abs((A.y - 52) - (D.y - 52)) < 82) {
        const last = t === 18;
        const z = land(w, A, D, { dmg:last ? (mx ? 6.5 : 4.5) : (mx ? 5 : 3.2), stun:24, kb:2.4, lift:last ? (mx ? 9.6 : 7.0) : 5.4, big:last, sp:1, hy:-70 });
        if (z) A.did = z;
      }
      if (t === 19) addHlBuild(w, A, 5.5);
    } else if (js) { // Chìa Má Bên Kia: khung 3..18 đưa má ra hứng đòn -> sét trời đánh thẳng kẻ ra tay! Không ai đánh thì khung 19 nhảy hất tung nối không chiến!
      if (t === 2) ev(w, 'jesus_cheek', { x:A.x, y:A.y - 96, face:A.face });
      if (A.did === 2) { A.vx *= .8; }
      else {
        if (t === 19) { A.vy = -8.4; A.y = -1; A.vx = A.face * 4.4; ev(w, 'jesus_ascend', { x:A.x, y:A.y }); }
        if (t > 19) A.vx *= .94;
        if ((t === 20 || t === 25) && dx > -24 && dx < 108 && Math.abs((A.y - 54) - (D.y - 54)) < 76) {
          const last = t === 25;
          ev(w, 'swing');
          const z = land(w, A, D, { dmg:last ? 4.8 : 4.2, stun:24, kb:2, lift:last ? 8.8 : 6.4, big:last, sp:1, hy:-72 });
          if (z) A.did = z;
        }
      }
    } else {
      if (t === 5) { A.vy = wk ? -8.8 : hi ? -8.5 : -8.0; A.y = -1; A.vx = A.face * (wk ? 5.4 : 4.4); ev(w, wk ? 'cloud' : 'jump', { x:A.x, y:A.y }); }
      if (t > 5) A.vx *= .94;
      if ((t === 7 || t === 13 || (hi && t === 19)) && dx > -24 && dx < (wk ? 114 : hi ? 106 : 92) && Math.abs((A.y - 54) - (D.y - 54)) < 76) {
        const last = t === (hi ? 19 : 13);
        ev(w, 'swing');
        const z = land(w, A, D, { dmg:last ? (wk ? 4.6 : 4.2) : 3.2, stun:24, kb:last ? 2.2 : 1.4, lift:last ? 8.8 : 6.4, big:last, sp:1, hy:-72 });
        if (z) A.did = z;
      }
    }
    if (A.did && e.g && A.rage >= 15) { shunpo(w, A, true); return; }
    if (A.did && e.k && doJump(w, A, A.inp, true)) return;
    if (A.did && e.x && A.rage >= 100) { fire(w, A, A.inp.u ? 'ultu' : A.inp.d ? 'ultd' : 'ult'); return; }
  } else if (k === 'spd') { // S+U: Vạn Lý Trường Thành (qin) / Rải Bãi Cỏ (khongminh) / Lò Thép (mao) / Phá Giáp Trảm
    const wk = A.c.id === 'wukong', mao = A.c.id === 'mao', js = A.c.id === 'jesus', km = A.c.id === 'khongminh', qin = A.c.id === 'qin';
    if (qin) { // S+U Tần Thủy Hoàng: Dựng Vạn Lý Trường Thành thật trên sàn (chặn địch, cản đạn, vỡ giáp 100%, đặt sau lưng địch gần để ép tường!)
      A.vx *= .76;
      if (t === 6) addQinAura(w, A, 0, 2, 55);
      if (t === 13) {
        const wx = dx > 0 && dx < 140 ? D.x + A.face * 58 : A.x + A.face * 100;
        placeTrap(w, A, 'qwall', wx, 0);
        if (!A.did && dx > 12 && dx < 150 && D.y > -88) {
          A.did = land(w, A, D, { dmg:11, stun:28, kb:4.4, lift:7.4, big:1, sp:1, gb:1, hy:-62 });
        }
      }
      if (A.did === 1) {
        if (e.g && A.rage >= 15) { shunpo(w, A, true); return; }
        if (e.k && A.y === 0 && doJump(w, A, A.inp, true)) return;
        if (e.x && A.rage >= 100) { fire(w, A, A.inp.u ? 'ultu' : A.inp.d ? 'ultd' : 'ult'); return; }
      }
    } else if (km) { // S+U Gia Cát Lượng: Rải Bãi Cỏ Khô & Dầu Lửa (lưu VĨNH VIỄN, làm địch bước lên bị chậm 35%, đụng lửa là cháy lan cả sân!)
      A.vx *= .76;
      if (t === 18) {
        placeTrap(w, A, 'grass', A.x + A.face * 84, 0);
        if (!A.did && dx > 12 && dx < 124 && D.y > -48) {
          A.did = land(w, A, D, { dmg:1, stun:14, kb:1.2, sp:1, hy:-30 });
          if (A.did === 1) D.oil = Math.max(D.oil, 90);
        }
      }
    } else if (mao) { // S+U Mao Trạch Đông: Lò Luyện Thép Sân Sau 1958 — Dựng Lò đất lưu trên sân 6s + nện cục gang vỡ giáp 100%! (Bắn U trúng Lò hoặc địch đánh Lò sẽ NỔ GANG NÓNG + ĐỐT! Ưu đãi thấp máu hơn: bất tử khởi động t=4..12 + Đốt 3.5s!)
      const low = maoLow(A, D);
      A.vx *= .74;
      if (low && t >= 4 && t <= 12) A.inv = Math.max(A.inv, 2);
      if (t === 6) placeTrap(w, A, 'mfurnace', A.x + A.face * 74, low ? 1 : 0);
      if (t === 14) { A.vx = A.face * 4.6; ev(w, 'mao_slag', { x:A.x + A.face * 74, low, who:idx(w, A) }); }
      if (!A.did && t >= 14 && t <= 22 && dx > -16 && dx < (low ? 172 : 148) && D.y > -86) {
        A.did = land(w, A, D, { dmg:9.5, stun:30, kb:3.4, lift:7.8, big:1, sp:1, gb:1, hy:-62 });
        if (A.did === 1 && low && D.hp > 0) D.burn = Math.max(D.burn, 210);
      }
      if (A.did === 1) {
        if (e.g && A.rage >= 15) { shunpo(w, A, true); return; }
        if (e.k && A.y === 0 && doJump(w, A, A.inp, true)) return;
        if (e.x && A.rage >= 100) { fire(w, A, A.inp.u ? 'ultu' : A.inp.d ? 'ultd' : 'ult'); return; }
      }
    } else if (wk) { // S+U Tôn Ngộ Không: TRỘM ĐÀO TIÊN · NÉM HỘT PHÁ GIÁP — Cắn Đào hồi +10/+18 HP, +14/+20% Nộ, +1 tầng Tiên Lực (CD 5s) rồi ném Đào Tiên vỡ giáp 100%!
      A.vx *= .76;
      const eye = A.wkEyeT > 0;
      if (t === 10) {
        if (A.wkPeachCd <= 0) {
          A.wkPeachCd = 360;
          const heal = eye ? 12 : 7, rg = eye ? 15 : 10;
          const gain = Math.min(heal, A.c.hp - A.hp);
          if (gain > 0) A.hp = Math.min(A.c.hp, A.hp + gain);
          A.rage = Math.min(100, A.rage + rg);
          ev(w, 'wukong_peach_eat', { x:A.x, y:A.y - 84, gain:Math.round(gain), rg, eye, who:idx(w, A) });
          addWkQi(w, A, 1);
        } else {
          ev(w, 'wukong_peach_throw', { x:A.x + A.face * 34, y:A.y - 70 });
        }
      }
      if (t === 18) {
        ev(w, 'wukong_peach_throw', { x:A.x + A.face * 44, y:A.y - 68 });
        w.pr.push({ k:'wk_peach', o:A, n:eye ? 1 : 0, x:A.x + A.face * 44, y:-68, vx:A.face * (eye ? 9.6 : 8.2), vy:-1.4, g:.12, r:eye ? 24 : 19, life:96, m:{ dmg:eye ? 10.5 : 8.5, stun:28, kb:3.2, lift:7.4, big:1, sp:1, gb:1 } });
      }
      if (A.did === 1) {
        if (e.g && A.rage >= 15) { shunpo(w, A, true); return; }
        if (e.k && A.y === 0 && doJump(w, A, A.inp, true)) return;
        if (e.x && A.rage >= 100) { fire(w, A, A.inp.u ? 'ultu' : A.inp.d ? 'ultd' : 'ult'); return; }
      }
    } else if (A.c.id === 'kim') { // S+U Kim: Doạ Bấm Nút — ngồi ghế da cạnh nút đỏ tự nạp nộ nhanh! Bị đánh trúng rớt vali dính nhọ nồi!
      A.vx *= .7;
      if (t === 2) ev(w, 'kim_threat', { x:A.x, who:idx(w, A) });
      if (t === 8 && D.hp > 0 && dx > -40 && dx < 260) {
        land(w, A, D, { dmg:5.0, stun:20, kb:7.6, lift:2.6, sp:1, hy:-62 });
      }
      if (t >= 10 && t <= 42 && A.rage < 100) {
        A.rage = Math.min(100, A.rage + .18);
        if (t % 12 === 0) ev(w, 'ki', { x:A.x, y:A.y, who:idx(w, A), id:'kim' });
      }
    } else if (A.c.id === 'brucelee') { // S+U Lý Tiểu Long: Như Nước (Be Water) — lướt xuyên sau lưng địch bất tử 14f, xóa đạn, phá chiêu!
      if (t === 1) {
        A.inv = Math.max(A.inv, 14);
        const dest = Math.max(48, Math.min(STAGE - 48, D.x + (D.x >= A.x ? 78 : -78)));
        ev(w, 'bl_water', { x:A.x, tx:dest, y:A.y - 52, who:idx(w, A) });
        for (const p of w.pr) if (p.o === D && !MUA(p) && p.life > 0 && Math.abs(p.x - A.x) < 160) { p.life = 0; ev(w, 'block', { x:p.x, y:p.y }); }
        A.x = dest; A.vx = 0; A.face = D.x >= A.x ? 1 : -1;
      }
      if (t === 7 && D.hp > 0 && Math.abs(D.x - A.x) < 118 && Math.abs(D.y - A.y) < 88) {
        const interrupting = (D.mv && !isUlt(D.mv)) || D.ch > 0;
        const z = land(w, A, D, { dmg:interrupting ? 12.5 : 5.2, stun:interrupting ? 36 : 22, kb:2.4, lift:interrupting ? 5.8 : 0, big:interrupting ? 1 : 0, sp:1, hy:-62 });
        if (z) { A.did = z; if (interrupting && z === 1) { A.rage = Math.min(100, A.rage + 14); ev(w, 'bl_interrupt', { x:D.x, y:D.y - 84, who:idx(w, A) }); } }
      }
      if (A.did && e.g && A.rage >= 5) { shunpo(w, A, true); return; }
      if (A.did && e.k && doJump(w, A, A.inp, true)) return;
    } else if (A.c.id === 'rach') { // S+U Chó Rách: Hốt Ve Chai Đầu Hẻm — xoay vòng 3 món: 0 Xoong Nồi (Vỡ Giáp) -> 1 Nước Mắm (Xỉn+Chậm) -> 2 Quạt Bàn (Đẩy+Phá đạn)!
      A.vx *= .74;
      if (t === 10) {
        const j = (A.rachJunk || 0) % 3; A.rachJunk = (j + 1) % 3;
        ev(w, 'rach_junk', { x:A.x + A.face * 42, kind:j, face:A.face });
        if (j === 0) {
          w.pr.push({ k:'rach_pot', o:A, x:A.x + A.face * 42, y:-62, vx:A.face * 7.8, vy:-3.2, g:.2, r:22, life:90, m:{ dmg:10.5, stun:28, kb:4.6, lift:5.8, big:1, sp:1, gb:1 } });
        } else if (j === 1) {
          w.pr.push({ k:'rach_sauce', o:A, x:A.x + A.face * 42, y:-62, vx:A.face * 8.4, vy:-1.8, g:.14, r:20, life:90, m:{ dmg:7.8, stun:24, kb:2.6, big:1, sp:1 } });
        } else {
          for (const p of w.pr) if (p.o === D && !MUA(p) && p.life > 0 && (p.x - A.x) * A.face > -20 && (p.x - A.x) * A.face < 220) { p.life = 0; ev(w, 'block', { x:p.x, y:p.y }); }
          w.pr.push({ k:'rach_fan', o:A, x:A.x + A.face * 42, y:-58, vx:A.face * 9.8, vy:0, g:0, r:26, life:68, m:{ dmg:7.2, stun:24, kb:11.0, lift:3.2, big:1, sp:1 } });
        }
      }
    } else if (A.c.id === 'hoailinh') { // S+U Hoài Linh: Góp Gạch Xây Tổ — chậm & dễ ngắt đầu game (+5% xây!); 100%: phá giáp 100% + hồi +12 HP!
      A.vx *= .72;
      const mx = !!A.hlMax;
      if (t === 5) ev(w, 'hl_brick_wind', { x:A.x, who:idx(w, A) });
      if (t === (mx ? 13 : 18)) {
        addHlBuild(w, A, 8);
        if (mx) { const gain = Math.min(12, A.c.hp - A.hp); if (gain > 0) A.hp = Math.min(A.c.hp, A.hp + gain); }
        ev(w, 'hl_brick_slam', { x:A.x + A.face * 58, mx, who:idx(w, A) });
        if (!A.did && dx > -10 && dx < (mx ? 148 : 118) && D.y > -80) {
          A.did = land(w, A, D, { dmg:mx ? 9 : 6.5, stun:26, kb:3.4, lift:mx ? 7.6 : 4.8, big:1, sp:1, gb:mx ? 1 : 0, hy:-54 });
        }
      }
    } else if (js) { // Đi Bộ Trên Mặt Nước: lướt sóng ung dung trượt tới trước, đá làn sóng xanh vỡ giáp 100% + hất tung!
      if (t === 4) ev(w, 'jesus_water', { x:A.x, face:A.face });
      if (t >= 6 && t <= 18) A.vx = A.face * 6.4; else A.vx *= .76;
      if (t === 11) ev(w, 'jesus_slam', { x:A.x + A.face * 58 });
      if (!A.did && t >= 11 && t <= 19 && dx > -16 && dx < 146 && D.y > -78) {
        A.did = land(w, A, D, { dmg:10, stun:28, kb:2.8, lift:7.4, big:1, sp:1, gb:1, hy:-62 });
      }
      if (A.did === 1) {
        if (e.g && A.rage >= 15) { shunpo(w, A, true); return; }
        if (e.k && A.y === 0 && doJump(w, A, A.inp, true)) return;
        if (e.x && A.rage >= 100) { fire(w, A, A.inp.u ? 'ultu' : A.inp.d ? 'ultd' : 'ult'); return; }
      }
    } else {
      A.vx *= .76; if (t === 3) ev(w, 'charge_s', { x:A.x, y:A.y - 60 });
      if (t === 11) { A.vx = A.face * (wk ? 5.2 : 4.2); ev(w, wk ? 'wukong_slam' : js ? 'jesus_slam' : 'swing', { x:A.x + A.face * 54 }); }
      if (!A.did && t >= 12 && t <= 18 && dx > -16 && dx < (wk ? 152 : js ? 142 : 110) && D.y > -78) {
        A.did = land(w, A, D, { dmg:wk ? 10.5 : js ? 10 : 9, stun:28, kb:2.6, lift:7.4, big:1, sp:1, gb:1, hy:-62 });
      }
      if (A.did === 1) {
        if (e.g && A.rage >= 15) { shunpo(w, A, true); return; }
        if (e.k && A.y === 0 && doJump(w, A, A.inp, true)) return;
        if (e.x && A.rage >= 100) { fire(w, A, A.inp.u ? 'ultu' : A.inp.d ? 'ultd' : 'ult'); return; }
      }
    }
  } else if (k === 'spa') { // Air U: Không Trung Kỹ
    const wk = A.c.id === 'wukong', mao = A.c.id === 'mao', js = A.c.id === 'jesus', km = A.c.id === 'khongminh', qin = A.c.id === 'qin';
    if (qin) { // Air U Tần Thủy Hoàng: Uống Tiên Đan Thủy Ngân — tự mất 2 HP (0 HP từ tầng 3!) đổi +12 Nộ (CD 5s), +25% tốc độ 4s & vẩy thủy ngân!
      if (t <= 16) { A.vy = Math.min(A.vy, .2); A.vx *= .82; }
      if (t === 9) {
        const cost = (A.qinAura || 0) >= 3 ? 0 : 2;
        if (cost > 0) A.hp = Math.max(1, A.hp - cost);
        if (!A.qinElixirCd) { A.rage = Math.min(100, A.rage + 12); A.qinElixirCd = 300; }
        A.qinSpdT = 240;
        addQinAura(w, A, 0, 4, 55);
        ev(w, 'qin_elixir', { x:A.x, y:A.y - 68, cost, who:idx(w, A) });
        w.pr.push({ k:'qmerc', o:A, slow:(A.qinAura || 0) >= 3 ? 1 : 0, x:A.x + A.face * 30, y:A.y - 44, vx:A.face * 7.6, vy:5.8, g:.12, r:26, life:52, m:{ dmg:9, stun:26, kb:3.0, slam:1, lift:6.0, big:1, sp:1 } });
      }
    } else if (km) { // Air U Gia Cát Lượng: Treo Đèn Trời Khổng Minh lưu VĨNH VIỄN trên không! Gió Đông (U) thổi rơi châm lửa Cỏ & Phục Binh!
      if (t <= 16) { A.vy = Math.min(A.vy, .2); A.vx *= .82; }
      if (t === 14) {
        const ly = Math.max(-155, Math.min(-78, A.y - 36));
        placeTrap(w, A, 'lantern', A.x + A.face * 56, ly);
        if (!A.did && dx > 0 && dx < 106 && Math.abs(D.y - A.y) < 62) A.did = land(w, A, D, { dmg:2, stun:16, kb:1.6, sp:1, hy:-46 });
      }
    } else if (mao) { // Air U Mao Trạch Đông: Phóng Vệ Tinh Sản Lượng (+999,999% KPI!) — Ưu đãi thấp máu hơn: Khai khống sản lượng bắn 2 tên lửa bông lúa song song!
      const low = maoLow(A, D);
      if (t <= 12) { A.vy = Math.min(A.vy, .22); A.vx *= .82; }
      if (t === 7) {
        w.pr.push({ k:'kpi_roi', o:A, n:0, x:A.x + A.face * 32, y:A.y - 44, vx:A.face * 7.6, vy:7.6, g:.12, r:23, life:48, m:{ dmg:8.2, stun:26, kb:2.8, slam:1, lift:6.6, big:1, sp:1 } });
        ev(w, 'mao_kpi', { x:A.x + A.face * 32, y:A.y - 44, low, who:idx(w, A) });
      }
      if (low && t === 11) {
        w.pr.push({ k:'kpi_roi', o:A, n:1, x:A.x + A.face * 48, y:A.y - 52, vx:A.face * 9.0, vy:7.2, g:.12, r:23, life:48, m:{ dmg:6.5, stun:26, kb:3.2, slam:1, lift:7.0, big:1, sp:1 } });
      }
    } else if (A.c.id === 'kim') { // Air U Kim: Đeo Ống Nhòm Ngắm Bắn Thử — radar khóa thẳng D.x, mỗi quả thứ 3 XỊT cắm đất (+12 nộ cay cú)!
      if (t <= 22) { A.vy = Math.min(A.vy, .15); A.vx *= .82; }
      if (t === 4) { A.ultX = Math.max(54, Math.min(STAGE - 54, D.x)); ev(w, 'kim_scope', { x:A.x, tx:A.ultX, who:idx(w, A) }); }
      if (t === 13) {
        const dud = ((A.kimShot || 0) % 3) === 2;
        A.kimShot = (A.kimShot || 0) + 1;
        const tx = Math.max(54, Math.min(STAGE - 54, D.x));
        A.ultX = tx;
        if (dud) {
          A.rage = Math.min(100, A.rage + 7);
          ev(w, 'kim_dud', { x:tx, who:idx(w, A) });
          w.pr.push({ k:'kim_dud', o:A, x:tx, y:-260, vx:0, vy:11.5, g:.16, r:26, life:46, m:{ dmg:5.5, stun:0, kb:5.5, lift:0, big:0, sp:1 } });
        } else {
          A.rage = Math.min(100, A.rage + 4);
          ev(w, 'kim_air_rocket', { x:tx, who:idx(w, A) });
          w.pr.push({ k:'kim_rocket', o:A, x:tx, y:-280, vx:0, vy:13.5, g:.12, r:28, life:44, m:{ dmg:11.5, stun:0, kb:7.5, lift:0, big:0, sp:1 } });
        }
      }
    } else if (A.c.id === 'brucelee') { // Air U Lý Tiểu Long: Cước Xoáy Vượt Đầu — lướt ngang cross-up thoát góc, phá đạn, 3 hit!
      if (t === 1) { A.vy = Math.min(A.vy, -1.6); A.vx = A.face * 10.6; A.inv = Math.max(A.inv, 8); ev(w, 'bl_spin', { x:A.x, y:A.y - 46, face:A.face }); }
      if (t <= 18) A.vy = Math.min(A.vy, .35);
      for (const p of w.pr) if (p.o === D && !MUA(p) && p.life > 0 && Math.abs(p.x - A.x) < 78 && Math.abs(p.y - (A.y - 46)) < 72) { p.life = 0; ev(w, 'block', { x:p.x, y:p.y }); }
      if ((t === 5 || t === 10 || t === 15) && D.hp > 0 && Math.abs(D.x - A.x) < 98 && Math.abs((A.y - 46) - (D.y - 52)) < 78) {
        const last = t === 15;
        const z = land(w, A, D, { dmg:last ? 5.8 : 4.0, stun:24, kb:last ? 3.4 : 1.4, lift:last ? 5.2 : 4.2, big:last, sp:1, air:1, hy:-50 });
        if (z) A.did = z;
      }
      if (A.did && e.g && A.rage >= 5) { shunpo(w, A, true); return; }
      if (A.did && e.k && doJump(w, A, A.inp, true)) return;
    } else if (A.c.id === 'rach') { // Air U Chó Rách: Phi Thân Giành Thùng Mì — thả thùng mì đập nảy đất (Ground Bounce) rồi bật lùi!
      if (t === 6) {
        A.vx = -A.face * 4.4; A.vy = -4.2;
        ev(w, 'rach_noodle', { x:A.x + A.face * 24, y:A.y - 34 });
        w.pr.push({ k:'rach_noodle', o:A, x:A.x + A.face * 24, y:A.y - 34, vx:A.face * 7.2, vy:6.2, g:.16, r:22, life:64, m:{ dmg:9.0, stun:26, kb:2.4, slam:1, lift:6.2, big:1, sp:1 } });
      }
    } else if (A.c.id === 'hoailinh') { // Air U Hoài Linh: Quăng Bao Bỏ Chạy — ném bao tải tiền xuống nảy đất & bật lùi né đòn (100%: thả 3 bao!)
      const mx = !!A.hlMax;
      if (t === 7) {
        A.vx = -A.face * 5.6; A.vy = -4.2;
        ev(w, 'hl_run', { x:A.x, y:A.y - 54, who:idx(w, A) });
        w.pr.push({ k:'hl_sack', o:A, n:0, x:A.x + A.face * 24, y:A.y - 38, vx:A.face * 5.6, vy:5.8, g:.16, r:21, life:52, m:{ dmg:mx ? 4.0 : 4.0, stun:24, kb:2.6, slam:1, lift:5.8, big:1, sp:1 } });
        addHlBuild(w, A, 5.5);
      }
      if (mx && (t === 11 || t === 15)) {
        const n = t === 11 ? 1 : 2;
        w.pr.push({ k:'hl_sack', o:A, n, x:A.x + A.face * (28 + n * 10), y:A.y - 42, vx:A.face * (6.8 + n * 1.1), vy:6.2, g:.16, r:21, life:52, m:{ dmg:3.5, stun:24, kb:2.6, slam:1, lift:5.8, big:1, sp:1 } });
      }
    } else if (js) { // Hóa 5 Bánh Mì 2 Con Cá (Mưa Buffet): thả 4 bánh mì & cá nướng chéo xuống mặt đất, miếng cuối nảy đất!
      if (t <= 16) { A.vy = Math.min(A.vy, .2); A.vx *= .82; }
      if (t === 6) ev(w, 'jesus_buffet', { x:A.x, y:A.y - 84 });
      if (t === 6 || t === 9 || t === 12 || t === 15) {
        const n = (t - 6) / 3, last = n === 3;
        w.pr.push({ k:n % 2 ? 'canuong' : 'banhmi', o:A, n, x:A.x + A.face * (22 + n * 10), y:A.y - 48, vx:A.face * (5.2 + n * 1.1), vy:6.4 + n * .6, g:.12, r:17, life:48, m:{ dmg:last ? 3.5 : 2.3, stun:24, kb:2.4, slam:last ? 1 : 0, lift:5.4, big:last ? 1 : 0, sp:1 } });
      }
    } else if (wk) { // Air U Tôn Ngộ Không: 72 BIẾN · MIẾU THỔ ĐỊA CẮM CỘT CỜ (ĐUÔI KHỈ!) — Rơi sầm đập nảy sàn (Phá Tượng Đá x1.5) -> NGỒI GIẢ VỜ LÀM MIẾU BẪY THỜ CÚNG dụ địch đánh vào để phản đòn bật mái ngói hất tung cực hài!
      if (t === 1) A.wkShrine = 1;
      if (t === 2) ev(w, 'wukong_shrine_cast', { x:A.x, y:A.y - 54, who:idx(w, A) });
      if (A.wkShrine === 1) { // Pha 1: Biến miếu lao sầm từ trên trời xuống!
        if (t <= 7) { A.vy = 0; A.vx *= .6; }
        else {
          A.vx = A.face * 3.8; A.vy = 12.2;
          if (!A.did && Math.abs(D.x - A.x) < 96 && Math.abs((A.y - 36) - (D.y - 52)) < 78) {
            const wasFrz = D.wkFreeze > 0;
            if (wasFrz) D.wkFreeze = 0;
            A.did = land(w, A, D, { dmg:wasFrz ? 13.5 : 9.2, stun:30, kb:2.6, slam:1, lift:7.4, big:1, sp:1, hy:-46 });
            if (A.did === 1) {
              ev(w, wasFrz ? 'wukong_shatter' : 'wukong_shrine_slam', { x:A.x, y:A.y, who:idx(w, A) });
              addWkQi(w, A, 1);
              A.vy = -5.4; A.vx = -A.face * 2.0;
            }
          }
          if (A.y >= 0) {
            A.y = 0; A.vy = 0; A.vx = 0; A.wkShrine = 2; A.t = 30;
            ev(w, 'wukong_shrine_slam', { x:A.x, y:0, who:idx(w, A) });
            ev(w, 'wukong_shrine_sit', { x:A.x, who:idx(w, A) });
            if (!A.did && Math.abs(D.x - A.x) < 122 && D.y > -74) {
              const wasFrz = D.wkFreeze > 0;
              if (wasFrz) D.wkFreeze = 0;
              A.did = land(w, A, D, { dmg:wasFrz ? 13.5 : 8.8, stun:28, kb:3.2, slam:1, lift:7.4, big:1, sp:1, hy:-34 });
              if (A.did === 1) addWkQi(w, A, 1);
            }
          }
        }
      } else if (A.wkShrine === 2) { // Pha 2: Ngồi lỳ giả làm Miếu Thổ Địa (đuôi khỉ làm cột cờ vẫy sau lưng) dụ địch gõ cửa -> bị đánh trúng sẽ phản công nổ mái ngói! Hoặc chủ động bấm J/U/K nhảy xổ ra sớm!
        A.y = 0; A.vy = 0; A.vx = 0;
        const popNow = t >= 64 || (t >= 35 && (e.p || e.s || e.k));
        if (popNow) {
          A.wkShrine = 3; A.t = 65; A.y = -1; A.vy = -7.2; A.vx = A.face * 2.6;
          ev(w, 'wukong_shrine_pop', { x:A.x, who:idx(w, A) });
          if (Math.abs(D.x - A.x) < 104 && Math.abs(D.y) < 88) {
            const z = land(w, A, D, { dmg:6.5, stun:26, kb:2.6, lift:7.4, big:1, sp:1, hy:-48 });
            if (z === 1) A.did = 1;
          }
        }
      } else { // Pha 3: Vừa nhảy bật tung khỏi miếu -> cho nối K nhảy đôi / L tốc biến mượt!
        A.vx *= .92;
        if (A.did && e.k && doJump(w, A, A.inp, true)) return;
      }
      if (A.did && A.wkShrine === 1 && e.k && doJump(w, A, A.inp, true)) return;
    } else {
      if (t === 6) { A.vx = A.face * 7.2; A.vy = 6.8; ev(w, 'swing'); }
      if (!A.did && t >= 6 && t <= 20 && dx > -16 && dx < 96 && Math.abs((A.y - 44) - (D.y - 54)) < 68) {
        A.did = land(w, A, D, { dmg:8, stun:24, kb:3.2, slam:1, lift:5.5, big:1, sp:1, hy:-46 });
      }
    }
    if (A.did && e.g && A.rage >= 15) { shunpo(w, A, true); return; }
  } else if (k === 'sp') {
    A.vx *= .7;
    if (A.c.id === 'khongminh') { // U Gia Cát Lượng: Quạt Gió Đông Sóng Âm (đẩy lùi x2!) + thổi kích nổ đồ -> nhân dame toàn bộ nổ x1..x5 theo số đồ & lan lửa khắp cả bản đồ!
      if (t === 1) A.pullWind = (A.face > 0 ? A.inp.l : A.inp.r) ? 1 : 0;
      if (t === 16) {
        ev(w, 'km_wind', { x:A.x + A.face * 42, face:A.face, pull:A.pullWind, sonic:1, who:idx(w, A) });
        // Thổi ngược đạn thường của đối thủ!
        for (const p of w.pr) if (p.o === D && !MUA(p) && !p.did && (p.x - A.x) * A.face > -20 && (p.x - A.x) * A.face < 280) {
          p.o = A; p.d = A.face; p.smul = 1; p.vx = A.face * Math.max(8.5, Math.abs(p.vx)); p.life = Math.max(p.life, 90);
          ev(w, 'parry', { x:p.x, y:p.y, who:idx(w, A) });
        }
        // Đếm toàn bộ đồ trận địa của Khổng Minh trên sân để tính hệ số nổ x1 -> x5!
        const allKmTraps = w.traps.filter(tr => tr.alive && tr.o === A && (tr.k === 'grass' || tr.k === 'bush' || tr.k === 'lantern'));
        const mul = Math.min(5, Math.max(1, allKmTraps.length));
        for (const tr of allKmTraps) {
          if (!tr.alive) continue;
          const rel = (tr.x - A.x) * A.face;
          if (!A.pullWind) {
            if (tr.k === 'lantern' && rel > -70 && rel < 460) { tr.vx = A.face * 8.2; tr.vy = 3.8; tr.g = .18; tr.blown = 1; tr.windMul = mul; }
            else if ((tr.k === 'grass' || tr.k === 'bush') && rel > -70 && rel < 460) { detonateTrap(w, tr, A, D, true, mul); }
          } else {
            if (tr.k === 'lantern' && rel > 10 && rel < 420) { tr.vx = -A.face * 5.6; tr.vy = 3.2; tr.g = .15; tr.blown = 1; tr.windMul = mul; }
            else if ((tr.k === 'grass' || tr.k === 'bush') && rel > 10 && rel < 420) { detonateTrap(w, tr, A, D, true, mul); }
          }
        }
        // Sóng âm Gió Đông đẩy lùi x2 (kb: 23!) hoặc giữ lùi + U để Hút Ngược cực mạnh vào bãi bẫy!
        if (!A.did && dx > -16 && dx < 330) {
          if (A.pullWind) {
            A.did = land(w, A, D, { dmg:2, stun:22, kb:0, sp:1, hy:-68 });
            if (A.did === 1) D.vx = -A.face * 15.5;
          } else {
            A.did = land(w, A, D, { dmg:2.5, stun:24, kb:23, lift:3.6, sp:1, hy:-68 });
          }
        }
      }
    }
    else if (A.c.id === 'qin') { // U Tần Thủy Hoàng: Tần Kiếm Trảm + Phóng Kiếm Đồng (khi có Thực Thể tầng 1+ bắn thêm Vệ Kiếm!)
      if (t === 5) addQinAura(w, A, 0, 1, 50);
      if (t === 11) {
        ev(w, 'qin_sword', { x:A.x + A.face * 48, y:-72 });
        w.pr.push({ k:'qsword', o:A, x:A.x + A.face * 48, y:-72, vx:A.face * 9.8, vy:0, g:0, r:20, life:96, m:{ dmg:9.5, stun:24, kb:4.6, lift:3.5, big:1, sp:1 } });
        if ((A.qinAura || 0) >= 1) {
          w.pr.push({ k:'qsword', o:A, n:1, x:A.x - A.face * 18, y:-112, vx:A.face * 9.8, vy:1.0, g:.035, r:17, life:88, m:{ dmg:5, stun:22, kb:2.6, lift:2.4, sp:1 } });
        }
      }
      if (!A.did && t >= 10 && t <= 16 && dx > -16 && dx < 118 && D.y > -88) {
        A.did = land(w, A, D, { dmg:6.5, stun:24, kb:3.8, lift:3.2, sp:1, hy:-68 });
      }
    }
    else if (A.c.id === 'kim') { // U Kim: Dân Khóc Vỗ Tay — sóng nước mắt phía trước đẩy lùi nhẹ, KHÔNG choáng, dame nhẹ (chủ yếu câu giờ + nạp nộ, đỡ được!)
      if (t === 1) { A.ultX = Math.max(60, Math.min(STAGE - 60, A.x + A.face * 135)); ev(w, 'kim_crowd', { x:A.ultX, ax:A.x, who:idx(w, A) }); }
      if (t === 12 && D.hp > 0 && dx > -24 && dx < 280) {
        const z = land(w, A, D, { dmg:5.8, stun:0, kb:4.5, lift:0, big:0, sp:1, hy:-64 });
        if (z) { A.did = z; D.x = Math.max(44, Math.min(STAGE - 44, D.x + A.face * (z === 1 ? 56 : 32))); }
        if (z === 1 && D.hp > 0) { D.kmSlow = Math.max(D.kmSlow || 0, 120); A.rage = Math.min(100, A.rage + 6); ev(w, 'kim_clap_hit', { x:D.x, y:D.y - 84, who:idx(w, D) }); }
        else if (z === 2) A.rage = Math.min(100, A.rage + 3);
      }
    }
    else if (A.c.id === 'brucelee') { // U Lý Tiểu Long: Côn Nhị Khúc Phá Chiêu — 4 hit phá đạn thường, ngắt chiêu, cancel L/K!
      if (t === 1) { A.vx = A.face * 4.5; ev(w, 'bl_nunchaku', { x:A.x + A.face * 40, y:A.y - 68, face:A.face }); }
      if (t >= 3 && t <= 22) for (const p of w.pr) if (p.o === D && !MUA(p) && p.life > 0 && (p.x - A.x) * A.face > -24 && (p.x - A.x) * A.face < 126 && Math.abs(p.y - (A.y - 62)) < 74) { p.life = 0; ev(w, 'block', { x:p.x, y:p.y }); }
      if ((t === 5 || t === 10 || t === 15 || t === 20) && dx > -18 && dx < 118 && Math.abs((A.y - 64) - (D.y - 54)) < 78) {
        const last = t === 20;
        const z = land(w, A, D, { dmg:last ? 6.8 : 3.4, stun:24, kb:last ? 4.2 : 1.0, lift:last ? 4.4 : 0, big:last, sp:1, hy:-68 });
        if (z) A.did = z;
      }
      if (A.did && e.g && A.rage >= 5) { shunpo(w, A, true); return; }
      if (A.did && e.k && doJump(w, A, A.inp, true)) return;
    }
    else if (A.c.id === 'hoailinh') { // U Hoài Linh: NGÂM 14 TỶ — bấm 1 ôm túi (+% xây, bị đánh = VỠ TÚI "BỊ PHÁT HIỆN!"); bấm 2 quẳng ra! 100%: ném thẳng Vali 14 Tỷ to xuyên sân!
      if (t === 1) A.hlSpMode = A.hlMax ? 2 : A.hlBag ? 1 : 0;
      if (A.hlSpMode === 2) {
        if (t === 10) {
          ev(w, 'hl_vali', { x:A.x + A.face * 48, y:-70, who:idx(w, A) });
          w.pr.push({ k:'hl_vali', o:A, x:A.x + A.face * 48, y:-70, vx:A.face * 10.6, vy:0, g:0, r:26, life:96, m:{ dmg:9.5, stun:28, kb:5.2, lift:4.6, big:1, sp:1, gb:1 } });
        }
      } else if (A.hlSpMode === 0) {
        if (t === 8) {
          A.hlBag = 1; A.hlBagT = 240;
          ev(w, 'hl_hold14', { x:A.x, y:-72, who:idx(w, A) });
        }
      } else {
        if (t === 10) {
          A.hlBag = 0; A.hlBagT = 0;
          addHlBuild(w, A, 4);
          ev(w, 'hl_toss14', { x:A.x + A.face * 42, y:-68, who:idx(w, A) });
          w.pr.push({ k:'hl_sack', o:A, n:0, x:A.x + A.face * 42, y:-68, vx:A.face * 6.8, vy:-1.4, g:.12, r:20, life:80, m:{ dmg:5.5, stun:22, kb:3.2, lift:2.8, sp:1 } });
        }
      }
    }
    else if (A.c.id === 'jesus') { // Biến Nước Thành Rượu Vang: ném ly nước lọc -> bay giữa đường hóa chai rượu vang đỏ, trúng địch làm XỈN (đảo phím trái/phải 2.5s)!
      if (t === 11) { w.pr.push({ k:'nuocruou', o:A, n:0, x:A.x + A.face * 46, y:-74, vx:A.face * 7.2, vy:-1.2, g:.05, r:18, life:115, m:{ dmg:8, stun:24, kb:3.2, lift:3.5, big:1, sp:1 } }); ev(w, 'jesus_sp', { x:A.x + A.face * 46 }); }
    }
    else if (A.c.id === 'mao') { // U Mao Trạch Đông: Nồi Cơm Chung ("CỦA CHUNG HẾT!") — Ném bát cơm sắt tráng men hút Nộ (bắn trúng Lò Thép sẽ kích nổ gang nóng!). Ưu đãi thấp máu hơn: ném 2 bát liên hoàn + hút 18% Nộ + hồi +10 HP!
      const low = maoLow(A, D);
      if (t === 11) {
        w.pr.push({ k:'batcom', o:A, n:0, low:low ? 1 : 0, x:A.x + A.face * 48, y:-72, vx:A.face * (low ? 8.8 : 7.8), vy:0, g:0, r:20, life:115, m:{ dmg:7.6, stun:24, kb:3.4, lift:4.2, big:1, sp:1 } });
        ev(w, 'mao_sp', { x:A.x + A.face * 48, low, who:idx(w, A) });
      }
      if (low && t === 17) {
        w.pr.push({ k:'batcom', o:A, n:1, low:1, x:A.x + A.face * 48, y:-60, vx:A.face * 9.4, vy:-.4, g:0, r:20, life:115, m:{ dmg:5.6, stun:24, kb:3.8, lift:4.6, big:1, sp:1 } });
      }
    }
    else if (A.c.id === 'wukong') { // U Tôn Ngộ Không: Như Ý Phóng Gậy VUNG ĐẬP KHỔNG LỒ TOÀN MÀN HÌNH (phá sạch đạn; đập trúng địch đang ĐỊNH THÂN -> PHÁ ĐỊNH CHÍ MẠNG x1.5 +1 Tiên Lực! Tầng 2+ gọi Phân Thân; MAX Hỏa Nhãn bắn thêm 2 tia lửa mắt vàng!)
      const eye = A.wkEyeT > 0, reach = gayL(t) + (eye ? 110 : 40);
      if (t === 8) ev(w, 'wukong_sp', { x:A.x + A.face * 40, eye, face:A.face, who:idx(w, A) });
      if (t === 12) ev(w, 'wukong_sp_slam', { x:A.x + A.face * 180, x0:A.x, face:A.face, L:reach, eye, who:idx(w, A) });
      if (eye && t === 11) {
        w.pr.push({ k:'wk_eye', o:A, x:A.x + A.face * 38, y:-84, vx:A.face * 12.5, vy:0, g:0, r:16, life:62, m:{ dmg:4.5, stun:22, kb:3.2, lift:2.4, sp:1 } });
        w.pr.push({ k:'wk_eye', o:A, x:A.x + A.face * 38, y:-62, vx:A.face * 11.5, vy:0, g:0, r:14, life:62, m:{ dmg:3.5, stun:20, kb:2.6, sp:1 } });
      }
      if ((A.wkQi || 0) >= 2 && t === 13 && dx > -10 && dx < 460) {
        ev(w, 'wukong_clone', { x:D.x, y:D.y, dir:A.face, who:idx(w, A) });
      }
      if (t >= 8 && t <= 22) for (const p of w.pr) if (p.o === D && !MUA(p) && p.life > 0 && (p.x - A.x) * A.face > -10 && (p.x - A.x) * A.face < reach + 16) { p.life = 0; ev(w, 'block', { x:p.x, y:p.y }); }
      if (!A.did && t >= 10 && t <= 20 && dx > -14 && dx < reach && -68 > D.y - bodyH(D) - 46 && -68 < D.y + 28) {
        const wasFrz = D.wkFreeze > 0;
        if (wasFrz) D.wkFreeze = 0;
        A.did = land(w, A, D, { dmg:wasFrz ? 20.25 : (eye ? 15.75 : 13.5), stun:0, kb:0, noStun:1, big:1, sp:1, hy:-68 });
        if (wasFrz && A.did === 1) {
          ev(w, 'wukong_shatter', { x:D.x, y:D.y - 68, who:idx(w, A) });
          addWkQi(w, A, 1);
        }
      }
    }
    else if (A.c.id === 'meo') { if (t === 2) ev(w, 'taunt'); }
    else if (A.c.id === 'cam') { // cúi né (không trúng đòn), rồi lao vào móc
      A.duck = t < 10; if (t >= 2 && t <= 15) A.inv = Math.max(A.inv, 2); if (t === 9) ev(w, 'dash', { x:A.x });
      if (t >= 9 && t <= 17 && !A.did) A.vx = A.face * 7.5;
      if (!A.did && t >= 11 && t <= 18 && dx > -14 && dx < 84 && D.y > -70) A.did = land(w, A, D, { dmg:9, stun:24, kb:6, lift:5, big:1, sp:1, hy:-62 });
    }
    else if (A.c.id === 'ly') { // xua tay: dội ngược gạch và tim, đẩy lùi người đứng gần
      if (t === 9) ev(w, 'palm', { x:A.x + A.face * 58, y:-72 });
      if (t >= 5 && t <= 22) for (const p of w.pr) if (p.o === D && !MUA(p) && !p.did && (p.x - A.x) * A.face > -20 && (p.x - A.x) * A.face < 92) { p.o = A; p.d = A.face; p.n = 0; p.smul = 1; p.vx = A.face * 8; p.y = -76; p.vy = p.g ? -1.6 : 0; p.life = 120; ev(w, 'parry', { x:p.x, y:p.y, who:idx(w, A) }); }
      if (!A.did && t >= 9 && t <= 14 && dx > -14 && dx < 100 && -74 > D.y - bodyH(D) - 10 && -74 < D.y + 14) A.did = land(w, A, D, { dmg:8, stun:24, kb:11, big:1, sp:1, hy:-74 });
    }
    else if (A.c.id === 'u') { if (t === 14) { w.pr.push({ k:'banh', o:A, x:A.x + A.face * 44, y:-58, vx:A.face * 5, vy:-3, g:.3, r:14, life:130, m:{ dmg:8, stun:24, kb:4, big:1, sp:1 } }); ev(w, 'throw'); } } // bánh cá nảy trên sàn
    else if (A.c.id === 'rach') { // U Chó Rách: Đôi Dép Tổ Ong Boomerang — vòng về kéo địch lại gần! Dưới 50% máu ném ĐỦ 1 ĐÔI (2 chiếc)!
      if (t === 10 || (ngheo(A) && t === 16)) {
        const yOff = t === 16 ? -84 : -64;
        w.pr.push({ k:'dep', o:A, d:A.face, n:0, x:A.x + A.face * 46, y:yOff, vx:A.face * 9.0, vy:0, g:0, r:16, life:140, m:{ dmg:6.5, stun:24, kb:2.6, big:1, sp:1 } });
        ev(w, 'throw');
      }
    }
    else if (A.c.id === 'que') { if (t === 14) { w.pr.push({ k:'lol', o:A, n:0, x:A.x + A.face * 48, y:-84, vx:A.face * 5.6, vy:0, g:0, r:11, life:100, m:{ dmg:8, stun:24, kb:4, big:1, sp:1 } }); ev(w, 'haha', { n:3 }); } } // chữ LOL lượn sóng, càng bay xa càng to
    else if (A.c.id === 'ech') { // lấn tới đấm liền năm cú, cú cuối đẩy lùi
      if (t >= 4 && t <= 10) A.inv = Math.max(A.inv, 2); if (t >= 7 && t <= 27) A.vx = A.face * (dx > 60 ? 3.6 : 0);
      if (t >= 12 && t <= 28 && (t - 12) % 4 === 0) { const last = t === 28; ev(w, 'swing'); if (dx > -14 && dx < 100 && D.y > -70) A.did = land(w, A, D, { dmg:last ? 5 : 2.6, stun:24, kb:last ? 8 : .6, lift:last ? 4 : 0, big:last, sp:1, hy:-74 }) || A.did; }
    }
    else if (A.c.id === 'tu') { if (t === 14) { w.pr.push({ k:'thung', o:A, x:A.x + A.face * 44, y:-80, vx:A.face * 7, vy:-3.5, g:.25, r:19, life:90, m:{ dmg:7.5, stun:38, kb:2, big:1, sp:1 } }); ev(w, 'throw'); } } // quăng thùng giấy: trúng thì úp lên đầu, choáng lâu hơn bình thường
    else if (A.c.id === 'ngua') { // hất tóc: mái dài quất ra trước mặt, đẩy lùi đối thủ và quét rớt vật đang bay tới
      if (t === 9) ev(w, 'toc', { x:A.x + A.face * 60, y:-90 });
      if (t >= 8 && t <= 20) for (const p of w.pr) if (p.o === D && !MUA(p) && p.life > 0 && (p.x - A.x) * A.face > -20 && (p.x - A.x) * A.face < 122) { p.life = 0; ev(w, 'block', { x:p.x, y:p.y }); }
      if (!A.did && t >= 10 && t <= 15 && dx > -14 && dx < 126 && D.y > -80) A.did = land(w, A, D, { dmg:8.5, stun:25, kb:11, lift:3, big:1, sp:1, hy:-80 });
    }
    else if (A.c.id === 'ham') { // phồng má rồi phun năm hạt hướng dương liên thanh, hạt nào cũng gạt hoặc đỡ được
      if (t === 4) ev(w, 'phong'); if (t >= 13 && t <= 29 && (t - 13) % 4 === 0) { const n = (t - 13) / 4, last = n === 4; w.pr.push({ k:'hat', o:A, n, x:A.x + A.face * 40, y:-66 + (n % 2 ? 7 : -5), vx:A.face * 8.5, vy:0, g:0, r:last ? 13 : 9, life:44, m:{ dmg:last ? 3 : 2, stun:22, kb:last ? 5 : 1.2, big:last, sp:1 } }); A.vx = -A.face * 1.2; ev(w, 'hat'); }
    }
    else if (A.c.id === 'chill') { // kệ: lững thững đi tới, đòn xuyên qua người, tới nơi hích vai
      if (t === 3) ev(w, 'ke', { x:A.x }); if (t >= 3 && t <= 20) A.inv = Math.max(A.inv, 2); if (t >= 3 && t <= 24 && !A.did) A.vx = A.face * (dx > 58 ? 5 : 0);
      if (!A.did && t >= 14 && t <= 25 && dx > -14 && dx < 80 && D.y > -70) A.did = land(w, A, D, { dmg:8, stun:24, kb:8, lift:4, big:1, sp:1, hy:-70 });
    }
    else if (A.c.id === 'vit') { if (t === 14) { w.pr.push({ k:'gio', o:A, x:A.x + A.face * 58, y:-62, vx:A.face * 6.5, vy:0, g:0, r:18, life:90, m:{ dmg:8, stun:24, kb:4, big:1, sp:1 } }); ev(w, 'swing'); } } // luồng gió bay nhanh nhưng không hết màn
    else if (A.c.id === 'vang') { // nhảy xoay tới trước: qua được đòn thấp, ngồi xuống là né được
      if (t === 6) { A.vy = -7.5; A.y = -1; ev(w, 'jump', { x:A.x }); } if (t >= 6 && A.y < 0) A.vx = A.face * 4.6;
      if (!A.did && t >= 8 && t <= 26 && dx > -20 && dx < 82 && A.y - 50 > D.y - bodyH(D) - 10 && A.y - 50 < D.y + 14) A.did = land(w, A, D, { dmg:9, stun:24, kb:6, lift:5, big:1, sp:1, hy:-55 });
    }
    else if (A.c.id === 'hong') { // chỉ tay: trúng rất xa, phải đứng đỡ hoặc nhảy qua
      if (t === 13) ev(w, 'point', { x:A.x });
      if (!A.did && t >= 14 && t <= 17 && dx > -14 && dx < 250 && D.y > -46) A.did = land(w, A, D, { dmg:8, stun:22, kb:5, big:1, sp:1, lv:'high', hy:-60 });
    }
    else if (A.c.id === 'gau') { // bước tới vả một phát thật đau, ra đòn chậm
      if (t === 10) ev(w, 'swing'); if (t >= 6 && t <= 12) A.vx = A.face * 3.6;
      if (!A.did && t >= 12 && t <= 17 && dx > -14 && dx < 104 && D.y > -70) A.did = land(w, A, D, { dmg:11, stun:26, kb:8, lift:4, big:1, sp:1, hy:-74 });
    }
    else if (A.c.id === 'cho') { // lướt xe trượt tông thẳng
      if (t === 7) ev(w, 'dash', { x:A.x }); if (t >= 7 && t <= 25 && !A.did) A.vx = A.face * 8.6;
      if (!A.did && t >= 8 && t <= 25 && dx > -14 && dx < 76 && D.y > -58) A.did = land(w, A, D, { dmg:8, stun:24, kb:7, lift:5, big:1, sp:1, hy:-40 });
    }
    else if (A.c.id === 'ca') { // tay dài: trúng thì kéo đối thủ lại sát mình; ngồi xuống là né được
      if (t === 14) ev(w, 'arm');
      if (!A.did && t >= 14 && t <= 23 && dx > -14 && dx < armL(t) + 30 && -84 > D.y - bodyH(D) && -84 < D.y + 14) { A.did = land(w, A, D, { dmg:7, stun:27, kb:0, sp:1, hy:-78 }); if (A.did === 1) D.vx = -A.face * Math.max(0, dx - 68) * .14; }
    }
    else if (t === 14) { w.pr.push(A.c.id === 'xanh' ? { k:'brick', o:A, x:A.x + A.face*34, y:-92, vx:A.face*6, vy:-3.6, g:.2, r:13, life:120, m:{ dmg:8, stun:24, kb:4, big:1, sp:1 } } : { k:'heart', o:A, x:A.x + A.face*62, y:-78, vx:A.face*5, vy:0, g:0, r:16, life:150, m:{ dmg:8, stun:24, kb:4, big:1, sp:1 } }); ev(w, A.c.id === 'xanh' ? 'throw' : 'heart'); }
    // Hủy chiêu sp sang Shunpo (L) hoặc Tuyệt chiêu (I / W+I / S+I) chuẩn BVN!
    if (A.did === 1) {
      if (e.x && A.rage >= 100) { fire(w, A, A.inp.u ? 'ultu' : A.inp.d ? 'ultd' : 'ult'); return; }
      if (e.g && A.rage >= 15) { shunpo(w, A, true); return; }
    }
  } else if (k === 'ultu') { // W+I: Thiên Phá Tuyệt Kích
    A.vx = 0; A.inv = Math.max(A.inv, t < 20 || A.did === 1 ? 2 : 0);
    if (A.c.id === 'mao') { // W+I Mao Trạch Đông: Đấu Tố Đại Tự Báo & Phá Tứ Cựu — Dán giấy Đại Tự Báo trói kín địch + đội mũ chóp -> 4 khối Tứ Cựu đập vỡ -> Búa Tạ Công Nghiệp khổng lồ bổ nứt đất!
      if (t === 1) { A.ultX = Math.max(96, Math.min(STAGE - 96, D.x)); A.maoUltX2 = maoLow(A, D) ? 1 : 0; }
      if (t === 10) ev(w, 'mao_dazibao', { x:A.x, ux:A.ultX, x2:A.maoUltX2, who:idx(w, A) });
      if (t === 18) {
        A.ultX = Math.max(96, Math.min(STAGE - 96, D.x));
        if (Math.abs(D.x - A.x) < 420 && D.hp > 0) {
          A.did = land(w, A, D, { dmg:3.5, stun:54, kb:0, sp:1, ub:1 }, { ult:1, y:D.y - 68 });
          if (A.did === 1) { D.x = A.ultX; D.y = 0; D.vx = 0; D.vy = 0; D.fall = false; ev(w, 'mao_bind', { x:A.ultX, x2:A.maoUltX2, who:idx(w, D) }); }
        }
      }
      if (t === 32 || t === 46 || t === 60 || t === 74 || t === 90) {
        const n = t === 32 ? 0 : t === 46 ? 1 : t === 60 ? 2 : t === 74 ? 3 : 4;
        const last = n === 4;
        if (A.did !== 1) A.ultX = Math.max(88, Math.min(STAGE - 88, D.x));
        ev(w, 'mao_4old', { x:A.ultX, n, last, x2:A.maoUltX2, who:idx(w, A) });
        if (A.did === 1 || Math.abs(D.x - A.ultX) < (last ? 168 : 120)) {
          dung(A, D);
          if (last) w.stop = Math.max(w.stop, 7);
          const z = land(w, A, D, { dmg:last ? 14.5 : 4.0, stun:48, kb:last ? 12.5 : 0, lift:last ? 11.5 : 0, big:1, sp:1, ub:last ? 1 : 0 }, { ult:1, y:D.y - 74 });
          if (z) A.did = z;
        }
      }
    } else if (A.c.id === 'jesus') { // W+I: Cổng Thiên Đường — hút địch bay lên mây xét duyệt rồi báo RỚT HỒ SƠ đạp rớt sầm xuống đất!
      if (t === 1) A.ultX = Math.max(84, Math.min(STAGE - 84, D.x));
      if (t === 10) ev(w, 'jesus_gate', { x:A.ultX, who:idx(w, A) });
      if (t === 20) {
        A.ultX = Math.max(84, Math.min(STAGE - 84, D.x));
        if (Math.abs(D.x - A.x) < 380) {
          A.did = land(w, A, D, { dmg:4, stun:46, kb:0, sp:1 }, { ult:1, y:D.y - 72 });
        }
      }
      if (A.did === 1) {
        A.inv = Math.max(A.inv, 2);
        if (t >= 20 && t < 66 && D.hp > 0) {
          D.x = A.ultX; D.y = Math.max(-154, D.y - 5.2); D.vx = 0; D.vy = 0; D.fall = false; D.stun = 42;
        }
        if (t === 34 || t === 48 || t === 60) {
          ev(w, 'jesus_scan', { x:A.ultX, n:t === 34 ? 0 : t === 48 ? 1 : 2 });
          land(w, A, D, { dmg:3.5, stun:42, kb:0, sp:1 }, { ult:1, y:D.y - 54 });
        }
        if (t === 66) {
          ev(w, 'jesus_reject', { x:A.ultX });
          D.fall = true; D.vy = 6.2; D.vx = 0; D.stun = 48; D.down = 0;
        }
        if (t === 78) {
          D.y = 0; D.vy = 0; D.down = 0; D.inv = 0;
          ev(w, 'jesus_gate_boom', { x:A.ultX });
          dung(A, D);
          land(w, A, D, { dmg:17, stun:36, kb:12, lift:11, big:1, sp:1 }, { ult:1, y:-40 });
        }
      }
    } else if (A.c.id === 'qin') { // W+I Tần Thủy Hoàng: NHẤT THỐNG THIÊN HẠ · VẠN KIẾM QUY TÔNG — Phá giáp phát Ấn Ngọc cuối (MAX Rồng Đen: +8 DMG & xuyên đỡ)!
      if (t === 1) { A.ultX = Math.max(88, Math.min(STAGE - 88, D.x)); addQinAura(w, A, 1); }
      if (t === 10) ev(w, 'qin_ultu', { x:A.x, who:idx(w, A) });
      if (t >= 20 && t <= 68 && (t - 20) % 12 === 0) {
        const n = (t - 20) / 12;
        A.ultX = Math.max(76, Math.min(STAGE - 76, D.x));
        ev(w, 'qin_blade_rain', { x:A.ultX, n });
        if (Math.abs(D.x - A.ultX) < 145) {
          dung(A, D);
          const z = land(w, A, D, { dmg:5.0, stun:40, kb:.6, sp:1 }, { ult:1, y:D.y - 68 });
          if (z) A.did = z;
        }
      }
      if (t === 92) {
        const maxA = (A.qinAura || 0) >= 4;
        A.ultX = Math.max(76, Math.min(STAGE - 76, D.x));
        ev(w, 'qin_seal_slam', { x:A.ultX, dragon:maxA });
        if (Math.abs(D.x - A.ultX) < 185) {
          dung(A, D);
          land(w, A, D, { dmg:19 + (maxA ? 8 : 0), stun:40, kb:12, lift:11, big:1, sp:1, gb:1, ub:maxA ? 1 : 0 }, { ult:1, y:D.y - 66 });
        }
      }
    } else if (A.c.id === 'kim') { // W+I Kim: DIỄU BINH ĐẠI LỄ (165f · KHÔNG THỂ PHÁ · 3 đợt Tàu Bọc Thép -> Kỵ Binh Ngựa Trắng -> Xe Tên Lửa Pháo Hoa Hoàng Gia!)
      A.ultArm = 1;
      if (t === 1) { A.ultX = Math.max(80, Math.min(STAGE - 80, D.x)); ev(w, 'kim_ultu', { x:A.x, face:A.face, who:idx(w, A) }); }
      if (t === 34) ev(w, 'kim_parade_train', { x:A.x, face:A.face });
      if (t === 68) ev(w, 'kim_parade_horse', { x:A.x, face:A.face });
      if (t === 98) ev(w, 'kim_parade_trucks', { x:A.x, face:A.face });
      const hits = [42, 54, 76, 86, 108, 118];
      const hi = hits.indexOf(t);
      if (hi >= 0 && D.hp > 0) {
        ev(w, 'kim_parade_hit', { x:D.x, n:hi, face:A.face, phase:hi < 2 ? 0 : hi < 4 ? 1 : 2 });
        const z = land(w, A, D, { dmg:10.8, stun:36, kb:5.2, lift:hi === 3 ? 6.5 : 2.6, big:1, sp:1 }, { ult:1, y:D.y - 58 });
        if (z) A.did = z;
      }
      if (t === 134 && D.hp > 0) {
        const gain = Math.min(26, A.c.hp - A.hp); if (gain > 0) A.hp = Math.min(A.c.hp, A.hp + gain);
        A.kimBuff = 420;
        ev(w, 'kim_fireworks', { x:D.x, heal:Math.round(gain), who:idx(w, A) });
        const z = land(w, A, D, { dmg:52, stun:46, kb:13.5, lift:12.0, big:1, sp:1 }, { ult:1, y:D.y - 68 });
        if (z === 1 && D.hp > 0) { D.burn = Math.max(D.burn || 0, 160); D.kmSlow = Math.max(D.kmSlow || 0, 200); D.drunk = Math.max(D.drunk || 0, 180); }
      }
    } else if (A.c.id === 'brucelee') { // W+I Lý Tiểu Long: Mãnh Long Quá Giang — lao bắt địch (siêu giáp khởi động), hụt là lướt qua đầu địch!
      A.ultArm = t < 28 || A.did === 1 ? 1 : 0;
      if (t === 1) ev(w, 'bl_ultu', { x:A.x, face:A.face, who:idx(w, A) });
      if (t >= 5 && t <= 22 && !A.did) {
        A.vx = A.face * 15.2;
        if (D.hp > 0 && dx > -24 && dx < 118 && Math.abs(D.y - A.y) < 104) {
          A.did = 1; A.vx = 0; A.ht = t;
          D.y = -24; D.vy = 0; D.stun = 72; D.fall = false; D.down = 0; D.inv = 0;
          ev(w, 'bl_dragon_hit', { x:D.x, y:D.y - 68, n:0, face:A.face });
          land(w, A, D, { dmg:7, stun:40, kb:0, lift:0, big:1, sp:1 }, { ult:1, y:D.y - 68 });
        }
      } else if (A.did !== 1 && t > 22) {
        A.vx *= .84;
      }
      if (A.did === 1) {
        const dt = t - A.ht;
        if (dt > 0 && dt < 64 && D.hp > 0) {
          D.y = -24; D.vy = 0; D.vx = 0; D.fall = false; D.down = 0; D.inv = 0; D.stun = Math.max(D.stun, 34);
        }
        if (dt > 0 && dt <= 64 && dt % 8 === 0) {
          const n = dt / 8, last = n === 8;
          A.x = Math.max(54, Math.min(STAGE - 54, D.x - A.face * (last ? 58 : 48)));
          A.y = Math.max(-140, -14 - (last ? 32 : (n % 2) * 26));
          A.vy = 0;
          ev(w, 'bl_dragon_hit', { x:D.x, y:D.y - 68, n, face:A.face, last });
          land(w, A, D, { dmg:last ? 24 : 8.5, stun:last ? 48 : 34, kb:last ? 15 : 0, lift:last ? 11.5 : 0, big:1, sp:1, ub:last ? 1 : 0 }, { ult:1, y:D.y - 68 });
        }
        if (dt === 68) { A.y = Math.min(0, A.y); A.vy = 2; }
      }
    } else if (A.c.id === 'rach') { // W+I Chó Rách: MẠNH THƯỜNG QUÂN CỨU TRỢ — hồi +32 HP + đèn sân khấu + thả Thùng Mì & Bao Gạo khổng lồ!
      A.ultArm = t < 64 ? 1 : 0;
      if (t === 1) A.ultX = Math.max(74, Math.min(STAGE - 74, D.x));
      if (t === 8) ev(w, 'rach_aid', { x:A.x, tx:A.ultX, who:idx(w, A) });
      if (t === 24) {
        const gain = Math.min(26, A.c.hp - A.hp);
        if (gain > 0) A.hp = Math.min(A.c.hp, A.hp + gain);
        ev(w, 'rach_heal', { x:A.x, gain:Math.round(gain), who:idx(w, A) });
      }
      if (t === 34 || t === 52 || t === 72) {
        const last = t === 72, kind = t === 34 ? 2 : t === 52 ? 7 : 8;
        A.ultX = Math.max(70, Math.min(STAGE - 70, D.x));
        w.pr.push({ k:'rach_aid', o:A, n:kind, x:A.ultX, y:-290, vx:0, vy:last ? 12.2 : 9.8, g:.26, r:last ? 42 : 26, life:68, m:{ dmg:last ? 20 : 8, stun:last ? 40 : 28, kb:last ? 10 : 1.4, lift:last ? 10 : 4.0, big:1, sp:1, ub:last ? 1 : 0 } });
      }
    } else if (A.c.id === 'hoailinh') { // W+I Hoài Linh: LINH XE ÔM! Tông ủi kéo lê địch ép tường (đụng tường + choáng khói xăng), nổ bô hất văng cực mạnh!
      const mx = !!A.hlMax;
      if (t === 1) { A.ht = 0; A.did = 0; }
      if (t === 10) ev(w, 'hl_ultu', { x:A.x, face:A.face, mx, who:idx(w, A) });
      if (t >= 18 && t < 82) {
        A.inv = Math.max(A.inv, 2);
        const atWall = (A.face > 0 && A.x >= STAGE - 108) || (A.face < 0 && A.x <= 108);
        A.vx = atWall ? 0 : A.face * (mx ? 11.4 : 9.4);
        const catchRange = mx ? 168 : 138;
        if (D.hp > 0 && dx > -36 && dx < catchRange && D.y > -108) {
          const pinX = Math.max(46, Math.min(STAGE - 46, A.x + A.face * (mx ? 66 : 58)));
          D.x = pinX; D.y = Math.min(0, Math.max(-44, D.y)); D.vy = 0; D.fall = false;
          D.vx = atWall ? 0 : A.vx;
          D.stun = Math.max(D.stun, 34);
          if (!A.did) A.did = 1;
          const hitWall = (A.face > 0 && D.x >= STAGE - 50) || (A.face < 0 && D.x <= 50);
          if (hitWall && !A.ht) {
            A.ht = 1;
            ev(w, 'hl_xeom_wall', { x:D.x, face:A.face, mx, who:idx(w, D) });
            D.drunk = Math.max(D.drunk || 0, mx ? 210 : 150);
            D.kmSlow = Math.max(D.kmSlow || 0, 120);
            land(w, A, D, { dmg:mx ? 7.5 : 8.5, stun:40, kb:0, lift:2.2, big:1, sp:1, ub:1 }, { ult:1, y:D.y - 68 });
          }
          if (t % 10 === 0) {
            ev(w, 'hl_xeom_ram', { x:D.x, face:A.face, n:(t / 10) | 0, mx });
            const z = land(w, A, D, { dmg:mx ? 4.0 : 5.2, stun:34, kb:0, lift:2.0, big:1, sp:1, gb:1 }, { ult:1, y:D.y - 56 });
            if (z) A.did = z;
          }
        }
      }
      if (t === 82) {
        A.vx = 0;
        addHlBuild(w, A, 9.5);
        ev(w, 'hl_xeom_boom', { x:A.x + A.face * 56, face:A.face, mx, who:idx(w, A) });
        if (D.hp > 0 && dx > -84 && dx < (mx ? 250 : 200)) {
          D.drunk = Math.max(D.drunk || 0, mx ? 210 : 150);
          D.kmSlow = Math.max(D.kmSlow || 0, 120);
          ev(w, 'drunk', { x:D.x, y:D.y - 98, who:idx(w, D) });
          land(w, A, D, { dmg:mx ? 12 : 14, stun:44, kb:14, lift:11, big:1, sp:1, gb:1, ub:mx ? 1 : 0 }, { ult:1, y:D.y - 60 });
        }
      }
    } else if (A.c.id === 'wukong') { // W+I Tôn Ngộ Không: LÒ BÁT QUÁI 10 TẤN · LUYỆN 49 NGÀY! — Giáng sầm đập nứt sàn (xuyên đỡ!) -> Nướng áp suất tăng dần 1→49 ngày -> Đá tung nắp lò + 2 tia Hỏa Nhãn nổ tung, BẬT THẲNG MAX HỎA NHÃN 12s!
      if (t === 1) A.ultX = Math.max(100, Math.min(STAGE - 100, D.x));
      if (t === 8) ev(w, 'wukong_furnace', { x:A.ultX, who:idx(w, A) });
      if (t > 1 && t <= 16) A.ultX += (Math.max(100, Math.min(STAGE - 100, D.x)) - A.ultX) * .45;
      if (t === 20) {
        ev(w, 'wukong_furnace_slam', { x:A.ultX, who:idx(w, A) });
        if (Math.abs(D.x - A.ultX) < 175 && D.hp > 0) {
          D.wkFreeze = 0;
          A.did = land(w, A, D, { dmg:5.5, stun:48, kb:0, sp:1, ub:1 }, { ult:1, y:D.y - 68 });
          if (A.did === 1) w.stop = Math.max(w.stop, 6);
        }
      }
      if (A.did === 1) {
        A.inv = Math.max(A.inv, 2);
        if (t >= 20 && t < 88 && D.hp > 0) { D.x = A.ultX; D.y = 0; D.vx = 0; D.vy = 0; D.fall = false; D.stun = 48; }
        if (t >= 28 && t <= 78 && (t - 28) % 10 === 0) {
          const n = (t - 28) / 10;
          ev(w, 'wukong_furnace_hit', { x:A.ultX, n, who:idx(w, A) });
          dung(A, D);
          land(w, A, D, { dmg:2.8 + n * .24, stun:46, kb:0, sp:1, ub:1 }, { ult:1, y:-60 });
        }
        if (t === 84) {
          w.stop = Math.max(w.stop, 6);
          ev(w, 'wukong_furnace_charge', { x:A.x, ux:A.ultX, who:idx(w, A) });
        }
        if (t === 88) {
          addWkQi(w, A, 3, true); // Bật thẳng MAX HỎA NHÃN KIM TINH 12 giây!
          ev(w, 'wukong_furnace_boom', { x:A.ultX, who:idx(w, A) });
          dung(A, D);
          const z = land(w, A, D, { dmg:16, stun:40, kb:13, lift:11.5, big:1, sp:1, ub:1 }, { ult:1, y:-68 });
          if (z === 1 && D.hp > 0) D.burn = Math.max(D.burn, 240); // Cháy Tam Muội 4 giây!
        }
      }
    } else if (A.c.id === 'khongminh') { // W+I: Không Thành Kế — Khổng Minh lên LẦU THÀNH CAO NGẤT gảy 6 đợt Cổ Cầm ĐẨY LÙI ĐỊCH MẠNH + làm chậm 55% trong 4.5s + TỰ BÀY MIỄN PHÍ FULL 5 ĐỒ (2 Cỏ + 2 Phục Binh + 1 Đèn Trời)!
      if (t === 10) ev(w, 'km_emptycity', { x:A.x, who:idx(w, A) });
      if (t >= 10 && t < 22) { A.y = Math.max(-132, A.y - 12); A.vy = 0; A.inv = Math.max(A.inv, 2); }
      else if (t >= 22 && t < 126) { A.y = -132; A.vy = 0; A.inv = Math.max(A.inv, 2); }
      else if (t >= 126 && t < 138) { A.y = Math.min(0, A.y + 12); A.vy = 0; }
      const WAVES = [22, 38, 54, 70, 86, 102];
      const wi = WAVES.indexOf(t);
      if (wi >= 0) {
        ev(w, 'km_guqin_wave', { x:A.x, y:A.y - 54, n:wi });
        D.kmSlow = 270;
        const pdir = Math.sign(D.x - A.x) || A.face;
        if (Math.abs(D.x - A.x) < 620) {
          const z = land(w, A, D, { dmg:2.2, stun:26, kb:16.5, lift:2.2, sp:1 }, { ult:1, dir:pdir, y:D.y - 68 });
          if (z === 2 && D.hp > 0) D.vx = pdir * 11; // Kể cả ôm đỡ vẫn bị tiếng đàn Cổ Cầm đẩy lui ra xa!
          if (z) A.did = z;
        }
      }
      if (t === 28) placeTrap(w, A, 'grass', A.x + A.face * 95, 0);
      if (t === 46) placeTrap(w, A, 'bush', A.x + A.face * 175, 0);
      if (t === 64) placeTrap(w, A, 'lantern', A.x + A.face * 135, -108);
      if (t === 82) placeTrap(w, A, 'grass', A.x + A.face * 255, 0);
      if (t === 100) placeTrap(w, A, 'bush', A.x + A.face * 335, 0);
      if (t === 126) D.kmSlow = 270; // Đảm bảo địch bị chậm 55% trọn 4.5 giây sau khi kết thúc Không Thành Kế!
    } else { // Toàn bộ nhân vật khác: Thiên Phá Tuyệt Kích — bay vọt lên trời giáng 5 tia năng lượng rồi lao xuống nổ tung!
      if (t === 1) A.ultX = D.x;
      if (t === 10) ev(w, 'sky_ult', { x:A.x, who:idx(w, A) });
      if (t >= 12 && t < 78) { A.y = Math.max(-135, A.y - 8); A.vy = 0; A.ultX += (D.x - A.ultX) * .25; }
      if (t >= 24 && t <= 64 && (t - 24) % 10 === 0) {
        const tx = Math.max(60, Math.min(STAGE - 60, D.x));
        ev(w, 'sky_hit', { x:tx, n:(t - 24) / 10 });
        if (Math.abs(D.x - tx) < 88) {
          dung(A, D);
          const z = land(w, A, D, { dmg:4.2, stun:32, kb:.4, sp:1 }, { ult:1, y:D.y - 70 });
          if (z) A.did = z;
        }
      }
      if (t >= 78 && t < 88) { A.x += (A.ultX - A.x) * .4; A.y = Math.min(0, A.y + 18); A.vy = 0; }
      if (t === 88) {
        A.y = 0; A.vy = 0;
        ev(w, 'sky_boom', { x:A.x });
        if (Math.abs(D.x - A.x) < 155) {
          dung(A, D);
          land(w, A, D, { dmg:14, stun:34, kb:12, lift:11, big:1, sp:1 }, { ult:1, y:D.y - 68 });
        }
      }
    }
  } else if (k === 'ultd') { // S+I: Địa Chấn Cực Đại
    A.vx = 0; A.inv = Math.max(A.inv, t < 24 || A.did === 1 ? 2 : 0);
    if (A.c.id === 'mao') { // S+I Mao Trạch Đông: ĐẠI NẠN 1958 — TRỪ TỨ HẠI · MƯA CHIM SẺ CHẾT & BÃO CHÂU CHẤU NUỐT CHỬNG CẢ SÂN!
      if (t === 1) { A.ht = 0; A.maoUltX2 = maoLow(A, D) ? 1 : 0; A.ultX = Math.max(88, Math.min(STAGE - 88, D.x)); }
      if (t === 10) ev(w, 'mao_famine', { x:A.x, face:A.face, x2:A.maoUltX2, who:idx(w, A) });
      // Hồi 1: Tiếng chiêng đồng tử thần chấn động 2 lần (xuyên đỡ tầm gần/trung)
      if (t === 14 || t === 22) {
        ev(w, 'mao_pan', { x:A.x, y:A.y - 68, face:A.face, low:A.maoUltX2, first:t === 14 ? 1 : 0, who:idx(w, A) });
        if (dx < 220 && D.hp > 0) {
          dung(A, D);
          const z = land(w, A, D, { dmg:3.0, stun:36, kb:1.2, sp:1, ub:1, hy:-68 }, { ult:1, y:D.y - 68 });
          if (z) A.did = z;
        }
      }
      // Hồi 2: Mưa Chim Sẻ chết rợp trời rơi thẳng quanh đầu đối thủ (8 con, 10 con khi X2!)
      const spTicks = A.maoUltX2 ? [18, 22, 26, 30, 34, 38, 42, 46, 50, 54] : [22, 26, 30, 34, 38, 42, 46, 50];
      const si = spTicks.indexOf(t);
      if (si >= 0) {
        const off = LECH[si % LECH.length] * 1.9;
        const sx = Math.max(46, Math.min(STAGE - 46, D.x + off));
        w.pr.push({ k:'chimse_ult', o:A, x:sx, y:-265 - (si % 3) * 28, vx:((si % 2 ? 1 : -1) * 1.1), vy:5.8 + (si % 2) * 1.1, g:.34, r:24, life:58, n:si, m:{ dmg:2.0, stun:26, kb:.6, sp:1, gb:1 } });
      }
      // Hồi 3: Thiên địch tuyệt diệt -> BÃO CHÂU CHẤU quét chéo liên hoàn từ CẢ HAI PHÍA (phá giáp / xuyên đỡ đợt cuối!)
      if (t === 58) {
        ev(w, 'mao_locust', { x:A.x, y:-86, face:1, low:1, ult:1, wave:1, who:idx(w, A) });
        w.pr.push({ k:'chauchau_ult', o:A, x:-140, y:-54, vx:13.2, vy:0, g:0, r:44, life:130, n:0, m:{ dmg:4.0, stun:30, kb:2.6, lift:4.2, big:1, sp:1, gb:1 } });
      }
      if (t === 70) {
        ev(w, 'mao_locust', { x:A.x, y:-106, face:-1, low:1, ult:1, wave:2, who:idx(w, A) });
        w.pr.push({ k:'chauchau_ult', o:A, x:STAGE + 140, y:-98, vx:-13.6, vy:0, g:0, r:46, life:130, n:1, m:{ dmg:4.5, stun:30, kb:2.8, lift:4.6, big:1, sp:1, gb:1 } });
      }
      if (t === 82) { // Đợt 3 kẹp 2 đầu xuyên đỡ!
        ev(w, 'mao_locust', { x:A.x, y:-84, face:A.face, low:1, ult:1, wave2:1, wave:3, who:idx(w, A) });
        w.pr.push({ k:'chauchau_ult', o:A, x:-160, y:-58, vx:14.2, vy:0, g:0, r:48, life:130, n:2, m:{ dmg:5.0, stun:34, kb:2.0, lift:5.8, big:1, sp:1, ub:1 } });
        if (A.maoUltX2) w.pr.push({ k:'chauchau_ult', o:A, x:STAGE + 160, y:-104, vx:-14.2, vy:0, g:0, r:46, life:130, n:3, m:{ dmg:4.0, stun:34, kb:2.0, lift:5.4, big:1, sp:1, ub:1 } });
      }
      // Kết liễu: Cơn lốc đói kém bủa vây rút -20% Nộ & làm kiệt sức (chậm 55% trong 2.5s)!
      if (t === 98) {
        A.ultX = Math.max(82, Math.min(STAGE - 82, D.x));
        let heal = 0;
        if (D.hp > 0 && Math.abs(D.x - A.ultX) < 260) {
          dung(A, D);
          const z = land(w, A, D, { dmg:11, stun:48, kb:9, lift:10, big:1, sp:1, ub:1 }, { ult:1, y:D.y - 66 });
          if (z === 1 && D.hp > 0) {
            const dr = Math.min(20, D.rage); D.rage = Math.max(0, D.rage - dr);
            D.kmSlow = Math.max(D.kmSlow, 150);
            if (A.maoUltX2) {
              A.rage = Math.min(100, A.rage + dr);
              heal = Math.min(12, Math.round(A.c.hp - A.hp));
              if (heal > 0) A.hp = Math.min(A.c.hp, A.hp + heal);
            }
          }
        }
        ev(w, 'mao_famine_boom', { x:A.ultX, x2:A.maoUltX2, heal, who:idx(w, A) });
      }
    } else if (A.c.id === 'jesus') { // S+I: Bữa Tiệc Ly Từ Xa (Khống chế từ xa 480px): Chúa nâng Chén Thánh -> Bàn Tiệc Ly rơi trói địch -> Ép ăn uống -> Judas ôm túi chạy trốn -> BILL 30$ đập mặt nổ cầu vồng + XỈN 3.5s + TRỪ 20% NỘ!
      if (t === 1) { A.ultX = Math.max(88, Math.min(STAGE - 88, D.x)); A.ht = 0; }
      if (t === 10) ev(w, 'jesus_supper', { x:A.x, ux:A.ultX, face:A.face, who:idx(w, A) });
      if (t === 20) {
        A.ultX = Math.max(88, Math.min(STAGE - 88, D.x));
        ev(w, 'jesus_supper_drop', { x:A.ultX });
        if (Math.abs(D.x - A.x) < 480) {
          A.did = land(w, A, D, { dmg:6, stun:46, kb:0, big:1, sp:1 }, { ult:1, y:D.y - 60 });
        }
      }
      if (A.did === 1) {
        A.inv = Math.max(A.inv, 2);
        if (t >= 20 && t < 94 && D.hp > 0) { D.x = A.ultX; D.y = 0; D.vx = 0; D.vy = 0; D.fall = false; D.stun = 38; }
        if (t === 32 || t === 44 || t === 56 || t === 68) {
          ev(w, 'jesus_feast_hit', { x:A.ultX, n:(t - 32) / 12 });
          land(w, A, D, { dmg:4.2, stun:44, kb:0, sp:1 }, { ult:1, y:-62 });
        }
        if (t === 76) ev(w, 'jesus_judas', { x:A.ultX, face:A.face });
        if (t === 94) {
          ev(w, 'jesus_supper_boom', { x:A.ultX });
          dung(A, D);
          const z = land(w, A, D, { dmg:16, stun:46, kb:11, lift:10, big:1, sp:1 }, { ult:1, y:-68 });
          if (z === 1 && D.hp > 0) {
            D.drunk = Math.max(D.drunk || 0, 210); // XỈN 3.5 giây đảo phím trái/phải!
            D.rage = Math.max(0, D.rage - 20); // Trả tiền BILL 30$: mất 20% Nộ!
            ev(w, 'drunk', { x:D.x, y:D.y - 98, who:idx(w, D) });
          }
        }
      }
    } else if (A.c.id === 'kim') { // S+I Kim: THỬ TÊN LỬA — KHÔNG THỂ PHÁ · Cột chặt đối thủ vào tên lửa rồi phóng vút lên trời, rơi nổ KHÔNG gọi quái, dính FULL HIỆU ỨNG BẤT LỢI 15 GIÂY!
      A.ultArm = 1;
      if (t === 1) {
        A.ultX = Math.max(80, Math.min(STAGE - 80, D.x));
        ev(w, 'kim_ultd', { x:A.x, tx:A.ultX, who:idx(w, A) });
      }
      if (t === 14 && D.hp > 0) {
        A.ultX = Math.max(80, Math.min(STAGE - 80, D.x));
        const z = land(w, A, D, { dmg:14, stun:86, kb:0, lift:0, big:1, sp:1 }, { ult:1, y:D.y - 60 });
        if (z) A.did = z;
        if (z === 1 && D.hp > 0) {
          D.y = -26; D.vy = 0; D.vx = 0; D.fall = false; D.down = 0; D.inv = 0;
          ev(w, 'kim_tie_ok', { x:A.ultX, who:idx(w, D) });
        }
      }
      if (t === 36) ev(w, 'kim_btn', { x:A.x, who:idx(w, A) });
      if (A.did === 1 && t >= 15 && t < 44 && D.hp > 0) {
        D.x = A.ultX; D.y = -26; D.vy = 0; D.vx = 0; D.fall = false; D.stun = Math.max(D.stun, 40); D.inv = 0;
      }
      if (A.did === 1 && t >= 44 && t < 84 && D.hp > 0) {
        if (t === 44) ev(w, 'kim_tie_launch', { x:A.ultX, who:idx(w, A) });
        const q = (t - 44) / 40;
        D.x = A.ultX; D.y = -26 - q * q * 540; D.vy = 0; D.vx = 0; D.fall = false; D.stun = Math.max(D.stun, 40); D.inv = 0;
      }
      if (t === 84 && A.did === 1) ev(w, 'kim_sky_boom', { x:A.ultX });
      if (A.did === 1 && t >= 92 && t < 110 && D.hp > 0) {
        const q = (t - 92) / 18;
        D.x = A.ultX; D.y = -566 * (1 - q); D.vy = 0; D.vx = 0; D.fall = false; D.stun = Math.max(D.stun, 40); D.inv = 0;
      }
      if (t === 110 && A.did === 1) {
        ev(w, 'kim_tie_crash', { x:A.ultX });
        placeTrap(w, A, 'kim_fallout', A.ultX, 0); // Chỉ để lại hố phóng xạ, KHÔNG gọi quái vật hạt nhân!
        if (D.hp > 0) {
          D.y = 0; D.vy = 0; D.fall = false; D.down = 0; D.inv = 0;
          land(w, A, D, { dmg:58, stun:50, kb:10, lift:12.5, big:1, sp:1, ub:1 }, { ult:1, y:-48 });
          if (D.hp > 0) { // Dính ĐỦ các hiệu ứng bất lợi trong 15 GIÂY (900f)!
            D.kimRad = Math.max(D.kimRad || 0, 900);
            D.burn = Math.max(D.burn || 0, 900);
            D.shock = Math.max(D.shock || 0, 900);
            D.kmSlow = Math.max(D.kmSlow || 0, 900);
            D.drunk = Math.max(D.drunk || 0, 900);
            D.oil = Math.max(D.oil || 0, 900);
          }
        }
      }
    } else if (A.c.id === 'brucelee') { // S+I Lý Tiểu Long: Tử Vong Hí (Game of Death) — thủ Vịnh Xuân 0.9s (siêu giáp khởi động), phản công 12 hit!
      A.vx *= .75;
      A.ultArm = t < 18 || A.did === 1 ? 1 : 0;
      if (t === 1) { A.blCounter = 1; ev(w, 'bl_ultd', { x:A.x, face:A.face, who:idx(w, A) }); }
      if (t === 56 && A.did !== 1) A.blCounter = 0;
      if (A.did === 1 && t >= 62 && t <= 110 && (t - 62) % 4 === 0) {
        const n = (t - 62) / 4, last = n === 12;
        if (D.hp > 0) { D.inv = 0; D.down = 0; D.fall = false; D.y = 0; D.vy = 0; D.stun = Math.max(D.stun, 34); }
        A.x = Math.max(54, Math.min(STAGE - 54, D.x - A.face * 54));
        ev(w, 'bl_fury_hit', { x:D.x, y:D.y - 68, n, last, face:A.face });
        land(w, A, D, { dmg:last ? 24 : 5.8, stun:last ? 50 : 32, kb:last ? 16 : 0, lift:last ? 10.5 : 0, big:1, sp:1, ub:1 }, { ult:1, y:D.y - 68 });
      }
    } else if (A.c.id === 'rach') { // S+I Chó Rách: BÃO DÉP TOÀN HẺM — 14 chiếc dép tổ ong boomerang 2 lượt kín cả sân (phá đạn thường)!
      A.ultArm = t < 28 ? 1 : 0;
      if (t === 6) ev(w, 'rach_slipper_storm', { x:A.x, face:A.face, who:idx(w, A) });
      if (t >= 14 && t <= 92 && (t - 14) % 6 === 0) {
        const n = (t - 14) / 6;
        const yOff = -36 - (n % 4) * 24;
        for (const p of w.pr) if (p.o === D && !MUA(p) && p.life > 0) { p.life = 0; ev(w, 'block', { x:p.x, y:p.y }); }
        w.pr.push({ k:'dep_ult', o:A, d:A.face, n:0, x:A.x + A.face * 36, y:yOff, vx:A.face * (11.2 + (n % 3) * 1.4), vy:0, g:0, r:18, life:135, m:{ dmg:n === 13 ? 7.0 : 3.0, stun:26, kb:n === 13 ? 9 : 1.2, lift:n === 13 ? 8 : 0, big:n === 13, sp:1 } });
      }
    } else if (A.c.id === 'hoailinh') { // S+I Hoài Linh: THẮP NHANG TRIỆU HỒI CHÍ TÀI 8 GIÂY (Nghe trọn bài "Nhỏ Ơi" · Cánh thiên sứ & hào quang!)
      if (t === 1) A.ht = 0;
      if (t === 8) ev(w, 'hl_ultd', { x:A.x, face:A.face, mx:!!A.hlMax, who:idx(w, A) });
      if (t === 22) {
        addHlBuild(w, A, 9.5);
        placeTrap(w, A, 'chitai', A.x - A.face * 76, 0);
        if (dx < 220 && D.hp > 0) land(w, A, D, { dmg:A.hlMax ? 13 : 10, stun:34, kb:5.2, lift:6.8, big:1, sp:1, gb:1 }, { ult:1, y:D.y - 60 });
      }
    } else if (A.c.id === 'qin') { // S+I Tần Thủy Hoàng: LĂNG MỘ THỦY NGÂN & BINH MÃ DŨNG — Lao vỡ giáp + dồn sát thương ổn định + gọi kèm 1 Binh Mã Dũng!
      if (t === 1) { A.ht = 0; A.qticks = 0; addQinAura(w, A, 1); }
      if (t === 10) ev(w, 'qin_ultd', { x:A.x, face:A.face, who:idx(w, A) });
      if (t >= 16 && t < 92) {
        A.inv = Math.max(A.inv, 2);
        A.vx = A.face * (A.did === 1 ? 6.8 : 13.0);
        if (t % 12 === 0) ev(w, 'qin_mercury_wave', { x:A.x + A.face * 44 });
      }
      if (!A.did && t >= 16 && t < 82 && dx > -24 && dx < 152 && D.y > -108) {
        A.did = land(w, A, D, { dmg:8.5, stun:46, kb:0, big:1, sp:1, gb:1 }, { ult:1, y:D.y - 60 }); A.ht = t;
      }
      if (A.did === 1) {
        if (t <= 92 && D.hp > 0) { D.x = Math.max(46, Math.min(STAGE - 46, D.x + (A.x + A.face * 92 - D.x) * .5)); D.vx = 0; }
        if (t > A.ht && t < 92 && (t - A.ht) % 10 === 0) {
          dung(A, D); A.qticks = (A.qticks || 0) + 1;
          land(w, A, D, { dmg:3.5, stun:46, kb:0, sp:1 }, { ult:1, y:D.y - 56 });
        }
        if (t === 94) {
          const maxA = (A.qinAura || 0) >= 4;
          const catchup = Math.max(0, 4 - (A.qticks || 0)) * 2;
          ev(w, 'qin_tomb_boom', { x:D.x, dragon:maxA });
          dung(A, D);
          land(w, A, D, { dmg:17 + catchup + (maxA ? 8 : 0), stun:46, kb:13, lift:11, big:1, sp:1, ub:maxA ? 1 : 0 }, { ult:1, y:D.y - 66 });
        }
      }
      if (t === 90 && (A.did === 1 || (A.qinAura || 0) >= 4)) placeTrap(w, A, 'qterra', A.x + A.face * 56, 0);
    } else if (A.c.id === 'wukong') { // S+I Tôn Ngộ Không: CÂN ĐẨU VÂN · VÁC LÊN TRỜI 108.000 DẶM → QUĂNG CẮM ĐẦU XUỐNG ĐẤT → ĐÈ NGŨ HÀNH SƠN! (Nội suy 60 FPS cực mượt!)
      const eye = A.wkEyeT > 0;
      if (t === 1) { A.ht = 0; A.wkGrab = 0; A.wkDir = A.face; A.wkStartX = A.x; A.wkStartY = A.y; A.ultX = Math.max(120, Math.min(STAGE - 120, D.x)); addWkQi(w, A, 1); }
      if (t === 8) ev(w, 'wukong_mountain', { x:A.x, face:A.face, who:idx(w, A) });
      // Pha 1 (t=8..26): Cưỡi Cân Đẩu Vân lướt mượt 60 FPS bám sát lao tới tóm cổ đối thủ!
      if (t >= 8 && t <= 26 && A.wkGrab === 0) {
        A.inv = Math.max(A.inv, 2);
        wkCloudPos(A, D, t);
        if (t % 6 === 0) ev(w, 'cloud', { x:A.x - A.face * 26, y:A.y });
        if (Math.abs(D.x - A.x) < 108 && Math.abs(D.y - A.y) < 140 && D.hp > 0 && D.down <= 0 && !(isUlt(D.mv) && D.ultArm)) {
          D.wkFreeze = 0;
          const z = land(w, A, D, { dmg:4.2, stun:56, kb:0, sp:1, ub:1, hy:-62 }, { ult:1, y:D.y - 62 });
          if (z === 1 && D.hp > 0) {
            A.did = 1; A.wkGrab = 1; A.t = 28; A.wkDir = A.face;
            A.wkStartX = A.x; A.wkStartY = A.y; A.wkGrabX = D.x; A.wkGrabY = D.y;
            A.ultX = Math.max(150, Math.min(STAGE - 150, (A.x + STAGE * .5) * .5));
            D.vx = 0; D.vy = 0; D.fall = false; D.mv = null; D.stun = 60;
            w.stop = Math.max(w.stop, 5);
            ev(w, 'wukong_sky_grab', { x:A.x, y:A.y - 44, who:idx(w, A) });
          }
        }
      }
      // Pha 2 (t=28..72): VÁC ĐỐI THỦ BAY VÚT LÊN TẦNG MÂY 108.000 DẶM (Nội suy 60 FPS cực mượt!)
      else if (t >= 28 && t < 72) {
        A.inv = Math.max(A.inv, 2);
        wkCloudPos(A, D, t);
        if (t % 6 === 0) ev(w, 'cloud', { x:A.x - A.face * 24, y:A.y + 4 });
        if (A.wkGrab === 1 && D.hp > 0 && (t === 44 || t === 58)) {
          const sx = D.x, sy = D.y;
          land(w, A, D, { dmg:2.8, stun:48, kb:0, sp:1, ub:1 }, { ult:1, y:D.y - 40 });
          D.x = sx; D.y = sy; D.vx = 0; D.vy = 0; D.fall = false;
        }
      }
      // Pha 3 (t=72..86): QUĂNG ĐỐI THỦ TỪ ĐỈNH TRỜI CẮM ĐẦU LAO THẲNG XUỐNG ĐẤT!
      else if (t >= 72 && t <= 86) {
        A.inv = Math.max(A.inv, 2);
        if (t === 72 && A.wkGrab === 1 && D.hp > 0) {
          A.wkGrab = 2; A.wkGrabX = D.x; A.wkGrabY = D.y;
          A.ultX = Math.max(115, Math.min(STAGE - 115, A.x + (A.wkDir || 1) * 76));
          A.wkStartX = A.x; A.wkStartY = A.y;
          w.stop = Math.max(w.stop, 5);
          ev(w, 'wukong_sky_throw', { x:D.x, y:D.y, tx:A.ultX, who:idx(w, A) });
        }
        wkCloudPos(A, D, t);
        if (t === 86 && A.wkGrab === 2 && D.hp > 0) { // ĐỐI THỦ CẮM ĐẦU ĐẬP VỠ SÀN!
          D.x = A.ultX; D.y = 0; D.down = 0; D.inv = 0; D.fall = false; A.wkGrab = 0;
          ev(w, 'wukong_sky_slam', { x:A.ultX, eye, who:idx(w, A) });
          land(w, A, D, { dmg:eye ? 17 : 14, stun:62, kb:0, lift:0, big:1, sp:1, ub:1 }, { ult:1, y:-34 });
          D.vx = 0;
        }
      }
      // Pha 4 (t=87..118): Ngộ Không cưỡi mây hạ cánh vòng cung siêu mượt 60 FPS + NGŨ HÀNH SƠN giáng sầm đè nắp!
      else if (t > 86) {
        if (t <= 112) {
          wkCloudPos(A, D, t);
          if (t % 8 === 0 && A.y < -18) ev(w, 'cloud', { x:A.x, y:A.y + 8 });
        } else {
          A.y = 0; A.vy = 0; A.vx *= .8;
        }
        if (t === 98) {
          ev(w, 'wukong_mountain_slam', { x:A.ultX, eye, who:idx(w, A) });
          if (A.did === 1 || Math.abs(D.x - A.ultX) < 195) {
            D.down = 0; D.inv = 0;
            dung(A, D);
            land(w, A, D, { dmg:eye ? 17 : 14, stun:44, kb:12.5, lift:11.5, big:1, sp:1 }, { ult:1, y:-60 });
          }
        }
      }
    } else if (A.c.id === 'khongminh') { // S+I: Tứ Luân Xa · Đại Hỏa Công Xích Bích — Xe Lăn Độ Lửa Turbo + 5 Đèn Khổng Minh rơi từ trời + Đốt nổ mọi đồ (+14/món) + CHÁY 10 GIÂY!
      if (t === 10) ev(w, 'km_chibi', { x:A.x, face:A.face, who:idx(w, A) });
      if (t >= 18 && t < 92) {
        A.inv = Math.max(A.inv, 2);
        A.vx = A.face * (A.did === 1 ? 8.2 : 13.4);
        if ((t - 18) % 16 === 0) ev(w, 'km_wheel', { x:A.x - A.face * 34, dir:-A.face });
      }
      // 5 Đèn Trời Khổng Minh rực lửa rơi từ trên trời xuống rải khắp sân đấu!
      const SKY_T = [28, 42, 56, 70, 84];
      const si = SKY_T.indexOf(t);
      if (si >= 0) {
        const offs = [-180, -90, 0, 90, 180];
        const tx = Math.max(70, Math.min(STAGE - 70, D.x + offs[si] * A.face));
        w.pr.push({ k:'km_sky_lantern', o:A, n:si, x:tx, y:-320, vx:A.face * .8, vy:5.4, g:.22, r:28, life:80, m:{ dmg:4.5, stun:28, kb:2.2, lift:6.2, big:1, sp:1 }, smul:1 });
      }
      if (t >= 22 && t <= 76 && (t - 22) % 18 === 0) {
        const n = (t - 22) / 18;
        ev(w, 'km_chibi_wave', { x:Math.max(80, Math.min(STAGE - 80, A.x + A.face * (56 + n * 70))), n });
        if (Math.abs(D.x - A.x) < 280 || (dx > -60 && dx < 520)) {
          dung(A, D);
          const z = land(w, A, D, { dmg:3.5, stun:34, kb:2.6, sp:1 }, { ult:1, y:D.y - 64 });
          if (z === 1 && D.hp > 0) D.burn = Math.max(D.burn, 600); // Cháy Xích Bích 10 giây!
          if (z) A.did = z;
        }
      }
      if (t === 66) {
        let lit = 0;
        for (const tr of w.traps) {
          if (!tr.alive || tr.o !== A) continue;
          tr.alive = 0; lit++;
          ev(w, 'km_chibi_trap', { x:tr.x, k:tr.k, n:lit });
        }
        if (lit > 0 && D.hp > 0) {
          dung(A, D);
          const z = land(w, A, D, { dmg:lit * 14, stun:40, kb:4, lift:8, big:1, sp:1 }, { ult:1, y:D.y - 68 });
          if (z === 1 && D.hp > 0) D.burn = Math.max(D.burn, 600);
          if (z) A.did = z;
        }
      }
      if (t === 96) {
        ev(w, 'km_chibi_boom', { x:D.x });
        if (A.did === 1 || Math.abs(D.x - A.x) < 420 || (dx > -80 && dx < 540)) {
          dung(A, D);
          const z = land(w, A, D, { dmg:8, stun:34, kb:12, lift:10, big:1, sp:1 }, { ult:1, y:D.y - 66 });
          if (z === 1 && D.hp > 0) D.burn = Math.max(D.burn, 600); // Để lại hiệu ứng CHÁY 10 giây (600 frames)!
        }
      }
    } else { // Toàn bộ nhân vật khác: Địa Chấn Cực Đại — 6 cột sóng địa chấn nổ liên hoàn dọc mặt đất!
      if (t === 10) ev(w, 'earth_ult', { x:A.x, who:idx(w, A) });
      if (t >= 20 && t <= 75 && (t - 20) % 11 === 0) {
        const n = (t - 20) / 11;
        const ex = Math.max(54, Math.min(STAGE - 54, A.x + A.face * (64 + n * 58)));
        ev(w, 'earth_hit', { x:ex, n });
        if (Math.abs(D.x - ex) < 74 && D.y > -140) {
          const z = land(w, A, D, { dmg:4.4, stun:30, kb:2, lift:6.4, big:1, sp:1 }, { ult:1, y:D.y - 68 });
          if (z) A.did = z;
        }
      }
      if (t === 94) {
        const fx = Math.max(66, Math.min(STAGE - 66, A.did === 1 ? D.x : A.x + A.face * 210));
        ev(w, 'earth_boom', { x:fx });
        if (Math.abs(D.x - fx) < 160) {
          dung(A, D);
          land(w, A, D, { dmg:14, stun:34, kb:12, lift:11, big:1, sp:1 }, { ult:1, y:D.y - 68 });
        }
      }
    }
  } else if (k === 'ult') {
    A.vx = 0; A.inv = Math.max(A.inv, t < 14 ? 2 : 0);
    if (A.c.id === 'wukong') { // I Tôn Ngộ Không: 72 Biến · Đại Náo Thiên Cung! Nhổ lông thổi biến ra 100 CON KHỈ PHÂN THÂN xếp hàng mỗi con lao vào đập 1 cái -> Sư Huynh cưỡi mây giáng Gậy Như Ý 13.500 cân chốt sổ!
      const eye = A.wkEyeT > 0, maxMonkeys = eye ? 108 : 100;
      if (t === 1) { A.ultX = Math.max(96, Math.min(STAGE - 96, D.x)); addWkQi(w, A, 1); }
      if (t === 10) ev(w, 'wukong_ult', { x:A.x, ux:A.ultX, eye, max:maxMonkeys, who:idx(w, A) });
      if (t >= 16 && t <= 76 && (t - 16) % 3 === 0) { // 21 nhịp hội đồng liên thanh (đại diện hàng trăm con khỉ mỗi con 1 phát!)
        const n = ((t - 16) / 3) | 0;
        const num = Math.min(maxMonkeys, Math.round((n + 1) / 21 * maxMonkeys));
        if (Math.abs(D.x - A.x) < 460 || A.did === 1) {
          D.wkFreeze = 0; A.ultX = Math.max(96, Math.min(STAGE - 96, D.x));
          const dir = n % 2 ? 1 : -1;
          ev(w, 'wukong_swarm_hit', { x:D.x, y:D.y, dir, n, num, max:maxMonkeys, who:idx(w, A) });
          dung(A, D);
          const z = land(w, A, D, { dmg:eye ? 1.15 : 1.0, stun:34, kb:0, sp:1, hy:-66 }, { ult:1, dir, y:D.y - 68 });
          if (z) A.did = z;
        }
      }
      if (A.did === 1) A.inv = Math.max(A.inv, 2);
      if (t === 78) ev(w, 'cloud', { x:A.x, y:A.y });
      if (t > 76 && t <= 86) A.ultX += (Math.max(96, Math.min(STAGE - 96, D.x)) - A.ultX) * .35;
      if (t === 88) ev(w, 'wukong_big', { x:A.ultX });
      if (t === 100) {
        ev(w, 'wukong_boom', { x:A.ultX, eye });
        if (Math.abs(D.x - A.ultX) < 260) {
          dung(A, D);
          land(w, A, D, { dmg:eye ? 18.5 : 15, stun:36, kb:12.5, lift:11, big:1, sp:1 }, { ult:1, y:D.y - 66 });
        }
      }
      if (t >= 126) { A.y = 0; A.vy = 0; }
    } else if (A.c.id === 'mao') { // I Mao Trạch Đông: Mặt Trời Đỏ Chói Lòa ("Red Sun in the Sky") — 6 đợt sóng hào quang + Con Dấu Sắt Khổng Lồ "-9,999,999 SOCIAL CREDIT!" (Ưu đãi thấp máu hơn: "TỊCH THU TÀI SẢN ĐỊA CHỦ!" + chia đều hút máu về cho Mao!)
      if (t === 1) { A.ultX = Math.max(96, Math.min(STAGE - 96, D.x)); A.maoUltX2 = maoLow(A, D) ? 1 : 0; }
      if (t === 10) ev(w, 'redsun', { x:A.x, ux:A.ultX, x2:A.maoUltX2, who:idx(w, A) });
      if (A.did === 1) A.inv = Math.max(A.inv, 2);
      if (t >= 22 && t <= 72 && (t - 22) % 10 === 0 && (Math.abs(D.x - A.x) < 420 || A.did === 1)) {
        A.ultX = Math.max(96, Math.min(STAGE - 96, D.x));
        dung(A, D);
        const z = land(w, A, D, { dmg:2.7, stun:34, kb:.4, sp:1 }, { ult:1, y:D.y - 72 });
        if (z) A.did = z;
      }
      if (t === 94) {
        if (A.did !== 1) A.ultX = Math.max(96, Math.min(STAGE - 96, D.x));
        let heal = 0;
        if (A.maoUltX2 && A.hp > 0 && D.hp > 0) {
          const diffPct = Math.max(0, (D.hp / D.c.hp) - (A.hp / A.c.hp));
          heal = Math.min(28, Math.max(10, Math.round(diffPct * A.c.hp * .28)));
        }
        ev(w, 'redsun_boom', { x:A.ultX, x2:A.maoUltX2, heal, who:idx(w, A) });
        if (A.did === 1 || Math.abs(D.x - A.ultX) < 220) {
          dung(A, D); w.stop = Math.max(w.stop, 8);
          const z = land(w, A, D, { dmg:13.5, stun:40, kb:12, lift:11, big:1, sp:1, ub:1 }, { ult:1, y:D.y - 72 });
          if (z === 1 && heal > 0 && A.hp > 0) A.hp = Math.min(A.c.hp, A.hp + heal);
        }
      }
    } else if (A.c.id === 'jesus') { // Tuyệt chiêu I: Đóng Đinh Thánh Giá KHỔNG LỒ (To hơn + x1.5 thời gian + 11 Đinh vàng + x2 DMG!)
      if (t === 1) A.ultX = D.x;
      if (t === 10) { ev(w, 'jesus_ult', { x:A.x, who:idx(w, A) }); ev(w, 'jesus_var', { x:D.x, who:idx(w, A) }); }
      if (t === 22) {
        A.ultX = Math.max(76, Math.min(STAGE - 76, D.x));
        ev(w, 'cross_drop', { x:A.ultX });
        if (Math.abs(D.x - A.x) < 380) {
          A.did = land(w, A, D, { dmg:6, stun:44, kb:0, sp:1 }, { ult:1, y:D.y - 72 });
        }
      }
      if (A.did === 1) {
        A.inv = Math.max(A.inv, 2);
        if (t >= 22 && t < 162 && D.hp > 0) { D.x = A.ultX; D.y = -68; D.vx = 0; D.vy = 0; D.fall = false; D.stun = 38; }
        const NAILS = [34, 46, 58, 70, 82, 94, 106, 118, 128, 138, 150];
        const ni = NAILS.indexOf(t);
        if (ni >= 0) {
          const isLast = ni === NAILS.length - 1;
          ev(w, 'nail_hit', { x:A.ultX, n:ni });
          land(w, A, D, { dmg:isLast ? 6 : 3.2, stun:40, kb:0, big:1, sp:1 }, { ult:1, y:ni < 6 ? -188 : ni < 10 ? -94 : -140 });
        }
        if (t === 162) {
          ev(w, 'jesus_boom', { x:A.ultX });
          land(w, A, D, { dmg:24, stun:38, kb:13, lift:12, big:1, sp:1 }, { ult:1, y:-88 });
        }
      }
    } else if (A.c.id === 'kim') { // I Kim: HWASONG GIÁNG TRỜI (162f · KHÔNG THỂ PHÁ · Đóng cận vali nút đỏ -> Radar laser khóa trời -> ICBM 310px lao quỹ đạo -> Khói nấm đơn cực đại!)
      A.ultArm = 1;
      if (t === 1) { A.ultX = Math.max(60, Math.min(STAGE - 60, D.x)); ev(w, 'kim_ult', { x:A.x, tx:A.ultX, who:idx(w, A) }); }
      if (t === 34) ev(w, 'kim_btn', { x:A.x, who:idx(w, A) });
      if (t >= 36 && t <= 116) A.ultX = Math.max(60, Math.min(STAGE - 60, D.x));
      if (t === 50) ev(w, 'kim_radar', { x:A.ultX, who:idx(w, A) });
      if (t === 90) ev(w, 'kim_launch', { x:A.ultX, who:idx(w, A) });
      if (t === 124 && D.hp > 0) {
        A.ultX = Math.max(60, Math.min(STAGE - 60, D.x));
        ev(w, 'kim_nuke', { x:A.ultX, big:1, mode:'hwasong' });
        placeTrap(w, A, 'kim_fallout', A.ultX, 0);
        placeTrap(w, A, 'kim_mutant', Math.max(60, Math.min(STAGE - 60, A.ultX - A.face * 130)), 0);
        const z = land(w, A, D, { dmg:122, stun:52, kb:15, lift:14, big:1, sp:1 }, { ult:1, y:D.y - 68 });
        if (z === 1 && D.hp > 0) { D.kimRad = Math.max(D.kimRad || 0, 600); D.burn = Math.max(D.burn || 0, 180); D.drunk = Math.max(D.drunk || 0, 160); D.kmSlow = Math.max(D.kmSlow || 0, 160); }
      }
    } else if (A.c.id === 'brucelee') { // I Lý Tiểu Long: Nhất Thốn Quyền (1-Inch Punch) — 11f + siêu giáp khởi động, tầm ngắn 106px!
      A.vx *= .78;
      A.ultArm = t < 24 ? 1 : 0;
      if (t === 1) ev(w, 'bl_ult', { x:A.x, face:A.face, who:idx(w, A) });
      if (t === 11 && D.hp > 0 && dx > -16 && dx < 106 && Math.abs(D.y - A.y) < 92) {
        A.did = 1; w.stop = 14;
        ev(w, 'bl_one_inch', { x:D.x, y:D.y - 68, face:A.face });
        land(w, A, D, { dmg:96, stun:56, kb:18, lift:11.0, big:1, sp:1, ub:1 }, { ult:1, y:D.y - 68 });
      }
    } else if (A.c.id === 'hoailinh') { // I Hoài Linh: VUA GIẢ GÁI · CÔ BA CHỌI GUỐC! Thả thính hút địch XỈN -> phang liên hoàn guốc mộc -> SIÊU GUỐC KHỔNG LỒ!
      const mx = !!A.hlMax;
      if (t === 1) A.ultX = Math.max(90, Math.min(STAGE - 90, D.x));
      if (t === 10) ev(w, 'hl_ult', { x:A.x, ux:A.ultX, mx, who:idx(w, A) });
      if (t >= 16 && t <= 26 && D.hp > 0 && Math.abs(D.x - A.x) < 380) {
        D.x = Math.max(46, Math.min(STAGE - 46, D.x + (A.x + A.face * 155 - D.x) * .12));
        if (t === 20) {
          ev(w, 'hl_charm', { x:D.x, y:D.y - 96, who:idx(w, D) });
          D.drunk = Math.max(D.drunk || 0, 150);
          dung(A, D);
          const z = land(w, A, D, { dmg:mx ? 3.5 : 3.0, stun:34, kb:0, sp:1, ub:1 }, { ult:1, y:D.y - 72 });
          if (z) A.did = z;
        }
      }
      const clogTicks = mx ? [30, 39, 48, 57, 66] : [32, 46, 60];
      const ci = clogTicks.indexOf(t);
      if (ci >= 0) {
        ev(w, 'hl_clog_slap', { x:A.x + A.face * 48, n:ci, mx });
        w.pr.push({ k:'hl_clog', o:A, n:ci, x:A.x + A.face * 46, y:-60 - (ci % 2) * 24, vx:A.face * (11.5 + (ci % 2) * 1.6), vy:0, g:0, r:24, life:72, m:{ dmg:mx ? 4.2 : 4.0, stun:28, kb:2.4, lift:2.4, big:1, sp:1 } });
      }
      if (t === 76 || (mx && t === 83)) {
        if (t === 76) addHlBuild(w, A, 9.5);
        ev(w, 'hl_clog_throw', { x:A.x + A.face * 52, mx, big:1 });
        w.pr.push({ k:'hl_clog', o:A, big:1, x:A.x + A.face * 52, y:-76, vx:A.face * 13.0, vy:0, g:0, r:40, life:78, m:{ dmg:mx ? 10 : 9.5, stun:mx ? 48 : 38, kb:12, lift:10, big:1, sp:1, gb:1, ub:mx ? 1 : 0 } });
      }
    } else if (A.c.id === 'qin') { // I Tần Thủy Hoàng: ĐỐT SÁCH CHÔN NHO — Vùng lửa rộng + ĐỐT 3s (MAX Rồng Đen: +8 DMG & xuyên đỡ)!
      if (t === 1) { A.ultX = Math.max(96, Math.min(STAGE - 96, D.x)); addQinAura(w, A, 1); }
      if (t === 10) ev(w, 'qin_ult', { x:A.ultX, who:idx(w, A) });
      if (t >= 20 && t <= 74 && (t - 20) % 18 === 0) {
        const n = (t - 20) / 18;
        A.ultX = Math.max(82, Math.min(STAGE - 82, D.x));
        ev(w, 'qin_burn_hit', { x:A.ultX, n });
        if (Math.abs(D.x - A.ultX) < 175) {
          dung(A, D);
          const z = land(w, A, D, { dmg:5.8, stun:40, kb:.6, sp:1 }, { ult:1, y:D.y - 64 });
          if (z) A.did = z;
        }
      }
      if (t === 94) {
        const maxA = (A.qinAura || 0) >= 4;
        ev(w, 'qin_burn_boom', { x:A.ultX, dragon:maxA });
        if (Math.abs(D.x - A.ultX) < 225) {
          dung(A, D);
          const z = land(w, A, D, { dmg:17 + (maxA ? 8 : 0), stun:38, kb:12, lift:11, big:1, sp:1, ub:maxA ? 1 : 0 }, { ult:1, y:D.y - 68 });
          if (z === 1 && D.hp > 0) D.burn = Math.max(D.burn, 180);
        }
      }
    } else if (A.c.id === 'khongminh') { // I: Bát Quái Trận Đồ — GỌI MƯA + SẤM CHỚP + Hút địch vào vòng Bát Quái + KÍCH NỔ TẤT CẢ ĐỒ HỘI ĐỒNG + ĐIỆN GIẬT 5 GIÂY!
      if (t === 1) A.ultX = Math.max(120, Math.min(STAGE - 120, D.x));
      if (t === 10) ev(w, 'km_bagua', { x:A.ultX, who:idx(w, A) });
      if (t === 26 || t === 44 || t === 62) ev(w, 'km_thunder', { x:A.ultX + (t === 26 ? -84 : t === 44 ? 84 : 0), n:t === 26 ? 0 : t === 44 ? 1 : 2 });
      if (t >= 20 && t <= 68 && (t - 20) % 12 === 0 && Math.abs(D.x - A.ultX) < 320) {
        D.x += (A.ultX - D.x) * .36;
        dung(A, D);
        const z = land(w, A, D, { dmg:2, stun:34, kb:0, sp:1 }, { ult:1, y:D.y - 66 });
        if (z) A.did = z;
      }
      if (t === 74) {
        let bonus = 0;
        for (const tr of w.traps) {
          if (!tr.alive || tr.o !== A) continue;
          tr.alive = 0; bonus++;
          ev(w, tr.k === 'bush' ? 'km_ambush' : 'km_fire', { x:D.x + (bonus % 2 ? -36 : 36), dir:bonus % 2 ? 1 : -1, who:idx(w, A), chain:bonus });
        }
        if (bonus > 0 && D.hp > 0) {
          dung(A, D);
          const z = land(w, A, D, { dmg:bonus * 13, stun:40, kb:0, big:1, sp:1 }, { ult:1, y:D.y - 68 });
          if (z) A.did = z;
        }
      }
      if (t === 94) {
        ev(w, 'km_bagua_boom', { x:A.ultX });
        if (Math.abs(D.x - A.ultX) < 250) {
          dung(A, D);
          const z = land(w, A, D, { dmg:8, stun:34, kb:10, lift:10, big:1, sp:1 }, { ult:1, y:D.y - 68 });
          if (z === 1 && D.hp > 0) {
            D.shock = 300; // ĐIỆN GIẬT 5 GIÂY (300 frames @ 60fps)!
            ev(w, 'shock_apply', { x:D.x, y:D.y - 84, who:idx(w, D) });
          }
        }
      }
    } else if (A.c.id === 'xanh') {
      if (t === 16) ev(w, 'wail');
      if (t >= 18 && t <= 90 && (t - 18) % 8 === 0 && Math.abs(dx) < 235) { const last = t >= 90; land(w, A, D, { dmg:last ? 6 : 3.4, stun:22, kb:last ? 9 : 1.2, lift:last ? 9 : 0, big:last }, { ult:1, y:D.y - 70 }); }
    } else if (A.c.id === 'cam') { // đòn đầu trúng thì ra cả chuỗi; bị đỡ hoặc hụt thì dừng
      if (t === 16) ev(w, 'dash', { x:A.x });
      if (t >= 16 && t <= 28 && !A.did && dx > 58) A.vx = A.face * 9.5;
      if (!A.did && t >= 26 && t <= 30 && dx > -14 && dx < 96 && D.y > -110) A.did = land(w, A, D, { dmg:5, stun:30, kb:1, sp:1, hy:-70 }, { ult:1 });
      if (A.did === 1) {
        A.inv = Math.max(A.inv, 2); if (D.hp > 0 && t < 118) A.vx = Math.max(-9, Math.min(9, (dx - 62) * .3)) * A.face;
        const b = t > 30 && BOX.find(q => q[0] === t && q[2]);
        if (b) { const last = b[1] === 'hay'; if (D.hp > 0) { D.y = 0; D.vy = 0; D.fall = false; } land(w, A, D, { dmg:b[2], stun:30, kb:last ? 10 : 1, lift:last ? 9 : 0, big:last || b[1] === 'upper', sp:1, hy:b[1] === 'upper' ? -96 : -70 }, { ult:1 }); }
      }
    } else if (A.c.id === 'rach') { // ngồi chìa bát, cả xóm phía sau quăng đồ tới chỗ đối thủ (tăng lực + bao gạo cuối xuyên đỡ!)
      if (t === 6) ev(w, 'call');
      if (t >= 20 && t <= 92 && (t - 20) % 8 === 0) { const n = (t - 20) / 8, last = n === 9; w.pr.push({ k:'gao', o:A, n, x:D.x - A.face * 150, y:-260, vx:A.face * 5, vy:2, g:.3, r:last ? 34 : 20, life:90, m:{ dmg:last ? 12 : 3.6, stun:last ? 36 : 26, kb:last ? 10 : .5, lift:last ? 10 : 0, big:last, ub:last ? 1 : 0 } }); if (n % 2 === 0) ev(w, 'swing'); }
    } else if (A.c.id === 'que') { // hít hơi, đầu phồng to rồi tuôn chữ LOL ra trước mặt, chữ cuối to đùng: nhảy ra sau lưng, lùi thật xa hoặc đỡ
      if (t === 18) ev(w, 'haha', { n:10 });
      if (t >= 22 && t <= 94 && (t - 22) % 8 === 0) { const n = (t - 22) / 8, last = n === 9; w.pr.push({ k:'cuoi', o:A, n, x:A.x + A.face * 30, y:last ? -70 : [-62, -84, -46][n % 3], vx:A.face * 10, vy:0, g:0, r:last ? 40 : 22, life:last ? 40 : 32, m:{ dmg:last ? 9 : 3, stun:28, kb:last ? 9 : .4, lift:last ? 9 : 0, big:last } }); }
    } else if (A.c.id === 'ech') { // thét thẳng ra trước mặt, nhảy không né được: vòng ra sau lưng, lùi thật xa hoặc đỡ
      if (t === 16) ev(w, 'thet');
      if (t >= 22 && t <= 94 && (t - 22) % 8 === 0 && dx > -20 && dx < 290) { const last = t === 94; land(w, A, D, { dmg:last ? 7 : 3.1, stun:24, kb:last ? 10 : 1, lift:last ? 9 : 0, big:last }, { ult:1, y:D.y - 70 }); }
    } else if (A.c.id === 'tu') { // ủa gì vậy trời: sáu dấu hỏi rơi đúng chỗ đối thủ đang đứng, cú cuối là dấu hỏi khổng lồ. Chạy liên tục hoặc đỡ là thoát
      if (t >= 10 && t <= 74 && (t - 10) % 32 === 0) ev(w, 'ua', { n:(t - 10) / 32 });
      if (t >= 16 && t <= 88 && (t - 16) % 12 === 0) { const n = (t - 16) / 12, last = n === 6; w.pr.push({ k:'hoi', o:A, n, x:D.x, y:-340, vx:0, vy:8, g:.3, r:last ? 38 : 20, life:90, m:{ dmg:last ? 11 : 4, stun:32, kb:last ? 6 : .3, lift:last ? 10 : 0, big:last } }); }
    } else if (A.c.id === 'ngua') { // suy: đám mây buồn trôi tới đầu đối thủ rồi mưa xuống, ai dính thì buồn lây, cuối cùng bị sét đánh. Mây trôi chậm hơn chân chạy: lùi hoặc lướt đi là thoát, đỡ thì đỡ đau
      if (t === 12) { A.cl = A.x + A.face * 40; ev(w, 'suy'); } if (A.did === 1) A.inv = Math.max(A.inv, 2);
      if (t > 12 && t < 116) { const v = D.x - A.cl, m = A.did === 1 ? 12 : t < 34 ? 9 : 2; A.cl += Math.max(-m, Math.min(m, v)); }
      if (t >= 34 && t <= 98 && (t - 34) % 8 === 0 && Math.abs(D.x - A.cl) < 58) { dung(A, D); const z = land(w, A, D, { dmg:2.9, stun:34, kb:0, sp:1 }, { ult:1, y:D.y - 90 }); if (z) A.did = z; }
      if (t === 116 && A.did === 1) { ev(w, 'set', { x:D.x }); dung(A, D); land(w, A, D, { dmg:10, stun:30, kb:5, lift:9, big:1, sp:1 }, { ult:1, y:D.y - 80 }); }
    } else if (A.c.id === 'ham') { // đếm 1 2 3 rồi nháy đèn sáu lần về phía trước, ai dính thì đứng hình, cuối cùng bị in thành tấm ảnh. Vòng ra sau lưng, nhảy, lùi xa hoặc đỡ là thoát
      if (t === 10 || t === 18 || t === 26) ev(w, 'dem', { n:(t - 10) / 8 }); if (A.did === 1) A.inv = Math.max(A.inv, 2);
      if (t >= 34 && t <= 94 && (t - 34) % 12 === 0) { ev(w, 'tach', { n:(t - 34) / 12 }); if (dx > -20 && dx < 270 && D.y > -70) { dung(A, D); const z = land(w, A, D, { dmg:4.4, stun:34, kb:.2, sp:1 }, { ult:1, y:D.y - 70 }); if (z) A.did = z; } }
      if (t === 110 && A.did === 1) { ev(w, 'inanh', { x:D.x }); dung(A, D); land(w, A, D, { dmg:10, stun:30, kb:11, lift:10, big:1, sp:1 }, { ult:1, y:D.y - 66 }); }
    } else if (A.c.id === 'chill') { // đeo tai nghe, nhạc lan ra: ai dính thì chậm như phim, nó tản bộ qua lại đá từng phát. Nhảy đúng lúc, lùi xa hoặc đỡ là thoát
      if (t === 12) ev(w, 'lofi'); if (t === 26) A.rd = A.face;
      if (t === 26 && Math.abs(dx) < 230 && D.y > -46) A.did = land(w, A, D, { dmg:5, stun:34, kb:0, sp:1 }, { ult:1, y:D.y - 70 });
      if (A.did === 1) {
        A.inv = Math.max(A.inv, 2); if (t < 118) { D.vx = 0; const n = t < 46 ? 0 : t < 64 ? 1 : t < 82 ? 2 : t < 100 ? 3 : 4;
          let s = n % 2 ? 1 : -1, to = D.x + A.rd * s * 58; if (to < 40 || to > STAGE - 40) to = D.x - A.rd * s * 58; const v = to - A.x; A.vx = Math.max(-10, Math.min(10, v * .4)); if (Math.abs(D.x - A.x) > 20) A.face = D.x > A.x ? 1 : -1; }
        if (t === 44 || t === 62 || t === 80 || t === 98 || t === 118) { const last = t === 118; dung(A, D); land(w, A, D, { dmg:last ? 10 : 5, stun:34, kb:last ? 11 : 0, lift:last ? 10 : 0, big:last, sp:1 }, { ult:1, y:D.y - 60 }); }
      }
    } else if (A.c.id === 'ly') { // cọc tiền rơi từ trên trời theo chỗ đối thủ đang đứng: chạy hoặc đỡ
      if (t === 10) ev(w, 'cash');
      if (t >= 16 && t <= 88 && (t - 16) % 8 === 0) { const n = (t - 16) / 8, last = n === 9; w.pr.push({ k:'tien', o:A, n, x:D.x + LECH[n], y:-330, vx:0, vy:7, g:.25, r:last ? 34 : 20, life:90, m:{ dmg:last ? 9 : 3, stun:28, kb:last ? 8 : .4, lift:last ? 9 : 0, big:last } }); }
    } else if (A.c.id === 'u') { // cuộn tròn lăn qua lăn lại, lượt trúng thứ năm hất tung. Nhảy qua là né được, đỡ được thì dừng
      if (t === 1) { A.rd = A.face; A.n = 0; A.ht = -99; } if (t === 14) ev(w, 'roll');
      if (lan(A)) {
        const s = (D.x - A.x) * A.rd; if (s < -84 || (A.rd > 0 ? A.x > STAGE - 40 : A.x < 40)) { A.rd = -A.rd; ev(w, 'dash', { x:A.x }); }
        A.vx = A.rd * 10;
        if (t - A.ht > 12 && Math.abs(dx) < 58 && D.y > -72) { const last = A.n === 4; dung(A, D); const z = land(w, A, D, { dmg:last ? 10 : 6.5, stun:30, kb:last ? 10 : 0, lift:last ? 11 : 0, big:1, sp:1 }, { ult:1, dir:A.rd, y:D.y - 50 }); if (z) { A.ht = t; A.n = z === 2 ? 5 : A.n + 1; A.did = z; } }
      }
      if (A.did === 1) A.inv = Math.max(A.inv, 2);
    } else if (A.c.id === 'vang') { // lái xe tải tông, trúng thì ủi đối thủ đi rồi hất tung
      if (t === 1) A.ht = 0; if (t === 12) ev(w, 'horn');
      if (t >= 18 && t < (A.did === 1 ? 92 : 62) && A.did !== 2) A.vx = A.face * (A.did === 1 ? 6 : 11);
      if (!A.did && t >= 18 && t < 62 && dx > -14 && dx < 98 && D.y > -84) { A.did = land(w, A, D, { dmg:8, stun:30, kb:0, big:1, sp:1 }, { ult:1, y:D.y - 60 }); A.ht = t; }
      if (A.did === 1) {
        A.inv = Math.max(A.inv, 2); if (t <= 92 && D.hp > 0) { D.x += (A.x + A.face * 86 - D.x) * .5; D.vx = 0; }
        if (t > A.ht && (t === 92 || t < 88 && (t - A.ht) % 10 === 0)) { const last = t === 92; dung(A, D); land(w, A, D, { dmg:last ? 10 : 3, stun:30, kb:last ? 11 : 0, lift:last ? 10 : 0, big:last, sp:1 }, { ult:1, y:D.y - 50 }); }
      }
    } else if (A.c.id === 'hong') { // tụ rồi nổ bốn đợt quanh người: lùi ra xa hoặc đỡ
      A.inv = Math.max(A.inv, t < 34 || A.did === 1 ? 2 : 0); if (t === 14) ev(w, 'charge');
      if (t >= 36 && t <= 72 && (t - 36) % 12 === 0) { const last = t === 72; ev(w, 'boom', { x:A.x }); if (Math.abs(dx) < 205) { dung(A, D); const z = land(w, A, D, { dmg:last ? 13 : 8, stun:26, kb:last ? 11 : .6, lift:last ? 10 : 0, big:1, sp:1 }, { ult:1, y:D.y - 60 }); if (z) A.did = z; } }
    } else if (A.c.id === 'cho' || A.c.id === 'gau' || A.c.id === 'vit') { // lao vào cắn (hoặc vả, chém), trúng cú đầu thì dính liên tục. Vịt ngồi mài dao thêm 12 bước rồi mới lao
      const vit = A.c.id === 'vit'; if (vit) { if (t < 26) A.inv = Math.max(A.inv, 2); if (t === 3 || t === 10 || t === 17) ev(w, 'mai', { x:A.x + A.face * 34 }); } lao(w, A, D, vit ? t - 12 : t, dx);
    } else if (A.c.id === 'ca') { // cầm con cá to xoay vòng, vừa xoay vừa lấn tới: trúng cả hai bên, nhảy cao hoặc lùi xa là né được
      if (t > 14 && t < 92) { A.vx = Math.abs(dx) > 70 ? Math.sign(D.x - A.x) * 2.6 : 0; if ((t - 14) % 12 === 1) ev(w, 'swing'); }
      if (A.did === 1) A.inv = Math.max(A.inv, 2);
      if (SPIN.includes(t) && Math.abs(dx) < 138 && D.y > -92) { const last = t === 92; if (A.did === 1 && D.hp > 0 && D.y > -40) { D.y = 0; D.vy = 0; D.fall = false; } const z = land(w, A, D, { dmg:last ? 10 : 4.5, stun:24, kb:last ? 12 : .8, lift:last ? 10 : 0, big:last, sp:1 }, { ult:1, y:D.y - 60 }); if (z) A.did = z; }
    } else if (A.c.id === 'meo') { // tia sáng ngang tầm đầu, dài hết màn hình: ngồi xuống hoặc nhảy cao là né được
      if (t === 16) ev(w, 'beam');
      if (t >= 20 && t <= 80 && (t - 20) % 10 === 0 && dx > 0 && D.y - bodyH(D) < -88 && D.y > -96) { const last = t >= 80; land(w, A, D, { dmg:last ? 10 : 5, stun:22, kb:last ? 9 : 1.2, lift:last ? 9 : 0, big:last, sp:1 }, { ult:1, y:D.y - 80 }); }
    } else {
      if (t === 8) ev(w, 'call');
      if (t >= 14 && t <= 84 && (t - 14) % 10 === 0) { const n = (t - 14) / 10; w.pr.push({ k:'man', o:A, n, x:A.x - A.face * 190, y:-70, vx:A.face*9, vy:0, g:0, r:20, life:110, m:{ dmg:n === 7 ? 7 : 4, stun:26, kb:n === 7 ? 9 : 1, lift:n === 7 ? 9 : 0, big:n === 7 } }); }
    }
  } else {
    if (k === 'fk') { if (t === 6) { A.vy = -5.2; A.y = -1; } if (t > 5) A.vx = A.face * 7.2; }
    else if (k === 'sj' && A.c.id === 'khongminh') { // S+J Gia Cát Lượng: Ngồi Xe Lăn Gỗ trượt ủi ống đồng rồi nhẹ nhàng lùi giữ khoảng cách!
      if (t === 4) { A.vx = A.face * 7.4; ev(w, 'dash', { x:A.x }); }
      else if (t === 15) A.vx = -A.face * 3.4;
      else A.vx *= .84;
    }
    else if (k === 'adive') { if (t === 4) { A.vx = A.face * 4.2; A.vy = Math.max(A.vy, 5.4); } }
    else if (!m.air) { A.vx *= .82; if (t === m.on - 1) A.vx += A.face * (m.big ? 3.2 : 2.1); }
    const h = A.y + m.hy;
    if (!A.did && t >= m.on && t <= m.off && dx > -18 && dx < m.rx && h > D.y - bodyH(D) - (m.tall ? 76 : 16) && h < D.y + 18) { A.did = land(w, A, D, m); A.hitT = t; }
    if (A.did) { // Hủy đòn kiểu Bleach vs Naruto: nối combo, Jump Cancel / Double Jump (K), Shunpo Cancel áp sát, hoặc hủy sang chiêu/nộ!
      if (e.g && A.rage >= 15) { shunpo(w, A, true); return; }
      const c = command(w, A, e);
      if (isUlt(c) || (c && MV[c].sp && (!m.air || c === 'spa'))) { fire(w, A, c); return; }
      const up = !!(A.inp.u || A.dirU > 0), dn = !!(A.inp.d || A.dirD > 0);
      const n = m.next && e.p ? (up && m.next.up ? m.next.up : dn && m.next.dn ? m.next.dn : m.next.p) : null;
      if (n) { start(w, A, n); return; }
      if (m.jc && e.k && doJump(w, A, A.inp, true)) return;
    }
  }
  const wkSit = A.c.id === 'wukong' && k === 'spa' && A.wkShrine === 2;
  if (m.air && k !== 'fk' && k !== 'spa' && k !== 'jp' && k !== 'jp2' ? A.y >= 0 : k === 'fk' ? t > 8 && A.y >= 0 : (!wkSit && m.air && A.y >= 0) || t >= het(A, k, m)) { A.mv = null; A.duck = false; if (k === 'fk') { A.vx = 0; A.bsl = 0; A.rec = A.did === 1 ? 4 : 14; } }
}
function fire(w, A, c) {
  A.ch = 0;
  if (!start(w, A, c)) return;
  if (isUlt(c)) { A.rage = 0; A.vx = 0; A.ut = 0; w.stop = 62; w.dark = 62; ev(w, 'ult', { who:idx(w, A), k:c }); }
}

// Đọc phím cả khi hình đang khựng, nếu không phím bấm nhanh sẽ bị nuốt. Phím đòn bấm sớm xếp hàng tối đa 14 khung; K là phím Nhảy / Double Jump.
function read(w, A, raw) {
  const p = A.pv, on = k => raw[k] && (!p[k] || raw.E?.[k]); A.inp = raw; A.pv = raw; A.q ||= [];
  const F = A.face > 0 ? 'r' : 'l', B = A.face > 0 ? 'l' : 'r';
  for (const [k, n] of [['d', 'D'], ['u', 'U'], [F, 'F'], [B, 'B']]) if (on(k)) A.tok.push({ k:n, t:w.t }); if (A.tok.length > 6) A.tok.shift();
  for (const k of ['p', 'x', 's', 'g', 'w']) if (on(k) && A.q.length < 4) A.q.push({ k, n:14 });
  if (raw.u) A.dirU = 6; else if (A.dirU > 0) A.dirU--;
  if (raw.d) A.dirD = 6; else if (A.dirD > 0) A.dirD--;
  if (on('k')) A.jk = 6;
  A.edge = { F:on(F), B:on(B) };
}
function stepF(w, A, D, raw) {
  if (A.drunk > 0) {
    A.drunk--;
    raw = { ...raw, l:raw.r, r:raw.l, E:raw.E ? { ...raw.E, l:raw.E.r, r:raw.E.l } : undefined };
  }
  if (A.revT > 0) { // Đang ở trong hang đá "3 NGÀY SAU..." chuẩn bị Phục Sinh!
    A.inv = Math.max(A.inv, 2); A.vx = 0; A.vy = 0; A.y = 0; A.mv = null;
    if (--A.revT === 0) {
      A.hp = Math.round(A.c.hp * .40); A.rage = Math.min(100, A.rage + 25); A.inv = 36;
      const dir = Math.sign(D.x - A.x) || A.face;
      if (D.hp > 0 && Math.abs(D.x - A.x) < 230 && !(isUlt(D.mv) && D.ultArm)) { D.vx = dir * 13; D.vy = -7.2; D.y = Math.min(D.y, -1); D.fall = true; D.stun = 26; D.mv = null; }
      w.stop = 10; ev(w, 'jesus_revive', { x:A.x, who:idx(w, A) });
    }
    return;
  }
  read(w, A, raw); const e = {}, had = A.edge;
  for (const z of A.q) z.n--; A.q = A.q.filter(z => z.n > 0);
  // Ưu tiên nút Nổ Tách (w) / Shunpo (g) / Tuyệt chiêu (x) ngay cả khi còn đòn trong hàng đợi
  if (A.q.length) e[A.q[0].k] = true;
  if (A.q.some(z => z.k === 'w')) e.w = true;
  if (A.q.some(z => z.k === 'g')) e.g = true;
  if (A.q.some(z => z.k === 'x')) e.x = true;
  if (A.jk > 0) { A.jk--; e.k = true; }
  if (!isUlt(A.mv)) A.ultArm = 0;
  if (A.inv > 0) A.inv--; if (A.rec > 0) A.rec--; if (A.shCd > 0) A.shCd--; if (A.kmCd > 0) A.kmCd--; if (A.oil > 0) A.oil--; if (A.kmSlow > 0) A.kmSlow--;
  if (A.burn > 0) {
    A.burn--;
    if (A.burn % 30 === 0 && A.hp > 1 && !w.over) {
      A.hp = Math.max(1, A.hp - 2.2);
      ev(w, 'burn_tick', { x:A.x, y:A.y - 54, who:idx(w, A) });
    }
  }
  if (A.shock > 0) {
    A.shock--;
    if (A.shock % 50 === 25 && A.hp > 0 && !w.over && A.inv <= 0 && A.down <= 0) {
      A.hp = Math.max(1, A.hp - 2.5);
      ev(w, 'shock_tick', { x:A.x, y:A.y - 62, who:idx(w, A) });
      if (!(isUlt(A.mv) && A.ultArm)) { A.stun = Math.max(A.stun, 12); A.vx *= .3; A.ch = 0; }
    }
  }
  if (A.qinElixirCd > 0) A.qinElixirCd--;
  if (A.qinSpdT > 0) A.qinSpdT--; if (A.qinBgT > 0 && --A.qinBgT === 0) A.qinBg = 0; if (A.qinAuraT > 0 && !isUlt(A.mv) && --A.qinAuraT === 0) { A.qinAura = Math.max(0, (A.qinAura || 0) - 1); if (A.qinAura > 0) A.qinAuraT = 720; ev(w, 'qin_aura_end', { x:A.x, lv:A.qinAura, who:idx(w, A) }); }
  if (A.kimSoot > 0) A.kimSoot--;
  if (A.kimBuff > 0) A.kimBuff--;
  if (A.kimRad > 0) {
    A.kimRad--;
    if (A.kimRad % 45 === 0 && A.hp > 1 && !w.over) {
      A.hp = Math.max(1, A.hp - 2.4);
      ev(w, 'kim_rad_tick', { x:A.x, y:A.y - 64, who:idx(w, A) });
    }
  }
  if (A.c.id === 'hoailinh' && A.hlBag > 0 && A.hp > 0 && !w.over) {
    addHlBuild(w, A, .04); // Ôm túi 14 Tỷ: mỗi giây tích ~2.4% Nhà Thờ Tổ!
    if (--A.hlBagT <= 0) { A.hlBag = 0; ev(w, 'hl_bag_timeout', { x:A.x, who:idx(w, A) }); }
  }
  if (A.wkFreezeCd > 0) A.wkFreezeCd--; if (A.wkPeachCd > 0) A.wkPeachCd--;
  if (A.wkEyeT > 0 && !isUlt(A.mv) && --A.wkEyeT === 0) { A.wkQi = 0; ev(w, 'wukong_eye_end', { x:A.x, who:idx(w, A) }); }
  if (A.mv !== 'spa') A.wkShrine = 0;
  if (A.mv !== 'ultd') A.blCounter = 0;
  if (A.mv !== 'ultd') A.wkGrab = 0;
  // Nội tại Mao Trạch Đông: Chia Đều Tập Thể (theo dõi mốc chuyển trạng thái thấp máu hơn địch -> X2 DAME + hồi Nộ nhẹ khi đứng gần Lò Luyện Thép!)
  if (A.c.id === 'mao' && !w.over) {
    const lowNow = maoLow(A, D) ? 1 : 0;
    if (lowNow && !A.maoBuff) { A.maoBuff = 1; ev(w, 'mao_x2_on', { x:A.x, who:idx(w, A), diff:Math.max(1, Math.round((D.hp / D.c.hp - A.hp / A.c.hp) * 100)) }); }
    else if (!lowNow && A.maoBuff) { A.maoBuff = 0; ev(w, 'mao_x2_off', { x:A.x, who:idx(w, A) }); }
    if (!isUlt(A.mv) && A.hp > 0) for (const tr of w.traps) if (tr.alive && tr.o === A && tr.k === 'mfurnace' && Math.abs(A.x - tr.x) < 115) A.rage = Math.min(100, A.rage + .12);
  }
  if (A.gd > 0 && !A.bs) A.gd = Math.max(0, A.gd - .22);
  if (A.spamT > 0 && --A.spamT === 0) { A.spam = 0; A.lastSp = ''; A.spamMul = 1; }
  if (A.tired > 0) A.tired--;
  if (A.up && !A.stun) A.up = 0;
  const alive = A.hp > 0 && !w.over, was = A.mv;

  // Nổ Tung Tách Hai Bên (Burst - nút O): tốn 1/6 cây nộ, dùng được cả khi đang bị đánh chay, choáng, ĐỊNH THÂN, hất tung, đang mệt hay đang đỡ!
  if (alive && e.w && A.rage >= BURST && A.shCd <= 0 && A.down <= 0 && !isUlt(A.mv)) {
    burst(w, A, D); A.q = []; return;
  }
  // Đang bị Ngộ Không vác lên trời / quăng cắm đất trong Cân Đẩu Vân (S+I): khóa trọng lực để quỹ đạo bay & rơi mượt tuyệt đối!
  if (D.c.id === 'wukong' && D.mv === 'ultd' && D.wkGrab > 0 && A.hp > 0) {
    A.vx = 0; A.vy = 0; A.ch = 0; A.mv = null; A.q = [];
    return;
  }
  // Đang bị ĐỊNH THÂN PHÁP của Ngộ Không: hóa tượng đá cứng đơ tại chỗ (kể cả giữa không trung!), chỉ có thể bấm O Nổ Tách để thoát!
  if (A.wkFreeze > 0) {
    A.wkFreeze--; A.vx = 0; A.vy = 0; A.ch = 0; A.mv = null; A.q = [];
    if (A.wkFreeze === 0) {
      A.wkFreezeMax = 0;
      ev(w, 'wukong_stone_break', { x:A.x, y:A.y - 54, who:idx(w, A) });
      if (A.y < 0) A.fall = true;
    }
    return;
  }

  if (A.down > 0) { A.ch = 0; A.vx *= .85; if (A.hp > 0 && --A.down === 0) A.inv = 16; }
  else if (A.sh > 0) { // Đang lướt Shunpo / Tức Bộ (Khổng Minh lướt Xe Lăn Gỗ Tứ Luân Xa nhanh hơn, Lý Tiểu Long lướt xé gió!)
    A.ch = 0; A.sh--; A.vx = A.shDir * (A.c.id === 'brucelee' ? 18.2 : A.c.id === 'khongminh' ? 15.2 : 14.5); if (A.y < 0) A.vy = 0;
    if (A.sh <= 3 && alive) {
      A.face = D.x >= A.x ? 1 : -1;
      const c = command(w, A, e);
      if (c) { A.sh = 0; fire(w, A, c); }
    }
  }
  else if (A.stun > 0 || A.fall) { A.ch = 0; if (A.stun > 0) A.stun--; }
  else if (A.bs > 0) { A.ch = 0; A.bs--; }
  else if (A.mv) {
    A.ch = 0;
    const mk0 = A.mv, prLen = w.pr.length;
    act(w, A, D, e);
    for (let pi = prLen; pi < w.pr.length; pi++) if (w.pr[pi].smul == null) w.pr[pi].smul = isUlt(mk0) ? 1 : (A.spamMul || 1);
  }
  else if (alive) {
    if (A.tired > 0) { // Đang Mệt do spam trùng 1 chiêu quá đà: không tung chiêu/nhảy/vận nộ được, di chuyển chậm 45%, nhưng VẪN ĐỠ (giữ lùi / S) & Nổ Tách [O] được!
      A.ch = 0; A.q = [];
      if (A.y === 0) {
        A.combo = 0; A.face = D.x >= A.x ? 1 : -1; A.duck = !!raw.d;
        const dir = (raw.r ? 1 : 0) - (raw.l ? 1 : 0), fw = dir * A.face;
        const v = A.duck || A.rec > 0 ? 0 : dir * (fw > 0 ? A.c.spd : A.c.back) * .45;
        A.vx += (v - A.vx) * .4; if (dir && !A.duck) A.walk += .07 * fw;
      }
    }
    else if (e.g && A.shCd <= 0 && (A.y === 0 || !A.airSh) && !A.rec) { A.ch = 0; shunpo(w, A, false); A.q = A.q.filter(z => z.k !== 'g'); }
    else if (A.y === 0) {
      A.combo = 0; A.face = D.x >= A.x ? 1 : -1;
      const c = A.rec > 0 ? null : command(w, A, e);
      if (c) fire(w, A, c);
      else if (e.k && !A.rec) doJump(w, A, raw, false);
      else if (raw.c && !A.rec && A.rage < 100 && !raw.l && !raw.r && !raw.d) {
        // Giữ Space để vận chiêu tăng nộ (nếu bị đánh trúng sẽ bị phá ngay!)
        A.ch++; A.duck = false; A.vx *= .7;
        A.rage = Math.min(100, A.rage + .48 * (A.c.rageMul || 1));
        if (A.ch === 1 || A.ch % 14 === 0) ev(w, 'ki', { x:A.x, y:A.y, who:idx(w, A), id:A.c.id });
      } else {
        A.ch = 0; A.duck = !!raw.d;
        if (had.F && seq(A, w, 'F', 'F', 15)) { A.dash = 13; ev(w, 'dash', { x:A.x }); }
        if (had.B && seq(A, w, 'B', 'B', 15)) { A.dash = -13; A.inv = 8; ev(w, 'dash', { x:A.x }); }
        const dir = (raw.r ? 1 : 0) - (raw.l ? 1 : 0), fw = dir * A.face;
        const slowMul = (A.kmSlow > 0 ? .45 : A.oil > 0 ? .65 : A.kimRad > 0 ? .8 : 1) * (A.qinSpdT > 0 ? 1.25 : 1) * (A.wkEyeT > 0 ? 1.14 : 1) * (A.hlBag > 0 ? .82 : 1);
        let v = A.duck || A.rec > 0 ? 0 : dir * (fw > 0 ? A.c.spd : A.c.back) * slowMul;
        const blDash = A.c.id === 'brucelee' ? 1.2 : 1;
        if (A.dash > 0) { A.dash--; v = A.face * 6.4 * blDash * slowMul; } else if (A.dash < 0) { A.dash++; v = -A.face * 5.6 * blDash * slowMul; }
        A.vx += (v - A.vx) * .5; if (dir && !A.duck) A.walk += .13 * fw;
      }
    } else {
      A.ch = 0;
      const c = command(w, A, e);
      if (c) fire(w, A, c);
      else if (e.k && A.dj < (A.c.id === 'brucelee' ? 2 : 1) && A.jt >= 3) doJump(w, A, raw, false);
    }
  } else A.ch = 0;
  if (A.mv && A.mv !== was) A.q = isUlt(A.mv) ? [] : A.q.slice(1);
  const atkMul = A.mv && !isUlt(A.mv) ? atkRateOf(A.c) / 100 : 1;
  A.x += isUlt(A.mv) ? A.vx * .26 : A.vx * atkMul;
  if (A.y < 0) A.jt = (A.jt || 0) + 1; else A.jt = 0;
  const kimTied = D.c.id === 'kim' && D.mv === 'ultd' && D.did === 1 && D.t >= 14 && D.t < 110;
  if (!kimTied && (A.y < 0 || A.vy < 0) && A.sh <= 0 && !(A.c.id === 'brucelee' && ((A.mv === 'ultu' && A.did === 1 && A.t >= 5 && A.t <= 86) || (A.mv === 'spa' && A.t <= 18))) && !(A.c.id === 'wukong' && ((A.mv === 'ult' && A.t >= 70) || (A.mv === 'ultd' && A.t >= 8 && A.t < 114))) && !(A.c.id === 'khongminh' && A.mv === 'ultu' && A.t >= 10 && A.t < 138) && !(A.mv === 'ultu' && A.c.id !== 'mao' && A.c.id !== 'jesus' && A.c.id !== 'khongminh' && A.c.id !== 'qin' && A.c.id !== 'wukong' && A.t >= 12 && A.t < 88)) { A.y += A.vy * atkMul; A.vy += G * atkMul; }
  if (A.y >= 0) {
    const f = A.fall;
    if (f && A.bounce && A.hp > 0) { // Ground Bounce (nảy đất từ Air S+J / Air U!)
      A.y = -1; A.vy = -8.6; A.bounce = 0; A.bounced = 1; A.stun = 30; A.vx *= .55;
      ev(w, 'bounce', { x:A.x });
    } else {
      A.y = 0; A.vy = 0; A.airSh = 0; A.airSp = 0; A.dj = 0;
      if (f) { A.fall = false; A.stun = 0; A.down = A.hp > 0 ? 34 : 999; A.vx *= .5; ev(w, 'thud', { x:A.x }); }
    }
  }
  if (A.stun || A.bs || !alive) A.vx *= .86;
}

function step(w, i0, i1) {
  if (w.dark > 0) w.dark--; if (w.stop > 0) { w.stop--; read(w, w.f[0], i0); read(w, w.f[1], i1); return; }
  w.t++; if (!w.over) w.time--;
  const [A, B] = w.f;
  if (w.t % 2) { stepF(w, A, B, i0); stepF(w, B, A, i1); } else { stepF(w, B, A, i1); stepF(w, A, B, i0); }
  const gap = B.x - A.x, s = Math.sign(gap) || 1, min = 54;
  if (Math.abs(gap) < min && Math.abs(A.y - B.y) < 80 && !pass(A) && !pass(B) && !A.down && !B.down && !A.wkGrab && !B.wkGrab) { const q = (min - Math.abs(gap)) / 2 * s; A.x -= q; B.x += q; }
  const far = Math.min(w.view - 100, 560); // hai bên không ra khỏi màn hình, như game thùng
  if (Math.abs(B.x - A.x) > far) { const q = (Math.abs(B.x - A.x) - far) / 2 * Math.sign(B.x - A.x); A.x += q; B.x -= q; }
  for (const f of w.f) f.x = Math.max(36, Math.min(STAGE - 36, f.x));
  for (const p of w.pr) {
    const D = p.o === A ? B : A; p.life--; p.x += p.vx; p.y += p.vy; p.vy += p.g;
    if (p.k === 'lol') { p.n++; p.y = -70 + SONG[p.n]; p.r = Math.min(24, 11 + p.n * .2); }
    if (p.k === 'banh' && p.y > -14) { p.y = -14; p.vy = -4.8; }
    if (p.k === 'dep' || p.k === 'dep_ult') { const cu = p.vx * p.d; p.vx -= p.d * (p.k === 'dep_ult' ? .22 : .19); if (cu > 0 && p.vx * p.d <= 0) { p.did = 0; p.n = 1; p.m = { ...p.m, dmg:p.k === 'dep_ult' ? 2.4 : 4.2, kb:p.k === 'dep_ult' ? -1.4 : -4.2 }; } if (p.n && (p.x - p.o.x) * p.d < 14) { p.life = 0; continue; } } // dép bay ra rồi vòng về kéo địch lại gần!
    if (p.k === 'nuocruou') { p.n++; if (p.n === 14) ev(w, 'jesus_wine', { x:p.x, y:p.y }); }
    if (p.k === 'km_spread') {
      p.n++;
      if (p.x <= 32 || p.x >= STAGE - 32) { p.life = 0; continue; }
      if (p.n % 6 === 1) ev(w, 'km_spread_fx', { x:p.x, n:p.n });
      // Sóng lửa lan cả bản đồ chạm thêm đồ nào của Khổng Minh sẽ kích nổ liên hoàn món đó luôn (giữ nguyên hệ số nhân x1..x5!)
      for (const tr of w.traps) {
        if (!tr.alive || tr.o !== p.o) continue;
        if (Math.abs(tr.x - p.x) < 52) {
          if (tr.k === 'lantern') detonateLantern(w, tr, p.o, D, false, p.mul || 1);
          else if (tr.k === 'grass' || tr.k === 'bush') detonateTrap(w, tr, p.o, D, false, p.mul || 1);
        }
      }
    }
    if (p.k === 'km_sky_lantern' && p.y > -8) {
      p.life = 0;
      ev(w, 'km_lantern_boom', { x:p.x, y:-10, fromWind:true });
      igniteAt(w, p.o, D, p.x, 145, 0);
      if (!p.did && D.hp > 0 && Math.abs(D.x - p.x) < 68 && D.y > -90) {
        const r = land(w, p.o, D, p.m, { proj:1, ult:1, y:-34 });
        if (r === 1 && D.hp > 0) D.burn = Math.max(D.burn, 600);
      }
      continue;
    }
    if ((p.k === 'chimse' || p.k === 'chimse_ult') && p.y > -10) { p.life = 0; ev(w, 'mao_sparrow_drop', { x:p.x, face:Math.sign(p.vx) || 1 }); continue; }
    if ((p.k === 'brick' || p.k === 'tien' || p.k === 'gao' || p.k === 'thung' || p.k === 'hoi' || p.k === 'gay_roi' || p.k === 'wk_peach' || p.k === 'wk_eye' || p.k === 'sach_roi' || p.k === 'tg_roi' || p.k === 'kpi_roi' || p.k === 'nuocruou' || p.k === 'banhmi' || p.k === 'canuong' || p.k === 'qmerc' || p.k === 'qsword' || p.k === 'hl_sack' || p.k === 'rach_pot' || p.k === 'rach_sauce' || p.k === 'rach_noodle' || p.k === 'rach_aid' || p.k === 'rach_chicken') && p.y > -8) { p.life = 0; ev(w, 'crack', { x:p.x, k:p.k }); continue; }
    if (!p.did && Math.abs(D.x - p.x) < p.r + 24 && p.y + p.r > D.y - bodyH(D) && p.y - p.r < D.y) {
      const wasFrz = p.k === 'wk_peach' && D.wkFreeze > 0;
      if (wasFrz) D.wkFreeze = 0;
      const r = land(w, p.o, D, wasFrz ? { ...p.m, dmg:p.m.dmg + 3.5, lift:8.8 } : p.m, { proj:1, ult:MUA(p) && p.k !== 'kim_rocket' && p.k !== 'kim_dud', dir:p.k === 'dep' || p.k === 'dep_ult' ? p.d : Math.sign(p.vx), y:p.y, smul:MUA(p) ? 1 : (p.smul ?? 1) });
      if (r) {
        p.did = 1;
        if (wasFrz && r === 1) ev(w, 'wukong_shatter', { x:D.x, y:D.y - 68, who:idx(w, p.o) });
        if (r === 1 && p.k === 'rach_sauce' && D.hp > 0) { D.drunk = Math.max(D.drunk || 0, 150); D.kmSlow = Math.max(D.kmSlow || 0, 150); ev(w, 'drunk', { x:D.x, y:D.y - 96, who:idx(w, D) }); }
        if (r === 1 && p.k === 'km_spread' && D.hp > 0) D.burn = Math.max(D.burn, 180);
        if (r === 1 && p.k === 'km_sky_lantern') {
          ev(w, 'km_lantern_boom', { x:p.x, y:p.y, fromWind:true });
          igniteAt(w, p.o, D, p.x, 145, 0);
          if (D.hp > 0) D.burn = Math.max(D.burn, 600);
        }
        if (r === 1 && (p.k === 'kim_rocket' || p.k === 'kim_dud') && D.hp > 0) {
          D.x = Math.max(44, Math.min(STAGE - 44, D.x + Math.sign(D.x - p.o.x || p.o.face) * (p.k === 'kim_dud' ? 38 : 64)));
        }
        if (r === 1 && p.k === 'hl_note' && p.o.hp > 0) { const g = Math.min(p.o.hlMax ? 3 : 2, p.o.c.hp - p.o.hp); if (g > 0) p.o.hp = Math.min(p.o.c.hp, p.o.hp + g); }
        if (r === 1 && p.k === 'hl_clog' && p.big && D.hp > 0) { D.drunk = Math.max(D.drunk || 0, 210); ev(w, 'drunk', { x:D.x, y:D.y - 98, who:idx(w, D) }); }
        if (r === 1 && p.k === 'qmerc' && p.slow && D.hp > 0) D.kmSlow = Math.max(D.kmSlow, 90);
        if (r === 1 && p.k === 'nuocruou' && D.hp > 0) { D.drunk = 150; ev(w, 'drunk', { x:D.x, y:D.y - 96, who:idx(w, D) }); }
        if (r === 1 && p.k === 'batcom') { // Nồi Cơm Chung Công Xã: hút 12% nộ (18% Nộ + 10 HP khi thấp máu hơn địch!) chia đều cho tập thể!
          const steal = Math.min(p.low ? 18 : 12, D.rage);
          if (steal > .5) { D.rage = Math.max(0, D.rage - steal); p.o.rage = Math.min(100, p.o.rage + steal); }
          let heal = 0;
          if (p.low && p.n === 0 && p.o.hp > 0) { heal = Math.min(10, Math.round(p.o.c.hp - p.o.hp)); if (heal > 0) p.o.hp = Math.min(p.o.c.hp, p.o.hp + heal); }
          ev(w, 'mao_share', { x:D.x, y:D.y - 84, amt:Math.round(steal), heal });
        }
        if (r === 1 && (p.k === 'chimse' || p.k === 'chimse_ult')) ev(w, 'mao_sparrow_bonk', { x:D.x, y:D.y - 84, face:Math.sign(p.vx) || 1 });
        if (r === 1 && p.k === 'thung' && D.hp > 0) { D.up = 1; ev(w, 'up', { x:D.x }); }
        if (p.k !== 'man' && p.k !== 'dep' && p.k !== 'km_spread' && p.k !== 'chauchau' && p.k !== 'chauchau_ult') p.life = 0;
      }
    }
  }
  const sh = w.pr.filter(p => !MUA(p) && p.k !== 'km_spread' && p.k !== 'chauchau' && p.life > 0); // hai chiêu chạm nhau thì triệt tiêu
  if (sh.length > 1 && sh[0].o !== sh[1].o && Math.abs(sh[0].x - sh[1].x) < 26 && Math.abs(sh[0].y - sh[1].y) < 40) { sh[0].life = sh[1].life = 0; ev(w, 'block', { x:sh[0].x, y:sh[0].y }); }
  w.pr = w.pr.filter(p => p.life > 0 && p.x > -260 && p.x < STAGE + 260);
  // Cập nhật đồ trận địa lưu vĩnh viễn trên sân (Cỏ Khô Dầu Lửa, Bụi Phục Binh, Đèn Trời Khổng Minh)!
  for (const tr of w.traps) {
    if (!tr.alive) continue;
    const D = tr.o === A ? B : A;
    tr.t++;
    if (tr.vx || tr.vy || tr.g) {
      tr.x = Math.max(44, Math.min(STAGE - 44, tr.x + tr.vx));
      tr.y += tr.vy; tr.vy += tr.g;
      if (tr.k === 'bush') { tr.vx *= .94; if (Math.abs(tr.vx) < .35) { tr.vx = 0; tr.blown = 0; } }
    }
    if (D.hp <= 0 || w.over) continue;
    if (tr.k === 'kim_fallout') { // Hố phóng xạ âm ỉ 10s: địch dẫm vào rút máu xanh + làm mới độc phóng xạ!
      if (--tr.life <= 0) { tr.alive = 0; continue; }
      if (tr.hitCd > 0) tr.hitCd--;
      else if (Math.abs(D.x - tr.x) < 128 && D.y > -30 && D.hp > 1) {
        tr.hitCd = 28;
        D.hp = Math.max(1, D.hp - 1.8);
        D.kimRad = Math.max(D.kimRad || 0, 240);
        ev(w, 'kim_rad_tick', { x:D.x, y:D.y - 42, who:idx(w, D) });
      }
      continue;
    }
    if (tr.k === 'kim_mutant') { // Quái vật biến dị phóng xạ (13s): lao đuổi theo địch cắn/phun độc mỗi ~1.3s!
      if (--tr.life <= 0) { tr.alive = 0; ev(w, 'kim_mutant_bye', { x:tr.x }); continue; }
      const dist = D.x - tr.x, dir = dist >= 0 ? 1 : -1;
      tr.face = dir;
      if (Math.abs(dist) > 58) tr.x = Math.max(48, Math.min(STAGE - 48, tr.x + dir * 3.2));
      if (tr.biteT > 0) tr.biteT--;
      if (tr.hitCd > 0) tr.hitCd--;
      else if (Math.abs(dist) < 108 && D.y > -92 && D.hp > 0) {
        tr.hitCd = 78; tr.biteT = 18;
        ev(w, 'kim_mutant_bite', { x:D.x, y:D.y - 54, face:dir });
        const z = land(w, tr.o, D, { dmg:9.2, stun:22, kb:4.8, lift:4.2, big:1, sp:1 }, { proj:1, y:D.y - 52 });
        if (z === 1 && D.hp > 0) D.kimRad = Math.max(D.kimRad || 0, 360);
      }
      continue;
    }
    if (tr.k === 'chitai') { // Chí Tài thiên sứ đồng hành 15s: đáp từ trên trời mang cánh & hào quang, hát điệp khúc "Nhỏ Ơi" (15.2s), quạt sóng nhạc + hồi HP!
      if (--tr.life <= 0) { tr.alive = 0; ev(w, 'hl_chitai_bye', { x:tr.x, who:idx(w, tr.o) }); continue; }
      const O = tr.o;
      const targetX = Math.max(52, Math.min(STAGE - 52, O.x - O.face * 76));
      tr.x += (targetX - tr.x) * .08;
      // Đáp xuống êm từ trên trời (0..48f) & bay lên lại cuối chiêu (life < 52f)
      if (tr.t < 48) { const q = 1 - tr.t / 48; tr.y = -240 * q * q; }
      else if (tr.life < 52) { const q = 1 - tr.life / 52; tr.y = -240 * q * q; }
      else tr.y = 0;
      tr.face = D.x >= tr.x ? 1 : -1;
      if (tr.strumT > 0) tr.strumT--;
      if (tr.hitCd > 0) tr.hitCd--;
      else if (D.hp > 0 && tr.t >= 44 && tr.life > 46) {
        tr.hitCd = O.hlMax ? 48 : 66;
        tr.strumT = 18;
        ev(w, 'hl_chitai_strum', { x:tr.x, y:tr.y, face:tr.face, who:idx(w, O) });
        w.pr.push({ k:'hl_note', o:O, x:tr.x + tr.face * 36, y:-68, vx:tr.face * 11.0, vy:0, g:0, r:26, life:82, m:{ dmg:O.hlMax ? 5.8 : 5.4, stun:20, kb:2.8, lift:3.6, sp:1 } });
      }
      continue;
    }
    if (tr.k === 'mfurnace') { // Lò Luyện Thép Sân Sau 1958: tồn tại 6s, bắn Nồi Cơm (U) hoặc địch đánh trúng sẽ NỔ GANG NÓNG + ĐỐT 3.5s!
      if (--tr.life <= 0) { tr.alive = 0; continue; }
      for (const p of w.pr) {
        if (p.life <= 0 || Math.abs(p.x - tr.x) >= 44 || p.y < -104) continue;
        if (p.o === tr.o && p.k === 'batcom' && tr.t >= 8) { p.life = 0; detonateMaoFurnace(w, tr, tr.o, D, true); break; }
        if (p.o === D && !MUA(p)) { p.life = 0; detonateMaoFurnace(w, tr, tr.o, D, false); break; }
      }
      if (!tr.alive) continue;
      if (tr.t >= 16 && D.mv && !isUlt(D.mv) && Math.abs(D.x - tr.x) < 62 && D.y > -82) {
        detonateMaoFurnace(w, tr, tr.o, D, false);
        continue;
      }
    } else if (tr.k === 'qwall') { // Vạn Lý Trường Thành: chặn bước đối thủ, cản đạn thường & ÉP TƯỜNG khi địch bị hất/lính đẩy đập vào!
      if (--tr.life <= 0) { tr.alive = 0; ev(w, 'qin_wall_break', { x:tr.x }); continue; }
      if (tr.crushCd > 0) tr.crushCd--;
      for (const p of w.pr) {
        if (p.o === D && !MUA(p) && p.life > 0 && Math.abs(p.x - tr.x) < 38 && p.y > -96) {
          p.life = 0; tr.hp--;
          ev(w, 'block', { x:tr.x, y:p.y });
          if (tr.hp <= 0) { tr.alive = 0; ev(w, 'qin_wall_break', { x:tr.x }); break; }
        }
      }
      if (!tr.alive) continue;
      if (Math.abs(D.x - tr.x) < 58 && D.y > -92 && tr.crushCd <= 0 && (D.stun > 0 || D.fall) && D.inv <= 0 && D.down <= 0) {
        tr.crushCd = 55; tr.hp--;
        const bdir = Math.sign(tr.o.x - tr.x) || -tr.face;
        ev(w, 'qin_wall_crush', { x:tr.x, y:D.y - 58, who:idx(w, tr.o) });
        land(w, tr.o, D, { dmg:8, stun:32, kb:4.0, lift:7.0, big:1, sp:1, gb:1 }, { proj:1, dir:bdir, y:D.y - 54, smul:1 });
        tr.o.rage = Math.min(100, tr.o.rage + 8);
        if ((tr.o.qinAura || 0) < 4) addQinAura(w, tr.o, 1);
        if (tr.hp <= 0) { tr.alive = 0; ev(w, 'qin_wall_break', { x:tr.x }); continue; }
      }
      if (Math.abs(D.x - tr.x) < 42 && D.y > -82 && !pass(D)) {
        const pushDir = D.x >= tr.x ? 1 : -1;
        D.x = Math.max(36, Math.min(STAGE - 36, tr.x + pushDir * 42));
        if (D.mv && !isUlt(D.mv) && tr.hitCd <= 0) {
          tr.hp--; tr.hitCd = 20; ev(w, 'block', { x:tr.x, y:-54 });
          if (tr.hp <= 0) { tr.alive = 0; ev(w, 'qin_wall_break', { x:tr.x }); }
        }
      }
      if (tr.hitCd > 0) tr.hitCd--;
    } else if (tr.k === 'qterra') { // Binh Mã Dũng: hành quân đẩy lùi & đâm giáo ép địch vào tường thành!
      if (--tr.life <= 0 || tr.x <= 46 || tr.x >= STAGE - 46) { tr.alive = 0; continue; }
      for (const p of w.pr) {
        if (p.o === D && !MUA(p) && p.life > 0 && Math.abs(p.x - tr.x) < 32 && p.y > -84) {
          p.life = 0; tr.hp--; ev(w, 'block', { x:tr.x, y:p.y });
          if (tr.hp <= 0) { tr.alive = 0; ev(w, 'qin_wall_break', { x:tr.x }); break; }
        }
      }
      if (!tr.alive) continue;
      if (tr.hitCd > 0) tr.hitCd--;
      if (tr.t >= 12 && tr.hitCd <= 0 && D.inv <= 0 && D.down <= 0 && Math.abs(D.x - tr.x) < 48 && D.y > -76) {
        tr.hitCd = 34;
        const dmg = (tr.o.qinAura || 0) >= 2 ? 10.5 : 8.5;
        const r = land(w, tr.o, D, { dmg, stun:26, kb:8.5, lift:4.2, big:1, sp:1 }, { proj:1, dir:tr.face, y:D.y - 54, smul:1 });
        if (r) { tr.hp--; if (tr.hp <= 0) tr.alive = 0; }
      }
    } else if (tr.k === 'grass') { // Bãi Cỏ Khô & Dầu Lửa: đối thủ chạm vào phát nổ lửa ngay + lan các bụi gần!
      if ((tr.t >= 10 || tr.blown) && D.inv <= 0 && D.down <= 0 && Math.abs(D.x - tr.x) < 58 && D.y > -72) {
        detonateTrap(w, tr, tr.o, D, !!tr.blown);
      } else if (Math.abs(D.x - tr.x) < 50 && D.y > -22) {
        D.oil = Math.max(D.oil, 22);
      }
    } else if (tr.k === 'bush') { // Bụi Phục Binh: đối thủ chạm vào phát nổ phục kích ngay + lan các bụi gần!
      if ((tr.t >= 10 || tr.blown) && D.inv <= 0 && D.down <= 0 && Math.abs(D.x - tr.x) < 60 && D.y > -74) {
        detonateTrap(w, tr, tr.o, D, !!tr.blown);
      }
    } else if (tr.k === 'lantern') {
      if (tr.blown && tr.y >= -10) {
        tr.y = -6; detonateLantern(w, tr, tr.o, D, true);
      } else if (tr.t >= 18 && D.inv <= 0 && D.down <= 0 && Math.hypot(D.x - tr.x, (D.y - 54) - tr.y) < 48) {
        detonateLantern(w, tr, tr.o, D, !!tr.blown);
      }
    }
  }
  w.traps = w.traps.filter(tr => tr.alive);
  if (!w.over && (A.hp <= 0 || B.hp <= 0 || w.time <= 0)) { w.over = true; w.win = Math.abs(A.hp - B.hp) < .01 ? -1 : A.hp > B.hp ? 0 : 1; ev(w, 'ko', { win:w.win, time:A.hp > 0 && B.hp > 0 }); }
}

function pose(w, f) { // dáng cần vẽ
  if (f.wkFreeze > 0) return f.wkFreezePose || 'hurt';
  if (f.down || (f.hp <= 0 && f.y === 0)) return 'ko'; if (f.fall || f.stun) return 'hurt'; if (f.bs) return 'block'; if (f.sh > 0) return 'dash';
  if (f.ch > 0) return 'crouch';
  if (f.mv === 'spu') return f.c.id === 'rach' ? (f.t < 18 ? 'xin' : 'throw') : f.c.id === 'brucelee' ? (f.t < 5 ? 'crouch' : f.t < 16 ? 'upper' : 'kick') : f.c.id === 'kim' ? (f.t < 24 ? 'block' : 'idle') : f.c.id === 'khongminh' ? (f.t < 18 ? 'crouch' : f.t < 30 ? 'throw' : 'idle') : f.c.id === 'jesus' ? (f.t < 19 ? 'win' : f.t % 8 < 4 ? 'upper' : 'kick') : f.c.id === 'mao' ? (f.t < 4 ? 'crouch' : f.t < 22 ? 'dash' : 'idle') : f.c.id === 'hoailinh' ? (f.t < 8 ? 'crouch' : f.t % 8 < 4 ? 'upper' : 'kick') : f.c.id === 'wukong' && f.wkFreezeMode ? (f.t < 9 ? 'tw' : f.t < 20 ? 'ult' : 'win') : (f.t < 5 ? 'crouch' : f.t % 8 < 4 ? 'upper' : 'kick');
  if (f.mv === 'spd') return f.c.id === 'brucelee' ? (f.t < 7 ? 'dash' : f.t < 15 ? 'throw' : 'idle') : f.c.id === 'kim' ? 'crouch' : f.c.id === 'khongminh' ? (f.t < 18 ? 'crouch' : f.t < 30 ? 'throw' : 'idle') : f.c.id === 'jesus' ? (f.t < 6 ? 'crouch' : 'walk') : f.c.id === 'qin' ? (f.t < 12 ? 'crouch' : f.t < 24 ? 'upper' : 'idle') : f.c.id === 'hoailinh' ? (f.t < 16 ? 'crouch' : f.t < 28 ? 'punch' : 'idle') : f.c.id === 'wukong' ? (f.t < 12 ? 'crouch' : f.t < 24 ? 'throw' : 'win') : (f.t < 11 ? 'tw' : f.t < 20 ? 'punch' : 'idle');
  if (f.mv === 'spa') return f.c.id === 'brucelee' ? 'kick' : f.c.id === 'kim' ? 'idle' : f.c.id === 'qin' ? (f.t < 9 ? 'tw' : 'win') : (f.t < 6 ? 'tw' : 'kick');
  if (f.mv === 'ultu') return f.c.id === 'rach' ? 'xin' : f.c.id === 'brucelee' ? (f.t < 22 ? 'dash' : f.did === 1 && f.t < f.ht + 66 ? (f.t >> 2 & 1 ? 'kick' : 'upper') : 'win') : f.c.id === 'mao' || f.c.id === 'jesus' || f.c.id === 'khongminh' || f.c.id === 'qin' || f.c.id === 'hoailinh' || f.c.id === 'kim' ? (f.t < 104 ? 'ult' : 'win') : f.c.id === 'wukong' ? (f.t < 20 ? 'upper' : f.t < 82 ? (f.t % 10 < 5 ? 'punch' : 'tw') : f.t < 96 ? 'kick' : 'win') : (f.t < 12 ? 'crouch' : f.t < 78 ? 'jump' : f.t < 96 ? 'upper' : 'win');
  if (f.mv === 'ultd') return f.c.id === 'rach' ? (f.t < 14 ? 'tw' : 'throw') : f.c.id === 'brucelee' ? (f.did !== 1 ? 'block' : f.t < 62 ? 'block' : f.t < 110 ? (f.t >> 1 & 1 ? 'punch' : 'kick') : 'win') : f.c.id === 'mao' || f.c.id === 'jesus' || f.c.id === 'khongminh' || f.c.id === 'qin' || f.c.id === 'hoailinh' || f.c.id === 'kim' ? (f.t < 18 ? 'tw' : f.t < 102 ? 'ult' : 'win') : f.c.id === 'wukong' ? (f.t < 10 ? 'crouch' : f.t < 28 ? 'dash' : f.t < 72 ? 'upper' : f.t < 86 ? 'throw' : f.t < 112 ? 'jump' : 'win') : (f.t < 18 ? 'crouch' : f.t < 98 ? 'ult' : 'win');
  if (f.mv === 'ult') switch (f.c.id) {
    case 'brucelee': return f.t < 10 ? 'tw' : f.t < 38 ? 'ult' : f.did === 1 ? 'win' : 'idle';
    case 'kim': return f.t < 82 ? 'ult' : 'win';
    case 'hoailinh': return f.t < 74 ? 'ult' : 'win';
    case 'qin': return f.t < 104 ? 'ult' : 'win';
    case 'khongminh': return f.t < 104 ? 'ult' : 'win';
    case 'wukong': return f.t < 16 ? 'ult' : f.t < 76 ? 'win' : f.t < 100 ? 'jump' : f.t < 118 ? 'upper' : 'win';
    case 'mao': return f.t < 104 ? 'ult' : 'win';
    case 'jesus': return f.t < 108 ? 'ult' : 'win';
    case 'u': return f.t <= 14 ? 'crouch' : lan(f) ? 'ball' : 'idle';
    case 'vang': return f.t < 12 ? 'win' : 'throw';
    case 'hong': return f.t < 34 ? 'crouch' : 'win';
    case 'gau': return f.t < 15 ? 'tw' : f.did === 1 ? (f.t < 104 ? (f.t >> 2 & 1 ? 'slap' : 'punch') : 'win') : f.t < 34 ? 'slap' : 'idle';
    case 'rach': return 'xin';
    case 'tu': return f.t < 8 || f.t > 108 || f.t % 24 > 15 ? 'idle' : 'ult';
    case 'ngua': return f.t < 8 ? 'idle' : 'ult';
    case 'ham': return f.t < 34 ? 'win' : f.t < 102 ? ((f.t - 34) / 12 & 1 ? 'win' : 'ult') : f.did === 1 ? 'win' : 'idle';
    case 'chill': return f.t < 27 ? 'win' : f.did !== 1 ? 'win' : f.t > 124 ? 'win' : [44, 62, 80, 98, 118].some(k => f.t >= k - 4 && f.t < k + 6) ? 'ult' : 'walk';
    case 'ech': return f.t < 14 ? 'crouch' : f.t < 104 ? 'ult' : 'win';
    case 'que': return f.t < 20 ? 'tw' : f.t < 104 ? 'ult' : 'win';
    case 'vit': return f.t < 24 ? 'mai' : f.t < 27 ? 'tw' : f.did === 1 ? (f.t < 116 ? (f.t >> 2 & 1 ? 'throw' : f.t >> 3 & 1 ? 'upper' : 'tw') : 'win') : f.t < 46 ? 'throw' : 'idle';
    case 'cho': return f.t < 15 ? 'tw' : f.did === 1 ? (f.t < 104 ? 'mad' : 'idle') : f.t < 34 ? 'mad' : 'crouch';
  }
  if (f.mv === 'sp') switch (f.c.id) {
    case 'brucelee': return f.t < 4 ? 'tw' : f.t < 22 ? (f.t >> 1 & 1 ? 'throw' : 'punch') : 'idle';
    case 'kim': return f.t < 14 ? 'win' : 'idle';
    case 'hoailinh': return f.t < 9 ? 'tw' : f.t < 20 ? 'throw' : 'idle';
    case 'qin': return f.t < 10 ? 'tw' : f.t < 24 ? 'throw' : 'idle';
    case 'khongminh': return f.t < 15 ? 'tw' : f.t < 30 ? 'throw' : 'idle';
    case 'wukong': return f.t < 8 ? 'tw' : f.t < 25 ? 'throw' : 'idle';
    case 'mao': return f.t < 10 ? 'tw' : f.t < 24 ? 'throw' : 'idle';
    case 'jesus': return f.t < 10 ? 'tw' : f.t < 24 ? 'throw' : 'idle';
    case 'tu': return f.t < 13 ? 'tw' : f.t < 26 ? 'throw' : 'breath';
    case 'ngua': return f.t < 9 ? 'tw' : f.t < 26 ? 'throw' : 'idle';
    case 'ham': return f.t < 32 ? 'breath' : 'idle';
    case 'chill': return f.did && f.t < 34 || f.t > 22 && f.t < 28 ? 'throw' : f.t < 24 ? 'walk' : 'idle';
    case 'ech': return f.t < 10 ? 'tw' : f.t < 32 ? (f.t > 27 || f.t >> 1 & 1 ? 'throw' : 'tw') : 'idle';
    case 'vang': return f.t < 6 ? 'crouch' : f.y < 0 ? 'spin' : 'crouch';
    case 'hong': return f.t < 12 ? 'tw' : f.t < 28 ? 'point' : 'idle';
    case 'gau': return f.t < 12 ? 'tw' : f.t < 27 ? 'slap' : 'idle';
    case 'cho': return f.t < 6 ? 'crouch' : f.t < 28 ? 'scoot' : 'idle';
  }
  if (f.mv === 'ult' && f.c.id !== 'cam') return f.c.id === 'xanh' ? (f.t < 16 || f.t > 98 ? 'breath' : 'ult') : 'ult';
  if (f.c.id === 'meo') { if (f.mv === 'sp') return f.t <= 24 ? 'meme' : 'idle'; if (f.mv === 'fk' && f.t > 5) return 'pounce'; }
  if (f.c.id === 'ly' && f.mv === 'sp') return f.t < 5 ? 'tw' : f.t < 28 ? 'throw' : 'idle';
  if (f.c.id === 'cam') {
    if (f.mv === 'ult') { if (f.t > 38 && f.did !== 1) return 'duck'; let p = 'idle'; for (const q of BOX) if (f.t >= q[0]) p = q[1]; return p; }
    if (f.mv === 'sp') return f.t < 9 ? 'duck' : f.t < 11 ? 'wind' : f.t < 26 ? 'hookR' : 'idle';
    if (f.mv === 'p2' && f.t > 4 && f.t <= 10) return 'hookL';
  }
  if (f.mv) return MV[f.mv].f.find(([n]) => f.t <= n)[1];
  if (w.over && w.win === idx(w, f)) return 'win'; if (f.y < 0) return 'jump'; if (f.duck) return 'crouch';
  if (f.tired > 0) return w.t % 24 < 12 ? 'crouch' : 'idle';
  if (f.dash > 0) return 'dash'; if (Math.abs(f.vx) > .8) return 'walk'; return 'idle';
}

// Máy: xếp hàng một chuỗi phím như người chơi. lv 0 dễ, 1 vừa, 2 khó; show=true (EvE Máy đấu Máy): thông minh, tránh spam mệt, xoay vòng đủ 4 chiêu U + 3 Tuyệt chiêu I + Shunpo Cancel + Không chiến!
function bot(lv, rnd = Math.random, show = false) {
  let q = [], wait = 0, stale = 0, curTag = '', ultBag = [], spBag = [];
  const T = show ? [14, 7, 3][lv] : [24, 12, 5][lv];
  const aggr = show ? [.68, .86, .96][lv] : [.42, .72, .92][lv];
  const grd = show ? [.26, .46, .62][lv] : [.18, .5, .78][lv];
  const tap = (k, n = 7, o = {}) => [[2, { ...o, [k]:1 }], [n, { ...o }]];
  const nextFrom = (bag, items) => {
    if (!bag.length) {
      bag.push(...items);
      for (let i = bag.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [bag[i], bag[j]] = [bag[j], bag[i]]; }
    }
    return bag.pop();
  };
  const nextUlt = () => {
    const u = nextFrom(ultBag, ['ult', 'ultu', 'ultd']);
    return u === 'ultu' ? [[2, { u:1, x:1 }], [12, {}]] : u === 'ultd' ? [[2, { d:1, x:1 }], [12, {}]] : [[2, { x:1 }], [12, {}]];
  };
  const setQ = (seq, tag = '') => { q = seq; curTag = tag; };
  return (w, me) => {
    const A = w.f[me], D = w.f[1 - me], id = A.c.id;
    const F = A.face > 0 ? 'r' : 'l', B = A.face > 0 ? 'l' : 'r', d = Math.abs(D.x - A.x);
    const out = o => { const r = {}; for (const k in o) r[k === 'F' ? F : k === 'B' ? B : k] = o[k]; return r; };
    const canRep = mv => !(A.spam >= 2 && A.lastSp === mv) && !(A.spam >= 3 && SPAM_MV.has(mv));
    const shot = w.pr.some(p => p.o === D && Math.abs(p.x - A.x) < 165 && (p.x - A.x) * A.face > -25);
    const dmv = D.mv && MV[D.mv];
    const danger = shot || isUlt(D.mv) || (dmv && d < 128);

    // Chống đứng nhìn nhau trong EvE: tăng bộ đếm nếu ở xa mà không có va chạm
    if (d > 195 && !A.mv && !D.mv) stale++; else stale = Math.max(0, stale - 2);

    // 1. Nổ Tách [O] cắt combo dài (>=5 hit trong EvE, >=4 hit bình thường) tốn 1/6 cây nộ!
    if ((A.stun || A.fall) && A.combo >= (show ? 5 : 4) && (lv > 0 || show) && A.rage >= BURST && rnd() < (show ? .035 : lv === 2 ? .06 : .03)) {
      setQ([[2, { w:1 }]], 'burst');
    } else if (A.tired > 0) {
      setQ([], ''); return out(d < 155 ? { B:1 } : {});
    } else if (A.stun || A.fall || A.down) {
      setQ([], '');
    } else if (curTag === 'ki' && (danger || d < 170 || A.rage >= 100)) {
      // Đang vận nộ Space mà địch tấn công / áp sát / đã đầy nộ -> ngắt vận nộ ngay!
      setQ([], ''); wait = 0;
    }

    if (!q.length && wait-- <= 0) {
      wait = (rnd() * T) | 0;
      const r = rnd();
      const cat = id === 'meo', wk = id === 'wukong';
      const parrySp = cat || id === 'ly' || id === 'ngua' || wk || id === 'khongminh';
      const dodgeSp = parrySp || id === 'cam' || id === 'chill';
      const near = dodgeSp || ['vang', 'hong', 'cho', 'gau', 'ech', 'qin', 'jesus', 'mao'].includes(id);
      const enemyWall = w.traps.find(tr => tr.alive && tr.o === D && tr.k === 'qwall' && Math.abs(tr.x - A.x) < 118 && (tr.x - A.x) * A.face > 0);
      const enemyBush = w.traps.find(tr => tr.alive && tr.o === D && tr.k === 'bush' && Math.abs(tr.x - A.x) < 96 && (tr.x - A.x) * A.face > 0);

      // 2. Phản ứng phòng thủ / Phản đòn / Né đạn & bẫy thông minh
      if (danger && rnd() < grd) {
        if (id === 'brucelee' && A.rage >= 100 && !isUlt(D.mv) && d < 180 && rnd() < .52) setQ([[2, { d:1, x:1 }], [12, {}]], 'ultd');
        else if (id === 'brucelee' && !isUlt(D.mv) && canRep('spd') && rnd() < .52) setQ([[2, { d:1, s:1 }], [18, {}], ...tap('p', 5), ...tap('p', 5), [2, { s:1 }], [14, {}]], 'spd');
        else if (isUlt(D.mv)) {
          if (d < 120 && A.shCd <= 0 && rnd() < .42) setQ([[2, { g:1, F:1 }], [10, {}]], 'shunpo');
          else setQ([[34, { B:1, ...(dmv?.lv === 'low' ? { d:1 } : {}) }]], 'guard');
        } else if (shot) {
          if (id === 'jesus' && canRep('spu') && rnd() < .62) setQ([[2, { u:1, s:1 }], [24, {}]], 'spu'); // Chúa Chìa Má phản sét!
          else if (parrySp && canRep('sp') && !(id === 'khongminh' && A.kmCd > 0) && rnd() < .65) setQ([[2, { s:1 }], [18, {}]], 'sp');
          else if (A.shCd <= 0 && rnd() < .42) setQ([[2, { g:1, F:1 }], [9, {}]], 'shunpo');
          else if (canRep('spa') && rnd() < .45) setQ([[2, { k:1, F:1 }], [10, { F:1 }], [2, { s:1 }], [16, {}]], 'spa'); // Nhảy qua đạn tung Không Trung Kỹ!
          else setQ([[14, { B:1 }]], 'guard');
        } else if (dmv && d < 128) {
          if (id === 'jesus' && canRep('spu') && rnd() < .52) setQ([[2, { u:1, s:1 }], [24, {}]], 'spu');
          else if (cat && canRep('sp') && rnd() < .6) setQ([[2, { s:1 }], [18, {}]], 'sp');
          else if (A.shCd <= 0 && rnd() < .35) setQ([[2, { g:1, F:1 }], [9, {}]], 'shunpo');
          else setQ([[14, { B:1, ...(dmv.lv === 'low' ? { d:1 } : {}) }]], 'guard');
        }
      }
      // 3. Né/vượt Tường Vạn Lý Trường Thành & Bụi Phục Binh (không cắm đầu đi ngu vào bẫy!)
      else if ((enemyWall || enemyBush) && rnd() < .78) {
        if (enemyWall && canRep('spd') && rnd() < .4) setQ([[2, { d:1, s:1 }], [20, {}]], 'spd');
        else if (A.shCd <= 0 && rnd() < .42) setQ([[2, { g:1, F:1 }], [9, {}]], 'shunpo');
        else setQ(canRep('spa') ? [[2, { k:1, F:1 }], [8, { F:1 }], [2, { k:1, F:1 }], [8, { F:1 }], [2, { s:1 }], [16, {}]] : [[2, { k:1, F:1 }], [8, { F:1 }], ...tap('p', 6, { F:1 }), [2, { d:1, p:1 }], [14, {}]], 'jumpover');
      }
      // 4. Đủ 100% Nộ -> Xoay vòng ĐỦ CẢ 3 TUYỆT CHIÊU (I / W+I / S+I) cực mãn nhãn!
      else if (A.rage >= 100 && r < aggr * (show ? .78 : .64) && d < (id === 'brucelee' ? 155 : ['wukong', 'mao', 'jesus', 'qin', 'khongminh', 'hoailinh'].includes(id) ? 350 : 265)) {
        if (id === 'brucelee') {
          if (d < 104) setQ(rnd() < .62 ? [[2, { x:1 }], [12, {}]] : [[2, { u:1, x:1 }], [12, {}]], 'ult');
          else if (d < 118) setQ([[2, { u:1, x:1 }], [12, {}]], 'ultu');
          else if (A.shCd <= 0 && rnd() < .65) setQ([[2, { g:1, F:1 }], [7, {}], [2, { x:1 }], [12, {}]], 'ult');
        } else if (id === 'khongminh') {
          const myT = w.traps.filter(tr => tr.o === A && tr.alive && tr.k !== 'qwall' && tr.k !== 'qterra').length;
          if (myT < 2) setQ([[2, { u:1, x:1 }], [12, {}]], 'ultu'); // Chưa có đồ -> bật Không Thành Kế rải miễn phí 3 đồ!
          else setQ(rnd() < .55 ? [[2, { d:1, x:1 }], [12, {}]] : [[2, { x:1 }], [12, {}]], 'ult');
        } else {
          setQ(nextUlt(), 'ult');
        }
      }
      // 5. Lối chơi riêng siêu thông minh cho từng tướng đặc biệt (luân phiên đủ 4 chiêu U!)
      else if (id === 'brucelee' && r < aggr * (show ? .86 : .92)) { // AI Lý Tiểu Long: tận dụng trọn bộ Be Water phá chiêu/né đạn ở cả 3 mức AI!
        if ((shot || (D.mv && !isUlt(D.mv) && d < 220)) && canRep('spd') && rnd() < .68) {
          setQ([[2, { d:1, s:1 }], [18, {}], ...tap('p', 5), [2, { s:1 }], [18, {}]], 'spd');
        } else if (d < 120 && canRep('sp') && rnd() < .65) {
          setQ([[2, { s:1 }], [14, {}], [2, { g:1, F:1 }], [6, {}], ...tap('p', 5), ...tap('p', 5), [2, { u:1, s:1 }], [14, {}]], 'sp');
        } else if (d > 110 && d < 245 && canRep('spa') && rnd() < .42) {
          setQ([[2, { k:1, F:1 }], [6, { F:1 }], [2, { s:1 }], [14, {}]], 'spa');
        } else if (d < 105 && canRep('spu') && rnd() < .58) {
          setQ([[2, { u:1, s:1 }], [12, {}], [2, { k:1, F:1 }], [6, { F:1 }], ...tap('p', 5), ...tap('p', 5)], 'spu');
        } else if (d > 120 && A.shCd <= 0 && rnd() < .62) {
          setQ([[2, { g:1, F:1 }], [6, {}], ...tap('p', 5), ...tap('p', 5), [2, { s:1 }], [14, {}]], 'rush');
        }
      }
      else if (id === 'kim' && r < aggr * (show ? .72 : .60)) { // AI Kim: câu giờ bằng Dân Khóc Vỗ Tay, Nhìn Chằm Chằm, Ống Nhòm & Doạ Bấm Nút để sạc thanh nộ x3!
        if (A.rage < 95 && d > 175 && canRep('spd') && rnd() < .42) setQ([[2, { d:1, s:1 }], [38, {}]], 'spd');
        else if (canRep('spa') && rnd() < .38) setQ([[2, { k:1 }], [8, {}], [2, { s:1 }], [20, {}]], 'spa');
        else if (d < 135 && canRep('spu') && rnd() < .48) setQ([[2, { u:1, s:1 }], [20, {}]], 'spu');
        else if (canRep('sp') && rnd() < .54) setQ([[2, { s:1 }], [22, {}]], 'sp');
      }
      else if (id === 'hoailinh' && r < aggr * (show ? .72 : .58)) { // AI Hoài Linh: tích góp xây Nhà Thờ Tổ (S+U / U / Air U), giữ khoảng cách chờ 100% biến hình DMG x4!
        if (!A.hlMax && d > 125 && canRep('spd') && rnd() < .48) setQ([[2, { d:1, s:1 }], [22, {}]], 'spd');
        else if (!A.hlMax && !A.hlBag && d > 110 && canRep('sp') && rnd() < .52) setQ([[2, { s:1 }], [18, {}]], 'sp');
        else if (A.hlBag && d < 120 && rnd() < .45) setQ([[10, { B:1 }]], 'hold');
        else if (A.hlBag && d > 165 && canRep('sp') && rnd() < .35) setQ([[2, { s:1 }], [18, {}]], 'sp');
        else if (d > 80 && d < 220 && canRep('spa') && rnd() < .46) setQ([[2, { k:1 }], [8, {}], [2, { s:1 }], [18, {}]], 'spa');
        else if (d < 135 && canRep('spu') && rnd() < .56) setQ([[2, { u:1, s:1 }], [18, {}]], 'spu');
        else if (A.hlMax && d > 110 && canRep('sp')) setQ([[2, { s:1 }], [18, {}]], 'sp');
      }
      else if (id === 'qin' && r < aggr * (show ? .68 : .52)) {
        const hasWall = w.traps.some(tr => tr.o === A && tr.alive && tr.k === 'qwall');
        const hasTerra = w.traps.some(tr => tr.o === A && tr.alive && tr.k === 'qterra');
        if (A.rage < 75 && A.hp > A.c.hp * .22 && d > 125 && canRep('spa') && rnd() < .46) {
          setQ([[2, { k:1 }], [9, {}], [2, { s:1 }], [20, {}]], 'spa'); // Nhảy tu Tiên Đan Thủy Ngân nạp nhanh +25% Nộ để xả Ult tích thực thể!
        } else if (!hasWall && d > 90 && d < 245 && canRep('spd') && rnd() < .62) {
          setQ([[2, { d:1, s:1 }], [22, {}]], 'spd'); // Dựng Vạn Lý Trường Thành!
        } else if (!hasTerra && d > 85 && d < 260 && canRep('spu') && rnd() < .62) {
          setQ([[2, { u:1, s:1 }], [20, {}]], 'spu'); // Triệu hồi Binh Mã Dũng!
        } else if (d > 105 && canRep('sp')) {
          setQ([[2, { s:1 }], [18, {}]], 'sp'); // Phóng Kiếm Đồng + Vệ Kiếm trên nền!
        } else if (d > 130) {
          setQ([[2, { g:1, F:1 }], [8, {}], ...tap('p', 6), ...tap('p', 6), [2, { u:1, p:1 }], [14, {}]], 'rush');
        }
      }
      else if (id === 'khongminh' && A.kmCd <= 0 && r < aggr * (show ? .72 : .58)) {
        const myT = w.traps.filter(tr => tr.o === A && tr.alive && tr.k !== 'qwall' && tr.k !== 'qterra');
        const hasG = myT.some(tr => tr.k === 'grass'), hasB = myT.some(tr => tr.k === 'bush'), hasL = myT.some(tr => tr.k === 'lantern');
        if (!hasG && d > 80 && canRep('spd')) setQ([[2, { d:1, s:1 }], [22, {}]], 'spd');
        else if (!hasB && d > 85 && canRep('spu')) setQ([[2, { u:1, s:1 }], [22, {}]], 'spu');
        else if (!hasL && d > 95 && canRep('spa')) setQ([[2, { k:1 }], [10, {}], [2, { s:1 }], [20, {}]], 'spa');
        else if (myT.length >= 2 && d < 320 && canRep('sp')) setQ(rnd() < .35 ? [[2, { B:1, s:1 }], [22, {}]] : [[2, { s:1 }], [22, {}]], 'sp');
        else setQ([[10, { B:1 }]], 'space');
      }
      else if (id === 'wukong' && r < aggr * (show ? .72 : .56)) { // AI Ngộ Không chơi đúng bài tương tác: Định Thân -> Ăn Đào / Đập Miếu Thổ Địa / Phóng Gậy Phá Định / Xả Lò Bát Quái bật MAX Hỏa Nhãn!
        if (D.wkFreeze > 12) {
          if (A.rage >= 100) setQ(nextUlt(), 'ult');
          else if (A.wkPeachCd <= 0 && A.wkEyeT <= 0 && rnd() < .48) setQ([[2, { d:1, s:1 }], [22, {}]], 'spd');
          else if (d < 165 && rnd() < .52) setQ([[2, { k:1, F:1 }], [8, { F:1 }], [2, { s:1 }], [18, {}]], 'spa');
          else setQ([[2, { s:1 }], [18, {}]], 'sp');
        } else if (A.wkFreezeCd <= 0 && d < (A.wkEyeT > 0 ? 390 : 330) && canRep('spu') && rnd() < .68) {
          setQ([[2, { u:1, s:1 }], [16, {}]], 'spu');
        } else if (A.wkPeachCd <= 0 && A.wkEyeT <= 0 && d > 130 && canRep('spd') && rnd() < .52) {
          setQ([[2, { d:1, s:1 }], [22, {}]], 'spd');
        } else if (d > 95 && d < 250 && canRep('spa') && rnd() < .45) {
          setQ([[2, { k:1, F:1 }], [9, { F:1 }], [2, { s:1 }], [18, {}]], 'spa');
        } else if (d > 100 && canRep('sp')) {
          setQ([[2, { s:1 }], [18, {}]], 'sp');
        }
      }
      else if ((id === 'jesus' || id === 'mao') && d > 95 && d < 275 && r < aggr * (show ? .56 : .38)) {
        const pick = nextFrom(spBag, ['sp', 'spu', 'spd', 'spa']);
        if (pick === 'sp' && canRep('sp')) setQ([[2, { s:1 }], [18, {}]], 'sp');
        else if (pick === 'spu' && canRep('spu')) setQ(canRep('spa') ? [[2, { u:1, s:1 }], [14, {}], [2, { k:1, F:1 }], [7, { F:1 }], [2, { s:1 }], [16, {}]] : [[2, { u:1, s:1 }], [14, {}], [2, { k:1, F:1 }], [7, { F:1 }], ...tap('p', 6, { F:1 }), [2, { d:1, p:1 }], [14, {}]], 'spu');
        else if (pick === 'spd' && canRep('spd')) setQ([[2, { d:1, s:1 }], [16, {}], [2, { k:1, F:1 }], [7, { F:1 }], ...tap('p', 6, { F:1 }), [2, { d:1, p:1 }], [14, {}]], 'spd');
        else if (canRep('spa')) setQ([[2, { k:1, F:1 }], [9, { F:1 }], [2, { s:1 }], [18, {}]], 'spa');
      }
      // 6. Vận Nộ [Space] khi ở xa an toàn (để EvE tung Tuyệt chiêu liên tục cực đã!)
      else if (d > 220 && A.rage < 92 && (lv > 0 || show) && stale < 55 && r < (show ? .24 : .12)) {
        setQ([[28, { c:1 }]], 'ki');
      }
      // 7. Phá Giáp (S+U) khi thấy đối thủ ôm thủ!
      else if (D.bs > 0 && d < 138 && canRep('spd') && r < aggr * .62) {
        setQ([[2, { d:1, s:1 }], [16, {}], [2, { k:1, F:1 }], [6, { F:1 }], ...tap('p', 6, { F:1 }), [2, { d:1, p:1 }], [14, {}]], 'spd');
      }
      // 8. Chống nhảy (W+U) nối Không chiến khi địch nhảy cao!
      else if (D.y < -28 && d < 116 && canRep('spu') && r < aggr * .85) {
        setQ(canRep('spa') ? [[2, { u:1, s:1 }], [14, {}], [2, { k:1, F:1 }], [7, { F:1 }], ...tap('p', 6, { F:1 }), [2, { s:1 }], [16, {}]] : [[2, { u:1, s:1 }], [14, {}], [2, { k:1, F:1 }], [7, { F:1 }], ...tap('p', 6, { F:1 }), [2, { d:1, p:1 }], [14, {}]], 'spu');
      }
      // 9. Cận chiến: Combo chuẩn Bleach vs Naruto đa dạng (Hất tung Air Combo, Shunpo Cancel, Low-opener, Air U!)
      else if (d < (cat ? 80 : wk ? 108 : 96) && r < aggr) {
        const c = rnd();
        if (c < .24 && (lv > 0 || show) && canRep('up')) {
          setQ([...tap('p', 6), ...tap('p', 6), [2, { u:1, p:1 }], [6, {}], [2, { k:1, F:1 }], [7, { F:1 }], ...tap('p', 6, { F:1 }), ...tap('p', 6, { F:1 }), [2, { d:1, p:1 }], [14, {}]], 'aircb');
        } else if (c < .42 && (lv > 0 || show) && A.rage >= 25 && canRep('sp')) {
          setQ([...tap('p', 6), ...tap('p', 6), [2, { s:1 }], [13, {}], [2, { g:1, F:1 }], [7, {}], ...tap('p', 6), ...tap('p', 6), ...tap('p', 16)], 'shunpocb');
        } else if (c < .58 && canRep('spu') && canRep('sj')) {
          setQ(canRep('spa') ? [[2, { d:1, p:1 }], [7, {}], ...tap('p', 6), [2, { u:1, s:1 }], [14, {}], [2, { k:1, F:1 }], [6, { F:1 }], [2, { s:1 }], [16, {}]] : [[2, { d:1, p:1 }], [7, {}], ...tap('p', 6), [2, { u:1, s:1 }], [16, {}]], 'lowspu');
        } else if (c < .74) {
          setQ([...tap('p', 6), ...tap('p', 6), ...tap('p', 14)], 'p123');
        } else if (c < .86 && canRep('spd')) {
          setQ([[2, { d:1, s:1 }], [18, {}]], 'spd');
        } else if (canRep('sp')) {
          setQ([...tap('p', 6), [2, { s:1 }], [16, {}]], 'psp');
        } else {
          setQ([...tap('p', 6), ...tap('p', 6), ...tap('p', 14)], 'p123');
        }
      }
      // 10. Tầm trung & Xa: Xoay vòng chiêu U đặc trưng, Không Trung Kỹ (Air U), Shunpo áp sát, Double Jump cross-up!
      else if (d > 155 && (r < aggr * .62 || stale > 55)) {
        stale = 0;
        const m = rnd();
        if (m < .34 && canRep('sp') && !(id === 'khongminh' && A.kmCd > 0) && !cat) {
          setQ([[2, { s:1 }], [18, {}]], 'sp');
        } else if (m < .56 && canRep('spa')) {
          setQ([[2, { k:1, F:1 }], [9, { F:1 }], [2, { s:1 }], [18, {}]], 'spa');
        } else if (m < .78 && A.shCd <= 0) {
          setQ([[2, { g:1, F:1 }], [8, {}], ...tap('p', 6), ...tap('p', 6)], 'shunpoin');
        } else {
          setQ([[2, { F:1 }], [2, {}], [2, { F:1 }], [9, { F:1 }], ...tap('p', 6), ...tap('p', 12)], 'dashin');
        }
      }
      else if (d > 95 && d <= 155 && r < aggr * .58) {
        const m = rnd();
        if (m < .3 && canRep('sp') && !(id === 'khongminh' && A.kmCd > 0)) setQ([[2, { s:1 }], [18, {}]], 'sp');
        else if (m < .55 && canRep('spa')) setQ([[2, { k:1, F:1 }], [8, { F:1 }], [2, { s:1 }], [16, {}]], 'spa');
        else if (m < .78) setQ([[2, { k:1, F:1 }], [10, { F:1 }], ...tap('p', 6, { F:1 }), [2, { d:1, p:1 }], [14, {}]], 'jumpin');
        else setQ([[2, { g:1, F:1 }], [8, {}]], 'shunpo');
      }
      else {
        setQ([[7 + ((rnd() * 11) | 0), rnd() < (d > 110 ? .84 : .62) ? { F:1 } : { B:1 }]], 'move');
      }
    }
    if (!q.length) return {};
    const o = q[0][1];
    if (--q[0][0] <= 0) { q.shift(); if (!q.length) curTag = ''; }
    return out(o);
  };
}
// Trùm thứ n (tính từ 0) của chế độ đánh boss: nhân vật k nhưng trâu hơn và đánh đau hơn, càng về sau càng gắt
const trum = (k, n) => ({ ...CHARS[k], name:'Trùm ' + CHARS[k].name, hp:Math.min(720, 288 + n * 39), pow:Math.min(1.65, 1 + n * .05), lv:Math.min(2, n / 3 | 0), boss:1 }); // lv: độ khôn của máy cầm trùm
if (typeof module !== 'undefined') module.exports = { CHARS, MV, mvOf, bodyH, world, step, bot, pose, trum, gayL, BURST, isUlt, placeTrap, addQinAura, maoLow };

const BAN = 'meme-bvn-28';

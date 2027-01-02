# AGENTS.md — Quy Chuẩn Thiết Kế, Vật Lý & Ánh Sáng

Tài liệu này khóa các nguyên tắc kiến trúc và cảm giác đánh (game feel) cho dự án. Mọi lần thêm nhân vật, bản đồ, chiêu thức hoặc chỉnh sửa đồ họa về sau đều phải tuân thủ các quy chuẩn dưới đây.

---

## 1. Triết Lý Cốt Lõi
* **Ưu tiên hài & siêu nhẹ**: Thuần HTML5 **2D Canvas 60 FPS**, không build-step, không nhét engine 3D/WASM nặng (như Filament WASM hay Three.js) vào luồng chiến đấu chính.
* **Tách rõ 2 nhóm nhân vật**:
  * Nhóm nhân vật lịch sử / thần thoại / tôn giáo (`jesus`, `khongminh`, `mao`, `wukong`, `qin`, `hoailinh`, `kim`, `brucelee` và các tướng cùng hệ sau này) **KHÔNG phải nhân vật meme**.
  * Chất hài của nhóm này đến từ **tương phản**: hình ảnh, ánh sáng sân khấu và trọng lượng vật lý nghiêm túc như điện ảnh × tình huống/chiêu thức mặn chát.
* **Ứng dụng vật lý theo tư duy (Filament PBR/Lighting Mindset)**: Mượn tư duy ánh sáng, bóng đổ, chất liệu bề mặt và động lượng từ các engine PBR như Google Filament rồi giả lập siêu nhẹ ngay trên 2D Canvas.
* **Cấm nhét emoji màu vô tri (`🔥`, `🐒`, `⭐`, `💥`, `🛡️`, `🤖`...) vào UI/HUD/Canvas**: Toàn bộ chữ hiển thị trong trận đấu, pop-up chiêu thức, HUD nội tại, nút bấm và bảng chiêu phải dùng chữ thuần sắc nét hoặc đồ họa Canvas/SVG tự vẽ — tuyệt đối không dán icon emoji vô tri.

---

## 2. Ranh Giới Kiến Trúc Bắt Buộc (Chống Lệch Rollback Online)
* **Toàn bộ logic chiến đấu, hitbox, khung hình, vật lý vị trí (`x`, `y`, `vx`, `vy`)** nằm trong `sim.js` và phải tất định 100%.
* **Toàn bộ vật lý hiển thị (Juice / Lighting / Squash & Stretch / Camera Recoil / Particles)** chỉ được sống ở lớp hiển thị trong `index.html` (`vfxSt`, `camKick`, `MAP_LIT`, `CHAR_MAT`, `stageLight`, `vigOf`, `glint`, `FL_CV`).
* **Cấm** thêm biến ngẫu nhiên hay trạng thái hiệu ứng hình ảnh vào `sim.js`. Mọi hiệu ứng mới chỉ nghe sự kiện từ `w.ev` trong `handle(e)` hoặc đọc trạng thái sẵn có của `w.f` trong `anim()` / `paint()`.

---

## 3. 5 Quy Chuẩn Vật Lý & Ánh Sáng (Bắt Buộc Khi Mở Rộng Game)

### 3.1. Bóng Tiếp Đất 2 Lớp & Ánh Sáng Môi Trường (`MAP_LIT` + `stageLight`)
* Không vẽ bóng oval đen phẳng một lớp. Mỗi nhân vật luôn có:
  1. **Soft Directional Shadow**: bóng mềm đổ lệch theo hướng ánh sáng của map (`MAP_LIT[id].dir`) hoặc ngược hướng nguồn sáng động mạnh nhất trên sân (`stageLight()`), mờ dần theo độ cao nhảy (`hf = max(0, 1 + f.y / 260)`).
  2. **Contact AO Core**: lõi bóng đậm sát gót chân, chỉ đậm khi đứng gần mặt sàn (`hf > 0.4`).
  3. **Floor Bounce Light**: vệt sáng hắt nhẹ trên mặt đất (`globalCompositeOperation = 'lighter'`) theo màu môi trường của map và tăng mạnh khi đứng gần chiêu phát sáng (lửa, sét, cột sáng, Mặt Trời Đỏ…).
* **Khi thêm Map mới**: Bắt buộc khai báo thêm mục tương ứng trong `MAP_LIT` (`sh`, `dir`, `bounce`, `dust`, `spot`).
* **Khi thêm Tuyệt chiêu / VFX phát sáng mạnh**: Đăng ký nguồn sáng vào `stageLight(ox, gy)` để bóng 2 nhân vật tự động đổ lệch và hắt sáng mặt sàn.

### 3.2. Ánh Sáng Sân Khấu Khi Tung Tuyệt Chiêu (`vigOf` + Spotlight)
* Khi `dark` (Tuyệt chiêu) kích hoạt, luôn dùng **Vignette cache sẵn (`vigOf()`)** kết hợp **Spotlight hình nón (`lighter`)** rọi thẳng xuống nhân vật đang diễn để tăng chiều sâu sân khấu và độ tương phản.

### 3.3. Đàn Hồi Bảo Toàn Thể Tích (Squash & Stretch) & Silhouette Hit-Flash
* Quản lý tập trung qua `vfxSt[i]` trong `anim()` và áp ở `paint()`:
  * Tiếp đất sau khi nhảy/ngã → nén ngang, lùn nhẹ + bụi chân.
  * Bật nhảy / chiêu hất tung → giãn dọc nhẹ.
  * Luôn **bảo toàn thể tích (`sx * sy ≈ 1`)**, ví dụ `qx = 1 + sq * 0.18; sy = 1 / qx`.
* Khi trúng đòn nặng / vỡ giáp / parry → bật **Silhouette Hit-Flash** (`vfxSt[i].flash`) vẽ qua 1 offscreen canvas dùng lại `FL_CV` (256×256) trong `spr()`.

### 3.4. Phân Loại Chất Liệu Tướng (`CHAR_MAT`) & Specular Glint
* **Khi thêm tướng mới**, luôn đăng ký vào `CHAR_MAT` trong `index.html`:
  * `metal` (Ngộ Không, Tần Thủy Hoàng, tướng dùng vũ khí kim loại/giáp): tự sinh **tia lửa kim loại dài nảy sàn (`mspk`)** khi đánh trúng hoặc đỡ đòn; các chiêu vũ khí gọi thêm `glint(x, y, r, a, col)` để lóe ánh kim.
  * `cloth` (Chúa Giê-su, Gia Cát Lượng, Hoài Linh, tướng hệ khí/vải/thần quang): hạt nhẹ (`jfeather`, lá, cánh hoa…) phải có **lực cản không khí** (`vx *= 0.93`, giới hạn tốc độ rơi chậm).
  * `heavy` (Mao Trạch Đông, tướng công nghiệp/nặng đô): mảnh vỡ có trọng lực cao hơn (`g = 0.52`) để tạo cảm giác nặng trịch.
  * `toon`: mặc định cho nhóm nhân vật còn lại.

### 3.5. Động Lượng Hạt Nảy Sàn & Giật Camera Có Hướng (`kickCam`)
* **Mảnh vỡ & tia lửa (`p`, `mspk`, `klog`)** trong `anim()` phải có trọng lực và **nảy trên mặt sàn (`y > -4`)** với hệ số đàn hồi và ma sát ngang (trừ hạt năng lượng bay lên như `ki` đánh dấu `noBounce: 1`).
* **Directional Camera Recoil (`kickCam(kx, ky)`)** dùng lò xo giảm chấn (`camKick`):
  * Đòn đánh ngang → đẩy camera theo **đúng hướng lực `dir`** (`kickCam(dir * ..., ...)`).
  * Mọi chiêu giáng từ trên trời xuống / đập đất nặng (Gậy khổng lồ, Thánh Giá, Ấn Ngọc Tỷ, Bia mộ, Đại Tự Báo, 5 Điều, Bát Quái, Đập sàn `bounce`/`thud`…) → **bắt buộc gọi `kickCam(0, 6..16)`** theo trục dọc Y thay vì chỉ rung `shake` ngẫu nhiên.

---

## 4. Ràng Buộc Hiệu Năng 60 FPS & Khả Năng Tiếp Cận
1. **Cấm cấp phát tài nguyên trong vòng lặp `paint()` / `anim()`**:
   * Không gọi `document.createElement('canvas')`, `new Image()`, hay `createRadialGradient()` mỗi khung hình. Luôn cache 1 lần theo kích thước/khóa như `vigOf()`, `layer()`, `FL_CV`.
2. **Giữ giới hạn pool hạt**: `fx.length <= 96`, `ghost.length <= 14`.
3. **Tôn trọng `prefers-reduced-motion` (`calm`)**: Khi `calm === true`, tắt rung màn hình (`shake`), `camKick`, và biến dạng `sq` để không gây chóng mặt.
4. **Kiểm chứng cú pháp sau mọi lần sửa `index.html`**: Chạy kiểm tra parse JS của các khối `<script>` inline trước khi bàn giao.

---

## 5. Cổng Kiểm Chứng Tự Động (`npm run lint` & `.githooks/pre-commit`)
* Repository cài sẵn linter thuần Node siêu nhẹ (`scripts/lint.js`, 0 thư viện ngoài) gắn vào Git hook `.githooks/pre-commit` (`core.hooksPath=.githooks`).
* Mỗi lần commit (hoặc chạy `npm run lint`), cổng tự động kiểm tra:
  1. Cú pháp JS (`sim.js`, `kit.js`, `mang.js`, `local-server.js`, mọi `<script>` inline trong `index.html`).
  2. Toàn bộ tướng trong `CHARS`: có đủ `SRC[id]` + file `art/*.webp` (>10KB), `FR[id]` đủ pose + chỉ số ô hợp lệ, chạy thử `sim.pose()` không ra pose thiếu, không trùng `id`, hero có `CHAR_MAT[id]`.
  3. Toàn bộ ảnh `art/*.webp` và file âm thanh trong `*_SFX` đều tồn tại & không rỗng.
  4. Cơ chế chống tàng hình: `need(id)` có `i.onerror` retry, `fetchPriority='high'`, kiểm tra `bm.width > 0`, trì hoãn tài nguyên phụ qua `needExtra()`, `newRound()` preload tướng, `spr()` có bóng chờ khi `!SH[id]`.
  5. Mọi map trong `MAPS` có `MAP_LIT[id]` và đủ cặp `map-<id>.webp` / `map-<id>-net.webp`.
  6. Tất định 100% trong `sim.js` (cấm `Math.random`, `Date.now`, `performance.now`, `document.`, `window.`) và cấm emoji màu trong `sim.js` / `kit.js`.
* **Cấm** dùng `--no-verify` để bỏ qua lỗi lint.

---

## 6. Quy Trình Bàn Giao & Git Push
* Sau khi hoàn tất chỉnh sửa và kiểm chứng không lỗi, **luôn chủ động** `git add`, `git commit` (mô tả ngắn gọn, rõ thay đổi) và **`git push origin master`** để đồng bộ ngay lên kho chính mà không cần chờ nhắc lại.


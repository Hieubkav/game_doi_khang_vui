// Thay cho phòng của Claude artifact: cùng các hàm (peers, presence, emit, on, join…) nhưng chạy qua WebSocket tới máy chủ của game.
(() => {
  const host = location.hostname;
  const isLocal = host === 'localhost' || host === '127.0.0.1' || host === '::1' || host.endsWith('.local') || /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host);
  const wsBase = typeof window.WS_BASE === 'string' && window.WS_BASE ? window.WS_BASE.replace(/\/+$/, '') : (isLocal ? `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}` : '');
  if (!wsBase) return;
  const ME = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join(''), rooms = new Map();
  function mk(name) {
    let ws, open = false, dead = false, mine = {}, dirty = false, snap = null, wait = 0, lui = 1500, full = false, ly = name === 'sanh' ? 'cho' : '', hen = 0; const others = new Map(), subs = {}, pf = new Set(), cf = new Set();
    const tell = () => { snap = null; if (wait) return; wait = 1; setTimeout(() => { wait = 0; const peers = api.peers(); pf.forEach(f => { try { f({ peers, joined:[], left:[], updated:[] }); } catch {} }); }, 0); };
    const flush = () => { dirty = false; if (open) ws.send(JSON.stringify({ s:mine })); };
    const con = v => { open = v; cf.forEach(f => { try { f(v); } catch {} }); };
    function connect() {
      clearTimeout(hen); if (dead || ly || ws && ws.readyState < 2) return; const s = ws = new WebSocket(`${wsBase}/ws/${name}?p=${ME}&b=1`);
      ws.onopen = () => { if (ws !== s) return; con(true); flush(); tell(); };
      ws.onmessage = ev => { if (ws !== s) return; let m; try { m = JSON.parse(ev.data); } catch { return; }
        if (m.e) return (subs[m.e[1]] || []).forEach(f => { try { f({ topic:m.e[1], data:m.e[2], peer:m.e[0], by:null, isMe:false, sameTab:false, kind:'viewer', guest:false }); } catch {} });
        if (m.b) { for (const [p, s] of m.b) if (p !== ME) s ? others.set(p, s) : others.delete(p); return tell(); } // sảnh gom tin, mỗi 1/4 giây một lần
        if (m.full) { full = true; lui = 300000; return tell(); }
        if (m.all) { full = false; lui = 1500; others.clear(); for (const [p, s] of m.all) others.set(p, s || {}); } else if (m.s) others.set(m.s[0], m.s[1] || {}); else if (m.x) others.delete(m.x); tell(); };
      ws.onclose = () => { if (ws !== s) return; if (open) con(false); others.clear(); tell(); if (!dead && !ly) { hen = setTimeout(connect, lui * (.8 + Math.random() * .4)); if (!full) lui = Math.min(60000, lui * 2); } }; // thử lại thưa dần để khỏi dội máy chủ
    }
    const cat = l => { ly = l; clearTimeout(hen); const s = ws; ws = null; if (s) try { s.close(1000); } catch {} if (open) con(false); others.clear(); tell(); };
    // Mỗi trình duyệt chỉ một tab được giữ mạng (khoá chung giữa các tab). Trình duyệt cũ không có khoá thì cứ nối.
    let luot = 0, tha = null;
    function khoa(cuop) {
      const n = ++luot; if (!navigator.locks) { ly = ''; return connect(); }
      const giu = () => { if (n !== luot) return; ly = ''; tell(); connect(); return new Promise(r => tha = r); };
      const mat = () => { if (n === luot) { tha = null; cat('tab'); khoa(false); } }; // tab khác giành mất: xếp hàng, tab kia đóng thì nối lại
      if (cuop) return navigator.locks.request('mdk-mang', { steal:true }, giu).catch(mat);
      navigator.locks.request('mdk-mang', { ifAvailable:true }, k => { if (k) return giu(); if (n === luot) { ly = 'tab'; tell(); navigator.locks.request('mdk-mang', giu).catch(mat); } }).catch(mat);
    }
    const api = { name, connected:() => open, get ly() { return ly; }, // ly: '' đang nối, 'tab' tab khác đang giữ, 'ngu' treo máy nên ngắt
      chiem() { if (ly) khoa(true); }, thuc() { if (ly === 'ngu') { ly = 'cho'; khoa(false); } },
      ngu() { if (ly) return; luot++; cat('ngu'); tha?.(); tha = null; }, get full() { return full; },
      peers() { return snap ||= [{ peer:ME, by:null, isMe:true, sameTab:true, kind:'viewer', guest:false, presence:mine }, ...[...others].map(([peer, presence]) => ({ peer, by:null, isMe:false, sameTab:false, kind:'viewer', guest:false, presence }))]; },
      async presence(patch) { mine = { ...mine }; for (const k in patch) if (patch[k] == null) delete mine[k]; else mine[k] = patch[k]; snap = null; if (!dirty) { dirty = true; queueMicrotask(flush); } },
      async emit(t, d) { if (open) ws.send(JSON.stringify({ e:[t, d] })); },
      on(t, f) { (subs[t] ||= []).push(f); return () => { subs[t] = subs[t].filter(g => g !== f); }; },
      onPeers(f) { pf.add(f); tell(); return () => pf.delete(f); }, onConnection(f) { cf.add(f); queueMicrotask(() => f(open)); return () => cf.delete(f); },
      async join(n) { let r = rooms.get(n); if (!r) rooms.set(n, r = mk(n)); return r; },
      async leave() { dead = true; rooms.delete(name); pf.clear(); cf.clear(); try { ws.close(1000); } catch {} } };
    ly ? khoa(false) : connect(); return api;
  }
  let lobby; window.claude = { use:async n => n === 'room' ? (lobby ||= mk('sanh')) : null };
})();

// Thay cho phòng của Claude artifact: cùng bộ API (peers, presence, emit, on, join…)
// - Khi chạy local/LAN (localhost, 192.168.x.x…): nối WebSocket tới local-server.js.
// - Khi chạy web tĩnh trên Vercel (không cần thuê server riêng!): dùng MQTT WSS công cộng để ghép phòng + tự nâng cấp WebRTC P2P DataChannel trực tiếp (2 máy cùng Wi-Fi nối thẳng nhau như chơi LAN ping 1-5ms!).
(() => {
  const host = location.hostname;
  const isLocal = host === 'localhost' || host === '127.0.0.1' || host === '::1' || host.endsWith('.local') || /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host);
  const wsBase = typeof window.WS_BASE === 'string' && window.WS_BASE ? window.WS_BASE.replace(/\/+$/, '') : (isLocal ? `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}` : '');
  const ME = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join('');
  const rooms = new Map();

  /* ==================== 1. CHẾ ĐỘ LOCAL / LAN WEBSOCKET SERVER ==================== */
  if (wsBase) {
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
          if (m.b) { for (const [p, s] of m.b) if (p !== ME) s ? others.set(p, s) : others.delete(p); return tell(); }
          if (m.full) { full = true; lui = 300000; return tell(); }
          if (m.all) { full = false; lui = 1500; others.clear(); for (const [p, s] of m.all) others.set(p, s || {}); } else if (m.s) others.set(m.s[0], m.s[1] || {}); else if (m.x) others.delete(m.x); tell(); };
        ws.onclose = () => { if (ws !== s) return; if (open) con(false); others.clear(); tell(); if (!dead && !ly) { hen = setTimeout(connect, lui * (.8 + Math.random() * .4)); if (!full) lui = Math.min(60000, lui * 2); } };
      }
      const cat = l => { ly = l; clearTimeout(hen); const s = ws; ws = null; if (s) try { s.close(1000); } catch {} if (open) con(false); others.clear(); tell(); };
      let luot = 0, tha = null;
      function khoa(cuop) {
        const n = ++luot; if (!navigator.locks) { ly = ''; return connect(); }
        const giu = () => { if (n !== luot) return; ly = ''; tell(); connect(); return new Promise(r => tha = r); };
        const mat = () => { if (n === luot) { tha = null; cat('tab'); khoa(false); } };
        if (cuop) return navigator.locks.request('mdk-mang', { steal:true }, giu).catch(mat);
        navigator.locks.request('mdk-mang', { ifAvailable:true }, k => { if (k) return giu(); if (n === luot) { ly = 'tab'; tell(); navigator.locks.request('mdk-mang', giu).catch(mat); } }).catch(mat);
      }
      const api = { name, connected:() => open, get ly() { return ly; },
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
    return;
  }

  /* ==================== 2. CHẾ ĐỘ KHÔNG SERVER TRÊN VERCEL (MQTT SIGNALING + WEBRTC P2P LAN/DIRECT) ==================== */
  const BROKERS = [
    'wss://broker.emqx.io:8084/mqtt',
    'wss://broker.hivemq.com:8884/mqtt',
  ];
  const TOPIC_NS = 'mdk/hieubkav/v2/';
  const ICE_CFG = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };
  const enc = new TextEncoder(), dec = new TextDecoder();

  // Bộ đóng gói MQTT 3.1.1 gọn nhẹ (~40 dòng), không cần thư viện ngoài
  function mqttLen(n) { const a = []; do { let b = n & 127; n >>= 7; if (n > 0) b |= 128; a.push(b); } while (n > 0); return a; }
  function mqttStr(s) { const b = enc.encode(s), o = new Uint8Array(2 + b.length); o[0] = b.length >> 8; o[1] = b.length & 255; o.set(b, 2); return o; }
  function mqttCat(...parts) { const n = parts.reduce((a, p) => a + p.length, 0), o = new Uint8Array(n); let i = 0; for (const p of parts) { o.set(p, i); i += p.length; } return o; }
  function mqttPkt(hdr, body) { const rl = new Uint8Array(mqttLen(body.length)); return mqttCat(new Uint8Array([hdr]), rl, body); }
  const pktConnect = cid => mqttPkt(0x10, mqttCat(mqttStr('MQTT'), new Uint8Array([4, 2, 0, 30]), mqttStr(cid)));
  const pktSub = (id, topic) => mqttPkt(0x82, mqttCat(new Uint8Array([id >> 8, id & 255]), mqttStr(topic), new Uint8Array([0])));
  const pktPub = (topic, str) => mqttPkt(0x30, mqttCat(mqttStr(topic), enc.encode(str)));
  const pktPing = new Uint8Array([0xC0, 0x00]);

  // Dùng chung 1 kết nối MQTT duy nhất cho cả sảnh (sanh) lẫn phòng đấu (tran-*) để cực nhanh & nhẹ!
  let sock = null, brokerIdx = 0, subSeq = 1, sockOpen = false, pingT = 0, reconnT = 0;
  let rxBuf = new Uint8Array(0);
  const topicHandlers = new Map(); // topic -> Set(fn)
  const connWatchers = new Set();

  function notifyConn(v) { sockOpen = v; connWatchers.forEach(f => { try { f(v); } catch {} }); }
  function parseMqtt(chunk) {
    rxBuf = rxBuf.length ? mqttCat(rxBuf, chunk) : chunk;
    while (rxBuf.length >= 2) {
      let mult = 1, rem = 0, pos = 1, b = 0;
      do {
        if (pos >= rxBuf.length) return;
        b = rxBuf[pos++];
        rem += (b & 127) * mult;
        mult *= 128;
      } while (b & 128);
      if (rxBuf.length < pos + rem) return;
      const hdr = rxBuf[0], type = hdr >> 4, body = rxBuf.subarray(pos, pos + rem);
      rxBuf = rxBuf.subarray(pos + rem);
      if (type === 2 && body.length >= 2 && body[1] === 0) { // CONNACK OK: đăng ký topic TRƯỚC rồi mới báo online & gửi 'hi'
        for (const tp of topicHandlers.keys()) { try { sock.send(pktSub(++subSeq, tp)); } catch {} }
        notifyConn(true);
      } else if (type === 3 && body.length >= 2) { // PUBLISH
        const tlen = (body[0] << 8) | body[1], qos = (hdr >> 1) & 3;
        const tp = dec.decode(body.subarray(2, 2 + tlen));
        const off = 2 + tlen + (qos ? 2 : 0);
        const hs = topicHandlers.get(tp);
        if (hs && hs.size) {
          let m; try { m = JSON.parse(dec.decode(body.subarray(off))); } catch { continue; }
          hs.forEach(fn => { try { fn(m); } catch {} });
        }
      }
    }
  }
  function ensureSock() {
    if (sock && sock.readyState < 2) return;
    clearTimeout(reconnT); clearInterval(pingT);
    const url = BROKERS[brokerIdx % BROKERS.length];
    rxBuf = new Uint8Array(0);
    const s = sock = new WebSocket(url, ['mqtt']);
    s.binaryType = 'arraybuffer';
    s.onopen = () => {
      if (sock !== s) return;
      try { s.send(pktConnect('mdk_' + ME.slice(0, 10) + '_' + (Math.random() * 9999 | 0))); } catch {}
      pingT = setInterval(() => { if (sock === s && sockOpen) try { s.send(pktPing); } catch {} }, 18000);
    };
    s.onmessage = ev => {
      if (sock !== s || !ev.data) return;
      if (typeof Blob !== 'undefined' && ev.data instanceof Blob) { ev.data.arrayBuffer().then(ab => { if (sock === s) parseMqtt(new Uint8Array(ab)); }); return; }
      const d = ev.data;
      if (ArrayBuffer.isView(d)) parseMqtt(new Uint8Array(d.buffer, d.byteOffset, d.byteLength));
      else if (d.byteLength != null) parseMqtt(new Uint8Array(d));
    };
    s.onerror = () => { try { s.close(); } catch {} };
    s.onclose = () => {
      if (sock !== s) return;
      clearInterval(pingT);
      if (sockOpen) notifyConn(false);
      brokerIdx++;
      if (topicHandlers.size > 0) reconnT = setTimeout(ensureSock, 1400);
    };
  }
  function pub(topic, obj) {
    if (sock && sockOpen) try { sock.send(pktPub(topic, JSON.stringify(obj))); } catch {}
  }

  function mkP2P(name) {
    const topic = TOPIC_NS + name, isMatch = name.startsWith('tran-');
    let dead = false, mine = {}, dirty = false, snap = null, wait = 0, ly = name === 'sanh' ? 'cho' : '';
    const others = new Map(); // peer -> { s, at }
    const subs = {}, pf = new Set(), cf = new Set();
    // WebRTC P2P trực tiếp cho phòng đấu (tran-*): 2 máy cùng Wi-Fi tự nối thẳng LAN 1-5ms!
    const pcs = new Map(), dcs = new Map(), iceQs = new Map();
    const hasP2P = () => { for (const dc of dcs.values()) if (dc.readyState === 'open') return true; return false; };

    const tell = () => {
      snap = null; if (wait) return; wait = 1;
      setTimeout(() => { wait = 0; const peers = api.peers(); pf.forEach(f => { try { f({ peers, joined:[], left:[], updated:[] }); } catch {} }); }, 0);
    };
    const sendDirect = obj => {
      let sent = false;
      const str = JSON.stringify(obj);
      for (const dc of dcs.values()) {
        if (dc.readyState === 'open') { try { dc.send(str); sent = true; } catch {} }
      }
      return sent;
    };
    const flush = () => {
      dirty = false; if (dead || ly) return;
      const pkt = { p:ME, k:'s', s:mine };
      if (!isMatch || !sendDirect(pkt)) pub(topic, pkt);
    };
    const deliver = m => {
      if (!m || m.p === ME || dead) return;
      const now = Date.now();
      if (m.k === 'bye') {
        others.delete(m.p);
        try { pcs.get(m.p)?.close(); } catch {} pcs.delete(m.p); dcs.delete(m.p); iceQs.delete(m.p);
        return tell();
      }
      if (m.k === 'hi') {
        others.set(m.p, { s:m.s || {}, at:now });
        pub(topic, { p:ME, k:'s', s:mine });
        if (isMatch) startRtc(m.p);
        return tell();
      }
      if (m.k === 's') {
        const had = others.has(m.p);
        others.set(m.p, { s:m.s || {}, at:now });
        if (isMatch && !had) startRtc(m.p);
        return tell();
      }
      if (m.k === 'e') {
        const cur = others.get(m.p); if (cur) cur.at = now;
        (subs[m.t] || []).forEach(f => { try { f({ topic:m.t, data:m.d, peer:m.p, by:null, isMe:false, sameTab:false, kind:'viewer', guest:false }); } catch {} });
        return;
      }
      if (m.k === 'rtc' && m.to === ME && isMatch) handleRtc(m.p, m.d);
    };

    function bindDc(peerId, dc) {
      dcs.set(peerId, dc);
      dc.onopen = () => { try { dc.send(JSON.stringify({ p:ME, k:'s', s:mine })); } catch {} window.__p2pActive = true; };
      dc.onmessage = ev => { let m; try { m = JSON.parse(ev.data); } catch { return; } deliver(m); };
      dc.onclose = () => { if (dcs.get(peerId) === dc) dcs.delete(peerId); window.__p2pActive = hasP2P(); };
    }
    function makePc(peerId) {
      let pc = pcs.get(peerId); if (pc) return pc;
      if (typeof RTCPeerConnection === 'undefined') return null;
      pc = new RTCPeerConnection(ICE_CFG);
      pcs.set(peerId, pc);
      pc.onicecandidate = ev => { if (ev.candidate) pub(topic, { p:ME, k:'rtc', to:peerId, d:{ ice:ev.candidate } }); };
      pc.ondatachannel = ev => bindDc(peerId, ev.channel);
      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
          try { pc.close(); } catch {} pcs.delete(peerId); dcs.delete(peerId); window.__p2pActive = hasP2P();
        }
      };
      return pc;
    }
    async function startRtc(peerId) {
      if (ME >= peerId || pcs.has(peerId)) return; // Chỉ máy có ID nhỏ hơn chủ động gửi Offer để không đụng nhau
      const pc = makePc(peerId); if (!pc) return;
      try {
        const dc = pc.createDataChannel('mdk-fast', { ordered:false, maxRetransmits:0 });
        bindDc(peerId, dc);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        pub(topic, { p:ME, k:'rtc', to:peerId, d:{ sdp:pc.localDescription } });
      } catch {}
    }
    async function handleRtc(peerId, d) {
      const pc = makePc(peerId); if (!pc || !d) return;
      try {
        if (d.sdp) {
          await pc.setRemoteDescription(new RTCSessionDescription(d.sdp));
          const q = iceQs.get(peerId);
          if (q) { iceQs.delete(peerId); for (const c of q) try { await pc.addIceCandidate(new RTCIceCandidate(c)); } catch {} }
          if (d.sdp.type === 'offer') {
            const ans = await pc.createAnswer();
            await pc.setLocalDescription(ans);
            pub(topic, { p:ME, k:'rtc', to:peerId, d:{ sdp:pc.localDescription } });
          }
        } else if (d.ice) {
          if (!pc.remoteDescription) { (iceQs.get(peerId) || iceQs.set(peerId, []).get(peerId)).push(d.ice); }
          else await pc.addIceCandidate(new RTCIceCandidate(d.ice));
        }
      } catch {}
    }

    const onConn = v => {
      cf.forEach(f => { try { f(v); } catch {} });
      if (v && !dead && !ly) {
        pub(topic, { p:ME, k:'hi', s:mine });
        setTimeout(() => { if (!dead && !ly && sockOpen) pub(topic, { p:ME, k:'hi', s:mine }); }, 280);
      }
      tell();
    };
    const hb = setInterval(() => {
      if (dead || ly) return;
      const now = Date.now();
      let chg = false;
      for (const [id, o] of others) { if (now - o.at > 9500) { others.delete(id); chg = true; } }
      if (chg) tell();
      if (sockOpen && (!isMatch || !hasP2P())) pub(topic, { p:ME, k:'s', s:mine });
      else if (isMatch && hasP2P()) sendDirect({ p:ME, k:'s', s:mine });
    }, 2600);

    function startSub() {
      if (dead || ly) return;
      let set = topicHandlers.get(topic);
      if (!set) topicHandlers.set(topic, set = new Set());
      set.add(deliver);
      connWatchers.add(onConn);
      ensureSock();
      if (sockOpen) {
        try { sock.send(pktSub(++subSeq, topic)); } catch {}
        pub(topic, { p:ME, k:'hi', s:mine });
        onConn(true);
      }
    }
    function stopSub(reason) {
      ly = reason;
      pub(topic, { p:ME, k:'bye' });
      const set = topicHandlers.get(topic); if (set) { set.delete(deliver); if (!set.size) topicHandlers.delete(topic); }
      connWatchers.delete(onConn);
      others.clear();
      for (const pc of pcs.values()) try { pc.close(); } catch {}
      pcs.clear(); dcs.clear(); window.__p2pActive = false;
      tell();
    }

    let luot = 0, tha = null;
    function khoa(cuop) {
      const n = ++luot; if (!navigator.locks) { ly = ''; return startSub(); }
      const giu = () => { if (n !== luot) return; ly = ''; startSub(); tell(); return new Promise(r => tha = r); };
      const mat = () => { if (n === luot) { tha = null; stopSub('tab'); khoa(false); } };
      if (cuop) return navigator.locks.request('mdk-mang', { steal:true }, giu).catch(mat);
      navigator.locks.request('mdk-mang', { ifAvailable:true }, k => { if (k) return giu(); if (n === luot) { ly = 'tab'; tell(); navigator.locks.request('mdk-mang', giu).catch(mat); } }).catch(mat);
    }

    if (typeof addEventListener === 'function') addEventListener('beforeunload', () => { if (!dead && sockOpen) pub(topic, { p:ME, k:'bye' }); });

    const api = {
      name,
      connected: () => sockOpen || hasP2P(),
      get p2p() { return hasP2P(); },
      get ly() { return ly || (sockOpen || hasP2P() ? '' : 'cho'); },
      chiem() { if (ly) khoa(true); },
      thuc() { if (ly === 'ngu') { ly = 'cho'; khoa(false); } },
      ngu() { if (ly) return; luot++; stopSub('ngu'); tha?.(); tha = null; },
      get full() { return false; },
      peers() {
        return snap ||= [
          { peer:ME, by:null, isMe:true, sameTab:true, kind:'viewer', guest:false, presence:mine },
          ...[...others].map(([peer, o]) => ({ peer, by:null, isMe:false, sameTab:false, kind:'viewer', guest:false, presence:o.s })),
        ];
      },
      async presence(patch) {
        mine = { ...mine };
        for (const k in patch) if (patch[k] == null) delete mine[k]; else mine[k] = patch[k];
        snap = null;
        if (!dirty) { dirty = true; queueMicrotask(flush); }
      },
      async emit(t, d) {
        if (dead || ly) return;
        const pkt = { p:ME, k:'e', t, d };
        if (!sendDirect(pkt)) pub(topic, pkt);
      },
      on(t, f) { (subs[t] ||= []).push(f); return () => { subs[t] = subs[t].filter(g => g !== f); }; },
      onPeers(f) { pf.add(f); tell(); return () => pf.delete(f); },
      onConnection(f) { cf.add(f); queueMicrotask(() => f(sockOpen || hasP2P())); return () => cf.delete(f); },
      async join(n) { let r = rooms.get(n); if (!r) rooms.set(n, r = mkP2P(n)); return r; },
      async leave() {
        dead = true; clearInterval(hb); rooms.delete(name); stopSub('dead');
        pf.clear(); cf.clear();
      },
    };
    ly ? khoa(false) : startSub();
    return api;
  }

  let lobby;
  window.claude = { use:async n => n === 'room' ? (lobby ||= mkP2P('sanh')) : null };
})();

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { WebSocketServer } = require('ws');

const PORT = Number(process.env.PORT) || 3456;
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const isLab = urlPath === '/phong-tap' || urlPath.startsWith('/phong-tap/') || urlPath === '/may-dau-may';
  const rel = (urlPath === '/' || isLab) ? 'index.html' : urlPath.replace(/^\/+/, '');
  const fullPath = path.resolve(ROOT, rel);

  if (!fullPath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(fullPath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not Found');
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.json' ? 'no-store' : 'public, max-age=3600',
    });
    fs.createReadStream(fullPath).pipe(res);
  });
});

// Local/LAN WebSocket room relay matching noi-cf.js protocol
const rooms = new Map();
const wss = new WebSocketServer({ noServer: true });

server.on('upgrade', (req, socket, head) => {
  const parsed = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (!parsed.pathname.startsWith('/ws/')) {
    socket.destroy();
    return;
  }
  const roomName = decodeURIComponent(parsed.pathname.slice(4));
  const peerId = parsed.searchParams.get('p') || Math.random().toString(36).slice(2);
  wss.handleUpgrade(req, socket, head, (ws) => {
    wss.emit('connection', ws, roomName, peerId);
  });
});

function broadcast(room, excludePeerId, payload) {
  const msg = JSON.stringify(payload);
  for (const [id, client] of room) {
    if (id !== excludePeerId && client.ws.readyState === 1) {
      client.ws.send(msg);
    }
  }
}

wss.on('connection', (ws, roomName, peerId) => {
  if (!rooms.has(roomName)) rooms.set(roomName, new Map());
  const room = rooms.get(roomName);

  const others = [];
  for (const [id, client] of room) {
    if (id !== peerId) others.push([id, client.state]);
  }
  room.set(peerId, { ws, state: {} });
  ws.send(JSON.stringify({ all: others }));

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }
    const me = room.get(peerId);
    if (!me) return;
    if (msg.s && typeof msg.s === 'object') {
      me.state = msg.s;
      broadcast(room, peerId, { s: [peerId, msg.s] });
    } else if (Array.isArray(msg.e) && msg.e.length >= 2) {
      broadcast(room, peerId, { e: [peerId, msg.e[0], msg.e[1]] });
    }
  });

  ws.on('close', () => {
    if (room.get(peerId)?.ws === ws) {
      room.delete(peerId);
      broadcast(room, peerId, { x: peerId });
      if (room.size === 0) rooms.delete(roomName);
    }
  });
});

function getLanIPs() {
  const ips = [];
  for (const nets of Object.values(os.networkInterfaces())) {
    for (const net of nets || []) {
      if (net.family === 'IPv4' && !net.internal) ips.push(net.address);
    }
  }
  return ips;
}

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  Meme Doi Khang (Local + LAN) dang chay tai:`);
  console.log(`  - May nay:  http://localhost:${PORT}`);
  for (const ip of getLanIPs()) {
    console.log(`  - Mang LAN: http://${ip}:${PORT}`);
  }
  console.log(`\n  Nhan Ctrl+C de tat server.\n`);
});

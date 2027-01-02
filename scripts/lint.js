#!/usr/bin/env node
'use strict';
// Zero-dependency architecture, asset, sprite-loading & determinism linter for game_doi_khang_vui.
// Runs in <200ms via `npm run lint` and `.githooks/pre-commit`.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const errors = [];
const warnings = [];
const fail = (rule, msg) => errors.push(`[${rule}] ${msg}`);
const warn = (rule, msg) => warnings.push(`[${rule}] ${msg}`);

const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = rel => fs.existsSync(path.join(ROOT, rel));
const sizeOf = rel => { try { return fs.statSync(path.join(ROOT, rel)).size; } catch { return 0; } };

// 1. LINT-SYNTAX: parse core JS files + all inline <script> blocks in index.html
const jsFiles = ['sim.js', 'kit.js', 'mang.js', 'local-server.js'].filter(exists);
for (const f of jsFiles) {
  try { new Function(read(f)); }
  catch (e) { fail('LINT-SYNTAX', `${f}: ${e.message}`); }
}
const html = read('index.html');
{
  const re = /<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  let m, i = 0;
  while ((m = re.exec(html))) {
    i++;
    if (!m[1].trim()) continue;
    try { new Function(m[1]); }
    catch (e) { fail('LINT-SYNTAX', `index.html <script #${i}>: ${e.message}`); }
  }
}

// 2. LINT-SIM-DET: determinism & rollback safety in sim.js
const simSrc = read('sim.js');
{
  const lines = simSrc.split(/\r?\n/);
  lines.forEach((line, idx) => {
    const ln = idx + 1;
    const stripped = line.replace(/\/\/.*$/, '');
    if (/\bDate\.now\b|\bperformance\.now\b|\bdocument\.|\bwindow\./.test(stripped)) {
      fail('LINT-SIM-DET', `sim.js:${ln} forbidden browser/clock API: ${line.trim()}`);
    }
    if (/\bMath\.random\b/.test(stripped) && !/function\s+bot\([^)]*Math\.random/.test(stripped)) {
      fail('LINT-SIM-DET', `sim.js:${ln} forbidden Math.random() inside deterministic sim: ${line.trim()}`);
    }
  });
}

// 3. Load sim.js runtime exports
let sim;
try { sim = require(path.join(ROOT, 'sim.js')); }
catch (e) { fail('LINT-SIM-LOAD', `Cannot require sim.js: ${e.message}`); }

const CHARS = sim?.CHARS || [];
const seenIds = new Set();
for (const ch of CHARS) {
  if (seenIds.has(ch.id)) fail('LINT-CHAR-DUP', `Duplicate fighter id: ${ch.id}`);
  seenIds.add(ch.id);
}

// Extract SRC, FR, MAPS, MAP_LIT, CHAR_MAT from index.html
const extractObj = name => {
  const m = html.match(new RegExp(`const\\s+${name}\\s*=\\s*(\\{[\\s\\S]*?\\});`));
  if (!m) { fail('LINT-PARSE', `Missing \`const ${name} = {...};\` in index.html`); return null; }
  try { return new Function(`return (${m[1]});`)(); }
  catch (e) { fail('LINT-PARSE', `Failed to parse ${name}: ${e.message}`); return null; }
};
const SRC = extractObj('SRC');
const FR = extractObj('FR');
const MAP_LIT = extractObj('MAP_LIT');
const CHAR_MAT = extractObj('CHAR_MAT');
let MAPS = null;
{
  const m = html.match(/const\s+MAPS\s*=\s*(\[[\s\S]*?\]);/);
  if (!m) fail('LINT-PARSE', 'Missing `const MAPS = [...];` in index.html');
  else {
    try { MAPS = new Function(`return (${m[1]});`)(); }
    catch (e) { fail('LINT-PARSE', `Failed to parse MAPS: ${e.message}`); }
  }
}

// 4. LINT-CHAR-SRC & LINT-CHAR-FR & LINT-CHAR-POSE: every fighter must exist, load, and have valid frames
const REQ_POSES = ['idle','walk','jump','crouch','pw','punch','pf','kick','sweep','upper','tw','throw','block','hurt','ko','win','breath','ult','dash'];
for (const ch of CHARS) {
  const id = ch.id;
  const src = SRC?.[id];
  if (!src || !src[0]) {
    fail('LINT-CHAR-SRC', `Fighter '${id}' missing from SRC in index.html`);
  } else {
    const imgPath = `art/${src[0]}.webp`;
    if (!exists(imgPath)) fail('LINT-CHAR-SRC', `Missing sprite sheet for '${id}': ${imgPath}`);
    else if (sizeOf(imgPath) < 10240) fail('LINT-CHAR-SRC', `Sprite sheet too small/corrupt for '${id}': ${imgPath} (${sizeOf(imgPath)}B)`);
  }

  const fr = FR?.[id];
  if (!fr) {
    fail('LINT-CHAR-FR', `Fighter '${id}' missing from FR in index.html`);
    continue;
  }
  const maxCell = id === 'xanh' ? 19 : 15;
  for (const p of REQ_POSES) {
    if (fr[p] === undefined) fail('LINT-CHAR-FR', `Fighter '${id}' missing required pose '${p}' in FR`);
  }
  for (const [p, v] of Object.entries(fr)) {
    const arr = Array.isArray(v) ? v : [v];
    for (const cell of arr) {
      if (!Number.isInteger(cell) || cell < 0 || cell > maxCell) {
        fail('LINT-CHAR-FR', `Fighter '${id}' pose '${p}' has invalid cell index ${cell} (allowed 0..${maxCell})`);
      }
    }
  }

  // Runtime sim.pose() coverage across common combat states
  if (sim?.world && sim?.pose) {
    const op = CHARS[0] === ch ? CHARS[1] : CHARS[0];
    const samples = [
      f => {},
      f => { f.vx = 3; },
      f => { f.y = -20; },
      f => { f.duck = true; },
      f => { f.dash = 5; },
      f => { f.bs = 5; },
      f => { f.stun = 5; },
      f => { f.down = 5; },
      f => { f.ch = 5; },
      ...['sp','spu','spd','spa'].flatMap(mv =>
        [1, 6, 12, 20, 30].map(t => (f => { f.mv = mv; f.t = t; }))
      ),
      ...['ult','ultu','ultd'].flatMap(mv =>
        [1, 6, 12, 20, 30, 46, 70, 96, 112].map(t => (f => { f.mv = mv; f.t = t; f.did = 1; }))
      ),
    ];
    const bad = new Set();
    for (const fn of samples) {
      const w = sim.world(ch, op);
      fn(w.f[0]);
      const p = sim.pose(w, w.f[0]);
      if (fr[p] === undefined) bad.add(p);
    }
    if (bad.size) fail('LINT-CHAR-POSE', `Fighter '${id}' sim.pose() returned unmapped pose(s): ${[...bad].join(', ')}`);
  }

  if (['wukong','mao','jesus','hcm','khongminh','qin','hoailinh','kim','brucelee'].includes(id) && !CHAR_MAT?.[id]) {
    fail('LINT-CHAR-MAT', `Hero fighter '${id}' missing from CHAR_MAT in index.html`);
  }
}

// 5. LINT-ASSET-IMG: every literal art/*.webp referenced in index.html exists
{
  const refs = new Set([...html.matchAll(/['"](art\/[a-z0-9._-]+\.webp)['"]/gi)].map(m => m[1]));
  for (const rel of refs) {
    if (!exists(rel)) fail('LINT-ASSET-IMG', `Missing referenced image: ${rel}`);
    else if (sizeOf(rel) < 1024) fail('LINT-ASSET-IMG', `Referenced image too small/corrupt: ${rel} (${sizeOf(rel)}B)`);
  }
}

// 6. LINT-MAP-LIT: every map has lighting config & both base + sharp textures
if (Array.isArray(MAPS)) {
  for (const m of MAPS) {
    if (!MAP_LIT?.[m.id]) fail('LINT-MAP-LIT', `Map '${m.id}' missing from MAP_LIT in index.html`);
    for (const suffix of ['', '-net']) {
      const rel = `art/map-${m.id}${suffix}.webp`;
      if (!exists(rel)) fail('LINT-MAP-LIT', `Missing map texture: ${rel}`);
    }
  }
}

// 7. LINT-ASSET-SFX: every *_SFX array entry maps to a real mp3 >500B
const sfxMap = {
  JESUS_SFX: 'jesus',
  KM_SFX: 'khongminh',
  QIN_SFX: 'qin',
  WK_SFX: 'wukong',
  MAO_SFX: 'mao',
  HL_SFX: 'hoailinh',
  KIM_SFX: 'kim',
  BL_SFX: 'brucelee',
};
for (const [varName, dir] of Object.entries(sfxMap)) {
  const m = html.match(new RegExp(`const\\s+${varName}\\s*=\\s*(\\[[\\s\\S]*?\\]);`));
  if (!m) { fail('LINT-ASSET-SFX', `Missing ${varName} in index.html`); continue; }
  let arr;
  try { arr = new Function(`return (${m[1]});`)(); }
  catch (e) { fail('LINT-ASSET-SFX', `Failed to parse ${varName}: ${e.message}`); continue; }
  for (const k of arr) {
    const rel = `sfx/${dir}/${k}.mp3`;
    if (!exists(rel)) fail('LINT-ASSET-SFX', `Missing SFX listed in ${varName}: ${rel}`);
    else if (sizeOf(rel) < 500) fail('LINT-ASSET-SFX', `SFX file suspiciously small/empty: ${rel} (${sizeOf(rel)}B)`);
  }
}

// 8. LINT-LOAD-GUARD: anti-invisibility contract for need() / spr() / newRound()
{
  const needBlock = html.match(/function\s+need\(id\)\s*\{[\s\S]*?\n\}/)?.[0] || '';
  if (!needBlock) fail('LINT-LOAD-GUARD', 'Missing function need(id) in index.html');
  else {
    if (!/i\.onerror\s*=/.test(needBlock)) fail('LINT-LOAD-GUARD', 'need(id) must define i.onerror retry so WAIT[id] never gets stuck forever');
    if (!/bm\s*&&\s*bm\.width\s*>\s*0/.test(needBlock)) fail('LINT-LOAD-GUARD', 'need(id) must verify createImageBitmap width > 0 before storing in SH[id]');
    if (!/fetchPriority\s*=\s*['"]high['"]/.test(needBlock)) fail('LINT-LOAD-GUARD', 'need(id) should set i.fetchPriority = "high" so body sprite loads before extra props/SFX');
    if (!/needExtra\(/.test(needBlock)) fail('LINT-LOAD-GUARD', 'need(id) must defer secondary props/SFX via needExtra(id) after main sheet loads');
  }
  const sprBlock = html.match(/function\s+spr\([^)]*\)\s*\{[\s\S]*?\n\}/)?.[0] || '';
  if (!/if\s*\(!SH\[id\]\)\s*\{/.test(sprBlock)) fail('LINT-LOAD-GUARD', 'spr() must render a loading placeholder when !SH[id] instead of silently returning blank');
  const nrBlock = html.match(/function\s+newRound\(\)\s*\{[\s\S]*?\n\}/)?.[0] || '';
  if (!/need\(/.test(nrBlock)) fail('LINT-LOAD-GUARD', 'newRound() must preload active fighters via need(ch?.id)');
}

// 9. LINT-UI-EMOJI: block meme emojis in sim.js / kit.js (AGENTS.md §1)
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{26A1}\u{2B50}\u{2728}]/u;
for (const f of ['sim.js', 'kit.js']) {
  const lines = read(f).split(/\r?\n/);
  lines.forEach((line, i) => {
    if (EMOJI_RE.test(line)) fail('LINT-UI-EMOJI', `${f}:${i + 1} contains banned emoji: ${line.trim().slice(0, 80)}`);
  });
}

// 10. LINT-KIT-SLUG: ensure every fighter has a slug/passive entry in kit.js (warning if missing)
const kitSrc = read('kit.js');
for (const ch of CHARS) {
  if (!new RegExp(`\\b${ch.id}\\s*:`).test(kitSrc) && !kitSrc.includes(`'${ch.id}'`)) {
    warn('LINT-KIT-META', `Fighter '${ch.id}' has no explicit custom entry in kit.js (will use generic fallback)`);
  }
}

for (const w of warnings) console.warn('WARN ', w);
if (errors.length) {
  for (const e of errors) console.error('ERROR', e);
  console.error(`\nLINT FAILED: ${errors.length} error(s), ${warnings.length} warning(s).`);
  process.exit(1);
}
console.log(`LINT OK: ${CHARS.length} fighters, ${MAPS?.length || 0} maps, ${Object.keys(sfxMap).length} SFX packs, 0 errors, ${warnings.length} warning(s).`);

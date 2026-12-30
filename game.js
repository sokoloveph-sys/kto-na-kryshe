'use strict';
// ---------------------------------------------------------------- basics
const $ = id => document.getElementById(id);
const W = 1376, H = 774;
const cv = $('c'), g = cv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let save = { lang: (navigator.language || '').startsWith('ro') ? 'ro' : 'ru', stars: [0, 0, 0, 0, 0, 0, 0], mute: false };
try { save = Object.assign(save, JSON.parse(localStorage.getItem('roof2') || '{}')); } catch (e) { /* private mode */ }
const store = () => { try { localStorage.setItem('roof2', JSON.stringify(save)); } catch (e) { /* private mode */ } };
let T = TEXT[save.lang] || TEXT.ru;

// ---------------------------------------------------------------- the house
const FLOOR = { G: { x0: 318, x1: 1062 }, U: { x0: 318, x1: 1062 }, A: { x0: 395, x1: 985 }, R: { x0: 238, x1: 1130 }, Y: { x0: 40, x1: 1336 } };
const SIZE = { G: 1, U: 1, A: .77, R: .84, Y: 1.05 };
const ROOF = [[227, 275], [456, 118], [919, 118], [1148, 275]];
function floorY(s, x) {
  if (s === 'G') return 670; if (s === 'U') return 466; if (s === 'A') return 271; if (s === 'Y') return 742;
  for (let i = 0; i < 3; i++) if (x <= ROOF[i + 1][0]) return lerp(ROOF[i][1], ROOF[i + 1][1], clamp((x - ROOF[i][0]) / (ROOF[i + 1][0] - ROOF[i][0]), 0, 1));
  return 275;
}
let HS, OBJ, TASK, JOB, LINKS;                         // the house being played
function useHouse(L) {
  HS = HOUSES[L.house]; TASK = HS.task; JOB = L.jobs; OBJ = {};
  for (const n in HS.obj) { const o = OBJ[n] = Object.assign({ jobs: [] }, HS.obj[n]); if (o.slit || o.eyes) o.hide = -1; }
  for (const j in JOB) OBJ[JOB[j].at].jobs.push(j);
  const st = HS.step || 700;
  LINKS = [
    { a: 'Y', ax: st, b: 'G', bx: st, kind: 'step' }, { a: 'G', ax: HS.gu[0], b: 'U', bx: HS.gu[1], kind: 'climb' }, { a: 'U', ax: HS.ua[0], b: 'A', bx: HS.ua[1], kind: 'climb' },
    { a: 'A', ax: HS.hatch, b: 'R', bx: HS.hatch, kind: 'climb' }, { a: 'Y', ax: HS.outside[0], b: 'R', bx: HS.outside[1], kind: 'climb' }, { a: 'R', ax: HS.slide[0], b: 'Y', bx: HS.slide[1], kind: 'slide', oneway: true, playerOnly: true }
  ];
  LINKS.forEach(l => { l.len = Math.hypot(l.ax - l.bx, floorY(l.a, l.ax) - floorY(l.b, l.bx)); });
}
const room = (s, x) => HS.posts[s] ? s + HS.posts[s].filter(p => x > p).length : s;
// item pictures: the first 8 are in items.png, the rest in items2.png
const ICON = [[0, 0, 59, 110], [63, 4, 110, 106], [177, 24, 110, 86], [291, 0, 105, 110], [400, 25, 110, 85], [514, 0, 100, 110], [618, 9, 110, 101], [732, 5, 110, 105]];
ICON.push(...[[0, 9, 110, 101], [114, 0, 101, 110], [219, 23, 110, 87], [333, 0, 89, 110], [426, 0, 80, 110], [510, 27, 110, 83], [624, 20, 110, 90], [738, 9, 110, 101], [852, 59, 110, 51], [966, 3, 110, 107], [1080, 29, 110, 81], [1194, 0, 103, 110], [1301, 12, 110, 98], [1415, 37, 110, 73], [1529, 0, 106, 110], [1639, 11, 110, 99]].map(q => q.concat('items2')));
const KEEP = [1, 19];                                 // tools that are never used up

// ---------------------------------------------------------------- pictures
const IMG = {}, DARK = {};
const FILES = { day: 'day.jpg', villa: 'villa.jpg', greek: 'greek.jpg', brick: 'brick.jpg', cabin: 'cabin.jpg', chalet: 'chalet.jpg', castle: 'castle.jpg', v_walk: 'v_walk.png', v_rage: 'v_rage.png', v_pose: 'v_pose.png', m_run: 'm_run.png', m_tink: 'm_tink.png', m_pose: 'm_pose.png', cat: 'cat.png', items: 'items.png', items2: 'items2.png' };
function loadAll() {
  const names = Object.keys(FILES); let n = 0;
  return Promise.all(names.map(k => new Promise(done => {
    const i = new Image();
    i.onload = i.onerror = () => { n++; $('load').textContent = Math.round(n / names.length * 100) + '%'; done(); };
    i.src = 'img/' + FILES[k]; IMG[k] = i;
  }))).then(() => {
    for (const k of ['v_walk', 'v_rage', 'v_pose', 'm_run', 'm_tink', 'm_pose', 'cat']) {
      const i = IMG[k], c = document.createElement('canvas'); c.width = i.width; c.height = i.height;
      const q = c.getContext('2d'); q.drawImage(i, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(14,26,78,.42)'; q.fillRect(0, 0, c.width, c.height); DARK[k] = c;
    }
    const c = document.createElement('canvas'), i = IMG.v_rage; c.width = i.width; c.height = i.height; const q = c.getContext('2d'); q.drawImage(i, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(25,95,215,.62)'; q.fillRect(0, 0, c.width, c.height); IMG.v_blue = c;
  });
}
const SHEET = { v_walk: [206, 252, 6, 12], v_rage: [206, 252, 6, 12], m_run: [201, 252, 6, 12], m_tink: [124, 252, 5, 10], v_blue: [206, 252, 6, 12] };
const POSE = {
  sleep: ['v_pose', 0, 148, 215, 102], sit: ['v_pose', 219, 59, 129, 191], fall: ['v_pose', 352, 111, 164, 139], soot: ['v_pose', 520, 0, 123, 250],
  climb: ['m_pose', 0, 9, 129, 246], fear: ['m_pose', 133, 5, 137, 250], win: ['m_pose', 274, 0, 139, 255], hush: ['m_pose', 418, 57, 122, 198], peek: ['m_pose', 462, 57, 78, 72],
  catS: ['cat', 0, 60, 139, 70], catY: ['cat', 143, 0, 137, 130]
};
const K = 128 / 250;                                  // sprite pixels to house units
function spr(rect, x, y, k, flip, dark, rot) {        // x,y = middle of the feet
  const [n, sx, sy, w, h] = rect, im = dark ? DARK[n] : IMG[n];
  g.save(); g.translate(x, y); if (rot) g.rotate(rot); if (flip) g.scale(-1, 1);
  g.drawImage(im, sx, sy, w, h, -w * k / 2, -h * k, w * k, h * k); g.restore();
}
function cell(n, f) { const [w, h, c, m] = SHEET[n]; f = ((f | 0) % m + m) % m; return [n, f % c * w, (f / c | 0) * h, w, h - 1]; }
const POSEW = r => r[3] * K;
function icon(i, x, y, size) { const r = ICON[i], k = size / Math.max(r[2], r[3]); g.drawImage(IMG[r[4] || 'items'], r[0], r[1], r[2], r[3], x - r[2] * k / 2, y - r[3] * k / 2, r[2] * k, r[3] * k); }

// ---------------------------------------------------------------- sound
let ac = null, out = null, noiseBuf = null; const VO = {};
function initSound() {
  if (ac) { ac.resume(); return; }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = save.mute ? 0 : .5; out.connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch (e) { ac = null; }
}
function loadVoices() {
  for (const k of ['who', 'tuk', 'rage', 'ha', 'got']) {
    const a = VO[k] || (VO[k] = new Audio()); a.src = 'snd/' + save.lang + '_' + k + '.mp3'; a.muted = true;
    const p = a.play(); const off = () => { a.pause(); a.currentTime = 0; a.muted = save.mute; };   // unlocks sound on phones
    if (p) p.then(off, () => { a.muted = save.mute; });
  }
}
let voiceEnd = 0;
function voice(k, force) {
  const a = VO[k]; if (!a || save.mute || (!force && now < voiceEnd)) return;
  for (const o of Object.values(VO)) if (o !== a) o.pause();
  a.muted = false; a.currentTime = 0; const p = a.play(); if (p) p.catch(() => {}); voiceEnd = now + 1.8;
}
function tone(f0, f1, dur, vol, type, at) {
  if (!ac) return; const t = at || ac.currentTime, o = ac.createOscillator(), v = ac.createGain();
  o.type = type || 'triangle'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + .008); v.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(v); v.connect(out); o.start(t); o.stop(t + dur + .02);
}
function hiss(freq, dur, vol, at) {
  if (!ac) return; const t = at || ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain();
  s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = freq; v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.0001, t + dur);
  s.connect(f); f.connect(v); v.connect(out); s.start(t, Math.random() * .4, dur + .02);
}
const SFX = {
  pop: () => tone(420, 880, .12, .3), pick: () => { tone(520, 780, .1, .25); if (ac) tone(780, 1200, .16, .25, 'triangle', ac.currentTime + .09); },
  set: () => { hiss(1800, .08, .5); tone(300, 600, .15, .25, 'square'); }, no: () => tone(220, 150, .18, .2, 'square'),
  knock: () => { for (let i = 0; i < 4; i++) if (ac) { const t = ac.currentTime + [0, .16, .5, .66][i]; tone(190, 90, .1, .8, 'sine', t); hiss(900, .05, .6, t); } },
  slip: () => { tone(900, 160, .5, .35, 'sine'); if (ac) { tone(120, 45, .25, .9, 'sine', ac.currentTime + .5); hiss(400, .15, .8, ac.currentTime + .5); } },
  prr: () => { if (ac) for (let i = 0; i < 14; i++) tone(105 - i * 2.5, 60, .06, .5, 'sawtooth', ac.currentTime + i * .055); },
  water: () => { hiss(900, .9, .9); hiss(2400, .6, .5); }, boom: () => { tone(110, 35, .5, 1, 'sine'); hiss(260, .6, 1); },
  fire: () => { hiss(600, 1.1, .9); tone(300, 900, .5, .2, 'sawtooth'); }, zap: () => { hiss(3800, .8, .35); tone(1600, 300, .3, .12, 'square'); },
  alert: () => { tone(500, 500, .1, .35, 'square'); if (ac) tone(760, 760, .22, .35, 'square', ac.currentTime + .1); },
  meow: () => { tone(500, 1150, .25, .4, 'sawtooth'); if (ac) tone(1150, 380, .55, .4, 'sawtooth', ac.currentTime + .24); },
  ring: () => { if (ac) for (let i = 0; i < 22; i++) tone(i % 2 ? 1250 : 1000, 1100, .05, .3, 'square', ac.currentTime + i * .06); },
  win: () => { if (ac) [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .25, .35, 'triangle', ac.currentTime + i * .13)); }
};
// a small original sneaking tune: plucked bass and a tiptoe melody
const BASS = [45, 52, 45, 52, 41, 48, 41, 48, 43, 50, 43, 50, 40, 47, 40, 44], LEAD = [69, 0, 72, 71, 0, 69, 0, 64, 65, 0, 69, 67, 0, 65, 0, 60, 67, 0, 71, 69, 0, 67, 0, 62, 64, 0, 68, 71, 0, 74, 71, 68];
let beat = 0, nextBeat = 0;
function music() {
  if (!ac || save.mute || !G || G.mode !== 'play') { nextBeat = 0; return; }
  if (!nextBeat || nextBeat < ac.currentTime) nextBeat = ac.currentTime + .05;
  const hot = G.v.st === 'chase', hz = m => 440 * Math.pow(2, (m - 69) / 12);
  while (nextBeat < ac.currentTime + .25) {
    const i = beat % 32; if (i % 2 === 0) tone(hz(BASS[i / 2]), hz(BASS[i / 2]), .2, .28, 'triangle', nextBeat);
    if (LEAD[i]) tone(hz(LEAD[i] + (hot ? 12 : 0)), hz(LEAD[i] + (hot ? 12 : 0)), .11, hot ? .09 : .07, 'square', nextBeat);
    if (hot || i % 4 === 2) hiss(6000, .04, .13, nextBeat);
    beat++; nextBeat += hot ? .115 : .19;
  }
}

// ---------------------------------------------------------------- moving about
const ends = l => [{ s: l.a, x: l.ax }, { s: l.b, x: l.bx }];
function pos(e) {
  if (!e.link) return { x: e.x, y: floorY(e.s, e.x), k: SIZE[e.s] };
  const [p, q] = ends(e.link.l), t = e.link.t; return { x: lerp(p.x, q.x, t), y: lerp(floorY(p.s, p.x), floorY(q.s, q.x), t), k: lerp(SIZE[p.s], SIZE[q.s], t) };
}
function route(e, s, x) {                             // shortest way through floors and ladders
  x = clamp(x, FLOOR[s].x0, FLOOR[s].x1);
  const from = [];
  if (e.link) {
    const l = e.link.l, d = e.link.t; from.push({ s: l.b, x: l.bx, c: (1 - d) * l.len, p: [{ l, to: 1 }] });
    if (!l.oneway) from.push({ s: l.a, x: l.ax, c: d * l.len, p: [{ l, to: 0 }] });
  } else from.push({ s: e.s, x: e.x, c: 0, p: [] });
  let best = null; const seen = new Map(), q = from;
  while (q.length) {
    q.sort((a, b) => a.c - b.c); const n = q.shift(), key = n.s + n.x; if (seen.has(key)) continue; seen.set(key, 1);
    if (best && n.c >= best.c) break;
    if (n.s === s) { const c = n.c + Math.abs(n.x - x); if (!best || c < best.c) best = { c, p: n.p.concat({ x }) }; }
    for (const l of LINKS) {
      if (l.playerOnly && e !== G.p) continue;
      if (l.a === n.s) q.push({ s: l.b, x: l.bx, c: n.c + Math.abs(n.x - l.ax) + l.len * 1.5, p: n.p.concat({ x: l.ax }, { l, to: 1 }) });
      if (l.b === n.s && !l.oneway) q.push({ s: l.a, x: l.ax, c: n.c + Math.abs(n.x - l.bx) + l.len * 1.5, p: n.p.concat({ x: l.bx }, { l, to: 0 }) });
    }
  }
  return best ? best.p : [];
}
function follow(e, dt, speed, climb) {
  e.moving = false; let guard = 0;
  while (e.path.length && dt > 0 && guard++ < 6) {
    const st = e.path[0]; e.moving = true;
    if (st.l) {
      const [p, q] = ends(st.l); if (!e.link) e.link = { l: st.l, t: st.to ? 0 : 1 };
      const v = (st.l.kind === 'slide' ? 330 : st.l.kind === 'step' ? speed : climb) / st.l.len, need = st.to ? 1 - e.link.t : e.link.t, use = Math.min(dt, need / v);
      e.link.t += (st.to ? 1 : -1) * v * use; dt -= use;
      if (use * v >= need - 1e-6) { const z = st.to ? q : p; e.s = z.s; e.x = z.x; e.link = null; e.path.shift(); }
    } else {
      const d = st.x - e.x, m = speed * dt; if (Math.abs(d) > .5) e.dir = Math.sign(d);
      if (Math.abs(d) <= m) { dt -= Math.abs(d) / speed; e.x = st.x; e.path.shift(); } else { e.x += Math.sign(d) * m; dt = 0; }
    }
  }
  return !e.path.length;
}

// ---------------------------------------------------------------- game state
let G = null, now = 0, view = { s: 1, x: 0, y: 0 }, keys = {};
function start(n) {
  const L = LEVELS[n]; L.ids = Object.keys(L.jobs); useHouse(L);
  G = {
    n, L, mode: 'play', t: 0, lives: 3, score: 0, combo: 0, lastHit: -99, soap: 2, bag: (L.own || []).slice(), jobs: {}, open: {}, traps: [], fx: [], shake: 0, run: false, knockT: 0, cat: { x: HS.cat, st: 'sleep', t: 0 },
    p: { s: 'Y', x: 150, dir: 1, path: [], link: null, goal: null, act: null, hid: null, hidSeen: false, safe: 3, f: 0 },
    v: { s: 'U', x: 700, dir: 1, path: [], link: null, st: 'go', task: null, i: 0, t: 0, sus: 0, mem: 0, tired: 0, last: null, f: 0, bub: null }
  };
  L.ids.forEach(j => { G.jobs[j] = 'todo'; });
  nextTask(); view.snap = true;
  $('menu').hidden = $('end').hidden = true; $('hud').hidden = false; hudWords(); hud(); hint(true);
}
let sayT = 0;
function say(t, sec) { $('say').textContent = t; $('say').hidden = false; sayT = now + (sec || 3); }
function hint(first) {
  const j = G.L.ids.find(k => G.jobs[k] === 'todo'); if (!j) { say(T.hintWait, 4); return; }
  const it = JOB[j].item;
  if (it === 1) { G.mark = JOB[j].at; say(T.hintSnow, 6); return; }
  if (G.bag.includes(it)) { G.mark = JOB[j].at; say(T.hintSet(T.jobs[j]), first ? 6 : 5); return; }
  const c = Object.keys(G.L.in).find(k => G.L.in[k] === it && !G.open[k]); if (!c) return; G.mark = c; say(T.hintItem(T.items[it], T.places[c]), 6);
}
function nextTask() {
  const v = G.v, set = G.L.ids.filter(j => G.jobs[j] === 'set').map(j => JOB[j].task).filter(t => v.st !== 'do' || t !== v.task);
  if (set.length) v.task = set[0]; else { do { v.task = G.L.order[v.i++ % G.L.order.length]; } while (v.task === v.prev && v.st === 'do'); }
  v.prev = v.task; v.st = 'go'; const k = TASK[v.task]; v.path = route(v, k.s, k.x);
}
function bubble(txt, t) { G.v.bub = { txt, t: t || 2 }; }

// what the owner can see
function spots(e) { return e.link ? ends(e.link.l) : [{ s: e.s, x: e.x }]; }
function sees() {
  const p = G.p, v = G.v; if (p.safe > 0 || (p.hid && !p.hidSeen)) return 0;
  const loud = p.moving && (G.run || v.st === 'chase'), sleeping = v.st === 'do' && v.task === 'sleep';
  let best = 0; const px = pos(p).x, vx = pos(v).x;
  for (const a of spots(p)) for (const b of spots(v)) {
    if (a.s !== b.s || room(a.s, a.x) !== room(b.s, b.x)) continue;
    const d = Math.abs(px - vx), front = v.link || Math.sign(px - vx) === v.dir || d < 12;
    let far = front ? G.L.see : loud ? 150 : 55; if (sleeping) far = loud ? 150 : 0; if (v.st === 'chase') far = 460;
    if (d < far) best = Math.max(best, 1.15 - d / far * .8);
  }
  return best;
}
function investigate(s, x, t) { const v = G.v; if (['stun', 'rage', 'chase', 'catch'].includes(v.st)) return; v.st = 'invest'; v.look = t || 2; v.path = route(v, s, x); }

function owner(dt) {
  const v = G.v, p = G.p, L = G.L; v.t -= dt; if (v.bub && (v.bub.t -= dt) < 0) v.bub = null;
  if (v.st === 'stun') { if (v.t <= 0) { v.st = 'rage'; v.t = 1.7; } return; }
  if (v.st === 'rage') { if (v.t <= 0) { v.sus = 0; if (v.check) { const c = v.check; v.check = null; v.st = 'go'; investigate(c[0], c[1], 1.5); bubble(T.who); } else nextTask(); } return; }
  if (v.st === 'catch') { if (v.t <= 0) afterCatch(); return; }
  // slipping on soap
  if (!v.link && v.moving) for (const t of G.traps) if (t.s === v.s && Math.abs(t.x - v.x) < 16) { G.traps.splice(G.traps.indexOf(t), 1); hurt('soap', 'fall', 2.6, 50); SFX.slip(); return; }
  const eye = sees(); v.tired -= dt;
  if (v.st !== 'chase') {
    v.sus = clamp(v.sus + (eye ? eye * dt * (v.tired > 0 ? .9 : 2.1) : -dt * .5), 0, 1);
    if (v.sus > .3 && eye && v.st === 'do' && v.task !== 'sleep') v.dir = Math.sign(pos(p).x - v.x) || 1;
    if (v.sus >= 1) { v.st = 'chase'; v.mem = 1.4; v.re = 0; v.gasp = .5; SFX.alert(); bubble('!', 1); voice('rage'); say(T.seen, 2); p.act = null; G.chased = true; }
  }
  if (v.st === 'chase') {
    if (v.gasp > 0) { v.gasp -= dt; return; }        // a moment of surprise gives the player a head start
    if (eye) { v.mem = 1.4; } else v.mem -= dt;
    const hiddenOk = p.hid && !p.hidSeen;
    if (v.mem > 0 && !hiddenOk) { const e = p.link ? ends(p.link.l)[(p.path[0] && p.path[0].l ? p.path[0].to : 1)] : p; v.last = { s: e.s, x: e.x }; }
    v.re -= dt; if (v.re <= 0 && v.last) { v.re = .15; v.path = route(v, v.last.s, v.last.x); }
    const done = follow(v, dt, L.chase * (.84 + .05 * G.lives), L.climb), a = pos(v), b = pos(p);
    if (!hiddenOk && p.safe <= 0 && Math.abs(a.x - b.x) < 38 && Math.abs(a.y - b.y) < 46) { grab(); return; }
    if (done && (v.mem <= 0 || hiddenOk)) { v.st = 'search'; v.t = 2.2; v.sus = .4; }
    return;
  }
  if (v.st === 'search') {
    v.dir = Math.sin(v.t * 4) > 0 ? 1 : -1;
    if (v.t <= 0) { say(T.lost, 2); G.score += 30; voice('ha'); v.tired = 6; nextTask(); hud(); } return;
  }
  if (v.st === 'invest') {
    if (follow(v, dt, L.walk * 1.35, L.climb)) { v.look -= dt; v.dir = Math.sin(v.look * 4) > 0 ? 1 : -1; if (v.look <= 0) nextTask(); } return;
  }
  const k = TASK[v.task];
  if (v.st === 'go') { if (follow(v, dt, L.walk, L.climb * .8)) { v.st = 'do'; v.t = k.t; v.dir = k.dir; v.hit = false; } return; }
  if (v.st === 'do') {
    if (k.t - v.t > .9 && !v.hit) { const j = L.ids.find(n => G.jobs[n] === 'set' && JOB[n].task === v.task); if (j) { v.hit = true; fire(j); return; } }
    if (v.t <= 0) nextTask();
  }
}
function hurt(key, pose, t, pts) {
  const v = G.v, a = pos(v); G.combo = G.t - G.lastHit < 30 ? G.combo + 1 : 1; G.lastHit = G.t; G.score += pts * G.combo;
  v.st = 'stun'; v.pose = pose; v.t = t; v.path = []; v.sus = 0; bubble(T.hurt[key], t); G.shake = calm ? 0 : .35;
  fx('txt', a.x, a.y - 196, { txt: '+' + pts * G.combo, life: 1.4 }); if (G.combo > 1) say(T.combo(G.combo), 2.5); hud();
}
function fire(j) {                                    // a prank goes off
  const v = G.v, J = JOB[j], o = OBJ[J.at], k = TASK[v.task], cx = k.px || k.x, oy = floorY(o.s, o.x); G.jobs[j] = 'done'; v.check = J.check || null; let pose = 'rage'; G.scare = null;
  if (J.fx === 'fire') { SFX.fire(); for (let i = 0; i < 46; i++) fx('flame', v.x + v.dir * 26, 572, { vx: v.dir * (120 + Math.random() * 190), vy: -30 + Math.random() * 60, wait: i * .035, life: .5 }); pose = 'breath'; }
  if (J.fx === 'soot') { SFX.boom(); pose = 'soot'; for (let i = 0; i < 40; i++) fx('smoke', k.look[0] + (Math.random() - .5) * 50, k.look[1] + 15, { vx: (Math.random() - .5) * 160, vy: -20 - Math.random() * 90, life: 1.6 + Math.random(), wait: Math.random() * .5 }); }
  if (J.fx === 'prr') { SFX.prr(); pose = 'jump'; for (let i = 0; i < 16; i++) fx('stink', cx, 620, { vx: (Math.random() - .5) * 130, vy: -20 - Math.random() * 60, life: 1.8, wait: i * .05 }); }
  if (J.fx === 'zap') { SFX.zap(); pose = 'sit'; G.tv = 5; }
  if (J.fx === 'leak') { SFX.water(); pose = 'sleep'; for (let i = 0; i < 90; i++) fx('drop', cx - 25 + Math.random() * 60, 305, { vx: 0, vy: 260, life: .5, wait: i * .02 }); }
  if (J.fx === 'ring') { SFX.ring(); pose = 'jump'; for (let i = 0; i < 5; i++) fx('ring', o.x, 420, { life: .6, wait: i * .25 }); }
  if (J.fx === 'scare') { SFX.slip(); pose = 'fall'; G.scare = J.item; }
  if (J.fx === 'blue') { SFX.water(); pose = 'blue'; for (let i = 0; i < 40; i++) fx('paint', o.x, oy - 85, { vx: (Math.random() - .5) * 260, vy: -160 + Math.random() * 120, life: .8 }); }
  if (J.fx === 'stuck') { SFX.no(); pose = 'stuck'; }
  if (J.fx === 'miss') { SFX.no(); pose = 'rage'; fx('icon', v.x, floorY(v.s, v.x) - 190, { i: J.item, life: 2 }); }
  if (J.fx === 'snow') { SFX.boom(); pose = 'buried'; for (let i = 0; i < 60; i++) fx('snow', 1150 + Math.random() * 110, 270 + Math.random() * 60, { vx: 20, vy: 420, life: 1.05, wait: Math.random() * .35 }); }
  hurt(j, pose, 3, 100); setTimeout(() => voice('rage', true), 500); checkWin();
}
function checkWin() { if (G.L.ids.every(k => G.jobs[k] === 'done')) { G.mode = 'won'; G.wt = 4.2; G.p.act = null; G.p.path = []; } }
function mended(j) {                                  // a repair is finished: no prank needed, but the hammering was heard
  const o = OBJ[JOB[j].at]; G.jobs[j] = 'done'; G.score += 100; fx('txt', o.x, floorY(o.s, o.x) - 150, { txt: '+100', life: 1.4 }); SFX.win(); say(T.mended, 3); checkWin();
  if (G.mode === 'play') { const s = o.s, x = o.x; investigate(s, x, 1.6); if (G.v.st === 'invest') { bubble(T.who, 2.5); voice('who'); } }
}
function grab() {
  const v = G.v, p = G.p, a = pos(p); v.st = 'catch'; v.t = 2.4; v.path = []; p.path = []; p.goal = p.act = null; p.hid = null; p.moving = v.moving = false; v.dir = Math.sign(a.x - pos(v).x) || 1;
  bubble(T.got, 2.4); voice('got', true); SFX.no(); G.lives--; hud(); G.shake = calm ? 0 : .3;
}
function afterCatch() {
  if (G.lives <= 0) { finish(false); return; }
  const p = G.p; Object.assign(p, { s: 'Y', x: 100, link: null, path: [], safe: 3.5, hid: null, dir: 1 }); G.v.sus = 0; G.v.last = null; say(T.caught, 3.5); view.snap = false; nextTask();
}

// ---------------------------------------------------------------- the roofer
function jobAt(name) { const t = OBJ[name].jobs.filter(j => G.jobs[j] === 'todo'); return t.find(j => G.bag.includes(JOB[j].item)) || t[0] || null; }
function goTo(s, x, goal) {
  const p = G.p; if (G.mode !== 'play' || G.v.st === 'catch') return; p.hid = null; p.act = null; p.goal = goal || null; p.path = route(p, s, x);
}
function arrive() {
  const p = G.p, o = p.goal && OBJ[p.goal], name = p.goal; p.goal = null; if (!o) return;
  const j = jobAt(name);
  if (j) { if (G.bag.includes(JOB[j].item)) { p.act = { name, job: j, t: 0, len: JOB[j].kind === 'fix' ? 2 : 1.3 }; if (JOB[j].kind === 'fix') SFX.knock(); return; } if (!o.hide) say(T.need(T.items[JOB[j].item]), 2.5); if (!o.hide) { SFX.no(); return; } }
  if (o.box && !G.open[name]) { p.act = { name, t: 0, len: .9 }; return; }
  if (o.hide) { p.hidSeen = false; p.hidSeen = sees() > 0 && G.v.st === 'chase' && Math.abs(pos(G.v).x - p.x) < 170; p.hid = name; SFX.pop(); if (!p.hidSeen) say(T.hid, 1.8); }
}
function player(dt) {
  const p = G.p, chase = G.v.st === 'chase', run = G.run || chase || keys.shift; p.safe -= dt;
  if (G.v.st === 'catch') return;
  const kx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  if (kx && !p.link) { p.path = []; p.goal = p.act = p.hid = null; p.dir = kx; p.x = clamp(p.x + kx * (run ? 196 : 122) * dt, FLOOR[p.s].x0, FLOOR[p.s].x1); p.moving = true; } else if (p.path.length) { if (follow(p, dt, run ? 196 : 122, run ? 142 : 108)) arrive(); } else p.moving = false;
  if (p.moving) p.f += dt * (run ? 15 : 9);
  if (p.act) {
    const a = p.act; a.t += dt;
    if (a.t >= a.len) {
      p.act = null;
      if (a.knock) { /* noise already made */ }
      else if (a.job) { G.jobs[a.job] = 'set'; const it = JOB[a.job].item; if (!KEEP.includes(it)) G.bag.splice(G.bag.indexOf(it), 1); SFX.set(); G.mark = null; if (JOB[a.job].kind === 'fix') mended(a.job); else { say(JOB[a.job].kind === 'hide' ? T.stashed : T.set, 3); if (it === 1) SFX.knock(); } }
      else { G.open[a.name] = 1; const it = G.L.in[a.name]; if (it === undefined) { G.soap++; say(T.found(T.items[4]), 2); } else { G.bag.push(it); say(T.found(T.items[it]), 2.2); } SFX.pick(); const o = OBJ[a.name]; fx('icon', o.x, o.y, { i: it === undefined ? 4 : it, life: 1.1 }); if (G.mark === a.name) hint(true); }
      hud();
    }
  }
  // noise: the cat
  const c = G.cat; c.t -= dt; if (c.st === 'awake' && c.t <= 0) c.st = 'sleep';
  if (c.st === 'sleep' && p.s === 'A' && !p.link && p.moving && run && Math.abs(p.x - c.x) < 120) { c.st = 'awake'; c.t = 6; SFX.meow(); say(T.catw, 3); investigate('A', p.x, 2); bubble(T.huh); }
}
function knock() {
  const p = G.p; if (G.mode !== 'play' || G.knockT > 0 || p.link || p.hid) return;
  if (p.s !== 'R' && p.s !== 'A') { say(T.roofOnly, 2.5); SFX.no(); return; }
  G.knockT = 7; p.path = []; p.goal = null; p.act = { name: 'knock', t: 0, len: .7, knock: 1 }; SFX.knock(); voice('tuk', true); const a = pos(p); for (let i = 0; i < 3; i++) fx('ring', a.x + p.dir * 24, a.y, { life: .7, wait: i * .18 });
  const s = p.s, x = p.x; setTimeout(() => { if (G && G.mode === 'play') { investigate(s, x, 2.2); if (G.v.st === 'invest') { bubble(T.who, 2.5); voice('who', true); } } }, 1300);
}
function soap() {
  const p = G.p; if (G.mode !== 'play' || p.link || p.hid) return; if (!G.soap) { say(T.noSoap, 2); SFX.no(); return; }
  G.soap--; G.traps.push({ s: p.s, x: p.x, t: G.t }); SFX.pop(); say(T.dropped, 2); hud();
}

// ---------------------------------------------------------------- effects
function fx(k, x, y, o) { G.fx.push(Object.assign({ k, x, y, vx: 0, vy: 0, wait: 0, age: 0, life: 1, r: Math.random() }, o)); }
function effects(dt) {
  for (const f of G.fx) { if (f.wait > 0) { f.wait -= dt; continue; } f.age += dt; f.x += f.vx * dt; f.y += f.vy * dt; if (f.k === 'smoke' || f.k === 'stink') f.vx *= 1 - dt; if (f.k === 'txt' || f.k === 'icon') f.y -= 40 * dt; if (f.k === 'conf') f.vy += 260 * dt; }
  G.fx = G.fx.filter(f => f.age < f.life);
}
function drawFx(f) {
  if (f.wait > 0) return; const t = f.age / f.life; g.save(); g.globalAlpha = 1 - t * t;
  const dot = (r, c) => { g.fillStyle = c; g.beginPath(); g.arc(f.x, f.y, r, 0, 7); g.fill(); };
  if (f.k === 'flame') dot(6 + t * 20, t < .3 ? '#fff3a0' : t < .6 ? '#ffa726' : '#d8431f');
  else if (f.k === 'smoke') { g.globalAlpha *= .75; dot(14 + t * 34, f.r < .5 ? '#2a2524' : '#4a4340'); }
  else if (f.k === 'stink') { g.globalAlpha *= .6; dot(9 + t * 22, f.r < .5 ? '#a9c24a' : '#8aa83a'); }
  else if (f.k === 'drop') { g.fillStyle = '#8fd2ff'; g.fillRect(f.x, f.y, 3, 16); }
  else if (f.k === 'snow') { g.globalAlpha = 1; dot(8 + f.r * 14, f.r < .3 ? '#dfeaf5' : '#fff'); }
  else if (f.k === 'paint') { g.globalAlpha = 1; dot(5 + f.r * 7, '#2b6fe0'); f.vy += 9; }
  else if (f.k === 'ring') { g.strokeStyle = '#ffc93c'; g.lineWidth = 5; g.beginPath(); g.arc(f.x, f.y, 10 + t * 60, 0, 7); g.stroke(); }
  else if (f.k === 'conf') { g.fillStyle = ['#ffc93c', '#b3322a', '#8fce5b', '#fff6e4', '#4d9de0'][f.r * 5 | 0]; g.translate(f.x, f.y); g.rotate(f.age * 6 + f.r * 9); g.fillRect(-5, -3, 10, 6); }
  else if (f.k === 'icon') icon(f.i, f.x, f.y - 20, 54);
  else if (f.k === 'txt') label(f.txt, f.x, f.y, 34, '#ffc93c');
  g.restore();
}
function label(t, x, y, size, col) { g.font = '900 ' + size + 'px Rubik,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size / 5; g.strokeStyle = '#2a1512'; g.strokeText(t, x, y); g.fillStyle = col || '#fff'; g.fillText(t, x, y); }
function cloud(t, x, y, col) {                        // speech bubble
  const size = Math.max(20, 15 / view.s); g.font = '900 ' + size + 'px Rubik,sans-serif'; const w = g.measureText(t).width + 26, h = size + 18; x = clamp(x, view.x + w / 2 + 6, Math.max(view.x + w / 2 + 6, view.x + view.w - w / 2 - 6)); y = Math.max(y, view.y + h + 4);
  g.fillStyle = col || '#fff6e4'; g.beginPath(); g.roundRect(x - w / 2, y - h, w, h, 12); g.fill(); g.beginPath(); g.moveTo(x - 9, y - 2); g.lineTo(x + 9, y - 2); g.lineTo(x, y + 11); g.fill();
  g.fillStyle = '#2a1512'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y - h / 2 + 1);
}

// ---------------------------------------------------------------- drawing
function camera(dt) {
  const w = innerWidth, h = innerHeight, fit = Math.min(w / W, h / H), cover = Math.max(w / W, h / H);
  const s = Math.max(Math.min(cover, fit * 1.02), h < 500 ? .6 : .74); view.s = s; view.w = w / s; view.h = h / s;
  const c = pos(G.p); let tx = c.x - view.w / 2 + G.p.dir * Math.min(60, view.w * .08), ty = c.y - 60 - view.h / 2;
  const ox = view.w - W, oy = view.h - H;
  tx = ox > 0 ? -ox / 2 : clamp(tx, 0, -ox); ty = oy > 0 ? -oy * .42 : clamp(ty, h < 500 ? -56 / s : 0, -oy + (h < 500 ? 40 / s : 0));
  const k = view.snap ? 1 : 1 - Math.exp(-dt * 5); view.x = lerp(view.x, tx, k); view.y = lerp(view.y, ty, k); view.snap = false;
}
function draw() {
  const dpr = Math.min(devicePixelRatio || 1, 2), w = innerWidth, h = innerHeight; if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const s = view.s * dpr, bg = IMG[HS.bg]; g.setTransform(1, 0, 0, 1, 0, 0);
  const jx = G.shake > 0 ? Math.sin(now * 70) * 5 * G.shake : 0; g.setTransform(s, 0, 0, s, (-view.x + jx) * s, -view.y * s);
  g.drawImage(bg, 0, 0, W, H);
  // carry the picture's edges out to the borders of a tall or wide screen
  if (view.y < 0) g.drawImage(bg, 0, 0, bg.width, 2, 0, view.y - 2, W, 3 - view.y);
  const below = view.y + view.h - H;                  // repeat the strip of grass, flipping every other one
  if (below > 0) { const n = 36, f = bg.height / H; for (let i = 0; i * n < below; i++) { g.save(); g.translate(0, H + i * n + (i % 2 ? 0 : n)); g.scale(1, i % 2 ? 1 : -1); g.drawImage(bg, 0, bg.height - n * f, bg.width, n * f, 0, -.5, W, n + 1); g.restore(); } const q = g.createLinearGradient(0, H, 0, H + below); q.addColorStop(0, 'rgba(20,24,20,0)'); q.addColorStop(1, 'rgba(20,24,20,.7)'); g.fillStyle = q; g.fillRect(view.x, H, view.w, below + 2); }
  if (view.x < 0) { g.drawImage(bg, 0, 0, 2, bg.height, view.x - 6, 0, 7 - view.x, H); g.drawImage(bg, bg.width - 2, 0, 2, bg.height, W - 1, 0, 8 - view.x, H); if (below > 0) { g.drawImage(bg, 0, bg.height - 2, 2, 2, view.x - 6, H - 1, 7 - view.x, below + 3); g.drawImage(bg, bg.width - 2, bg.height - 2, 2, 2, W - 1, H - 1, 8 - view.x, below + 3); } }
  scenery();
  for (const t of G.traps) icon(4, t.x, floorY(t.s, t.x) - 8, 34);
  const c = G.cat, dk = !!HS.dark; if (c.st === 'sleep') { spr(POSE.catS, c.x, 271, .42 + (calm ? 0 : Math.sin(now * 2) * .008), false, dk); label('z', c.x - 28, 232 - (now * 8 % 12), 14, '#fff'); } else spr(POSE.catY, c.x, 271, .42, G.p.x < c.x ? false : true, dk);
  cone(); const front = HS.bg === 'villa' && G.p.hid === 'sofa';
  if (G.p.hid && !front) drawPlayer(); drawOwner(); if (!G.p.hid || front) drawPlayer();
  marks(); G.fx.forEach(drawFx); ownerSigns(); pointer();
}
function scenery() {
  // roof hatch with its short ladder
  const wood = HS.dark ? '#3b2a22' : '#7a5234', hx = HS.hatch; g.fillStyle = '#1c120e'; g.fillRect(hx - 22, 126, 44, 30); g.strokeStyle = wood; g.lineWidth = 5; g.strokeRect(hx - 22, 126, 44, 30);
  g.lineWidth = 4; g.beginPath(); for (const x of [hx - 13, hx + 13]) { g.moveTo(x, 130); g.lineTo(x, 271); } for (let y = 146; y < 268; y += 17) { g.moveTo(hx - 13, y); g.lineTo(hx + 13, y); } g.stroke();
  if (HS.rain && !calm) { g.strokeStyle = 'rgba(220,235,255,.35)'; g.lineWidth = 1.5; g.beginPath(); for (let i = 0; i < 90; i++) { const x = (i * 157 + now * 60) % W, y = (i * 311 + now * 620) % 760; if (x > 275 && x < 1100 && y > 130) continue; g.moveTo(x, y); g.lineTo(x - 4, y + 18); } g.stroke(); }
  for (const j in JOB) {
    const J = JOB[j], o = OBJ[J.at], y = floorY(o.s, o.x), st = G.jobs[j];
    if (J.fx === 'zap' && st !== 'todo') { if (now % 1 < .2) { g.strokeStyle = '#ffe36a'; g.lineWidth = 2; g.beginPath(); g.moveTo(o.x - 3, 95); g.lineTo(o.x + 7, 102); g.lineTo(o.x - 1, 108); g.lineTo(o.x + 11, 116); g.stroke(); } continue; }
    if (J.kind === 'fix') { if (st === 'done') icon(J.item, o.x, y + (o.s === 'R' ? 20 : -20), 40); else if (now % 1.2 < .7 && o.s === 'R') { g.strokeStyle = '#ffc93c'; g.lineWidth = 3; g.setLineDash([7, 6]); g.strokeRect(o.x - 20, y + 4, 40, 32); g.setLineDash([]); } continue; }
    if (J.kind === 'hide') { if (st === 'set') { g.globalAlpha = .9; icon(J.item, o.x + 10, (o.y + y) / 2 + 12, 26); g.globalAlpha = 1; } continue; }
    if (st !== 'set') continue;
    if (J.fx === 'snow') { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(1118, 246 + Math.sin(now * 9) * 1.2, 52, 26, .6, 0, 7); g.fill(); }
    else if (J.fx === 'fire') { for (let i = 0; i < 3; i++) { g.fillStyle = '#e2432e'; g.beginPath(); g.arc(o.x - 8 + i * 9, o.y + 7 - (now * 14 + i * 7) % 20, 3, 0, 7); g.fill(); } }
    else if (J.fx === 'soot') icon(J.item, o.x, o.y + 14, 44); else if (J.fx === 'prr') icon(J.item, o.x, 612, 30); else if (J.fx === 'leak') icon(J.item, o.x, 246, 44); else icon(J.item, o.x + (o.eyes ? 0 : 18), o.y + 18, 30);
  }
  if (HS.tv) { const [x0, y0, tw, th] = HS.tv; if (G.tv > 0) { for (let y = y0; y < y0 + th; y += 4) for (let x = x0; x < x0 + tw; x += 4) { const q = Math.random() * 255 | 0; g.fillStyle = `rgb(${q},${q},${q})`; g.fillRect(x, y, 4, 4); } } else if (G.v.st === 'do' && G.v.task === 'tv') { g.fillStyle = `rgba(120,200,255,${.35 + Math.sin(now * 11) * .12})`; g.fillRect(x0, y0, tw, th); } }
}
function cone() {                                     // how far the owner sees
  const v = G.v; if (v.link || ['stun', 'rage', 'catch'].includes(v.st) || (v.st === 'do' && v.task === 'sleep')) return;
  const a = pos(v), hot = v.st === 'chase'; let far = G.L.see; const edge = HS.posts[v.s] ? HS.posts[v.s].concat(v.dir > 0 ? 1066 : 314).filter(e => (e - a.x) * v.dir > 0) : [];
  if (edge.length) far = Math.min(far, Math.min(...edge.map(e => Math.abs(e - a.x)))); const y = a.y - 95 * a.k, q = g.createLinearGradient(a.x, 0, a.x + v.dir * far, 0), c = hot ? '255,70,50' : v.sus > .05 ? '255,170,40' : '255,236,150'; q.addColorStop(0, `rgba(${c},.42)`); q.addColorStop(1, `rgba(${c},.06)`);
  const drop = v.s === 'R' ? floorY('R', a.x + v.dir * far) - a.y : 0; g.fillStyle = q; g.beginPath(); g.moveTo(a.x + v.dir * 14, y); g.lineTo(a.x + v.dir * far, y - 22 * a.k + drop); g.lineTo(a.x + v.dir * far, a.y + drop); g.lineTo(a.x + v.dir * 14, y + 14); g.fill();
}
const shadow = (a, w) => { g.fillStyle = 'rgba(20,10,8,.28)'; g.beginPath(); g.ellipse(a.x, a.y, w * a.k, 7 * a.k, 0, 0, 7); g.fill(); };
const isDark = e => HS.dark && !e.link && 'RAY'.includes(e.s);
function drawPlayer() {
  const p = G.p, a = pos(p), k = K * a.k, d = isDark(p), flip = p.dir < 0;
  if (G.mode === 'won') { spr(POSE.win, a.x, a.y - (calm ? 0 : Math.abs(Math.sin(now * 7)) * 14), k, false, d); return; }
  if (G.v.st === 'catch') { spr(POSE.fear, a.x + (calm ? 0 : Math.sin(now * 40) * 2), a.y, k, false, d); return; }
  if (p.hid) {
    const o = OBJ[p.hid], up = calm ? 0 : Math.sin(now * 2.4) * 5;
    if (o.hide > 0) { g.save(); g.beginPath(); g.rect(o.x - 80, o.hide - 80, 160, 80); g.clip(); spr(POSE.peek, o.x + 14, o.hide + 8 + up, k, false, d); g.restore(); }
    else { const ey = o.eyes || 388, q = o.eyes ? 2 : 1; if (!o.eyes) { g.fillStyle = '#160d09'; g.fillRect(o.x - 6, 366, 13, 84); } for (const x of [o.x - 3 * q, o.x + 3 * q]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, ey, 2.6 * q, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(x + Math.sin(now * 2), ey, 1.2 * q, 0, 7); g.fill(); } }
    return;
  }
  if (p.safe > 0 && p.safe < 3 && now * 8 % 2 < 1) g.globalAlpha = .55;
  if (p.link && p.link.l.kind !== 'step') { const st = now * 6 % 2 < 1; spr(p.link.l.kind === 'slide' ? POSE.fear : POSE.climb, a.x, a.y, k, p.moving && st, d); } else if (p.act) { shadow(a, 26); spr(cell('m_tink', p.act.t * 11), a.x, a.y, k, false, d); if (!p.act.knock) { g.fillStyle = '#2a1512'; g.beginPath(); g.roundRect(a.x - 32, a.y - 150 * a.k, 64, 12, 6); g.fill(); g.fillStyle = '#ffc93c'; g.beginPath(); g.roundRect(a.x - 30, a.y - 150 * a.k + 2, 60 * p.act.t / p.act.len, 8, 4); g.fill(); } } else if (p.moving) { shadow(a, 30); spr(cell('m_run', p.f), a.x, a.y, k, flip, d); } else { shadow(a, 30); spr(POSE.hush, a.x, a.y, k, flip, d); }
  g.globalAlpha = 1;
}
function drawOwner() {
  const v = G.v, a = pos(v), k = K * a.k, d = isDark(v), flip = v.dir < 0, kt = TASK[v.task], qx = kt.px || kt.x, qy = kt.py || floorY(kt.s, kt.x), rage = () => { shadow(a, 34); spr(cell('v_rage', now * 11), a.x, a.y, k, false, d); };
  if (v.st === 'stun') {
    const z = calm ? 0 : Math.sin(now * 38) * 2;
    if (v.pose === 'fall') { shadow(a, 44); spr(POSE.fall, a.x, a.y, k, false, d, z * .01); if (G.scare) icon(G.scare, a.x + 62, a.y - 40 - Math.abs(Math.sin(now * 8)) * 26, 58); } else if (v.pose === 'blue') { shadow(a, 34); spr(cell('v_blue', now * 11), a.x, a.y, k); } else if (v.pose === 'soot') { shadow(a, 34); spr(POSE.soot, a.x, a.y, k); } else if (v.pose === 'sit') { spr(POSE.sit, qx, qy, k, v.dir < 0); } else if (v.pose === 'sleep') { spr(POSE.sleep, qx + z, qy, k); g.fillStyle = 'rgba(120,200,255,.5)'; g.beginPath(); g.ellipse(qx, 466, 80 * Math.min(1, 3 - v.t), 7, 0, 0, 7); g.fill(); } else if (v.pose === 'jump') { spr(cell('v_rage', 0), qx, qy + 5 - Math.max(0, Math.sin((3 - v.t) * 5)) * (v.t > 2.4 ? 46 : 0), k); } else if (v.pose === 'buried') { spr(POSE.fall, a.x, a.y - 8, k); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(a.x, a.y, 88, 30, 0, Math.PI, 0); g.fill(); g.beginPath(); g.ellipse(a.x + 2, a.y - 78, 26, 12, 0, 0, 7); g.fill(); } else if (v.pose === 'stuck') { shadow(a, 34); spr(cell('v_walk', now * 14), a.x + z, a.y, k, false, d, Math.sin(now * 9) * .08); } else if (v.pose === 'breath') { shadow(a, 34); spr(cell('v_rage', 2), a.x + z, a.y, k, false, d); } else rage();
    return;
  }
  if (v.st === 'rage' || v.st === 'catch') { rage(); return; }
  if (v.link && v.link.l.kind !== 'step') { spr(cell('v_walk', v.f), a.x, a.y, k, flip, d, calm ? 0 : Math.sin(now * 9) * .07); return; }
  if (v.st === 'do' && kt.pose === 'sit') { spr(POSE.sit, qx, qy, k, flip); return; }
  if (v.st === 'do' && v.task === 'sleep') { spr(POSE.sleep, qx, qy, k * (1 + (calm ? 0 : Math.sin(now * 2) * .012))); return; }
  shadow(a, 34); spr(cell('v_walk', v.moving ? v.f : 0), a.x, a.y, k, flip, d);
}
function ownerSigns() {
  const v = G.v, a = pos(v), top = a.y - 142 * a.k;
  if (v.st === 'do' && v.task === 'sleep' && !v.bub) { for (let i = 0; i < 3; i++) label('z', TASK.sleep.px - 35 - i * 10, 380 - i * 15 - now * 8 % 10, 15 + i * 5, '#fff'); return; }
  if (v.bub) { cloud(v.bub.txt, a.x, top - 4, v.st === 'chase' ? '#ffb1a4' : null); return; }
  if (v.st === 'chase') { label('!', a.x, top - 10, 46, '#ff5a42'); return; }
  if (v.sus > .06 || v.st === 'search' || v.st === 'invest') { label('?', a.x, top - 10, 40, v.sus > .06 ? '#ff9d2e' : '#ffe36a'); if (v.sus > .06) { g.strokeStyle = '#ff5a42'; g.lineWidth = 6; g.beginPath(); g.arc(a.x, top - 10, 30, -Math.PI / 2, -Math.PI / 2 + v.sus * 6.28); g.stroke(); } return; }
  if (v.st === 'go') { const [x, y] = TASK[v.task].look, bg = IMG[HS.bg], f = bg.width / W, cy = Math.max(top - 24, view.y + 34), cx = a.x + 30; g.save(); g.fillStyle = '#fff6e4'; g.beginPath(); g.arc(cx, cy, 29, 0, 7); g.arc(a.x + 8, cy + 32, 5, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, 25, 0, 7); g.clip(); g.drawImage(bg, (x - 48) * f, (y - 48) * f, 96 * f, 96 * f, cx - 25, cy - 25, 50, 50); g.restore(); }
}
function marks() {
  const p = G.p, chase = G.v.st === 'chase', r = Math.max(15, 13 / view.s);
  for (const n in OBJ) {
    const o = OBJ[n], j = jobAt(n), ready = j && G.bag.includes(JOB[j].item), bob = calm ? 0 : Math.sin(now * 4 + o.x) * 3; if (p.hid === n || (p.act && p.act.name === n)) continue;
    const disc = (c, y) => { g.fillStyle = 'rgba(20,10,8,.35)'; g.beginPath(); g.arc(o.x, y + 3, r, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(o.x, y, r, 0, 7); g.fill(); };
    if (ready) { g.fillStyle = '#ffc93c'; g.beginPath(); g.arc(o.x, o.y + bob, r * 1.7, 0, 7); g.fill(); g.beginPath(); g.moveTo(o.x - 10, o.y + bob + r * 1.4); g.lineTo(o.x + 10, o.y + bob + r * 1.4); g.lineTo(o.x, o.y + bob + r * 2.3); g.fill(); icon(JOB[j].item, o.x, o.y + bob, r * 2.3); } else if (o.box && !G.open[n] && G.L.show && G.L.in[n] !== undefined) { disc('#ffe3a3', o.y + bob); icon(G.L.in[n], o.x, o.y + bob, r * 1.6); } else if (o.box && !G.open[n]) { disc('#fff6e4', o.y + bob); g.fillStyle = '#2a1512'; g.font = '900 ' + r * 1.35 + 'px Rubik,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', o.x, o.y + bob + 1); } else if (o.hide && (chase || G.n < 2 || G.v.sus > .1)) { disc(chase ? '#8fce5b' : '#5fa8dc', o.y + bob); for (const e of [-.4, .4]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(o.x + e * r, o.y + bob, r * .34, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(o.x + e * r + 1, o.y + bob, r * .16, 0, 7); g.fill(); } }
    if (G.mark === n) { g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(o.x, o.y + bob, r * 2 + (now * 24 % 16), 0, 7); g.globalAlpha = 1 - (now * 24 % 16) / 16; g.stroke(); g.globalAlpha = 1; }
  }
  if (p.path.length) { const e = p.path[p.path.length - 1]; let s = p.s; for (const q of p.path) if (q.l) s = q.to ? q.l.b : q.l.a; g.strokeStyle = '#ffc93c'; g.lineWidth = 4; g.beginPath(); g.ellipse(e.x, floorY(s, e.x), 18, 6, 0, 0, 7); g.stroke(); }
}
function pointer() {                                  // owner is off screen: show where
  const a = pos(G.v), m = 34 / view.s, y0 = view.y + 84 / view.s, y1 = view.y + view.h - 110 / view.s, cy = a.y - 60;
  if (a.x > view.x - 10 && a.x < view.x + view.w + 10 && cy > view.y - 20 && cy < view.y + view.h + 20) return;
  const x = clamp(a.x, view.x + m, view.x + view.w - m), y = clamp(cy, y0, y1), r = 25 / view.s, ang = Math.atan2(cy - y, a.x - x);
  g.save(); g.translate(x, y); g.fillStyle = G.v.st === 'chase' ? '#ff5a42' : '#fff6e4'; g.save(); g.rotate(ang); g.beginPath(); g.moveTo(r * 1.45, 0); g.lineTo(r * .7, r * .75); g.lineTo(r * .7, -r * .75); g.fill(); g.restore(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.beginPath(); g.arc(0, 0, r * .88, 0, 7); g.clip(); g.drawImage(IMG.v_walk, 100, 0, 80, 80, -r, -r * .95, r * 2, r * 2); g.restore();
}

// ---------------------------------------------------------------- loop
let prev = 0;
function tick(ms) {
  requestAnimationFrame(tick); const dt = Math.min(.05, (ms - prev) / 1000 || 0); prev = ms; now += dt; if (G) step(dt);
}
function step(dt) {
  if (G.mode === 'play' || G.mode === 'won') {
    G.t += dt; G.knockT -= dt; G.shake -= dt; G.tv -= dt;
    if (G.mode === 'play') player(dt); if (!G || G.mode === 'over') return;
    if (G.v.moving) G.v.f += dt * (G.v.st === 'chase' ? 22 : 12); G.v.moving = false; const free = G.mode === 'play' || G.v.st === 'stun' || G.v.st === 'rage'; if (free) owner(dt); effects(dt);
    if (G.mode === 'won') { G.wt -= dt; if (G.wt < 3 && !G.cheer) { G.cheer = true; voice('ha', true); SFX.win(); const a = pos(G.p); for (let i = 0; i < 70; i++) fx('conf', a.x, a.y - 80, { vx: (Math.random() - .5) * 420, vy: -120 - Math.random() * 260, life: 2.4 }); } if (G.wt <= 0) finish(true); }
    if (now > sayT) $('say').hidden = true; $('bKnock').disabled = G.knockT > 0 || !'RA'.includes(G.p.s); music();
  }
  camera(dt); draw();
}

// ---------------------------------------------------------------- panels
function pic(i) { const r = ICON[i], k = 38 / 110, d = document.createElement('i'); d.className = 'pic'; d.style.cssText = `background-image:url(img/${r[4] || 'items'}.png);width:${r[2] * k}px;height:${r[3] * k}px;background-size:${(r[4] ? 1753 : 846) * k}px auto;background-position:${-r[0] * k}px ${-r[1] * k}px`; return d; }
function hud() {
  $('jobs').replaceChildren(...G.L.ids.map(j => { const b = document.createElement('button'); b.className = 'job ' + (G.jobs[j] === 'todo' ? '' : G.jobs[j]); b.title = T.jobs[j]; b.setAttribute('aria-label', T.jobs[j]); b.append(pic(JOB[j].item)); b.onclick = () => say(T.jobs[j], 2.5); return b; }));
  $('lives').replaceChildren(...[0, 1, 2].map(i => { const e = document.createElement('i'); if (i >= G.lives) e.className = 'off'; return e; }));
  $('bag').replaceChildren(...G.bag.map(i => { const e = document.createElement('div'); e.className = 'slot'; e.append(pic(i)); return e; }));
  $('bSoap').textContent = T.soap + ' ×' + G.soap; $('bRun').textContent = G.run ? T.run : T.sneak; $('bRun').classList.toggle('on', G.run);
}
function hudWords() { $('bKnock').textContent = T.knock; }
function finish(won) {
  G.mode = 'over'; $('hud').hidden = true; const n = G.n, stars = won ? G.lives : 0; if (won) { save.stars[n] = Math.max(save.stars[n], stars); store(); }
  panel(won ? T.win : T.lose, won ? T.winP(G.score) : T.loseP, stars, won ? T.tips[n] : null, won && n < LEVELS.length - 1 ? [T.next, () => brief(n + 1)] : null);
}
function brief(n) {                                  // what to do on this level
  menu(); $('menu').hidden = true; const L = LEVELS[n]; panel((n + 1) + '. ' + T.levels[n], T.brief[L.kind], null, null, [T.go, () => { initSound(); loadVoices(); start(n); }]); $('eAgain').hidden = true;
  $('eList').replaceChildren(...Object.keys(L.jobs).map(j => { const d = document.createElement('div'), t = document.createElement('span'); t.textContent = T.jobs[j]; d.append(pic(L.jobs[j].item), t); return d; })); $('eList').hidden = false;
}
function panel(title, text, stars, tip, next) {
  $('eList').hidden = true; $('eAgain').hidden = false;
  $('eT').textContent = title; $('eP').textContent = text; $('eS').hidden = stars === null; $('eS').replaceChildren(...[0, 1, 2].map(i => { const e = document.createElement('i'); if (i < stars) e.className = 'on'; return e; }));
  $('eTip').hidden = !tip; if (tip) $('eTx').textContent = T.tipL + tip; $('eMenu').textContent = T.menu; $('eAgain').textContent = T.again; $('eNext').hidden = !next; if (next) { $('eNext').textContent = next[0]; $('eNext').onclick = next[1]; } $('end').hidden = false;
}
function pause() { if (!G || G.mode !== 'play') return; G.mode = 'pause'; $('hud').hidden = true; panel(T.paused, T.pausedP, null, null, [T.go, () => { G.mode = 'play'; $('end').hidden = true; $('hud').hidden = false; }]); }
function menu() {
  if (G) G.mode = 'over'; $('end').hidden = $('hud').hidden = true; $('menu').hidden = false; document.documentElement.lang = save.lang; document.title = T.title; $('ttl').textContent = T.title; $('sub').textContent = T.sub;
  document.querySelectorAll('#lang button').forEach(b => { b.classList.toggle('on', b.dataset.l === save.lang); });
  $('levels').replaceChildren(...LEVELS.map((L, i) => { const b = document.createElement('button'); b.className = 'lv'; const s = document.createElement('span'); s.style.backgroundImage = `url(img/${FILES[HOUSES[L.house].bg]})`; const m = document.createElement('em'); m.className = L.kind; m.textContent = T.kinds[L.kind]; const t = document.createElement('b'); t.textContent = (i + 1) + '. ' + T.levels[i]; const r = document.createElement('div'); r.className = 'stars'; for (let k = 0; k < 3; k++) { const e = document.createElement('i'); if (k < save.stars[i]) e.className = 'on'; r.append(e); } b.append(s, m, t, r); b.onclick = () => { initSound(); loadVoices(); brief(i); }; return b; }));
  $('how').replaceChildren(...T.how.map(t => { const d = document.createElement('div'); d.textContent = t; return d; }));
}
document.querySelectorAll('#lang button').forEach(b => { b.onclick = () => { save.lang = b.dataset.l; T = TEXT[save.lang]; store(); menu(); }; });
$('bSoap').onclick = soap; $('bKnock').onclick = knock; $('bRun').onclick = () => { G.run = !G.run; hud(); }; $('hint').onclick = () => hint(); $('pause').onclick = pause; $('eMenu').onclick = menu; $('eAgain').onclick = () => start(G.n);
$('snd').onclick = () => { save.mute = !save.mute; store(); if (out) out.gain.value = save.mute ? 0 : .5; for (const a of Object.values(VO)) a.muted = save.mute; $('snd').style.opacity = save.mute ? .45 : 1; };
$('snd').style.opacity = save.mute ? .45 : 1;

// ---------------------------------------------------------------- input
cv.addEventListener('pointerdown', ev => {
  if (!G || G.mode !== 'play') return; const x = ev.clientX / view.s + view.x, y = ev.clientY / view.s + view.y; let hit = null, best = Math.max(34, 26 / view.s);
  for (const n in OBJ) { const o = OBJ[n]; if (!(o.hide || jobAt(n) || (o.box && !G.open[n]))) continue; const d = Math.min(Math.hypot(o.x - x, o.y - y), Math.hypot(o.x - x, (o.y + floorY(o.s, o.x)) / 2 - y)); if (d < best) { best = d; hit = n; } }
  if (hit) { goTo(OBJ[hit].s, OBJ[hit].x, hit); return; }
  let s; if (x > 300 && x < 1080 && y > 160) s = y < 285 ? 'A' : y < 480 ? 'U' : y < 692 ? 'G' : 'Y'; else s = x > 200 && x < 1160 && y < floorY('R', x) + 50 ? 'R' : y > 420 || x < 200 || x > 1160 ? 'Y' : 'R'; goTo(s, x);
});
const KEY = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ShiftLeft: 'shift', ShiftRight: 'shift' };
addEventListener('keydown', ev => {
  if (!G || G.mode !== 'play') return; const k = KEY[ev.code]; if (k) { keys[k] = true; ev.preventDefault(); } if (ev.repeat) return; const p = G.p;
  if (k === 'up' || k === 'down') { const a = pos(p); let best = null, bd = 60; if (p.link) { const [q, r] = ends(p.link.l), z = (floorY(q.s, q.x) < floorY(r.s, r.x)) === (k === 'up') ? q : r; goTo(z.s, z.x); return; } for (const l of LINKS) for (const [m, o] of [[ends(l)[0], ends(l)[1]], [ends(l)[1], ends(l)[0]]]) { if (m.s !== p.s || (l.oneway && m.s === l.b)) continue; const up = floorY(o.s, o.x) < floorY(m.s, m.x), d = Math.abs(m.x - a.x); if (up === (k === 'up') && d < bd) { bd = d; best = o; } } if (best) goTo(best.s, best.x); }
  if (ev.code === 'Space' || ev.code === 'KeyE') { ev.preventDefault(); let best = null, bd = 55; if (p.hid) { p.hid = null; return; } for (const n in OBJ) { const o = OBJ[n], use = o.hide || jobAt(n) || (o.box && !G.open[n]), d = Math.abs(o.x - p.x); if (use && !p.link && o.s === p.s && d < bd) { bd = d; best = n; } } if (best) goTo(p.s, OBJ[best].x, best); }
  if (ev.code === 'KeyQ') soap(); if (ev.code === 'KeyF') knock(); if (ev.code === 'Escape') pause();
});
addEventListener('keyup', ev => { const k = KEY[ev.code]; if (k) keys[k] = false; });
addEventListener('blur', () => { keys = {}; }); document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

loadAll().then(() => { $('load').hidden = true; $('levels').hidden = $('how').hidden = false; const g0 = IMG.day; if (g0.width) { document.body.style.background = `#1b2436 url(img/day.jpg) center/cover`; } menu(); cv.style.visibility = 'visible'; requestAnimationFrame(tick); });

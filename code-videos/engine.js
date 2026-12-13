// ===== 리치온 코드영상 엔진 (9:16 · 30초 · 코드로만 그림 · 크레딧 0) =====
const W = 1080, H = 1920, CX = 540, CY = 900;
const HOOK = 3, STEP = 4.6, END = 4, DURATION = HOOK + STEP * 5 + END; // 30초
const FONT = "'NanumSquareRound','Pretendard',sans-serif";
let ctx;

// ---------- 유틸 ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const easeOut = p => 1 - Math.pow(1 - p, 3);
const easeInOut = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const back = p => { const c1 = 1.70158, c3 = c1 + 1; return p <= 0 ? 0 : 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, p) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp(p))).join(',')})`; };
const rand = seed => { let s = seed * 9973 + 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const TAU = Math.PI * 2;
const at = (lt, r, d = 1) => r ? seg(lt, r[0], r[1]) : d;   // 시간 구간 → 0..1

function text(str, x, y, size, color, o = {}) {
  if (size <= 0) return;
  ctx.save();
  ctx.font = `${o.weight || 800} ${size}px ${FONT}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha *= o.alpha ?? 1;
  if (o.stroke) { ctx.lineWidth = o.strokeW || 10; ctx.strokeStyle = o.stroke; ctx.lineJoin = 'round'; ctx.strokeText(str, x, y); }
  ctx.fillStyle = color; ctx.fillText(str, x, y);
  ctx.restore();
}
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function oval(x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(rx, .1), Math.max(ry, .1), rot, 0, TAU); }
function fillStroke(f, s, w = 3) { if (f) { ctx.fillStyle = f; ctx.fill(); } if (s) { ctx.lineWidth = w; ctx.strokeStyle = s; ctx.stroke(); } }
function wavy(x0, y0, len, amp, freq, ang = 0) {
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(ang); ctx.beginPath();
  for (let k = 0; k <= 30; k++) { const x = len * k / 30, y = Math.sin(k / 30 * freq * TAU) * amp; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
}

// ---------- 재료(아이템) — 원점 기준, c = 익힘 0..1 ----------
const ITEM = {
  shrimp(c) {
    const body = mix('#9EA3A8', '#F2643A', c), dark = mix('#7D8389', '#C8401F', c), light = mix('#C9CDD1', '#FFB08A', c);
    const R = 34, a0 = Math.PI * 1.05, a1 = Math.PI * 2.45, N = 8;
    for (let i = N - 1; i >= 0; i--) { const p = i / (N - 1), a = a0 + (a1 - a0) * p, w = 30 - p * 16; oval(Math.cos(a) * R, Math.sin(a) * R, w * .62, w * .55, a); fillStroke(body, dark, 2.2); }
    ctx.beginPath(); ctx.arc(0, 0, R + 6, a0 + .3, a1 - .5); ctx.strokeStyle = light; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke();
    const ta = a1 + .12; ctx.save(); ctx.translate(Math.cos(ta) * R, Math.sin(ta) * R); ctx.rotate(ta + Math.PI / 2);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-13, 16); ctx.quadraticCurveTo(0, 11, 13, 16); ctx.closePath(); fillStroke(dark); ctx.restore();
    const hx = Math.cos(a0) * R, hy = Math.sin(a0) * R;
    oval(hx - 4, hy - 4, 20, 16, a0 + .4); fillStroke(body, dark, 2.2);
    oval(hx - 12, hy - 10, 5.5, 5.5); fillStroke('#1b1b1b');
    ctx.strokeStyle = dark; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(hx - 18, hy - 2); ctx.quadraticCurveTo(hx - 50, hy - 10, hx - 62, hy + 18); ctx.stroke();
  },
  dumpling(c) {
    const path = () => { ctx.beginPath(); ctx.moveTo(-62, 14); ctx.quadraticCurveTo(0, -78, 62, 14); ctx.quadraticCurveTo(0, 34, -62, 14); ctx.closePath(); };
    path(); fillStroke('#F7F0E3', '#D8C8AA', 3);
    ctx.save(); path(); ctx.clip(); ctx.globalAlpha = c; ctx.fillStyle = '#D99A3E'; ctx.fillRect(-70, 2, 140, 40); ctx.globalAlpha = c * .6; ctx.fillStyle = '#B9752A'; ctx.fillRect(-70, 16, 140, 30); ctx.restore();
    ctx.strokeStyle = '#D8C8AA'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 18, -30 + Math.abs(k) * 6); ctx.quadraticCurveTo(k * 18 + 8, -18 + Math.abs(k) * 6, k * 18 + 4, -8 + Math.abs(k) * 5); ctx.stroke(); }
  },
  steak(c, ex = {}) {
    ctx.beginPath(); ctx.moveTo(-110, -40); ctx.bezierCurveTo(-120, -90, 40, -95, 100, -60); ctx.bezierCurveTo(140, -20, 120, 70, 60, 80); ctx.bezierCurveTo(-20, 95, -130, 70, -115, 10); ctx.closePath();
    fillStroke(mix('#C2394A', '#6B3218', c), mix('#8E2433', '#4A2210', c), 5);
    ctx.save(); ctx.clip();
    ctx.strokeStyle = `rgba(255,240,240,${.75 * (1 - c)})`; ctx.lineWidth = 5; ctx.lineCap = 'round';
    [[-80, -30, 40, -10], [-40, 20, 60, 40], [-90, 40, -20, 55], [20, -40, 90, -20]].forEach(([a, b, d, e]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + d) / 2, b - 14, d, e); ctx.stroke(); });
    if (c > .35) { ctx.strokeStyle = `rgba(40,18,8,${clamp((c - .35) * 2) * .8})`; ctx.lineWidth = 12; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(-140 + k * 55, -100); ctx.lineTo(-40 + k * 55, 100); ctx.stroke(); } }
    if (ex.sliced) { ctx.strokeStyle = '#F4E6D8'; ctx.lineWidth = 6; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 42, -110); ctx.lineTo(k * 42 + 14, 110); ctx.stroke(); } ctx.fillStyle = 'rgba(214,92,104,.85)'; for (let k = -2; k <= 2; k++) { rr(k * 42 + 4, -60, 10, 120, 5); ctx.fill(); } }
    ctx.restore();
  },
  salmon(c) {
    ctx.beginPath(); ctx.moveTo(-110, -40); ctx.quadraticCurveTo(-60, -70, 110, -50); ctx.quadraticCurveTo(130, 0, 100, 50); ctx.quadraticCurveTo(-40, 70, -120, 40); ctx.quadraticCurveTo(-135, 0, -110, -40); ctx.closePath();
    fillStroke(mix('#F57B4C', '#F4A27E', c), mix('#D9572B', '#C9774F', c), 4);
    ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 6;
    for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(k * 30 - 20, -70); ctx.quadraticCurveTo(k * 30 + 10, 0, k * 30 - 20, 70); ctx.stroke(); }
    if (c > .5) { ctx.fillStyle = `rgba(160,80,30,${(c - .5) * .6})`; ctx.fillRect(-140, 30, 280, 50); }
    ctx.restore();
  },
  egg() { oval(0, 0, 36, 46); fillStroke('#FFF1D6', '#E9D2A6', 3); oval(-12, -16, 9, 14, -.4); fillStroke('rgba(255,255,255,.8)'); },
  eggFried(c) {
    ctx.fillStyle = `rgba(255,255,255,${.55 + .45 * c})`; ctx.beginPath();
    [[0, 0, 95], [-55, 20, 60], [50, 30, 62], [20, -50, 60], [-40, -40, 55]].forEach(([x, y, r]) => { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); }); ctx.fill();
    if (c > .5) { ctx.strokeStyle = `rgba(200,140,60,${(c - .5) * .8})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 112, .5, 2.2); ctx.stroke(); }
    oval(5, 0, 38, 36); fillStroke('#FFB81C', '#F29A0F', 3); oval(-6, -12, 10, 7, -.5); fillStroke('rgba(255,255,255,.7)');
  },
  eggRoll(c, ex = {}) {
    const w = 110 + 250 * c, h = 120;
    rr(-w / 2, -h / 2, w, h, 40); fillStroke('#FFD54A', '#E8B52A', 4);
    ctx.save(); rr(-w / 2, -h / 2, w, h, 40); ctx.clip();
    ctx.strokeStyle = 'rgba(255,240,180,.9)'; ctx.lineWidth = 5;
    for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + k * 30); ctx.lineTo(w / 2, -h / 2 + k * 30 + 4); ctx.stroke(); }
    const R = rand(4); for (let k = 0; k < 18; k++) { ctx.fillStyle = k % 2 ? '#F28C28' : '#4CAF50'; rr(-w / 2 + R() * w, -h / 2 + R() * h, 10, 6, 3); ctx.fill(); }
    if (ex.sliced) { ctx.strokeStyle = '#B98A2E'; ctx.lineWidth = 5; for (let k = 1; k < 6; k++) { const x = -w / 2 + w * k / 6; ctx.beginPath(); ctx.moveTo(x, -h / 2); ctx.lineTo(x, h / 2); ctx.stroke(); } }
    ctx.restore();
  },
  ramen(c) {
    ctx.save(); ctx.globalAlpha *= 1 - clamp(c * 1.6);
    rr(-95, -95, 190, 190, 26); fillStroke('#F3D27A', '#D9AE45', 4);
    ctx.strokeStyle = '#D9AE45'; ctx.lineWidth = 4; for (let k = 0; k < 7; k++) wavy(-85, -75 + k * 25, 170, 6, 6);
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= clamp(c * 1.6 - .3); ctx.strokeStyle = '#F2CF6E'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let r = 40; r <= 230; r += 26) { ctx.beginPath(); for (let k = 0; k <= 60; k++) { const a = k / 60 * TAU, rr2 = r + Math.sin(a * 9 + r) * 9; k ? ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2) : ctx.moveTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } ctx.stroke(); }
    ctx.restore();
  },
  pasta(c, ex = {}) {
    const col = ex.color || '#F2D589';
    ctx.save(); ctx.globalAlpha *= 1 - clamp(c * 1.5); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let k = -6; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(-170, k * 7); ctx.lineTo(170, k * 7 + k * 2); ctx.stroke(); }
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= clamp(c * 1.5 - .4); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round';
    const R = rand(8); for (let k = 0; k < 16; k++) { const r0 = 30 + R() * 160, a0 = R() * TAU; ctx.beginPath(); ctx.arc(0, 0, r0, a0, a0 + 2.5 + R() * 2); ctx.stroke(); }
    ctx.restore();
  },
  rice(c, ex = {}) {
    const col = mix('#FFFFFF', ex.tint || '#FFFFFF', c);
    oval(0, 0, 150, 130); fillStroke(col, mix('#E6E2D8', ex.edge || '#E6E2D8', c), 4);
    const R = rand(ex.seed || 2); for (let k = 0; k < 70; k++) { const a = R() * TAU, d = Math.sqrt(R()) * 125; oval(Math.cos(a) * d, Math.sin(a) * d * .85, 9, 5, R() * 3); fillStroke(k % 3 ? 'rgba(255,255,255,.75)' : 'rgba(0,0,0,.08)'); }
  },
  kimchi(c) {
    ctx.beginPath(); ctx.moveTo(-40, -20); ctx.quadraticCurveTo(-10, -42, 38, -22); ctx.quadraticCurveTo(48, 8, 26, 26); ctx.quadraticCurveTo(-18, 36, -42, 14); ctx.closePath();
    fillStroke(mix('#E5482D', '#B5321C', c), mix('#B83220', '#7E2110', c), 3);
    ctx.strokeStyle = `rgba(255,236,210,${.75 - c * .4})`; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-28, 0); ctx.quadraticCurveTo(0, -8, 28, 4); ctx.stroke();
  },
  garlic() { ctx.beginPath(); ctx.moveTo(0, -34); ctx.quadraticCurveTo(30, -6, 22, 20); ctx.quadraticCurveTo(0, 32, -22, 20); ctx.quadraticCurveTo(-30, -6, 0, -34); fillStroke('#FFF8E7', '#D8C9A3', 3); },
  garlicSlice(c) { oval(0, 0, 24, 17); fillStroke(mix('#FFF6DD', '#E0A33A', c), mix('#E8D9B0', '#B9761E', c), 2); oval(0, 0, 10, 6); fillStroke(mix('#F3E7C2', '#C98A2A', c)); },
  chili() { ctx.beginPath(); ctx.moveTo(-34, -4); ctx.quadraticCurveTo(0, -18, 34, 6); ctx.quadraticCurveTo(0, 10, -34, 6); ctx.closePath(); fillStroke('#D7261E', '#9E1A14', 2); rr(-44, -4, 12, 8, 4); fillStroke('#3F8F3A'); },
  sweetPotato(c) {
    oval(0, 0, 125, 50, 0); fillStroke(mix('#9A3F73', '#5A2240', c), mix('#6E2A52', '#3A1528', c), 4);
    if (c > .5) { ctx.strokeStyle = `rgba(255,190,90,${(c - .5) * 1.2})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-60, -20); ctx.lineTo(-20, -28); ctx.moveTo(20, 24); ctx.lineTo(70, 16); ctx.stroke(); }
    if (c > .85) { ctx.save(); ctx.globalAlpha *= (c - .85) / .15; oval(0, -4, 80, 22); fillStroke('#FFC64A', '#E89A1E', 3); ctx.restore(); }
  },
  tteok(c) { rr(-58, -19, 116, 38, 19); fillStroke(mix('#FFFFFF', '#D93A22', c), mix('#E3DED2', '#9C2614', c), 3); rr(-46, -12, 70, 8, 4); fillStroke(`rgba(255,255,255,${.8 - c * .4})`); },
  fishcake(c) { ctx.beginPath(); ctx.moveTo(-60, 30); ctx.lineTo(0, -40); ctx.lineTo(60, 30); ctx.closePath(); fillStroke(mix('#E8C27A', '#C9542E', c * .8), mix('#C99A4C', '#8E3418', c), 3); },
  butter(c) { if (c > 0) { oval(0, 10, 40 + 70 * c, 30 + 50 * c); fillStroke(`rgba(255,214,90,${c * .7})`); } const s = 1 - c * .85; rr(-38 * s, -30 * s, 76 * s, 60 * s, 8); fillStroke('#FFE27A', '#E8C24A', 3); },
  lemon() { oval(0, 0, 44, 44); fillStroke('#FFF3A8', '#F2C81B', 7); ctx.strokeStyle = '#F7DD5A'; ctx.lineWidth = 3; for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 34, Math.sin(a) * 34); ctx.stroke(); } },
  meat(c) {
    const w = 170 + 110 * c, h = 120 - 50 * c;
    rr(-w / 2, -h / 2, w, h, 30); fillStroke('#E87A86', '#C9566A', 4);
    ctx.save(); rr(-w / 2, -h / 2, w, h, 30); ctx.clip(); ctx.strokeStyle = 'rgba(255,240,242,.85)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-w / 2 + 20 + k * w / 4, -h / 2); ctx.quadraticCurveTo(-w / 2 + 50 + k * w / 4, 0, -w / 2 + 10 + k * w / 4, h / 2); ctx.stroke(); }
    ctx.restore();
  },
  onion() { oval(0, 0, 30, 30); fillStroke('#F4F7EC', '#C7D9A6', 4); oval(0, 0, 18, 18); fillStroke(null, '#C7D9A6', 3); },
};

// ---------- 그릇·도구(컨테이너) ----------
let CUR = { x: CX, y: CY, r: 400, ri: 336, rect: null };
const CONT = {
  pan(o) {
    const { x, y, r } = o;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI * .22); rr(r - 10, -26, r * .95, 52, 26); fillStroke('#2a2624'); rr(r + r * .55, -14, r * .3, 28, 14); fillStroke('#3d3734'); ctx.restore();
    oval(x, y + 10, r + 6, r + 6); fillStroke('rgba(0,0,0,.18)');
    oval(x, y, r, r); fillStroke('#2b2b2b'); oval(x, y, r * .86, r * .86); fillStroke('#3a3a3a');
    return r * .84;
  },
  pot(o) {
    const { x, y, r } = o;
    [-1, 1].forEach(s => { rr(x + s * (r + 30) - 40, y - 24, 80, 48, 20); fillStroke('#6F7680'); });
    oval(x, y + 10, r + 6, r + 6); fillStroke('rgba(0,0,0,.18)');
    oval(x, y, r, r); fillStroke('#B9C0C8', '#8C949E', 6); oval(x, y, r * .9, r * .9); fillStroke('#5E656E');
    return r * .88;
  },
  bowl(o) {
    const { x, y, r } = o;
    oval(x, y + 8, r + 4, r + 4); fillStroke('rgba(0,0,0,.12)');
    oval(x, y, r, r); fillStroke('#fff', '#5B8DB8', 8); oval(x, y, r * .78, r * .78); fillStroke('#F4F1EC');
    return r * .78;
  },
  plate(o) {
    const { x, y, r } = o;
    oval(x, y + 10, r + 4, r + 4); fillStroke('rgba(0,0,0,.14)');
    oval(x, y, r, r); fillStroke('#FFFFFF', '#E3DCD2', 4); oval(x, y, r * .78, r * .78); fillStroke('#FBF8F3', '#EEE7DC', 3);
    return r * .78;
  },
  fryer(o) {
    const { x, y, r } = o;
    rr(x - r - 50, y - r - 50, (r + 50) * 2, (r + 50) * 2, 90); fillStroke('#2F3237');
    oval(x, y, r, r); fillStroke('#4A4E55'); oval(x, y, r * .9, r * .9); fillStroke('#3A3D43');
    ctx.fillStyle = '#2A2C31'; for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) { const px = x + i * 40, py = y + j * 40; if (Math.hypot(px - x, py - y) < r * .85) { oval(px, py, 7, 7); ctx.fill(); } }
    return r * .85;
  },
  board(o) {
    const { x, y } = o, w = 780, h = 720;
    rr(x - w / 2, y - h / 2 + 12, w, h, 60); fillStroke('rgba(0,0,0,.12)');
    rr(x - w / 2, y - h / 2, w, h, 60); fillStroke('#E4C89A', '#C9A46C', 8);
    ctx.strokeStyle = 'rgba(160,120,70,.25)'; ctx.lineWidth = 3; for (let k = 1; k < 6; k++) wavy(x - w / 2 + 40, y - h / 2 + k * 120, w - 80, 6, 2);
    return 300;
  },
  paper(o) {
    const { x, y } = o;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-.05);
    rr(-340, -300, 680, 600, 20); fillStroke('#F6EBD3', '#E2D1AE', 4);
    ctx.strokeStyle = 'rgba(200,175,130,.35)'; ctx.lineWidth = 2; for (let k = -5; k <= 5; k++) { ctx.beginPath(); ctx.moveTo(-340, k * 55); ctx.lineTo(340, k * 55 + 20); ctx.stroke(); }
    ctx.restore();
    return 260;
  },
  bag(o) {
    const { x, y } = o, w = 600, h = 760;
    rr(x - w / 2, y - h / 2, w, h, 36); fillStroke('rgba(220,238,255,.55)', '#8DB4DA', 6);
    rr(x - w / 2 + 20, y - h / 2 + 30, w - 40, 18, 9); fillStroke('#5B8DB8');
    rr(x - w / 2 + 30, y - h / 2 + 90, 60, h - 140, 30); fillStroke('rgba(255,255,255,.45)');
    return 230;
  },
};

// ---------- 연출(오퍼레이션) ----------
const OPS = {
  container(o) {
    const r = o.r || { pan: 400, pot: 380, bowl: 330, plate: 360, fryer: 360 }[o.type] || 300;
    const g = { x: o.x ?? CX, y: o.y ?? CY, r };
    CUR = { ...g, ri: CONT[o.type](g), type: o.type };
  },
  liquid(o, lt) {
    const f = easeOut(at(lt, o.fill)); if (f <= 0) return;
    const ri = CUR.ri * (o.r || 1);
    ctx.save(); ctx.globalAlpha *= (o.alpha ?? 1) * clamp(f * 1.5);
    oval(CUR.x, CUR.y, ri * (.35 + .65 * f), ri * (.35 + .65 * f));
    ctx.fillStyle = o.to ? mix(o.color, o.to, easeInOut(at(lt, o.tint))) : o.color; ctx.fill();
    ctx.globalAlpha = .3 * f; oval(CUR.x - ri * .4, CUR.y - ri * .45, ri * .28, ri * .08, -.6); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.restore();
    if (o.boil) {
      const b = at(lt, o.boil), R = rand(11);
      for (let i = 0; i < 18; i++) {
        const a = R() * TAU, d = Math.sqrt(R()) * ri * .9, ph = (lt * 1.4 + R()) % 1;
        oval(CUR.x + Math.cos(a) * d, CUR.y + Math.sin(a) * d, 6 + ph * 14, 6 + ph * 14);
        ctx.strokeStyle = `rgba(255,255,255,${(1 - ph) * .7 * b})`; ctx.lineWidth = 3; ctx.stroke();
      }
    }
  },
  items(o, lt) {
    const n = o.n || 1, s = o.s || 1, R = rand(o.seed || 3);
    const show = o.appear ? seg(lt, o.appear[0], o.appear[1]) * n : n;
    let cook = 0;
    if (Array.isArray(o.cook)) cook = (o.from ?? 0) + ((o.to ?? 1) - (o.from ?? 0)) * easeInOut(seg(lt, o.cook[0], o.cook[1]));
    else cook = o.cook || 0;
    const fl = o.flip ? seg(lt, o.flip[0], o.flip[1]) : 0;
    const ox = (o.x ?? 0) + CUR.x, oy = (o.y ?? 0) + CUR.y;
    for (let i = 0; i < n; i++) {
      const p = clamp(show - i); if (p <= 0) continue;
      let x = 0, y = 0, rot = o.rot || 0;
      if (o.layout === 'ring') { const a = -Math.PI / 2 + i * TAU / n + (o.spin || 0) * lt; x = Math.cos(a) * o.r; y = Math.sin(a) * o.r; rot = a + (o.rotOff ?? Math.PI * .1); }
      else if (o.layout === 'grid') { const cols = o.cols || 3, rows = Math.ceil(n / cols), col = i % cols, row = Math.floor(i / cols); x = (col - (cols - 1) / 2) * (o.gx || 200); y = (row - (rows - 1) / 2) * (o.gy || 180); }
      else if (o.layout === 'scatter') { const a = R() * TAU, d = Math.sqrt(R()) * (o.r || 200); x = Math.cos(a) * d; y = Math.sin(a) * d; rot = R() * TAU; }
      const d = easeOut(p);
      ctx.save(); ctx.translate(ox + x, oy + y - (1 - d) * 70); ctx.rotate(rot);
      const sc = s * (1.25 - .25 * d); ctx.scale(sc, sc * (fl > 0 && fl < 1 ? Math.abs(Math.cos(fl * Math.PI)) : 1));
      ctx.globalAlpha *= d;
      ITEM[o.type](o.cookEach ? clamp(cook * n - i * .5) : cook, o.ex);
      ctx.restore();
    }
  },
  sprinkle(o, lt) {
    const p = at(lt, o.at), R = rand(o.seed || 5), n = o.n || 40, cols = o.colors || ['#F28C28', '#4CAF50', '#FFF4D6'];
    for (let i = 0; i < n; i++) {
      const a = R() * TAU, d = Math.sqrt(R()) * (o.r || 260), ap = clamp(p * n - i), rt = R() * 6; if (ap <= 0) continue;
      const k = i % cols.length;
      ctx.save(); ctx.globalAlpha *= ap; ctx.translate(CUR.x + (o.x || 0) + Math.cos(a) * d, CUR.y + (o.y || 0) + Math.sin(a) * d - (1 - easeOut(ap)) * 50); ctx.rotate(rt);
      const kind = (o.kinds || ['bit', 'ring', 'seed'])[k % (o.kinds || ['bit', 'ring', 'seed']).length];
      if (kind === 'ring') { oval(0, 0, 9, 9); fillStroke(null, cols[k], 4); }
      else if (kind === 'seed') { oval(0, 0, 6, 3.5); fillStroke(cols[k]); }
      else if (kind === 'dot') { oval(0, 0, 4, 4); fillStroke(cols[k]); }
      else if (kind === 'drop') { ctx.beginPath(); ctx.moveTo(0, -12); ctx.quadraticCurveTo(9, 2, 0, 8); ctx.quadraticCurveTo(-9, 2, 0, -12); fillStroke(cols[k]); }
      else { rr(-9, -4, 18, 8, 3); fillStroke(cols[k]); }
      ctx.restore();
    }
  },
  pour(o, lt) {
    const p = at(lt, o.at); if (p <= 0 || p >= 1) return;
    const a = Math.sin(p * Math.PI), sx = 860, sy = 440, tx = CUR.x + 30, ty = CUR.y - 30;
    ctx.save(); ctx.globalAlpha *= clamp(a * 3);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(-.9 - .4 * a); rr(-50, -80, 100, 150, 20); fillStroke('rgba(255,255,255,.9)', '#9AB0C6', 5); rr(-40, -10, 80, 70, 14); fillStroke(o.color); ctx.restore();
    ctx.strokeStyle = o.color; ctx.lineCap = 'round'; ctx.lineWidth = 16 * clamp(a * 2);
    ctx.beginPath(); ctx.moveTo(sx - 70, sy - 20); ctx.quadraticCurveTo(sx - 160, sy + 40, tx, ty); ctx.stroke();
    if (o.label) text(o.label, sx - 10, sy - 130, 40, '#1F2440', { stroke: '#fff', strokeW: 8 });
    ctx.restore();
  },
  stir(o, lt) {
    const p = at(lt, o.at); if (p <= 0) return;
    const rot = lt * 3.4, r = CUR.ri * .45, a = rot, sx = CUR.x + Math.cos(a) * r, sy = CUR.y + Math.sin(a) * r;
    ctx.save(); ctx.globalAlpha *= clamp(p * 4);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(-.5); rr(-12, -300, 24, 300, 12); fillStroke(o.color || '#9A8F84'); oval(0, 10, 40, 54); fillStroke(o.head || '#B5AA9E'); ctx.restore();
    ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    const R = CUR.r + 50; ctx.beginPath(); ctx.arc(CUR.x, CUR.y, R, -Math.PI * .85, -Math.PI * .15); ctx.stroke();
    const ea = -Math.PI * .15; ctx.translate(CUR.x + Math.cos(ea) * R, CUR.y + Math.sin(ea) * R); ctx.rotate(ea + Math.PI / 2);
    ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-22, -24); ctx.lineTo(-22, 24); ctx.closePath(); fillStroke('#C0392B');
    ctx.restore();
  },
  flame(o, lt) {
    const p = at(lt, o.at); if (p <= 0) return;
    const lvl = { low: .6, mid: .85, high: 1.15 }[o.level || 'mid'], cy = Math.min(CUR.y + CUR.r + 95, 1410);
    ctx.save(); ctx.globalAlpha *= p;
    for (let i = -2; i <= 2; i++) {
      const h = (40 + Math.sin(lt * 18 + i * 2) * 8) * lvl, x = CX - 60 + i * 48;
      ctx.beginPath(); ctx.moveTo(x - 15, cy); ctx.quadraticCurveTo(x - 13, cy - h * .6, x, cy - h); ctx.quadraticCurveTo(x + 13, cy - h * .6, x + 15, cy); ctx.closePath(); fillStroke('#3B82F6');
      ctx.beginPath(); ctx.moveTo(x - 7, cy); ctx.quadraticCurveTo(x - 6, cy - h * .35, x, cy - h * .55); ctx.quadraticCurveTo(x + 6, cy - h * .35, x + 7, cy); ctx.closePath(); fillStroke('#BFDBFE');
    }
    rr(CX + 100, cy - 54, 150, 60, 30); fillStroke('#1F2440');
    text({ low: '약불', mid: '중불', high: '센불' }[o.level || 'mid'], CX + 175, cy - 23, 36, '#FFD23F');
    ctx.restore();
  },
  steam(o, lt) {
    const p = at(lt, o.at), n = o.n || 4; if (p <= 0) return;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 9;
    const base = CUR.y - CUR.r * .7;
    for (let i = 0; i < n; i++) {
      const ph = (lt * .6 + i / n) % 1, x = CUR.x + (i - (n - 1) / 2) * 95;
      ctx.strokeStyle = `rgba(255,255,255,${(1 - ph) * .85 * p})`; ctx.beginPath();
      for (let k = 0; k <= 20; k++) { const yy = base - ph * 160 - k * 7, xx = x + Math.sin(k * .5 + lt * 4 + i) * 14; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
      ctx.stroke();
    }
    ctx.restore();
  },
  lid(o, lt) {
    const on = easeOut(at(lt, o.at)), off = o.off ? easeOut(seg(lt, o.off[0], o.off[1])) : 0, v = on * (1 - off); if (v <= 0) return;
    ctx.save(); ctx.globalAlpha *= v; const y = CUR.y - (1 - on) * 200 - off * 200;
    oval(CUR.x, y, CUR.r * .95, CUR.r * .95); fillStroke('rgba(230,240,250,.38)', '#9AA6B2', 10);
    oval(CUR.x - CUR.r * .35, y - CUR.r * .4, CUR.r * .3, CUR.r * .07, -.6); fillStroke('rgba(255,255,255,.6)');
    oval(CUR.x, y, 44, 44); fillStroke('#2B2B2B'); ctx.restore();
  },
  timer(o, lt) {
    const p = at(lt, o.at); if (lt < (o.at ? o.at[0] - .2 : 0)) return;
    const x = o.x ?? 890, y = o.y ?? 1330, sec = Math.round(easeInOut(p) * o.sec);
    ctx.save(); ctx.translate(x, y);
    oval(0, 0, 74, 74); fillStroke('#fff', '#1F2440', 8);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 61, -Math.PI / 2, -Math.PI / 2 + easeInOut(p) * TAU); ctx.closePath(); fillStroke('#FFB199');
    ctx.restore();
    const label = o.sec >= 300 ? `${Math.round(sec / 60)}분` : `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
    text(label, x, y + 2, o.sec >= 300 ? 44 : 40, '#1F2440');
  },
  badge(o, lt) {
    const p = back(at(lt, o.at)); if (p <= 0) return;
    const size = o.size || 44; ctx.save(); ctx.font = `800 ${size}px ${FONT}`; const w = ctx.measureText(o.text).width + size * 1.4; ctx.restore();
    const x = o.x ?? CX, y = o.y ?? 560;
    ctx.save(); ctx.translate(x, y); ctx.scale(p, p); rr(-w / 2, -size * .8, w, size * 1.6, size * .8); fillStroke(o.color || '#C0392B'); text(o.text, 0, 2, size, o.fg || '#fff'); ctx.restore();
  },
  flip(o, lt) {
    const p = at(lt, o.at); if (p <= 0 || p >= 1) return;
    const a = Math.sin(p * Math.PI);
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    const x = CUR.x, y = CUR.y - CUR.r - 30;
    ctx.beginPath(); ctx.arc(x, y + 80, 120, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.translate(x + Math.cos(Math.PI * 1.85) * 120, y + 80 + Math.sin(Math.PI * 1.85) * 120); ctx.rotate(Math.PI * 1.85 + Math.PI / 2);
    ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-20, -22); ctx.lineTo(-20, 22); ctx.closePath(); fillStroke('#C0392B'); ctx.restore();
    text('뒤집기!', CUR.x, CUR.y - CUR.r - 10, 52, '#C0392B', { alpha: a, stroke: '#fff', strokeW: 10 });
  },
  press(o, lt) {
    const p = at(lt, o.at); if (p <= 0 || p >= 1) return;
    const a = Math.sin(p * Math.PI), bob = Math.sin(lt * 10) * 12;
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#C0392B';
    [-150, 0, 150].forEach(dx => { ctx.save(); ctx.translate(CUR.x + dx, CUR.y - 200 + bob); rr(-12, -70, 24, 60, 8); ctx.fill(); ctx.beginPath(); ctx.moveTo(-34, -14); ctx.lineTo(34, -14); ctx.lineTo(0, 26); ctx.closePath(); ctx.fill(); ctx.restore(); });
    ctx.restore();
  },
  zip(o, lt) {
    const p = easeInOut(at(lt, o.at)), x0 = CUR.x - 280, y = CUR.y - 350;
    rr(x0, y - 14, 560 * p, 28, 14); fillStroke('#2F6FA8');
    if (p > 0 && p < 1) { rr(x0 + 560 * p - 24, y - 34, 48, 68, 14); fillStroke('#1F2440'); }
    if (o.air && p > 0 && p < 1) { const a = Math.sin(p * Math.PI); for (let k = 0; k < 3; k++) { const ph = (lt * 1.5 + k / 3) % 1; ctx.strokeStyle = `rgba(91,141,184,${(1 - ph) * a})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(CUR.x + 200, y - 40 - ph * 120, 14 + ph * 10, 0, TAU); ctx.stroke(); } }
  },
  tag(o, lt) {
    const p = back(at(lt, o.at)); if (p <= 0) return;
    ctx.save(); ctx.translate(CUR.x + (o.x ?? 0), CUR.y + (o.y ?? 230)); ctx.rotate(-.06); ctx.scale(p, p);
    rr(-210, -60, 420, 120, 16); fillStroke('#FFFFFF', '#1F2440', 5);
    text(o.text, 0, 2, 46, '#1F2440'); ctx.restore();
  },
  bowls(o, lt) {
    const list = o.list, top = list.slice(0, 3), bot = list.slice(3);
    const pos = [];
    top.forEach((_, i) => pos.push([CX + (i - (top.length - 1) / 2) * 290, 600]));
    bot.forEach((_, i) => pos.push([CX + (i - (bot.length - 1) / 2) * 320, 960]));
    list.forEach((b, i) => {
      const p = back(seg(lt, (o.at?.[0] ?? .2) + i * (o.gap ?? .4), (o.at?.[0] ?? .2) + .5 + i * (o.gap ?? .4))); if (p <= 0) return;
      const [x, y] = pos[i];
      ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.translate(-x, -y);
      oval(x, y + 8, 104, 104); fillStroke('rgba(0,0,0,.12)'); oval(x, y, 100, 100); fillStroke('#fff', '#7C93B5', 7); oval(x, y, 78, 78); fillStroke(b.c);
      oval(x - 30, y - 35, 22, 7, -.6); fillStroke('rgba(255,255,255,.4)');
      if (b.grain) { const R = rand(5); for (let k = 0; k < 30; k++) { ctx.fillStyle = b.grain; ctx.fillRect(x - 55 + R() * 110, y - 45 + R() * 90, 5, 5); } }
      text(b.n, x, y + 145, 44, '#3B2A1A');
      ctx.save(); ctx.font = `800 36px ${FONT}`; const w = Math.max(ctx.measureText(b.amt).width + 44, 84); ctx.restore();
      rr(x - w / 2, y - 132, w, 58, 29); fillStroke('#C0392B'); text(b.amt, x, y - 103, 36, '#fff');
      ctx.restore();
    });
  },
  ratio(o, lt) {
    const bp = easeInOut(at(lt, o.at)); if (bp <= 0) return;
    const total = o.parts.reduce((s, p) => s + p[0], 0); let x = 120;
    text(o.label || '황금비', CX, 1205, 50, '#C0392B', { alpha: bp });
    o.parts.forEach(([v, c, n, fg]) => {
      const w = 840 * v / total * bp; rr(x, 1245, Math.max(w - 8, 1), 100, 22); fillStroke(c, 'rgba(59,42,26,.15)', 4);
      if (bp > .9) { const lab = `${n} ${v}`; text(lab, x + w / 2 - 4, 1296, Math.min(40, (w - 16) / lab.length * 1.25), fg || '#3B2A1A'); } x += w;
    });
  },
  sparkle(o, lt) {
    for (let i = 0; i < (o.n || 6); i++) {
      const ph = (lt * 1.2 + i / 6) % 1, a = Math.sin(ph * Math.PI), s = .6 + a * .6;
      ctx.save(); ctx.translate(CUR.x + Math.cos(i * 1.7) * CUR.r * .65, CUR.y + Math.sin(i * 2.3) * CUR.r * .55); ctx.scale(s, s); ctx.globalAlpha *= a * (o.alpha ?? 1); ctx.fillStyle = o.color || '#fff';
      ctx.beginPath(); ctx.moveTo(0, -22); ctx.quadraticCurveTo(3, -3, 22, 0); ctx.quadraticCurveTo(3, 3, 0, 22); ctx.quadraticCurveTo(-3, 3, -22, 0); ctx.quadraticCurveTo(-3, -3, 0, -22); ctx.fill(); ctx.restore();
    }
  },
};
const OVERLAY = new Set(['timer', 'badge', 'flame', 'stir', 'pour', 'flip', 'ratio', 'bowls', 'lid', 'press', 'zip', 'steam']);
function runOps(ops, lt, hero = false) { ops.forEach(([k, o = {}]) => { if (hero && OVERLAY.has(k)) return; OPS[k](o, lt); }); }

// ---------- 화면 틀 ----------
function header(ep, i, lt) {
  for (let k = 0; k < 5; k++) {
    const x = 90 + k * 184, f = k < i ? 1 : k === i ? clamp(lt / STEP) : 0;
    rr(x, 96, 168, 14, 7); fillStroke('rgba(0,0,0,.12)'); if (f > 0) { rr(x, 96, 168 * f, 14, 7); fillStroke('#D9482B'); }
  }
  text(ep.title, CX, 172, 40, '#7A5C3E', { weight: 700 });
  const st = ep.steps[i], p = easeOut(seg(lt, 0, .5));
  const num = ep.steps.slice(0, i + 1).filter(x => !x.step).length;
  text(st.step || `${num}단계`, CX, 268 - (1 - p) * 30, 56, '#C0392B', { alpha: p });
  text(st.title, CX, 356 - (1 - p) * 30, 100, '#1F2440', { alpha: p });
}
function caption(st, lt) {
  const p = easeOut(seg(lt, .35, .95)), lines = st.cap;
  ctx.save(); ctx.globalAlpha = p;
  rr(70, 1480 + (1 - p) * 40, 940, 300, 44); fillStroke('rgba(255,255,255,.9)', 'rgba(0,0,0,.08)', 4);
  const base = 1580 + (1 - p) * 40 - (lines.length - 1) * 36;
  lines.forEach((l, k) => text(l, CX, base + k * 80, l.length > 13 ? 64 : 72, '#1F2440'));
  text(st.sub, CX, base + lines.length * 80 + 14, 42, '#A0522D', { weight: 700 });
  ctx.restore();
}
function hero(ep, lt, dy, scale) {
  const ops = ep.hero || ep.steps[4].ops;
  ctx.save(); ctx.translate(CX, CY + dy); ctx.scale(scale, scale); ctx.translate(-CX, -CY);
  runOps(ops, 99, true); OPS.steam({ n: 4 }, lt); OPS.sparkle({ n: 6 }, lt);
  ctx.restore();
}
function darkBg(y) {
  ctx.fillStyle = '#1A1512'; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(CX, y, 50, CX, y, 720); g.addColorStop(0, 'rgba(255,140,70,.38)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

function render(ep, t) {
  ctx.clearRect(0, 0, W, H);
  if (t < HOOK) {
    darkBg(1150);
    const z = easeOut(seg(t, 0, 1.2)); hero(ep, t, 250, .72 + .2 * z);
    const cols = ['#FFFFFF', '#FFD23F', '#FF5A36'], sizes = [92, 112, 124];
    ep.hook.forEach((l, k) => { const p = back(seg(t, .15 + k * .32, .6 + k * .32)); text(l, CX, 250 + k * 135, sizes[k] * p * (l.length > 9 ? .82 : 1), cols[k], { stroke: k === 2 ? '#fff' : '#000', strokeW: 14 }); });
    const f = seg(t, 2.6, 3); if (f > 0) { ctx.fillStyle = `rgba(255,246,236,${f})`; ctx.fillRect(0, 0, W, H); }
    return;
  }
  if (t >= HOOK + STEP * 5) {
    const lt = t - HOOK - STEP * 5;
    darkBg(980); hero(ep, lt, 80, 1 + easeOut(seg(lt, 0, 3.5)) * .05);
    const p1 = back(seg(lt, .1, .6)), p2 = easeOut(seg(lt, .6, 1.1)), p3 = easeOut(seg(lt, 1.2, 1.7));
    text('완성!', CX, 250, 140 * p1, '#FFD23F', { stroke: '#000', strokeW: 16 });
    text(ep.end.sub, CX, 400, ep.end.sub.length > 11 ? 70 : 82, '#FFFFFF', { stroke: '#000', strokeW: 12, alpha: p2 });
    ctx.save(); ctx.globalAlpha = p3;
    ctx.font = `800 42px ${FONT}`; const w = Math.min(ctx.measureText(ep.end.tip).width + 90, 1000);
    rr(CX - w / 2, 1470, w, 120, 60); fillStroke('#D9482B'); text(ep.end.tip, CX, 1531, 42, '#fff');
    text(ep.end.line || '리치온 살림 레시피', CX, 1660, 46, '#FFE7C2', { weight: 700 });
    text('저장해두고 오늘 해보세요', CX, 1760, 44, '#FFFFFF', { weight: 700 });
    ctx.restore();
    const f = 1 - seg(lt, 0, .4); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, W, H); }
    return;
  }
  const i = Math.floor((t - HOOK) / STEP), lt = t - HOOK - i * STEP, st = ep.steps[i];
  ctx.fillStyle = st.bg || ['#F1EFDC', '#FFEBC8', '#FFDDB3', '#DCEEFF', '#E0FBDF'][i]; ctx.fillRect(0, 0, W, H);
  oval(CX, CY, 560, 560); fillStroke('rgba(255,255,255,.35)');
  const inP = easeOut(seg(lt, 0, .45));
  ctx.save(); ctx.translate((1 - inP) * 120, 0); ctx.globalAlpha = inP; runOps(st.ops, lt); ctx.restore();
  header(ep, i, lt); caption(st, lt);
}

function mount(canvas, ep) {
  ctx = canvas.getContext('2d');
  window.renderAt = t => render(ep, t);
  window.DURATION = DURATION;
}

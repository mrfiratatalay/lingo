// Poşetin plastiği: kırışıkların yüksekliği hesaplanır, ışık o yüksekliğin eğiminden yansır. Bir kez çizilir, sonra yalnız taşınır.
const PW = 326, PH = 524, YIRTIK = 54, KAT = 2; // poşetin boyu, yırtılan bandın yeri, çözünürlük
const rastgele = tohum => () => { tohum = tohum + 0x6D2B79F5 | 0; let t = Math.imul(tohum ^ tohum >>> 15, 1 | tohum); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const yumusak = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

function gurultu(tohum) {
  const r = rastgele(tohum), g = Float32Array.from({ length: 4096 }, r), al = (x, y) => g[(x & 63) + ((y & 63) << 6)];
  return (x, y) => {
    const i = Math.floor(x), j = Math.floor(y), u = yumusak(0, 1, x - i), v = yumusak(0, 1, y - j);
    return (al(i, j) * (1 - u) + al(i + 1, j) * u) * (1 - v) + (al(i, j + 1) * (1 - u) + al(i + 1, j + 1) * u) * v - .5;
  };
}

/** Yırtığın tırtıklı çizgisi: x → sapma. */
const TIRTIK = (() => { const n = gurultu(7); return x => n(x * .055, 3) * 5 + n(x * .31, 9) * 2.6 + n(x * .9, 5) * 1.1; })();

function plastikCiz() {
  const W = PW * KAT, H = PH * KAT, h = new Float32Array(W * H), n1 = gurultu(11), n2 = gurultu(23), r = rastgele(41);
  // [x0, y0, x1, y1, kalınlık, yükseklik]
  const kat = [], ek = (...k) => kat.push(k), ar = (a, b) => a + (b - a) * r();
  // köşelerden içeri çekilen uzun kırışıklar
  for (const [x, y, sx, sy, n] of [[8, YIRTIK, 1, 1, 6], [PW - 8, YIRTIK, -1, 1, 7], [8, PH - 14, 1, -1, 5], [PW - 8, PH - 14, -1, -1, 6]])
    for (let i = 0; i < n; i++) { const a = ar(.18, 1.36), l = ar(45, 150); ek(x, y, x + sx * Math.cos(a) * l, y + sy * Math.sin(a) * l, ar(1.1, 2.6), ar(1.3, 3)); }
  // kapanış yerlerine dik, kısa büzülmeler
  for (let i = 0; i < 17; i++) { const x = ar(16, PW - 16); ek(x, YIRTIK - 4, x + ar(-9, 9), YIRTIK + ar(16, 46), ar(.8, 1.9), ar(.7, 1.9)); }
  for (let i = 0; i < 15; i++) { const x = ar(16, PW - 16); ek(x, PH - 13, x + ar(-10, 10), PH - ar(32, 62), ar(.8, 1.9), ar(.7, 1.8)); }
  for (let i = 0; i < 9; i++) { const y = ar(90, PH - 50), s = r() < .5; ek(s ? 7 : PW - 7, y, s ? ar(24, 44) : PW - ar(24, 44), y + ar(-14, 14), ar(.9, 2), ar(.6, 1.5)); }
  // kapağın üstünden geçen birkaç geniş dalga
  ek(-20, 300, 210, 40, 11, 5); ek(70, 540, 350, 250, 13, 5.5); ek(150, 90, 345, 190, 6, 2.6); ek(20, 440, 130, 330, 5, 2.4);
  for (const [x0, y0, x1, y1, w, a] of kat) {
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), p = w * 5 + 5;
    const xa = Math.max(0, (Math.min(x0, x1) - p) * KAT | 0), xb = Math.min(W, (Math.max(x0, x1) + p) * KAT | 0), ya = Math.max(0, (Math.min(y0, y1) - p) * KAT | 0), yb = Math.min(H, (Math.max(y0, y1) + p) * KAT | 0);
    for (let j = ya; j < yb; j++) for (let i = xa; i < xb; i++) {
      const x = i / KAT + n1(i * .012, j * .012) * 11, y = j / KAT + n2(i * .012, j * .012) * 11;
      const t = ((x - x0) * dx + (y - y0) * dy) / (L * L); if (t <= 0 || t >= 1) continue;
      const d = Math.abs((x - x0) * dy - (y - y0) * dx) / L, uc = yumusak(0, .1, t) * (1 - yumusak(.45, 1, t));
      h[j * W + i] += a * uc * Math.exp(-(d * d) / (w * w * 1.6) * .5 - d / (w * 2.4));
    }
  }
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), im = g.createImageData(W, H), px = im.data;
  for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) {
    const k = j * W + i, x = i / KAT, y = j / KAT, kn = TIRTIK(x);
    if (y < YIRTIK + kn) continue;
    // hava dolu yastık: kenarlara doğru eğim artar
    const u = x / PW * 2 - 1, v = (y - YIRTIK) / (PH - YIRTIK) * 2 - 1;
    const ex = (h[k + 1] - h[k - 1]) * 1.05 - u ** 5 * .62 + n1(x * .03, y * .018) * .34, ey = (h[k + W] - h[k - W]) * 1.05 - v ** 7 * .55 + n2(x * .022, y * .026) * .34;
    // iki ışık: soldaki lamba (keskin) ve pencere (geniş)
    const s1 = Math.exp(-((ex + .34) ** 2 + (ey + .4) ** 2) * 46), s2 = Math.exp(-((ex - .42) ** 2 * 26 + (ey + .12) ** 2 * 9));
    const cam = yumusak(.06, .16, ex * .8 - ey * .5) * (1 - yumusak(.2, .3, ex * .8 - ey * .5));
    let ak = .055 + s1 * .95 + s2 * .5 + cam * .26, kara = Math.min(.27, Math.max(0, ex * .8 + ey * .7 - .14) * .42);
    // ısıyla kapanan yan ve alt dikiş
    const ken = Math.min(x, PW - x), al = PH - y;
    if (ken < 6 || al < 12) { ak = .24 + (al < 12 ? ((y * 1 | 0) % 3 === 0 ? .22 : 0) : .06) + s1 * .3; kara = 0; }
    if (ken < 1.1 || al < 1.1) ak = .62;
    if (ken > 6 && ken < 7 || al > 12 && al < 13) ak += .3;
    ak = Math.min(.94, ak);
    const a = ak + kara * (1 - ak); px[k * 4] = px[k * 4 + 1] = px[k * 4 + 2] = 255 * ak / a; px[k * 4 + 3] = 255 * a;
  }
  g.putImageData(im, 0, 0);
  return c;
}
let PLASTIK;
const plastik = () => PLASTIK ||= plastikCiz();

/** Üstteki renkli bant: ısıyla kapanmış plastik, üstünde baskı. `arka` bandın ters yüzüdür. */
function bantCiz(renk, arka) {
  const c = document.createElement('canvas'); c.width = PW * 3; c.height = 66 * 3;
  const g = c.getContext('2d'); g.scale(3, 3);
  g.beginPath(); g.moveTo(0, 0); g.lineTo(PW, 0); g.lineTo(PW, YIRTIK + TIRTIK(PW));
  for (let x = PW; x >= 0; x--) g.lineTo(x, YIRTIK + TIRTIK(x));
  g.closePath(); g.clip();
  g.fillStyle = `rgba(255,255,255,${arka ? .3 : .1})`; g.fillRect(0, 0, PW, 66);
  g.fillStyle = renk; g.globalAlpha = arka ? .72 : .95; g.fillRect(0, 0, PW, 43); g.globalAlpha = 1;
  if (arka) { g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(0, 0, PW, 43); }
  // dikişin yatay tırtılı
  for (let y = 3; y < 12; y += 2.2) { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, y, PW, .9); g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(0, y + .9, PW, .6); }
  const p = g.createLinearGradient(0, 0, PW, 30);
  for (const [k, a] of [[0, 0], [.2, .05], [.27, .5], [.31, .08], [.62, 0], [.7, .34], [.73, .05], [1, .1]]) p.addColorStop(k, `rgba(255,255,255,${a})`);
  g.fillStyle = p; g.fillRect(0, 0, PW, 66);
  if (!arka) {
    g.fillStyle = '#15110F'; g.font = 'bold 14px Arial'; g.textBaseline = 'middle'; g.fillText('Bu poşeti aday kendisi açar', 50, 28);
    g.lineWidth = 2; g.strokeStyle = '#15110F'; g.lineCap = g.lineJoin = 'round';
    g.beginPath(); g.moveTo(258, 28); g.lineTo(304, 28); g.moveTo(297, 21.5); g.lineTo(304, 28); g.lineTo(297, 34.500); g.stroke();
  }
  // yırtılacak yerin noktalı izi
  g.fillStyle = 'rgba(21,17,15,.4)'; for (let x = 4; x < PW; x += 6) g.fillRect(x, 47.5, 3, 1);
  return c;
}
const bantlar = {};
const bant = renk => bantlar[renk] ||= [bantCiz(renk, false), bantCiz(renk, true)];

/**
 * Bandı çizer: `x`e kadar yırtılmış kısım kendi üstüne kıvrılır (tersi görünür), kalanı düz durur.
 * `kivrim` kıvrımın sıkılığıdır (1 / yarıçap), `ucus` 0-1: kopan bant düşer.
 */
function bantiCiz(g, renk, px, py, x, kivrim, ucus) {
  const [on, ters] = bant(renk), adim = 1, EGIM = .2;
  g.save(); g.translate(px, py);
  if (ucus > 0) { g.translate(PW * .5 + ucus * 70, -260 * ucus + 1500 * ucus * ucus); g.rotate(ucus * 1.1); g.translate(-PW * .5, 0); }
  if (x < PW) g.drawImage(on, x * 3, 0, (PW - x) * 3, 198, x, 0, PW - x, 66);
  const dil = []; let X = x, Y = 0;
  for (let q = 0; q < x; q += adim) {
    const a = Math.min(Math.PI, q * kivrim), c = Math.cos(a);
    dil.push([X, Y, a, x - q]);
    X -= c * adim; Y -= EGIM * adim * yumusak(0, 1.6, a);
  }
  // havada duran kısmın alttakine düşen gölgesi
  if (dil.length > 6) {
    g.save(); g.filter = 'blur(6px)'; g.fillStyle = 'rgba(59,36,20,.26)'; g.beginPath();
    for (const [a, b, t] of dil) g.lineTo(a + 3 + t * 2, b + 6 + t * 3);
    for (const [a, b, t] of dil.toReversed()) g.lineTo(a + 3 + t * 2, b + YIRTIK - 3 + t * 3);
    g.fill(); g.restore();
  }
  for (const [cx, cy, a, kx] of dil) {
    const c = Math.cos(a), en = Math.max(.5, Math.abs(c) * adim) + .7, z = 1 + (1 - c) * .018;
    g.drawImage(c < 0 ? ters : on, Math.max(0, kx - adim) * 3, 0, adim * 3, 198, cx - en / 2, cy - (z - 1) * 27, en, 66 * z);
    // silindirin ışığı: dönüş yerinde koyulaşır, hemen ardından parlar
    const koyu = Math.exp(-((a - 1.35) ** 2) * 5) * .3, isik = Math.exp(-((a - 2.15) ** 2) * 9) * .6;
    if (koyu > .01) { g.fillStyle = `rgba(60,36,8,${koyu})`; g.fillRect(cx - en / 2, cy, en, 43); }
    if (isik > .01) { g.fillStyle = `rgba(255,255,255,${isik})`; g.fillRect(cx - en / 2, cy, en, YIRTIK - 2); }
  }
  g.restore();
}

/** Yırtılan ağzın parlak, tırtıklı kenarı; yalnız yırtılmış yerde vardır. */
function agizCiz(g, px, py, x) {
  g.save(); g.translate(px, py); g.lineJoin = 'round';
  for (const [d, en, r] of [[1.6, 1.1, 'rgba(59,36,20,.28)'], [0, 1.5, 'rgba(255,255,255,.95)']]) {
    g.beginPath(); for (let i = 0; i <= x; i++) g.lineTo(i, YIRTIK + TIRTIK(i) + d); g.lineWidth = en; g.strokeStyle = r; g.stroke();
  }
  g.restore();
}

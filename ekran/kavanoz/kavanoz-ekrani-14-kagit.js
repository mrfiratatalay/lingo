// 02-kagit.js'in eşi, uygulamadaki defter sayfasının ölçüsüyle (340 × 400). Kâğıt: gerçek katlanma (PaperFold.swift'in aynısı), kıvrılarak dönen yaprak ve sayfanın kendisi.
const W = 340, H = 400, INK = '#2A1A1F', BORDO = '#7A1F3D', MAVI = '#1F4A8C';
const kis = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ara = (a, b, t) => a + (b - a) * t, yum = t => { t = kis(t); return t * t * (3 - 2 * t); };

const KAT = (() => {
  const mul = (a, b) => a.map(r => [0, 1, 2, 3].map(j => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j] + r[3] * b[3][j]));
  const T = (x, y, z) => [[1, 0, 0, x], [0, 1, 0, y], [0, 0, 1, z], [0, 0, 0, 1]], nor = v => { const n = Math.hypot(...v); return v.map(c => c / n); };
  const R = (p, ax, t) => { const [x, y, z] = nor(ax), c = Math.cos(t), s = Math.sin(t), C = 1 - c; return mul(T(...p), mul([[c + x * x * C, x * y * C - z * s, x * z * C + y * s, 0], [y * x * C + z * s, c + y * y * C, y * z * C - x * s, 0], [z * x * C - y * s, z * y * C + x * s, c + z * z * C, 0], [0, 0, 0, 1]], T(-p[0], -p[1], -p[2]))); };
  const uy = (m, p) => [0, 1, 2].map(i => m[i][0] * p[0] + m[i][1] * p[1] + m[i][3]);
  function bol(F, a, b, mv) {
    const yan = q => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]), mp = yan(mv) > 0, kal = [], don = [];
    for (const [poly, m] of F) {
      const w = poly.map(p => uy(m, p)), det = m[0][0] * m[1][1] - m[1][0] * m[0][1];
      const geri = q => { const x = q[0] - m[0][3], y = q[1] - m[1][3]; return [(m[1][1] * x - m[0][1] * y) / det, (-m[1][0] * x + m[0][0] * y) / det]; };
      for (const poz of [true, false]) {
        const o = [];
        w.forEach((p, i) => { const q = w[(i + 1) % w.length], sp = yan(p), sq = yan(q), ip = poz ? sp >= 0 : sp <= 0, iq = poz ? sq >= 0 : sq <= 0; if (ip) o.push(p); if (ip !== iq) { const t = sp / (sp - sq); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } });
        if (o.length < 3) continue;
        let A = 0; o.forEach((p, i) => { const q = o[(i + 1) % o.length]; A += p[0] * q[1] - q[0] * p[1]; }); if (Math.abs(A) <= 1) continue;
        (poz === mp ? don : kal).push([o.map(geri), m]);
      }
    }
    return [kal, don];
  }
  const c = W / 2, nose = [c, 0, 0], sl = Math.tan(Math.PI / 8);
  const adim = [[[c, 0], [0, c], [2, 2]], [[c, 0], [W, c], [W - 2, 2]], [[c, 0], [c - sl * H, H], [1, H * .6]], [[c, 0], [c + sl * H, H], [W - 1, H * .6]]];
  const katM = ([a, b, mv], ang) => { const d = nor([b[0] - a[0], b[1] - a[1], 0]); return R([a[0], a[1], 0], d, d[0] * (mv[1] - a[1]) - d[1] * (mv[0] - a[0]) > 0 ? ang : -ang); };
  let F = [[[[0, 0], [W, 0], [W, H], [0, H]], T(0, 0, 0)]]; const par = [];
  adim.forEach((s, i) => { const p = bol(F, ...s); par.push(p); const M = mul(T(0, 0, (i + 1) * .8), katM(s, Math.PI)); F = [...p[0], ...p[1].map(([q, m]) => [q, mul(M, m)]).reverse()]; });
  const wb = W * .1, [hs, hm] = bol(F, [c, 0], [c, H], [0, H / 2]), [rs, rm] = bol(hs, [c, 0], [c + wb, H], [W, H / 2]), [ls, lm] = bol(hm, [c, 0], [c - wb, H], [0, H / 2]);
  function yuz(p) {
    if (p >= 4) {
      const e = yum(p - 4), up = [0, 1, 0], cR = R(nose, up, 1.42 * e), cL = R(nose, up, -1.42 * e), wR = mul(cR, R(nose, [wb, H, 0], -1.2 * e)), wL = mul(cL, R(nose, [-wb, H, 0], 1.2 * e));
      return [[rs, cR], [ls, cL], [rm, wR], [lm, wL]].flatMap(([l, M]) => l.map(([q, m]) => [q, mul(M, m)]));
    }
    const k = Math.floor(p), e = yum(p - k), M = mul(T(0, 0, (k + 1) * .8 * e), katM(adim[k], Math.PI * e));
    return [...par[k][0], ...par[k][1].map(([q, m]) => [q, mul(M, m)])];
  }
  const L = nor([-.3, -.5, .8]);
  // q: 0 açık sayfa, 1 uçak. Döner: çizilecek yüzler (arkadan öne).
  function kur(q) {
    const k = yum(q), g = mul(mul(R([0, 0, 0], [1, 0, 0], .78 * k), R([0, 0, 0], [0, 0, 1], .9 * k)), T(-W / 2, -H / 2, 0));
    return yuz(kis(q) * 5).map(([poly, m], i) => {
      const M = mul(g, m), n = [M[1][0] * M[2][1] - M[2][0] * M[1][1], M[2][0] * M[0][1] - M[0][0] * M[2][1], M[0][0] * M[1][1] - M[1][0] * M[0][1]];
      let z = 0; const nok = poly.map(p => { const u = uy(M, p); z += u[2]; return u; });
      return { poly, M, nok, on: n[2] > 0, alan: Math.abs(n[2]), golge: Math.max(0, .81 - Math.abs(nor(n).reduce((t, v, j) => t + v * L[j], 0))) * .55, z: z / poly.length + i * 1e-4 };
    }).filter(f => f.alan > .002).sort((a, b) => a.z - b.z);
  }
  const u = kur(1).flatMap(f => f.nok), xs = u.map(p => p[0]), ys = u.map(p => p[1]);
  return { kur, w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys), mx: (Math.max(...xs) + Math.min(...xs)) / 2, my: (Math.max(...ys) + Math.min(...ys)) / 2 };
})();

const acikRenk = (h, t) => '#' + [1, 3, 5].map(i => Math.round(ara(parseInt(h.slice(i, i + 2), 16), 255, t)).toString(16).padStart(2, 0)).join('');
const gecici = document.createElement('canvas'), gx = gecici.getContext('2d'); gecici.width = 786; gecici.height = 1704;
// Katlanan kâğıdı (cx, cy) merkezine çizer. Kâğıdın önü sayfa, arkası destenin rengi.
function katCiz(x, q, resim, renk, cx, cy, o, aci = 0, golge = 1) {
  gx.setTransform(1, 0, 0, 1, 0, 0); gx.clearRect(0, 0, 786, 1704);
  const k = yum(q), cizgi = .9 / o;
  gx.setTransform(2, 0, 0, 2, 0, 0); gx.translate(cx, cy); gx.rotate(aci); gx.scale(o, o); gx.translate(-KAT.mx * k, -KAT.my * k);
  for (const f of KAT.kur(q)) {
    gx.beginPath(); f.nok.forEach((p, i) => i ? gx.lineTo(p[0], p[1]) : gx.moveTo(p[0], p[1])); gx.closePath();
    gx.fillStyle = f.on ? '#FFFDF7' : acikRenk(renk, .12); gx.fill();
    if (f.on && resim) { gx.save(); gx.clip(); gx.globalAlpha = kis((1 - q) / .22); gx.transform(f.M[0][0], f.M[1][0], f.M[0][1], f.M[1][1], f.M[0][3], f.M[1][3]); gx.drawImage(resim, 0, 0, W, H); gx.restore(); }
    gx.fillStyle = `rgba(40,20,10,${f.golge})`; gx.fill();
    if (q > .004) { gx.lineJoin = 'round'; gx.strokeStyle = `rgba(42,26,31,${.18 + .75 * k})`; gx.lineWidth = cizgi * (1 + k * .6); gx.stroke(); }
  }
  x.save(); x.setTransform(x.canvas.width / 393, 0, 0, x.canvas.width / 393, 0, 0);
  x.shadowColor = `rgba(59,36,20,${.42 * golge})`; x.shadowBlur = ara(44, 9, k); x.shadowOffsetY = ara(30, 12, k); x.shadowOffsetX = 6 * k;
  x.drawImage(gecici, 0, 0, 393, 852); x.restore();
}
const ucakKutu = {};
function ucakResmi(renk) { // hazır uçak, 200 birim geniş
  if (ucakKutu[renk]) return ucakKutu[renk];
  const c = document.createElement('canvas'); c.width = 786; c.height = 1704; katCiz(c.getContext('2d'), 1, null, renk, 196, 200, 200 / KAT.w, 0, 0);
  const d = document.createElement('canvas'); d.width = 440; d.height = 440; d.getContext('2d').drawImage(c, 392 - 220, 400 - 220, 440, 440, 0, 0, 440, 440); return ucakKutu[renk] = d;
}
function ucakCiz(x, renk, cx, cy, w, aci = 0, g = 1) { x.save(); x.translate(cx, cy); x.rotate(aci); x.shadowColor = 'rgba(59,36,20,.38)'; x.shadowBlur = 8 * g; x.shadowOffsetY = 9 * g; x.shadowOffsetX = 5 * g; const s = 220 * w / 200; x.drawImage(ucakResmi(renk), -s / 2, -s / 2, s, s); x.restore(); }

// Kıvrılarak dönen yaprak. t: 0 yerinde, 1 dönmüş. dikey: üstteki telden, değilse soldaki sırttan döner.
function yaprakCiz(x, on, arka, X, Y, w, h, t, dikey, alfa = 1) {
  if (t <= 0) return x.drawImage(on, X, Y, w, h);
  const L = dikey ? h : w, en = dikey ? w : h, N = 64, ds = L / N, D = 2300, B = 1.15 * Math.sin(Math.PI * t), dil = []; let p = 0, z = 0;
  for (let i = 0; i < N; i++) {
    const f = Math.PI * t + B * ((i + .5) / N - .55), a = [p, z]; p += Math.cos(f) * ds; z += Math.sin(f) * ds;
    const f0 = D / (D - a[1]), f1 = D / (D - z), p0 = a[0] * f0, p1 = p * f1; dil.push({ i, p0, p1, k: (f0 + f1) / 2, z: z + a[1], yuz: p1 >= p0, g: (1 - Math.abs(Math.cos(f))) * .2 + (p1 < p0 ? .02 : 0) });
  }
  x.save(); x.globalAlpha = alfa; dil.sort((a, b) => a.z - b.z);
  for (const d of dil) {
    const yv = v => Math.round(v * 2) / 2, r = d.yuz ? on : arka, a = yv(Math.min(d.p0, d.p1)), u = yv(Math.max(d.p0, d.p1)) - a, g = en * d.k, o = (dikey ? X + w / 2 : Y + h / 2) - g / 2;
    if (!u) continue; const s = d.i * ds / L;
    if (dikey) { x.drawImage(r, 0, s * r.height, r.width, r.height / N, o, Y + a, g, u); x.fillStyle = `rgba(92,56,24,${d.g})`; x.fillRect(o, Y + a, g, u); }
    else { x.drawImage(r, s * r.width, 0, r.width / N, r.height, X + a, o, u, g); x.fillStyle = `rgba(92,56,24,${d.g})`; if (!r.kulak || s < r.kulak) x.fillRect(X + a, o, u, g); }
  }
  x.restore();
}

// Sayfanın kendisi: beş hâlde de aynı. Fosfor yalnız İngilizce sözde, anlamı mavi kalemle altında.
const gren = new Image(); gren.src = getComputedStyle(document.documentElement).getPropertyValue('--gren').trim().slice(4, -1).replace(/"/g, '');
function fosfor(x, X, Y, w, h, renk) { x.save(); x.globalCompositeOperation = 'multiply'; x.globalAlpha = .82; x.fillStyle = renk; x.beginPath(); x.moveTo(X + 3, Y + 2); x.lineTo(X + w * .5, Y); x.lineTo(X + w + 2, Y + 1); x.lineTo(X + w - 2, Y + h - 1); x.lineTo(X + w * .4, Y + h + 1.5); x.lineTo(X - 1, Y + h); x.closePath(); x.fill(); x.restore(); }
function tuval(w, h, r = 2.5) { const c = document.createElement('canvas'); c.width = w * r; c.height = h * r; const x = c.getContext('2d'); x.scale(r, r); return [c, x]; }
function kagitZemin(x, w, h, renk = '#FFFDF7') { x.fillStyle = renk; x.fillRect(0, 0, w, h); if (gren.width) { x.fillStyle = x.createPattern(gren, 'repeat'); x.fillRect(0, 0, w, h); } }
function sozler(x, s, X, Y, adim) { s.soz.forEach(([e, t], i) => { const y = Y + i * adim; x.textAlign = 'left'; x.font = '700 26px Noteworthy'; fosfor(x, X - 6, y - 15, x.measureText(e).width + 12, 17, s.renk); x.fillStyle = INK; x.fillText(e, X, y); x.font = '700 18px Noteworthy'; x.fillStyle = MAVI; x.fillText(t, X, y + 27); }); }
const sayfaKutu = {};
function sayfaResmi(s, tur = 'kagit') {
  const an = tur + s.m + '-' + s.g + '-' + s.s; if (sayfaKutu[an]) return sayfaKutu[an];
  const ay = AYLAR[s.m], gun = GUNLER[haftaGunu(s.m, s.g)], w = tur === 'kitap' ? 326 : W, h = { kagit: 500, duvar: 560, kitap: 590 }[tur], [c, x] = tuval(tur === 'kitap' ? w + 26 : w, h);
  kagitZemin(x, w, h);
  if (tur === 'duvar') {
    x.textAlign = 'center'; x.fillStyle = BORDO; x.font = '132px Fr'; x.fillText(s.g, w / 2, 142); x.fillStyle = INK; x.font = '23px Fr'; x.fillText(gun, w / 2, 178); sozler(x, s, 46, 236, 66);
  } else {
    x.textAlign = 'left'; x.fillStyle = BORDO; x.font = '58px Fr'; x.fillText(s.g, 32, 80); const u = x.measureText(s.g).width; x.font = '23px Fr'; x.fillText(ay, 44 + u, 58); x.fillStyle = '#6A5A5E'; x.font = '700 17px Noteworthy'; x.fillText(gun, 44 + u, 79);
    sozler(x, s, 34, tur === 'kitap' ? 152 : 138, tur === 'kitap' ? 84 : 74);
  }
  if (tur === 'kitap') {
    const g = x.createLinearGradient(0, 0, 30, 0); g.addColorStop(0, 'rgba(59,36,20,.3)'); g.addColorStop(1, 'rgba(59,36,20,0)'); x.fillStyle = g; x.fillRect(0, 0, 30, h);
    x.fillStyle = s.renk; x.beginPath(); x.roundRect(w - 1, s.kulak, 26, 44, [0, 9, 9, 0]); x.fill(); x.strokeStyle = INK; x.lineWidth = 1.4; x.stroke(); x.fillStyle = INK; x.font = '800 13px Inter'; x.textAlign = 'center'; x.fillText(s.g, w + 13, s.kulak + 27); c.kulak = w / (w + 26);
  }
  return sayfaKutu[an] = c;
}

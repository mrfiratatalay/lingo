// Broşla aynı renk ailesi: gül, şeftali, hardal, açık şeftali, koyu gül. Yeşil tek ve soluk.
const TON = [['#F2AFAB', '#C9656F'], ['#F8CDA6', '#E0906B'], ['#F4D28C', '#D6A045'], ['#FAE0D3', '#E6AE9F'], ['#E8929A', '#B04B5F']], SAP = '#8C9C76';
/** Suluboya çiçek: açık uçlu yapraklar, altın göbek. */
const cicek3 = (renk, tur) => depoda(`c3${renk}-${tur}`, () => {
  const r = tohum(renk * 53 + tur * 17 + 3), n = tur % 2 ? 6 : 5, S = Array.from({ length: n }, () => yaprakBoya(r, ...TON[renk]));
  return tuval(x => {
    x.translate(120, 120); x.scale(1, .95);
    S.forEach((p, i) => { x.save(); x.rotate((i * 2 % n + (n === 6 && i > 2 ? 1 : 0)) / n * 6.283 + tur); x.scale(n === 6 ? .47 : .53, .53); x.drawImage(altlik(p), -120, -216); x.drawImage(p, -120, -216); x.restore(); });
    const g = x.createRadialGradient(0, 0, 4, 0, 0, 46); g.addColorStop(0, TON[renk][1]); g.addColorStop(1, TON[renk][1] + '00'); x.globalAlpha = .55; x.fillStyle = g; x.fillRect(-60, -60, 120, 120); x.globalAlpha = 1;
    x.scale(.25, .25); x.drawImage(gobekBoya(r, true), -120, -120);
  });
});
const yaprak3 = tur => depoda('y3' + tur, () => {
  const r = tohum(tur * 41 + 7), [a, b] = [['#B4C09B', '#7F9169'], ['#C6CDA9', '#93A177'], ['#A5B596', '#71866A']][tur % 3];
  return tuval(x => {
    const ana = boz([[120, 228], [92, 176], [82, 116], [98, 58], [122, 14], [146, 62], [160, 120], [146, 180]], .16, r, 2);
    for (let i = 0; i < 18; i++) { x.fillStyle = i % 5 === 4 ? b : a; x.globalAlpha = .1; cizYol(x, boz(ana, .3, r, 3)); x.fill(); }
    x.strokeStyle = b; x.globalAlpha = .45; x.lineWidth = 2.4; x.beginPath(); x.moveTo(120, 226); x.quadraticCurveTo(116, 120, 122, 30); x.stroke();
  });
});
const gonca3 = renk => depoda('g3' + renk, () => {
  const r = tohum(renk * 19 + 2), p = yaprakBoya(r, ...TON[renk]), q = altlik(p);
  return tuval(x => { for (const [a, s] of [[-.3, .32], [.3, .32], [0, .36]]) { x.save(); x.translate(120, 200); x.rotate(a); x.scale(s, s * 1.75); x.drawImage(q, -120, -216); x.drawImage(p, -120, -216); x.restore(); } for (const a of [-.42, .42, 0]) bas(x, yaprak3(0), 120, 212, 74, a, 226); });
});
/** Suluyla boyanmış gül kurusu harf. */
const harf3 = h => depoda('h3' + h, () => tuval(x => {
  const r = tohum(h.charCodeAt(0) * 7); x.font = '400px Fr'; x.textAlign = 'center'; x.fillStyle = '#A83F57'; x.fillText(h, 240, 382); x.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 24; i++) { const a = r() * 480, b = 60 + r() * 360, s = 50 + r() * 90, g = x.createRadialGradient(a, b, 0, a, b, s), c = ['#E28A8C', '#8C2A48', '#EFB08F', '#B94A60'][i % 4]; g.addColorStop(0, c); g.addColorStop(1, c + '00'); x.globalAlpha = .5; x.fillStyle = g; x.fillRect(0, 0, 480, 480); }
}, 480, 480));

const uc = ([x, y], a, b) => [x + Math.sin(a) * b, y - Math.cos(a) * b];
function sap3(x, k, u, egri, t, kalin = 1.8) { if (t <= 0) return; x.strokeStyle = SAP; const o = [(k[0] + u[0]) / 2 + egri, (k[1] + u[1]) / 2]; x.save(); x.lineCap = 'round'; x.lineWidth = kalin; x.globalAlpha = .9; x.beginPath(); for (let i = 0; i <= 20; i++) { const s = i / 20 * t, v = 1 - s; x.lineTo(v * v * k[0] + 2 * v * s * o[0] + s * s * u[0], v * v * k[1] + 2 * v * s * o[1] + s * s * u[1]); } x.stroke(); x.restore(); return s => [(1 - s) ** 2 * k[0] + 2 * (1 - s) * s * o[0] + s * s * u[0], (1 - s) ** 2 * k[1] + 2 * (1 - s) * s * o[1] + s * s * u[1]]; }
/** Yapraklı ince sürgün. */
function surgun(x, k, a, boy, egri, t, tur = 0) {
  const u = uc(k, a, boy), yer = sap3(x, k, u, egri, ara(0, .6, t)); if (!yer) return;
  for (let i = 1; i <= 5; i++) { const s = i / 5.4, v = yay(ara(s * .55, s * .55 + .4, t), 1); if (v <= 0) continue; const p = yer(s); for (const y of [-1, 1]) bas(x, yaprak3(tur + i), ...p, boy * (.36 - s * .16) * v, a + y * (1.05 - s * .35), 226); }
  const v = yay(ara(.6, 1, t), 1); if (v > 0) bas(x, yaprak3(tur), ...u, boy * .2 * v, a, 226);
}
/** Ucu minik taneli ince dal. */
function tane(x, k, a, boy, egri, t, renk) {
  const u = uc(k, a, boy), yer = sap3(x, k, u, egri, ara(0, .6, t), 1.3); if (!yer) return;
  for (let i = 0; i < 8; i++) { const s = .42 + i * .075, v = yay(ara(s * .6, s * .6 + .35, t), 2); if (v <= 0) continue; const p = yer(Math.min(1, s)), q = i === 7 ? p : uc(p, a + (i % 2 ? .9 : -.9), 9 - i * .5); sap3(x, p, q, 0, 1, 1); x.fillStyle = TON[renk][i % 2]; x.globalAlpha = .9; x.beginPath(); x.arc(...q, (3.4 - i * .16) * v, 0, 7); x.fill(); x.globalAlpha = 1; }
}
/** Bir kökten açılan demet. Çiçekler köke yakın durur ki sapların birleştiği yer görünmesin. */
function demet(x, k, a0, a1, boy, tohumu, t, ton = 0, cicekler = [[.18, .52, .56], [.62, .6, .42], [.4, .16, .4]]) {
  const r = tohum(tohumu), n = 7;
  for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + .5) / n + (r() - .5) * .12, b = boy * (.74 + r() * .28), e = (r() - .5) * boy * .3, g = r() * .2, u = ara(g, g + .7, t); if (i % 3 === 1) tane(x, k, a, b, e, u, (ton + 2) % 5); else if (i % 3 === 0) surgun(x, k, a, b * .92, e, u, i); else { const v = yay(ara(.45, .95, u), 1.2), p = uc(k, a, b * .86); sap3(x, k, p, e * .5, ara(0, .6, u)); if (v > 0) bas(x, gonca3((ton + i) % 5), ...p, boy * .4 * v, a, 205); } }
  cicekler.forEach(([yon, uzak, cap], i) => { const v = yay(ara(.3 + i * .09, .75 + i * .09, t), 1.3), d = r() * 6; if (v > 0) bas(x, cicek3((ton + i) % 5, i % 3), ...uc(k, a0 + (a1 - a0) * yon, boy * uzak), boy * cap * v, d - (1 - v)); });
}
/** Yuvarlak çelenk; `don` kadar dönük durur. */
function celenkCiz(x, cx, cy, R, don, tohumu, cicek = [[2.5, .74, 0], [3.05, .56, 1], [3.5, .46, 3], [2.05, .44, 2], [5.7, .56, 4], [6.15, .42, 1], [5.3, .38, 2]]) {
  const r = tohum(tohumu); x.strokeStyle = SAP; x.lineWidth = 2; x.globalAlpha = .9; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke(); x.globalAlpha = 1;
  for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283 + don, p = [cx + Math.sin(a) * R, cy - Math.cos(a) * R]; bas(x, yaprak3(i), ...p, R * (.32 + r() * .14), a + 1.57 + (i % 2 ? .75 : -.75) + (r() - .5) * .3, 226); }
  cicek.forEach(([a, c, renk], i) => bas(x, cicek3(renk, i % 3), cx + Math.sin(a + don) * R, cy - Math.cos(a + don) * R, R * c, i));
}
const tuval3 = (en, boy, sinif = '') => { const c = el(`<canvas class="${sinif}" width="${en * 2.4}" height="${boy * 2.4}" style="width:${en}px;height:${boy}px"></canvas>`), x = c.getContext('2d'); c.temiz = () => { x.setTransform(2.4, 0, 0, 2.4, 0, 0); x.clearRect(0, 0, en, boy); return x; }; return c; };

// 1. Yılların çiçekleri: her yıl suluboya bir gelincik. Boyu ve büyüklüğü o yıl kaç yerde çıktığı.
const tohum = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const yay = (t, s = 1.4) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2;
const ara = (a, b, t) => Math.min(1, Math.max(0, (t - a) / (b - a)));

/** Kenarı suyla dağılmış gibi bozulan çokgen; üst üste sürülünce suluboya olur. */
function boz(p, g, r, kez) {
  for (let k = 0; k < kez; k++, g *= .52) p = p.flatMap((a, i) => {
    const b = p[(i + 1) % p.length], u = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [a, [(a[0] + b[0]) / 2 + (r() - .5) * g * u, (a[1] + b[1]) / 2 + (r() - .5) * g * u]];
  });
  return p;
}
const cizYol = (x, p) => { x.beginPath(); p.forEach((a, i) => i ? x.lineTo(...a) : x.moveTo(...a)); x.closePath(); };
const TUVAL = 240;
function tuval(ciz, en = TUVAL, boy = TUVAL) { const c = document.createElement('canvas'); c.width = en; c.height = boy; ciz(c.getContext('2d')); return c; }

/** Tek taç yaprağı: dibi (120,220), ucu yukarıda. */
function yaprakBoya(r, renk, koyu) {
  return tuval(x => {
    const dis = [[120, 222], [84, 190], [46, 140], [38, 84], [66, 44], [104, 34], [134, 42], [176, 36], [203, 76], [198, 136], [160, 188]].map(p => [p[0] + (r() - .5) * 16, p[1] + (r() - .5) * 16]);
    const ana = boz(dis, .34, r, 2);
    x.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 26; i++) { x.fillStyle = i % 5 === 4 ? koyu : renk; x.globalAlpha = .062; cizYol(x, boz(ana, .5, r, 3)); x.fill(); }
    x.save(); cizYol(x, boz(ana, .16, r, 2)); x.clip(); // yaprağın içi: ıslakken yayılan koyu boya, su lekesi, damarlar
    const g = x.createRadialGradient(120, 218, 6, 120, 190, 130); g.addColorStop(0, koyu); g.addColorStop(1, koyu + '00'); x.globalAlpha = .62; x.fillStyle = g; x.fillRect(0, 0, 240, 240);
    for (let i = 0; i < 4; i++) { const a = 60 + r() * 120, b = 60 + r() * 80, s = 22 + r() * 36, h = x.createRadialGradient(a, b, 0, a, b, s); h.addColorStop(0, '#fff6ee'); h.addColorStop(1, '#fff6ee00'); x.globalAlpha = .3; x.fillStyle = h; x.fillRect(0, 0, 240, 240); }
    x.strokeStyle = koyu; x.lineWidth = 1.6; x.globalAlpha = .17;
    for (let i = -5; i < 6; i++) { x.beginPath(); x.moveTo(120 + i * 2, 214); x.quadraticCurveTo(120 + i * 11, 140, 120 + i * 14 + (r() - .5) * 14, 56 + Math.abs(i) * 6); x.stroke(); }
    x.restore();
    x.strokeStyle = koyu; x.lineWidth = 2.2; x.globalAlpha = .26; cizYol(x, boz(ana, .2, r, 2)); x.stroke(); // kuruyan boyanın kenar çizgisi
  });
}
/** Yaprağın kâğıt renginde altlığı: arkadaki çiçek içinden görünüp leke yapmasın. */
const altlik = p => tuval(x => { for (let i = 0; i < 4; i++) x.drawImage(p, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#FBF1E8'; x.fillRect(0, 0, TUVAL, TUVAL); });
function gobekBoya(r, altin) {
  return tuval(x => {
    const leke = (cap, renk, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = renk; x.globalAlpha = a; cizYol(x, boz(Array.from({ length: 9 }, (_, j) => [120 + Math.cos(j * .698) * cap, 120 + Math.sin(j * .698) * cap]), .5, r, 3)); x.fill(); } };
    const kac = 34; x.lineCap = 'round';
    for (let i = 0; i < kac; i++) { const a = i / kac * 6.283 + r() * .1, u = 62 + r() * 34; x.globalAlpha = .75; x.strokeStyle = altin ? '#C98A1E' : '#3b1a26'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(120, 120); x.lineTo(120 + Math.cos(a) * u, 120 + Math.sin(a) * u); x.stroke(); x.beginPath(); x.fillStyle = altin ? '#E8A92E' : '#2A1A1F'; x.arc(120 + Math.cos(a) * u, 120 + Math.sin(a) * u, 5.5 + r() * 2, 0, 7); x.fill(); }
    leke(46, altin ? '#EDB233' : '#5b6b3c', 14, .16); leke(28, altin ? '#C98A1E' : '#39452a', 10, .16);
  });
}
const KIRMIZI = [['#E2553D', '#9C1F35'], ['#D9433F', '#8A1A38'], ['#EA6E4B', '#A92A36'], ['#D64B57', '#7A1F3D']];

function cicekCiz(x, c, t, salla) {
  const S = yay(ara(0, .5, t), .6), ux = c.x + c.egim * S + salla * c.boy / 200, uy = c.zemin - c.boy * S, ox = c.x - c.egim * .7, oy = c.zemin - c.boy * .5 * S;
  x.lineCap = 'round'; x.globalAlpha = .82; x.strokeStyle = '#6d8548'; x.lineWidth = c.n ? 2.8 : 2; x.beginPath(); x.moveTo(c.x, c.zemin); x.quadraticCurveTo(ox, oy, ux, uy); x.stroke();
  x.globalAlpha = .35; x.strokeStyle = '#3f5a33'; x.lineWidth = 1; x.beginPath(); x.moveTo(c.x + 1, c.zemin); x.quadraticCurveTo(ox + 1, oy, ux + 1, uy); x.stroke();
  // Dipteki yeşil yapraklar
  const Y = yay(ara(.2, .65, t), 1); if (Y > 0) c.dal.forEach(([a, u]) => { x.save(); x.translate(c.x, c.zemin - 2); x.rotate(a + salla * .004); x.scale(Y, Y); x.globalAlpha = .34; x.fillStyle = '#7f9a55'; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-5 - i, -u * .5, i - 1, -u - i * 2); x.quadraticCurveTo(6 + i, -u * .45, 0, 0); x.fill(); } x.restore(); });
  if (!c.n) { const T = yay(ara(.4, .8, t), 1.2); if (T > 0) { x.save(); x.translate(ux, uy); x.rotate(c.egim * .05); x.scale(T, T); x.globalAlpha = .4; x.fillStyle = '#8ba663'; for (let i = 0; i < 3; i++) { x.beginPath(); x.ellipse(0, -4, 4 + i * .5, 7 + i * .5, 0, 0, 7); x.fill(); } x.restore(); } return; }
  const A = ara(.42, 1, t); if (A <= 0) return;
  x.save(); x.translate(ux, uy); x.rotate(c.don + salla * .006); x.scale(1, .86);
  const sayi = c.yaprak.length, buyuk = c.cap / 200 * (c.secili ?? 1);
  for (const kat of [c.alt, c.yaprak]) kat.forEach((p, i) => { // tomurcuktan açılır: yapraklar önce toplu, sonra yerine yayılır
    const u = yay(ara(i * .05, .62 + i * .06, A), 1.1), aci = (i * 2 % sayi) / sayi * 6.283; if (u <= 0) return;
    x.save(); x.rotate(aci * (.25 + .75 * Math.min(1, u))); x.scale(buyuk * (.35 + .65 * u), buyuk * u); x.globalAlpha = .93 * Math.min(1, u * 1.6); x.globalCompositeOperation = kat === c.alt ? 'source-over' : 'multiply'; x.drawImage(p, -120, -216); x.restore();
  });
  const g = yay(ara(.5, 1, A), 1.8) * buyuk * .5; x.globalAlpha = 1; if (g > 0) { x.scale(g, g); x.drawImage(c.gobek, -120, -120); }
  x.restore();
}

function cicekler(k, e, boy = 300) {
  const o = ozet(k), en = 393, KAT = 2.5, zemin = boy - 8, bo = boy / 300, enCok = Math.max(...o.yil), seyrek = o.yil.filter(Boolean).length < 4, genel = Math.min(1, .7 + .3 * Math.log(k.yer) / Math.log(300));
  const d = el(`<div class="y2 cicek"><canvas width="${en * KAT}" height="${boy * KAT}" style="width:${en}px;height:${boy}px"></canvas><div class="yillar">${YILLAR.map((y, i) => `<button data-y="${i}" ${o.yil[i] ? '' : 'disabled'}><b>${o.yil[i] || '–'}</b>${y}</button>`).join('')}</div></div>`);
  const x = d.firstChild.getContext('2d'), C = o.yil.map((n, i) => {
    const r = tohum(k.soz.length * 97 + i * 131 + 5), oran = n / enCok, renk = KIRMIZI[i % 4];
    return { n, x: 45.5 + i * 43.1, zemin, boy: n ? (58 + 186 * oran * genel) * bo : 34 + r() * 16, egim: (r() - .5) * 20 * (i === 7 ? .3 : 1) - (i === 7 && seyrek ? 9 : 0), don: (r() - .5) * .7, cap: n ? (17 + 24 * oran) * (seyrek ? 1.12 : 1) : 0,
      yaprak: n ? Array.from({ length: 5 }, () => yaprakBoya(r, ...renk)) : [], gobek: n ? gobekBoya(r, o.cevapYil[i]) : null, dal: Array.from({ length: n ? 3 : 2 }, (_, j) => [(j - 1) * .5 + (r() - .5) * .5, 18 + r() * (n ? 34 : 12)]), faz: r() * 6, gec: i * .13, secili: 1, hedef: 1 };
  });
  C.forEach(c => { c.boy = Math.min(c.boy, zemin - c.cap - 14); c.alt = c.yaprak.map(altlik); });
  const sira = C.map((_, i) => i).sort((a, b) => C[b].boy - C[a].boy);
  let basladi = 0, ruzgar = 0;
  const kare = s => {
    x.setTransform(KAT, 0, 0, KAT, 0, 0); x.clearRect(0, 0, en, boy); ruzgar *= .97;
    for (const i of sira) { const c = C[i]; c.secili += (c.hedef - c.secili) * .16; cicekCiz(x, c, ara(c.gec, c.gec + 1.7, s), Math.sin(s * 1.3 + c.faz) * (1.6 + ruzgar) * ara(1.2, 3, s)); }
  };
  const don = t => { if (!d.isConnected) return; basladi ||= t; kare((t - basladi) / 1000); requestAnimationFrame(don); };
  d.basla = () => { if (sakin()) return kare(99); basladi = 0; requestAnimationFrame(don); };
  d.sec = i => { C.forEach((c, j) => { c.hedef = j === i ? 1.22 : 1; }); ruzgar = 7; [...d.lastChild.children].forEach((b, j) => b.setAttribute('aria-pressed', j === i)); if (sakin()) { C.forEach(c => { c.secili = c.hedef; }); kare(99); } };
  d.onclick = ev => { const b = ev.target.closest('[data-y]'); if (b) return d.secildi(+b.dataset.y); const q = d.firstChild.getBoundingClientRect(), i = Math.floor(((ev.clientX - q.left) / q.width * 393 - 24) / 43.1); if (ev.target === d.firstChild && C[i]?.n) d.secildi(i); };
  return d;
}

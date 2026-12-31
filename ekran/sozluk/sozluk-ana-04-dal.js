// Tek dal: harfin çevresinden dolanıp kelimelerin yanından iner. Üstündeki çiçekler süs değil, kelimelerin kendi broşları.
const TAM_BROS = { sinav: [], yilTur: YILLAR.map((_, i) => [6 + i % 3]), yilCevap: YILLAR.map(() => [0]), yer: 0 };
const ayar4 = { cicek: 1, kapak: 0 };
/** Mürekkep konturlu zeytin yaprağı; uygulamanın çizgisi. */
const yaprak4 = tur => depoda('y4' + tur % 3, () => {
  const r = tohum(tur % 3 * 23 + 4), [a, b] = [['#8FA277', '#5F7650'], ['#A8B48A', '#74875E'], ['#7C9470', '#4F6A4B']][tur % 3];
  return tuval(x => {
    const ana = [[120, 230], [88, 182], [78, 122], [96, 62], [124, 12], [150, 66], [164, 126], [148, 184]], egri = () => { x.beginPath(); x.moveTo(120, 230); x.bezierCurveTo(66, 176, 66, 88, 124, 12); x.bezierCurveTo(178, 84, 174, 178, 120, 230); };
    x.save(); egri(); x.clip(); x.fillStyle = a; x.globalAlpha = .82; x.fillRect(0, 0, 240, 240); for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? b : '#C6CDA6'; x.globalAlpha = .13; cizYol(x, boz(ana.map(p => [p[0] + (r() - .5) * 70, p[1] + (r() - .5) * 60]), .4, r, 3)); x.fill(); } x.restore();
    x.strokeStyle = '#2A1A1F'; x.lineCap = 'round'; x.globalAlpha = .8; x.lineWidth = 7; egri(); x.stroke(); x.lineWidth = 4.5; x.globalAlpha = .5; x.beginPath(); x.moveTo(120, 228); x.quadraticCurveTo(114, 130, 122, 54); x.stroke();
  });
});
function kivrim(P, adim = 7) { // noktalardan geçen yumuşak yol
  const Y = []; for (let i = 0; i < P.length - 1; i++) { const [a, b, c, d] = [P[i - 1] ?? P[i], P[i], P[i + 1], P[i + 2] ?? P[i + 1]], n = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / adim)); for (let j = 0; j < n; j++) { const t = j / n, f = q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3); Y.push({ x: f(0), y: f(1) }); } }
  let s = 0; Y.forEach((p, i) => { const q = Y[i + 1] ?? p, o = Y[i - 1] ?? p; p.a = Math.atan2(q.x - o.x, o.y - q.y); if (i) s += Math.hypot(p.x - o.x, p.y - o.y); p.s = s; }); return Y;
}
const govdeCiz = (x, Y, ucu, st, kalin) => { for (const [renk, k] of [['#2A1A1F', kalin + 2.6], ['#8C9C76', kalin]]) { x.strokeStyle = renk; x.lineWidth = k; x.lineCap = x.lineJoin = 'round'; x.beginPath(); let v = false; for (const p of Y) { if (p.s > ucu || p.y > st + 820) break; if (p.y < st - 30) { v = false; continue; } v ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y); v = true; } x.stroke(); } };

function dalSozluk(e, kap = e, dokunuldu = () => {}) {
  const c = tuval3(393, 784), d = el('<div class="hd3 hd4"><div class="kay3"><div class="soz3b"><div class="harf4"></div></div></div></div>'), kay = d.firstChild, alan = kay.firstChild, HARF = alan.firstChild, UST = 344, ARA = 74; kay.prepend(c); kap.append(d);
  let l = [], Y = [], Q = [], satirlar = [], bas0 = 0, bekle4 = 0, harf = 'M'; const sx = y => 56 + Math.sin(y / 104 + 1.2) * 14 + Math.sin(y / 43) * 3;
  function doldur(yeni, h) {
    l = yeni; harf = h; bas0 = 0; kay.scrollTop = 0; HARF.textContent = h; alan.style.height = UST + l.length * ARA + 130 + 'px'; alan.querySelectorAll('.satir3').forEach(s => s.remove());
    const son = UST + l.length * ARA - 6, yan = []; for (let y = 352; y <= son; y += 40) yan.push([sx(y), y]);
    Y = kivrim([[392, 131], [340, 138], [272, 162], [222, 226], [166, 262], [104, 268], [66, 304], ...yan]); Q = [];
    let s = 26, i = 0; for (const p of Y) if (p.s >= s) { Q.push({ ...p, yon: i % 2 ? 1 : -1, tur: i, boy: 33 + (i * 7 % 5) * 3, u: 0 }); i++; s += 25; }
    const SINIR = [20, 10, 6][ayar4.cicek === 0 ? 0 : ayar4.cicek === 1 ? 1 : 2];
    satirlar = l.map((k, i) => { const n = k.sinav.length, y = UST + i * ARA, b = n < SINIR ? 17 : n >= 20 ? 62 : n >= 10 ? 47 : 36, px = sx(y) + (i % 2 ? 1 : -1) * (n < SINIR ? 9 : 5), r = el(satir3(k)); r.style.top = y - 30 + 'px'; r.insertAdjacentHTML('afterbegin', `<i class="cic4" style="left:${px - 130 - b / 2}px;top:${30 - b / 2}px">${miniBros(k, b, false)}</i>`); alan.append(r); return { r: r.firstChild, y, px, b }; });
    Q = Q.filter(q => !satirlar.some(z => Math.hypot(z.px - q.x, z.y - q.y) < z.b * .42)); // yaprak broşun üstüne binmesin
  }
  function kare(t) {
    if (!d.isConnected) return; requestAnimationFrame(kare); bas0 ||= t + bekle4; const x = c.temiz(); if (t < bas0) { satirlar.forEach(q => q.r.classList.remove('ac4')); return; } bekle4 = 0;
    const s = sakin() ? 99 : (t - bas0) / 1000, st = kay.scrollTop, on = Y.find(p => p.y > st + 150 && p.y > 352), ucu = (st > 40 && on ? on.s : 0) + s * 640; x.translate(0, -st);
    govdeCiz(x, Y, ucu, st, 3.4); let eny = 0; for (const p of Y) { if (p.s > ucu) break; eny = p.y; }
    for (const q of Q) { if (q.s > ucu) break; q.u = Math.min(1, q.u + (sakin() ? 1 : .045)); if (q.y < st - 50 || q.y > st + 830) continue; bas(x, yaprak4(q.tur), q.x, q.y, q.boy * yay(q.u, 1.4), q.a + q.yon * (.95 + Math.sin(q.tur * 2.3) * .18) + Math.sin(t / 1500 + q.tur) * .03, 230); }
    HARF.classList.toggle('ac4', s > .1); satirlar.forEach(q => q.r.classList.toggle('ac4', ucu >= Y.at(-1).s || (ucu > 480 && q.y < eny)));
  }
  const kenar = dalKenari(e, h => { kutu.bosalt(); doldur(harfin(h), h); dokunuldu(); }, `<g transform="translate(-25 -25)">${miniBros(TAM_BROS, 50, false)}</g>`);
  const kutu = ara3(q => { const s = q ? cokCikan(bul(q)) : harfin(harf); kutu.classList.toggle('yok', !s.length); if (!s.length) return; const h = s[0].kucuk[0].toUpperCase(); kenar.yak(h); doldur(s, h); if (q) dokunuldu(); });
  e.append(el('<div class="sis3"></div>'), kutu); kenar.yak('M'); doldur(harfin('M'), 'M'); d.addEventListener('click', ev => { const r = ev.target.closest('.satir3'); if (r) kelimeDalda(e, kelime2(r.dataset.id), r.querySelector('.mini')); });
  document.fonts.load('40px Fr').then(() => requestAnimationFrame(kare));
  return { kutu, tazele: () => doldur(l, harf), basla(ms) { bekle4 = ms; bas0 = 0; Q.forEach(q => { q.u = 0; }); } };
}
/** Broş daldan kopar, kartına takılır. Kenardaki dal kart ekranında da kalır; harfleri düşer, ucu eğilip broşu tutar. */
function kelimeDalda(e, k, n) {
  kelimeAc(e, k, n, 'bros'); const ek = e.querySelector('.kelimeEk'); if (!ek || ek.querySelector('.dal5')) return; ek.classList.add('ek4');
  const z = el('<div class="zemin4"></div>'), c = tuval3(393, 784, 'dal5'), Y = kivrim([[384, 800], [385, 640], [380, 480], [385, 320], [380, 190], [352, 116], [300, 84], [246, 86], [198, 112]]), top = Y.at(-1).s; ek.prepend(z, c);
  z.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'backwards' });
  canlandir(c, 1.15, t => { const x = c.temiz(), u = top * (.62 + .38 * t); govdeCiz(x, Y, u, 0, 2.8); let s = 18, i = 0; for (const p of Y) if (p.s >= s) { if (p.s > u || p.s > top - 34) break; const v = p.s < top * .62 ? 1 : yay(ara(p.s, p.s + 70, u + 70 * t), 1.4); bas(x, yaprak4(i), p.x, p.y, (p.y < 170 ? 31 : 25) * v, p.a + (i % 2 ? 1 : -1) * 1, 230); s += 24; i++; } });
}

// On ikinci adım: açılan kâğıt, masada yazılıp katlanan defter sayfasının kendisi (NotebookDesk.swift, NotebookPage ölçüleri).
sec12.c = 'geri'; const sadeSayfa = sayfaResmi, defterKutu = {};
const TARIH = s => `${s.g} ${AYLAR[s.m]} 2027, ${GUNLER[haftaGunu(s.m, s.g)]}`, KIRP = t => t.split(/[,;(]/)[0].trim();
function yildizCiz(x, X, Y) {
  const y = (r, k) => { x.beginPath(); for (let i = 0; i < 10; i++) { const R = i % 2 ? r * k : r, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(Math.cos(a) * R, Math.sin(a) * R); } x.closePath(); };
  x.save(); x.translate(X, Y); x.rotate(14 * Math.PI / 180); x.save(); x.translate(1, 2); y(17, .5); x.fillStyle = '#2a1a1f40'; x.fill(); x.restore(); y(17, .5); const g = x.createLinearGradient(-20, -20, 20, 20); g.addColorStop(0, '#F6D57A'); g.addColorStop(1, '#E0A93A'); x.fillStyle = g; x.fill(); x.strokeStyle = '#9A6B12'; x.lineWidth = 1.8; x.lineJoin = 'round'; x.stroke(); x.translate(-3, -3); y(6, .5); x.fillStyle = '#ffffff8c'; x.fill(); x.restore();
}
function muhurCiz(x, X, Y, m = 1) {
  const leke = () => { x.beginPath(); for (let i = 0; i <= 28; i++) { const a = i / 28 * 2 * Math.PI, r = 35 * (1 + .07 * Math.sin(a * 5 + .6) + .04 * Math.sin(a * 9 + 1.3)); x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); }, halka = r => { x.beginPath(); x.arc(0, 0, r, 0, 7); };
  const o = .25 + .75 * (1 - (1 - Math.min(1, m * 2)) ** 3), iz = Math.max(0, m * 2 - 1); x.save(); x.translate(X, Y); x.scale(o, o); x.save(); x.translate(1.5, 2.5); leke(); x.fillStyle = '#7E171299'; x.fill(); x.restore(); leke(); const g = x.createRadialGradient(-10.5, -12, 1, -10.5, -12, 49); g.addColorStop(0, '#D2382D'); g.addColorStop(.5, '#B3261E'); g.addColorStop(1, '#7E1712'); x.fillStyle = g; x.fill(); x.globalAlpha = iz;
  halka(23.1); x.fillStyle = '#7E171273'; x.fill(); x.strokeStyle = '#E45A4ECC'; x.lineWidth = 1.6; x.stroke(); halka(19.1); x.strokeStyle = '#7E1712B3'; x.lineWidth = 1.2; x.stroke(); x.font = '24px Fr'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#7E1712D9'; x.fillText('K', .8, 2.2); x.fillStyle = '#E8665A8C'; x.fillText('K', -.6, .4); x.restore();
}
const kagitYolu = (x, p) => { x.beginPath(); x.roundRect(p, p, W - 2 * p, H - 2 * p, [6, 6, 16, 16]); };
// d: yazılırken satırların, fosforun ve mührün oranı (0–1); yoksa bitmiş sayfa.
function defterSayfa(s, d, hedef) {
  const an = `${s.m}-${s.g}-${s.s}`; if (!d && defterKutu[an]) return defterKutu[an]; const [c, x] = hedef || tuval(W, H);
  x.save(); kagitYolu(x, 0); x.clip(); kagitZemin(x, W, H); x.fillStyle = '#E9A6B5'; x.fillRect(44, 0, 2, H);
  x.fillStyle = BORDO; x.font = '24px Fr'; x.fillText('Kelime defteri', 58, 55); x.fillStyle = '#6A5A5E'; x.font = '300 17px Noteworthy'; x.fillText(TARIH(s), 58, 80);
  s.soz.forEach(([e, t], i) => {
    const y = 96 + (i + 1) * 40, z = `${e} = ${KIRP(t)}`; x.fillStyle = '#7a1f3d2e'; x.fillRect(0, y - 1.4, W, 1.4); x.fillStyle = '#E9A6B5'; x.font = '700 12px Inter'; x.textAlign = 'center'; x.fillText(i + 1, 23, y - 12); x.textAlign = 'left';
    let b = 21; x.font = `700 ${b}px Noteworthy`; while (x.measureText(z).width > 262 && b > 17.6) x.font = `700 ${b -= .4}px Noteworthy`; const w = Math.min(262, x.measureText(z).width) + 8, yz = d ? d.yaz[i] : 1, f = w * (d ? d.fos[i] : 1);
    if (f > 9) { x.save(); x.globalCompositeOperation = 'multiply'; x.globalAlpha = .8; x.fillStyle = s.renk; x.beginPath(); x.moveTo(58, y - 24); x.lineTo(54 + f, y - 25); x.lineTo(50 + f, y - 8); x.lineTo(54, y - 7); x.closePath(); x.fill(); x.restore(); }
    x.save(); x.beginPath(); x.rect(50, y - 38, (w + 14) * yz, 44); x.clip(); x.fillStyle = '#2B1530'; x.fillText(z, 58, y - 11, 262); x.restore();
  });
  yildizCiz(x, W - 40, 40); if (!d || d.muhur) muhurCiz(x, W - 92, H - 70, d ? d.muhur : 1); x.restore(); kagitYolu(x, 1); x.strokeStyle = INK; x.lineWidth = 2; x.stroke(); return d ? c : defterKutu[an] = c;
}
sayfaResmi = defterSayfa;
sayfaDom = function (s) {
  const k = el('kag defter14'); k.append(dilim(defterSayfa(s), 0, H));
  s.soz.forEach((w, i) => { const b = el('satir', '', 'button'); b.style.top = `${98 + i * 40}px`; b.setAttribute('aria-label', w[0]); k.append(b); b.onclick = e => { e.stopPropagation(); tel.kartAc(w, b); }; }); return k;
};
const ac14 = Telefon.prototype.sayfaAc; Telefon.prototype.sayfaAc = function (s, b) { return ac14.call(this, s, b, { x: 196.5, y: 400, o: .96 }); };

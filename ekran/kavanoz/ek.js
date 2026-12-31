// Kavanoz köşesi. Masa alttaki ekrandan görünür; burada yalnız kavanoz, takvim, sayfa ve defter durur.

window.HAZIR = new Promise(r => { const t = setInterval(() => { if (tel) { clearInterval(t); r(); } }, 50); });
const eskiKavYer = Telefon.prototype.kavYer;
Telefon.prototype.kavYer = function (x, y, k, ms) { if (this.hal15 === 'ucus' && x === 26) soyle('kavanozaKay'); return eskiKavYer.call(this, x, y, k, ms); };
/** Kelime kartının arkası için KART12 kaydı yoksa sözlük verisinden kurulur. */
const kartKaydi = k => ({ o: k.okunus, a: k.anlam, t: k.tanim, k: k.kalip, e: k.es, f: k.aile.map(a => [a[0], a[2]]), ...(k.halleri ? { v: [k.halleri.past, k.halleri.pastPronunciation || '', k.halleri.pastParticiple, k.halleri.pastParticiplePronunciation || ''] } : {}) });
DINLE.yaz = ({ kelimeler }) => {
  kelimeler.forEach(k => { KART12[k.soz] ??= kartKaydi(k); });
  SAYFALAR.push(kelimeler.map(k => [k.soz, k.anlam[0], k.okunus, k.ornek[0], k.ornek[1]])); (KAYIT.dolu[2][25] ??= []).push(SAYFALAR.length - 1); yazma = true; tel.bastan();
};
let yazma = false, acikti = false, tut = null;
setInterval(() => {
  if (!tel) return; if (yazma && tel.hal15 === null) { yazma = false; soyle('yazildi'); }
  const a = tel.el.classList.contains('acik9') && !tel.el.classList.contains('kapan9'); if (a !== acikti) { acikti = a; soyle('kavanozAcik', { acik: a }); }
}, 90);
DINLE.goster = () => {};
addEventListener('click', e => {
  if (e.target.closest('.k10.deste') && !tel.yigin.length) soyle('masayaDon');
  if (e.target.closest('.kart12 .tus:nth-child(2)')) { e.stopPropagation(); seslendir(e.target.closest('.kart12').querySelector('.soz').textContent); }
  if (e.target.closest('.kart12 .tus:nth-child(3)')) { e.stopPropagation(); e.target.closest('.tus').classList.toggle('dolu12'); }
}, true);
// Masayı parmakla geri çekme: kavanoz kapalıyken yatay çekiş masaya iletilir.
addEventListener('pointerdown', e => { if (tel?.yigin.length || tel?.hal15) return; tut = { x: e.clientX, son: e.clientX, t: e.timeStamp, hiz: 0, cek: false, id: e.pointerId }; }, true);
addEventListener('pointermove', e => {
  if (!tut) return; const x = e.screenX, d = e.clientX - tut.x; if (tut.sx === undefined) { tut.sx = x; tut.ox = 1; }
  if (!tut.cek) { if (Math.abs(d) < 8) return; tut.cek = true; tut.sx = x; soyle('kavanozCek', { tip: 'bas' }); try { tel.el.setPointerCapture(e.pointerId); } catch {} }
  const o = Math.min(screen.width, 500) / 402, dx = (x - tut.sx) / o; tut.hiz = (dx - tut.son2 || 0) / Math.max(1, e.timeStamp - tut.t); tut.son2 = dx; tut.t = e.timeStamp; soyle('kavanozCek', { tip: 'oyna', dx });
}, true);
const birak = () => { if (tut?.cek) { soyle('kavanozCek', { tip: 'birak', hiz: tut.hiz }); cekildi = performance.now(); } tut = null; }; let cekildi = 0;
addEventListener('pointerup', birak, true); addEventListener('pointercancel', birak, true);
addEventListener('click', e => { if (performance.now() - cekildi < 80) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);

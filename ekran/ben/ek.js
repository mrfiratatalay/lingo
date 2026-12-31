// Ben: kart tek kişinin, veriler kabuktan gelir. Kart parmakla çekilip sallanır; Pro, bilet ekranından gelir.
const T0 = () => acikTel[0]; let kuruldu = false, bekleyenUye = false, sonBugun = 0;
function kisiKoy() {
  const P = T0().P; Object.assign(P, { ad: D.ad || 'Aday', portreli: !!D.foto || !!S.foto, sinav: D.sinav, arka: false, duzen: false, sinavAcik: false }); T0().iz = null; ciz(T0());
}
const duyur = () => { const P = T0().P; soyle('kisi', { ad: P.ad, sinav: P.sinav }); };
/** Bugün çalışıldıysa bugünün karesi dolar, arkadaş uyanır. */
async function gunuIsle() {
  const s = T0().P.s; if (!D.bugun || D.bugun === sonBugun || s.b !== gunNo(2027, 2, 25)) return; sonBugun = D.bugun; await bekle(500);
  if (!s.is[s.b]) await calis24(T0()); s.is[s.b] = D.bugun * 5; tazele(T0());
}
DINLE.goster = async () => {
  if (!kuruldu) { kuruldu = true; kisiKoy(); if (D.uye) uyelik(T0(), true); await bekle(300); ders24(T0()); }
  else if (!bekleyenUye && T0().P.s.b === gunNo(2027, 2, 25) && !T0().P.arka) acil(T0());
  if (bekleyenUye) { bekleyenUye = false; await bekle(650); uyeOl(T0()); return; }
  gunuIsle();
};
DINLE.uye = () => { if (document.documentElement.clientWidth && !document.hidden && gorunur()) setTimeout(() => uyeOl(T0()), 450); else bekleyenUye = true; };
const gorunur = () => { const r = document.body.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
DINLE.gizle = () => { dersNo++; document.querySelectorAll('.ders').forEach(x => x.remove()); };
DINLE.ayBitir = async () => { const s = T0().P.s; if (tarih(s.b).a >= 5) return ayBasa(); if (!s.is[s.b]) s.is[s.b] = kacKelime(s.b); await bitis(T0()); ses('celebrate', .5); };
/** Haziran da bitince hesap yeniden bugüne döner. */
function ayBasa() { T0().P.s = KISI.uc(); T0().iz = null; ciz(T0()); }
// Bilete dokununca taslaktaki an yerine uygulamadaki teklif ekranı açılır; satın alınca an burada oynar.
const yapEski = yap; yap = async function (t, emir) {
  if (emir === 'pro' && !t.P.uye) return soyle('teklif');
  if (emir === 'cevir') ses('flip-1', .5); const r = await yapEski(t, emir); if (/bitti|sinav:|duzenle/.test(emir)) duyur(); return r;
};
const uyeOlEski = uyeOl; uyeOl = async t => { if (!t.P.uye) setTimeout(() => ses('celebrate', .6), 1100); return uyeOlEski(t); };
// Fotoğraf menüsünde gerçekten fotoğraf seçilir.
new MutationObserver(() => { const b = [...document.querySelectorAll('.perde button')].find(x => x.textContent === 'Fotoğraf seç'); if (b) b.outerHTML = '<label>Fotoğraf seç<input type="file" accept="image/*" data-foto></label>'; }).observe(document.body, { childList: true, subtree: true });
document.addEventListener('change', e => { if (e.target.matches('[data-foto]')) { T0().P.portreli = true; document.querySelector('.perde')?.remove(); } }, true);
document.addEventListener('input', e => { if (e.target.matches('[data-ad]')) setTimeout(duyur, 0); });

// Yaka kartını çekmek: kart ipiyle birlikte parmağı izler, bırakınca yaylanarak yerine oturur.
{
  let tut = null, a = 0, y = 0, va = 0, vy = 0, kare = 0, cekti = 0; const aski = () => T0().el.querySelector('.aski'), koy = () => { aski().style.transform = `rotate(${a}deg) translateY(${y}px)`; };
  const yay = () => { va += -a * .045; va *= .945; a += va; vy += -y * .09; vy *= .82; y += vy; if (Math.abs(a) + Math.abs(va) + Math.abs(y) + Math.abs(vy) < .05) { a = y = va = vy = 0; aski().style.transform = ''; aski().classList.remove('cekili'); kare = 0; return; } koy(); kare = requestAnimationFrame(yay); };
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.doner') || e.target.closest('input') || T0().P.duzen) return; tut = { x: e.clientX, y: e.clientY, a, y0: y, sx: e.clientX, t: e.timeStamp }; }, true);
  document.addEventListener('pointermove', e => {
    if (!tut) return; const dx = e.clientX - tut.x, dy = e.clientY - tut.y; if (!tut.cek) { if (Math.hypot(dx, dy) < 9) return; tut.cek = true; cancelAnimationFrame(kare); kare = 0; aski().classList.add('cekili'); ses('lift', .3); }
    const yeni = tut.a - dx / 9.5; va = (yeni - a) * .6; a = Math.max(-24, Math.min(24, yeni)); y = tut.y0 + (dy > 0 ? 46 * (1 - Math.exp(-dy / 110)) : -30 * (1 - Math.exp(dy / 90))); koy();
  }, true);
  const birak = () => { if (tut?.cek) { cekti = performance.now(); vy = 0; if (!kare) kare = requestAnimationFrame(yay); } tut = null; };
  document.addEventListener('pointerup', birak, true); document.addEventListener('pointercancel', birak, true);
  document.addEventListener('click', e => { if (performance.now() - cekti < 120) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
}

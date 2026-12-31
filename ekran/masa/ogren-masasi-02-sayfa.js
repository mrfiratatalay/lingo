// Seçim, kaydırma ve çağırma zamanı. Adres: #c=0&u=1
const adres = new URLSearchParams(location.hash.slice(1)), sinirla = (v, a, b) => Math.min(b, Math.max(a, v));
const sec = { c: sinirla(+(adres.get('c') ?? 0), 0, 4), u: sinirla(+(adres.get('u') ?? 1), 0, 4), s: 8 };
const ekran = $('#ekran'), kayan = $('#kayan');
let noktaTazele, kare = 0, saat = 0, tut = null, suruklendi = false;

// Çağırma: yalnız deste köşesinde, Karışık alınmışken, parmak ekranda değilken.
const cagirabilir = () => !tut && S.p === 0 && !S.alinan.length && !S.kilit && !document.hidden;
function sayaciKur(ilk = 1300) {
  clearTimeout(saat); if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const tur = () => { if (cagirabilir()) CAGRI[sec.c].oyna(); if (sec.s) saat = setTimeout(tur, sec.s * 1000); }; saat = setTimeout(tur, ilk);
}
/** Dokunuş çağırmayı keser; kalemler sıçramadan yerinde kalır, sayaç baştan sayar */
function sustur() { document.querySelectorAll('.kalem,.kalem i').forEach(e => e.getAnimations().forEach(a => a instanceof CSSTransition || a instanceof CSSAnimation || a.cancel())); if (sec.s) sayaciKur(sec.s * 1000); else clearTimeout(saat); }

const bilgi = (kutu, f) => { $(kutu).innerHTML = `<h2>${f.ad}</h2><p>${f.ne}</p><p class="arti"><b>Güzel yanı:</b> ${f.arti}</p><p class="eksi"><b>Zayıf yanı:</b> ${f.eksi}</p>`; };
const bas = (q, i) => document.querySelectorAll(q).forEach((b, j) => b.setAttribute('aria-pressed', i === j));
function yaz() { bas('#cagriListe button', sec.c); bas('#ucusListe button', sec.u); bilgi('#cagriBilgi', CAGRI[sec.c]); bilgi('#ucusBilgi', UCUS[sec.u]); history.replaceState(null, '', `#c=${sec.c}&u=${sec.u}`); }
function liste(kutu, dizi, al) { $(kutu).innerHTML = dizi.map((f, i) => `<button><span>${i + 1}</span>${f.ad}${f.oneri ? ' (önerim)' : ''}</button>`).join(''); $(kutu).querySelectorAll('button').forEach((b, i) => b.onclick = () => al(i)); }
const cagriSec = i => { sec.c = i; yaz(); sustur(); if (S.p) git(0); if (S.alinan.length) { S.alinan = []; masaTazele(); } sayaciKur(S.p ? 1300 : 250); };
const ucusKurSec = () => { noktaTazele = ucusKur(UCUS[sec.u]); noktaTazele(sinirla(S.p, 0, 1)); };
const ucusSec = i => { sec.u = i; ucusKurSec(); yaz(); ucur(); };

function yerlestir(p) { S.p = p; kayan.style.transform = `translateX(${-402 * p}px)`; noktaTazele(sinirla(p, 0, 1)); }
function git(hedef, sure = 950, sonra) {
  cancelAnimationFrame(kare); const b = S.p, t0 = performance.now(); sure *= HIZ.k;
  const adim = t => { const k = sinirla((t - t0) / sure, 0, 1), e = k < .5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2; yerlestir(k === 1 ? hedef : b + (hedef - b) * e); if (k < 1) kare = requestAnimationFrame(adim); else sonra?.(); };
  kare = requestAnimationFrame(adim);
}
/** Gidiş dönüş gösterir */
const ucur = () => { sustur(); git(S.p > .5 ? 0 : 1, 1300, () => { if (S.p === 1) saat = setTimeout(() => git(0, 1300, () => sayaciKur(3000)), 700); }); };

ekran.addEventListener('pointerdown', e => { cancelAnimationFrame(kare); suruklendi = false; tut = { x: e.clientX, p: S.p, id: e.pointerId, sonX: e.clientX, sonT: e.timeStamp, hiz: 0 }; sustur(); });
ekran.addEventListener('pointermove', e => {
  if (!tut) return; const d = e.clientX - tut.x;
  if (!suruklendi) { if (Math.abs(d) < 7) return; suruklendi = true; ekran.setPointerCapture(tut.id); }
  tut.hiz = (e.clientX - tut.sonX) / Math.max(1, e.timeStamp - tut.sonT); tut.sonX = e.clientX; tut.sonT = e.timeStamp;
  let p = tut.p - d / ekran.getBoundingClientRect().width; if (p < 0) p *= .3; if (p > 1) p = 1 + (p - 1) * .3; yerlestir(p);
});
const birak = () => { if (!tut) return; const h = tut.hiz; tut = null; if (S.p !== 0 && S.p !== 1) git(Math.abs(h) > .35 && suruklendi ? (h < 0 ? 1 : 0) : S.p > .5 ? 1 : 0, 520); };
ekran.addEventListener('pointerup', birak); ekran.addEventListener('pointercancel', birak);
ekran.addEventListener('click', e => {
  if (suruklendi) return;
  const c = e.target.closest('[data-git]'), k = e.target.closest('.kalem');
  if (c) return git(+c.dataset.git);
  if (e.target.closest('#nokta')) return git(S.p > .5 ? 0 : 1);
  if (!k) return;
  if (S.kilit) { k.classList.remove('salla'); void k.offsetWidth; k.classList.add('salla'); $('#uyari').classList.add('acik'); clearTimeout(ekran.uy); ekran.uy = setTimeout(() => $('#uyari').classList.remove('acik'), 1800); return; }
  const once = adi(); kalemAl(+k.dataset.kalem); if (once === adi()) return;
  masaTazele(true); noktaTazele(sinirla(S.p, 0, 1));
});

const ac = (b, v) => b.setAttribute('aria-pressed', v);
$('#cagir').onclick = () => { sustur(); S.alinan = []; S.kilit = false; ac($('#kilit'), false); masaTazele(); if (S.p) git(0); sayaciKur(S.p ? 1300 * HIZ.k : 300); };
$('#ucur').onclick = ucur;
$('#agir').onclick = e => { HIZ.k = HIZ.k === 1 ? 4 : 1; ac(e.target, HIZ.k > 1); };
$('#yakin').onclick = e => ac(e.target, ekran.classList.toggle('yakin'));
$('#kilit').onclick = e => { sustur(); S.kilit = !S.kilit; if (S.kilit) S.alinan = []; ac(e.target, S.kilit); masaTazele(); };
const siklik = [...document.querySelectorAll('#siklik button')];
siklik.forEach((b, i) => b.onclick = () => { sec.s = +b.dataset.s; bas('#siklik button', i); sustur(); sayaciKur(300); }); bas('#siklik button', 1);
const olc = () => $('#yuva').style.setProperty('--o', sinirla((innerHeight - 32) / 894, .5, 1)); addEventListener('resize', olc); olc();

ahsapCiz(); desteCiz(); kalemCiz(); kavanozCiz();
document.querySelectorAll('.kalem').forEach(k => k.insertAdjacentHTML('afterbegin', '<i class="yer"></i>'));
liste('#cagriListe', CAGRI, cagriSec); liste('#ucusListe', UCUS, ucusSec);
masaTazele(); ucusKurSec(); yaz(); yerlestir(+(adres.get('p') || 0)); sayaciKur();

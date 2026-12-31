// İlk açılış: başvuru formu, mühür, giriş belgesi, salonun kapısı.
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], bekle = ms => new Promise(r => setTimeout(r, ms));
const F = { tur: null, sinav: null, hiz: null }; let adim = 0, tamDendi = false;
const YV = h => `<span class="yv">${h}<svg viewBox="0 0 27 18"><path pathLength="1" d="M3 9 6 4 9 14 12 4 15 14 18 4 21 14 24 5 24 13 3 12 24 9"/></svg></span>`;
const uzun = ([, , a, g]) => `${g} ${AYADI[a]} 2027`, adi = ([o, t]) => `${t} 2027/${o}`, gunKala = ([, , a, g]) => Math.round((Date.UTC(2027, a, g) - Date.UTC(2027, 2, 25)) / 864e5);
const isaretle = (kutu, b) => { kutu.querySelectorAll('.sec').forEach(x => x.classList.toggle('dolu', x === b)); ses('write', .35); navigator.vibrate?.(8); dugme(); };
$('#tur').innerHTML = [['YDS', 'kâğıt üzerinde'], ['e-YDS', 'bilgisayarda']].map(([a, b], i) => `<button class="sec" data-t="${a}">${YV('AB'[i])}<span><b>${a}</b><small>${b}</small></span></button>`).join('');
$('#hiz').innerHTML = [5, 10, 15, 20].map((n, i) => `<button class="sec" data-h="${n}">${YV('ABCD'[i])}<span><b>${n} kelime</b></span></button>`).join('');
function oturumlar() {
  const l = SINAVLAR_K.map((s, i) => [s, i]).filter(([s]) => gunKala(s) > 0 && (!F.tur || s[1] === F.tur));
  $('#oturum').innerHTML = l.map(([s, i], n) => `<button class="sec${F.sinav === i ? ' dolu' : ''}" data-s="${i}">${YV('ABCDEFGHIJ'[n])}<span><b>${adi(s)}</b><small>${uzun(s)}</small></span><u>${gunKala(s)} gün</u></button>`).join('');
}
function dugme() { $('#ileri').disabled = adim === 0 ? F.sinav === null : adim === 2 ? !F.hiz : false; $('#ileri').textContent = adim === 2 ? 'Formu teslim et' : 'Devam'; }
const kaydir = y => $('.kaydir').scrollTo({ top: y, behavior: 'smooth' });
function bolum(n) { adim = n; $$('.bol').forEach((b, i) => { b.className = `bol ${i < n ? 'tamam' : i === n ? 'simdi' : 'bekler'}`; }); const b = $$('.bol')[n]; kaydir(Math.max(0, b.offsetTop + $('.kagit').offsetTop - 150)); dugme(); }
$('.kagit').onclick = e => {
  const b = e.target.closest('.sec'); if (!b) return; const n = $$('.bol').indexOf(b.closest('.bol')); if (n > adim) return;
  if (b.dataset.t) { if (F.tur !== b.dataset.t) { F.tur = b.dataset.t; F.sinav = null; oturumlar(); } isaretle($('#tur'), b); }
  else if (b.dataset.s) { F.sinav = +b.dataset.s; F.tur = SINAVLAR_K[F.sinav][1]; $$('#tur .sec').forEach(x => x.classList.toggle('dolu', x.dataset.t === F.tur)); isaretle($('#oturum'), b); }
  else { F.hiz = +b.dataset.h; isaretle($('#hiz'), b); }
};
// Ad, kutulara harf harf yazılır.
const ad = $('#ad'), kutular = Array.from({ length: 24 }, () => document.createElement('span')); $('.kutular').prepend(...kutular);
const adYaz = () => { const h = [...ad.value.toLocaleUpperCase('tr')]; kutular.forEach((k, i) => { k.textContent = h[i] || ''; k.classList.toggle('imlec', document.activeElement === ad && i === Math.min(h.length, 23)); }); };
ad.oninput = () => { adYaz(); ses('tap-3', .2); }; ad.onfocus = () => { adYaz(); if (adim < 1 && F.sinav !== null) bolum(1); }; ad.onblur = adYaz; ad.onkeydown = e => { if (e.key === 'Enter') { ad.blur(); if (adim === 1) bolum(2); } };
const tamAd = () => ad.value.trim().replace(/\s+/g, ' ').split(' ').map(s => s && s[0].toLocaleUpperCase('tr') + s.slice(1)).join(' ') || 'Aday';
$('#ileri').onclick = async () => {
  ses('press', .4); if (adim < 2) { ad.blur(); return bolum(adim + 1); } $('#ileri').disabled = true; $$('.bol')[2].className = 'bol tamam'; kaydir(9999);
  const s = SINAVLAR_K[F.sinav], a = tamAd(); $('#bTarih').innerHTML = `${AYADI[s[2]].slice(0, 3).toLocaleUpperCase('tr')}<b>${s[3]}</b>2027`; $('#bAd').textContent = a; $('#bSinav').textContent = $('#kSinav').textContent = adi(s); $('#bGun').textContent = uzun(s); $('#bPlan').textContent = `Günde ${F.hiz} yeni kelime`; $('#kAd').textContent = a;
  await bekle(480); $('#muhur').classList.add('vur'); setTimeout(() => { ses('stamp', .7); navigator.vibrate?.(30); }, 230); await bekle(1250); gec(1); $('.belge').classList.add('gel'); ses('tearFree', .4);
};
const gec = n => [0, 1, 2].forEach(i => { $('#evre' + i).className = `evre ${i < n ? 'once' : i > n ? 'sonra' : ''}`; });
$('#salon').onclick = () => { ses('press', .4); gec(2); };
$('#gir').onclick = async () => { if ($('#evre2').matches('.gir')) return; $('#evre2').classList.add('gir'); ses('open', .6); await bekle(1150); $('#parla').classList.add('on'); await bekle(600); soyle('basla', { ad: tamAd(), sinav: F.sinav, hiz: F.hiz }); };
addEventListener('pointerup', () => { if (!tamDendi) { tamDendi = true; soyle('tamekran'); } });
oturumlar(); dugme(); window.HAZIR = document.fonts.ready;

// Masanın kabuğa bağlanması: deste başlatma, kalemlerin seçimi, kavanoz köşesine kayma.
$('#yuva').style.setProperty('--o', 1); S.kilit = false;
const tuvalM = $('#desteKose .tuval');
tuvalM.insertAdjacentHTML('beforeend', '<div id="bosYer"><button id="yeni"><i><svg viewBox="0 0 16 18"><path d="M2 1.500 14 9 2 16.500Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg></i>Yeni deste</button></div><div id="plan"><span>Planında 5 kelime daha var</span></div>');
$('.k .say').innerHTML = '5<small>kelime</small>';
function durum(bitti) { ekran.classList.toggle('bitti', bitti); S.kilit = bitti; masaTazele(); }
const eskiYer = yerlestir; yerlestir = p => { eskiYer(p); soyle('masaKaydi', { p }); };
const basla = () => { ses('press', .5); soyle('yeniDeste', { kalemler: [...S.alinan], renk: S.alinan.length ? TUR[S.alinan.at(-1)].renk : '#FFE02E' }); };
$('#deste').addEventListener('click', () => { if (!suruklendi && !S.kilit) basla(); });
$('#yeni').addEventListener('click', e => { e.stopPropagation(); if (!suruklendi) basla(); });
ekran.addEventListener('click', e => { const k = e.target.closest('.kalem'); if (k && !S.kilit && !suruklendi) ses(k.classList.contains('alindi') ? 'capOff' : 'capOn', .4); });
/** Kavanoz üstte açıkken çekiş oradan gelir. */
let c0 = null;
DINLE.cek = v => {
  if (v.tip === 'bas') { cancelAnimationFrame(kare); c0 = S.p; return; } if (c0 === null) return;
  if (v.tip === 'oyna') { let p = c0 - v.dx / 402; if (p < 0) p *= .3; if (p > 1) p = 1 + (p - 1) * .3; return yerlestir(p); }
  c0 = null; if (S.p !== 1) git(Math.abs(v.hiz) > .35 ? (v.hiz < 0 ? 1 : 0) : S.p > .5 ? 1 : 0, 520);
};
DINLE.git = v => git(v.p, v.sure || 950);
DINLE.bosalt = v => ekran.classList.toggle('bosalt', v.bos);
DINLE.kavanozAcik = v => ekran.classList.toggle('kavAcik', v.acik);
DINLE.desteBitti = () => { durum(true); };
DINLE.uye = () => { if (!ekran.classList.contains('bitti')) return; durum(false); ekran.classList.add('gelir'); ses('page-1', .5); setTimeout(() => ekran.classList.remove('gelir'), 700); };
durum(false);

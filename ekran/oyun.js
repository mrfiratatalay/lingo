// Deste sonrası oyun: iki hak, süre, ipucu; sonra alttan açılan ezber paneli.
const $ = s => document.querySelector(s), titre = d => navigator.vibrate?.(d);
const KALP = '<svg viewBox="0 0 24 24"><path d="M12 20C2 13 4 5 9 5c2 0 3 2 3 2s1-2 3-2c5 0 7 8-3 15Z"/></svg>', YILDIZ = '<svg viewBox="0 0 24 24" class="?"><path d="m12 2.500 2.900 6.200 6.700.8-5 4.600 1.400 6.700-6-3.400-6 3.400 1.400-6.700-5-4.600 6.700-.8Z"/></svg>';
let kelimeler = [], sorular = [], no = 0, S = null, hata = 0, ipucu = false, bitti = true, kalan = 0, tam = 1, son = 0, durak = false, sonuc = [];
const goster = (s, dolu) => `${s.once}<span class="${dolu ? 'dolu' : 'bos'}">${dolu ? s.cevap : ''}</span>${s.sonra}`;
function kart(s, dolu) {
  if (s.tur === 'es') return ''; if (s.tur === 'bosluk') return `<div class="kart"><div class="cumle">${goster(s, dolu)}</div></div>`;
  if (s.tur === 'kalip') return `<div class="kart"><div class="cumle">${goster(s, dolu)}</div><small class="tr">${s.tr}</small></div>`;
  if (s.tur === 'anlam') return `<div class="kart"><div class="kel"${s.k.soz.length > 13 ? ' style="font-size:32px"' : ''}>${s.k.soz}</div><small>${s.k.okunus}</small></div>`;
  if (s.tur === 'tanim') return `<div class="kart"><div class="cumle">“${s.metin}”</div></div>`;
  return `<div class="kart"><div class="kel" style="font-size:29px">${s.k.anlam[0]}</div><small>${s.cevap.length} harf</small><div class="yuva">${[...s.cevap].map(() => '<i></i>').join('')}</div></div>`;
}
function soruAc() {
  S = sorular[no]; hata = 0; ipucu = false; bitti = false; kalan = tam = SURE[S.tur]; S.dizi = 0; S.kalanCift = S.cift?.length; $('#panel').className = ''; $('#ipucu').disabled = false;
  $('#nokta').innerHTML = sorular.map((_, i) => `<i class="${i === no ? 's' : i < no ? (sonuc[i] ? 'd' : 'y') : ''}"></i>`).join('');
  const sure = `<div class="sure"><div class="cub"><i></i></div><div class="can">${KALP}${KALP}</div></div>`;
  const cvp = S.tur === 'kur' ? `<div class="harf">${S.harf.map(h => `<button data-h="${h}">${h}</button>`).join('')}</div>`
    : S.tur === 'es' ? `<div class="es">${S.sol.map((a, i) => `<button data-c="${a}" data-y="0">${S.cift[a][1]}</button><button class="tr" data-c="${S.sag[i]}" data-y="1">${S.cift[S.sag[i]][2]}</button>`).join('')}</div>`
      : `<div class="sik${S.tek ? ' tek' : ''}">${S.sik.map((s, i) => `<button data-k="${i}"><b>${'ABCD'[i]}</b>${s}</button>`).join('')}</div>`;
  $('#alan').innerHTML = `<div class="bas">${BASLIK[S.tur]}</div><div id="kartYer">${kart(S)}</div>${sure}${cvp}`; if (S.tur === 'es') $('#kartYer').remove();
  $('#alan').animate([{ transform: 'translateX(70px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1)' });
}
setInterval(() => {
  const t = performance.now(), dt = Math.min(.3, (t - son) / 1000); son = t; if (bitti || durak || !S) return;
  kalan -= dt; const c = $('.cub i'); if (c) c.style.transform = `scaleX(${Math.max(0, kalan / tam)})`; if (kalan <= 0) kaybet(true);
}, 60);
function yanlis() {
  hata++; ses('wrong', .5); titre([12, 40, 12]); document.querySelectorAll('.can svg')[2 - hata]?.classList.add('yok'); if (hata > 1) return kaybet(false);
  kalan -= tam * .2; const c = $('.cub'); c.classList.add('ceza'); setTimeout(() => c.classList.remove('ceza'), 450);
}
function kaybet(sureBitti) {
  if (bitti) return; bitti = true; sonuc[no] = 0; if (sureBitti) ses('fail', .5);
  setTimeout(() => { document.querySelectorAll('.sik button').forEach(b => { if (S.sik[b.dataset.k] === S.cevap) b.classList.add('dogru'); }); if (S.once !== undefined) $('#kartYer').innerHTML = kart(S, true); if (S.tur === 'kur') [...document.querySelectorAll('.yuva i')].forEach((y, i) => { y.textContent = S.cevap[i]; y.classList.add('dolu'); }); }, sureBitti ? 0 : 420);
  setTimeout(() => panel(0, sureBitti ? 'Süre doldu' : 'Doğrusu bu'), sureBitti ? 700 : 1250);
}
function kazan() { bitti = true; sonuc[no] = 1; ses('correct', .5); titre(15); if (S.once !== undefined) $('#kartYer').innerHTML = kart(S, true); setTimeout(() => panel(Math.max(1, 3 - hata - ipucu), 'Doğru'), 650); }
function panel(yildiz, baslik) {
  if (!S) return; const k = S.k, y = `<div class="yil">${[0, 1, 2].map(i => YILDIZ.replace('?', i < yildiz ? 'd' : '')).join('')}</div>`;
  const ic = S.tur === 'es' ? S.cift.map(c => `<div class="po" style="margin-top:9px">${c[1]}<span>${c[2]}</span></div>`).join('')
    : `<div class="ps"><div><b>${k.soz}</b><small>${k.okunus}</small></div><button class="kare" id="dinle" aria-label="Kelimeyi dinle"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9ZM16.500 9a4 4 0 0 1 0 6"/></svg></button></div><div class="pa">${k.anlam.slice(0, 2).join(', ')}</div><div class="po">${k.ornek[0]}<span>${k.ornek[1]}</span></div>`;
  $('#panel').innerHTML = `<div class="pb"><h2>${baslik}</h2>${y}</div>${ic}<button class="ana" id="devam">Devam</button>`; $('#panel').className = yildiz ? 'on' : 'on y';
  for (let i = 0; i < yildiz; i++) setTimeout(() => ses(`star-${i + 1}`, .35), 260 + i * 140); $('#devam').onclick = () => { ses('press', .4); no++; no < sorular.length ? soruAc() : bitir(); }; if ($('#dinle')) $('#dinle').onclick = () => seslendir(k.soz);
}
function bitir() { S = null; bitti = true; $('#sor').hidden = true; ses('complete', .5); soyle('oyunBitti', { kelimeler }); }
/** Eşleştirme: iki sütundan birer kart; doğru çift kilitlenir. */
let secik = null;
function esle(b) {
  if (secik === b) { b.classList.remove('secik'); secik = null; return; } if (!secik || secik.dataset.y === b.dataset.y) { secik?.classList.remove('secik'); secik = b; b.classList.add('secik'); return ses('tap-1', .35); }
  const a = secik; secik = null; a.classList.remove('secik'); if (a.dataset.c === b.dataset.c) return cift(a, b);
  for (const x of [a, b]) { x.classList.add('sars'); setTimeout(() => x.classList.remove('sars'), 430); } yanlis();
}
function cift(a, b) { a.classList.add('dogru'); b.classList.add('dogru'); if (--S.kalanCift) { ses('correct', .3); titre(10); } else kazan(); }
function harf(b) {
  if (b.dataset.h !== S.cevap[S.dizi]) { b.classList.add('sars'); setTimeout(() => b.classList.remove('sars'), 430); return yanlis(); }
  const y = document.querySelectorAll('.yuva i')[S.dizi++]; y.textContent = b.dataset.h; y.classList.add('dolu'); b.classList.add('gitti'); if (S.dizi === S.cevap.length) kazan(); else ses('tap-2', .4);
}
$('#alan').onclick = e => {
  const b = e.target.closest('button'); if (!b || bitti || b.matches('.yanlis,.elendi,.dogru')) return; if (b.dataset.h) return harf(b); if (b.dataset.c) return esle(b);
  if (S.sik[b.dataset.k] === S.cevap) { b.classList.add('dogru'); kazan(); } else { b.classList.add('yanlis'); yanlis(); }
};
$('#ipucu').onclick = () => {
  if (bitti || ipucu) return; ipucu = true; $('#ipucu').disabled = true; ses('hint', .5);
  if (S.tur === 'kur') return harf([...document.querySelectorAll('.harf button:not(.gitti)')].find(b => b.dataset.h === S.cevap[S.dizi]));
  if (S.tur === 'es') { const a = $('.es [data-y="0"]:not(.dogru)'); secik?.classList.remove('secik'); secik = null; return cift(a, $(`.es [data-y="1"][data-c="${a.dataset.c}"]`)); }
  karistir([...document.querySelectorAll('.sik button:not(.yanlis)')].filter(b => S.sik[b.dataset.k] !== S.cevap)).slice(0, 2).forEach((b, i) => setTimeout(() => { b.classList.add('elendi'); ses('eliminate', .4); }, 250 + i * 420));
};
$('#cik').onclick = () => { durak = true; $('#sor').hidden = false; }; $('#kal').onclick = () => { durak = false; $('#sor').hidden = true; }; $('#bit').onclick = bitir;
/** Bakılan kartlar toplanır, ters döner ve soru olur. */
let kopruSaat = [];
function kopruGec() { kopruSaat.forEach(clearTimeout); if (!S) { $('#kopru').classList.add('git'); soruAc(); } }
$('#kopru').onclick = kopruGec;
DINLE.goster = v => {
  kelimeler = v.kelimeler; sorular = soruKur(kelimeler); no = 0; S = null; bitti = true; durak = false; sonuc = []; $('#alan').innerHTML = ''; $('#panel').className = ''; $('#sor').hidden = true;
  const y = $('.yelp'); y.className = 'yelp'; y.innerHTML = kelimeler.map((k, i) => `<div style="--i:${i - (kelimeler.length - 1) / 2}">${k.soz}</div>`).join(''); $('#kopru h2').textContent = `Az önce baktığın ${kelimeler.length} kart`; $('.yz').classList.remove('on'); $('#kopru').classList.remove('git');
  kopruSaat = [[() => { y.classList.add('t'); ses('riffle', .5); }, 650], [() => { y.classList.add('a'); ses('flip-1', .5); }, 1250], [() => $('.yz').classList.add('on'), 1650], [kopruGec, 3100]].map(([f, t]) => setTimeout(f, t));
};
DINLE.gizle = () => { S = null; bitti = true; kopruSaat.forEach(clearTimeout); };
window.HAZIR = document.fonts.ready;

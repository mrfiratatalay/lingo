// Kapağın altındaki sayfalar: gerçek çıkmış sorular. Şık seç, cevapla; Türkçesi kuru boyanın altında.
const YUV = 'M16 2.6C7 2 2.400 9 3 17c.6 8 7 13.400 14.500 12.800C25.500 29.200 30.600 23 30 15 29.400 7.500 23.500 2.300 13.500 3.600', HRF = 'ABCDE';
const kacir = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), duzenli = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let sayfaNo = 0, secilen = null, cevap = null;
/** Metindeki kelimeyi fosforlar; dokununca Türkçesi üstüne yazılır. */
function fosfor(metin, soz, tr, dugme = true) {
  const m = soz && metin.search(new RegExp('(?<![\\p{L}])' + duzenli(soz) + '(?![\\p{L}])', 'iu')); if (!soz || m < 0) return kacir(metin);
  const k = metin.slice(m, m + soz.length); return kacir(metin.slice(0, m)) + (dugme && tr ? `<button class="kelime">${kacir(k)}<span lang="tr">${kacir(tr)}</span></button>` : `<mark class="kelime">${kacir(k)}</mark>`) + kacir(metin.slice(m + soz.length));
}
function sayfa(w, n) {
  const [i, , soz, tr] = w.yer[n], [kod, no, metin, sik, , , parca] = SORU[i], cum = parca >= 0 ? PARCA[parca][0] : null;
  const P = cum ? `<div class="par">${cum.map(c => { const h = fosfor(c, soz, tr); return h.includes('class="kelime"') ? `<span class="bu">${h}</span>` : h; }).join(' ')}</div>` : '';
  const yon = cum ? 'Parçaya göre cevapla.' : metin.includes('----') ? 'Choose the best word or expression to fill the space.' : 'Choose the best answer.';
  return `<div class="sahife"><div class="soru"><div class="serit"><button class="x" aria-label="Kapat">×</button><span class="a">${kod}</span><span class="b">TEST OF ENGLISH</span><span class="c"></span></div>
  <div class="orta"><div class="yon">${yon}</div><div class="kay">${P}<div class="metin">${no ? `<span>${no}.</span>` : ''}<div>${fosfor(metin, soz, tr)}</div></div><div class="yerKutu"></div>
  <div class="sik">${sik.map((s, j) => `<button data-i="${j}"><span class="hf">${HRF[j]})</span><span>${fosfor(s, soz, tr, false)}</span></button>`).join('')}</div></div><div class="dgm"></div></div>
  <div class="alt"><i>Go on to the next page.</i><b>${n + 1} / ${w.burada}</b></div></div></div>`;
}
function soruYaz(w) { sayfaNo = 0; secilen = cevap = null; setTimeout(sayfaHazir, 0); return sayfa(w, 0); }
const S0 = s => sahne.tel.querySelector(s);
function sayfaHazir() { dugmeler(); const k = S0('.kay'), b = S0('.par .kelime'); if (b && k) k.scrollTop = Math.max(0, b.offsetTop - 120); }
function dugmeler() {
  const son = sayfaNo >= sahne.w.burada - 1, tr = SORU[sahne.w.yer[sayfaNo][0]][5], T = tr && !S0('.kutu') ? '<button class="tk">Türkçesini gör</button>' : '';
  S0('.dgm').innerHTML = cevap !== null ? `${T}<button class="cvp ileri">${son ? 'Bitir' : 'Sonraki soru'}</button>` : secilen !== null ? `${T}<button class="cvp ver">Cevabım ${HRF[secilen]}</button>` : `${T}<button class="ileri">${son ? 'Bitir' : 'Geç'}</button>`;
}
/** Türkçe çeviri kuru boyayla kapalı gelir; pembe silgiyle silinir. */
function turkcesi() {
  const w = sahne.w, [i, , , t] = w.yer[sayfaNo]; let tr = kacir(SORU[i][5]); const m = t ? tr.toLocaleLowerCase('tr').indexOf(t.toLocaleLowerCase('tr')) : -1;
  if (m >= 0) tr = tr.slice(0, m) + tr.slice(m, m + t.length).split(' ').map(x => `<b>${x}</b>`).join(' ') + tr.slice(m + t.length);
  const y = S0('.yerKutu'); y.innerHTML = '<div class="kutu"></div>'; KUTU.boyaliKutu(y.firstChild, { boya: 'satir', silgi: 'kilifli', kirinti: 'pul', bitis: 'dokulme', kalan: 'iz', kelime: 'cekilir' }, KUTU.TUR[w.grup], { tr }, { canli: true });
  const k = S0('.kay'); k.scrollTo({ top: Math.max(0, y.offsetTop - 150), behavior: 'smooth' }); dugmeler();
}
function cevapla() {
  cevap = secilen; const d = SORU[sahne.w.yer[sayfaNo][0]][4], h = sahne.tel.querySelectorAll('.sik .hf'), halka = (i, r) => h[i].insertAdjacentHTML('beforeend', `<svg viewBox="0 0 33 33"><path class="${r}" pathLength="1" d="${YUV}"/></svg>`);
  S0('.soru').classList.add('cevapli'); halka(cevap, cevap === d ? 'yes' : 'kur'); if (cevap !== d) halka(d, 'yes'); h[d].parentNode.classList.add('dogruydu'); Ses.cal(cevap === d ? 'correct' : 'wrong', .5); navigator.vibrate?.(cevap === d ? 14 : [10, 40, 10]); dugmeler();
}
/** Sayfa kitap gibi döner: soldaki sırttan kalkar, altındaki soru görünür. */
let donuyor = false;
async function cevir(yon) {
  const w = sahne.w, n = sayfaNo + yon; if (donuyor || n < 0) return; if (n >= w.burada) return kapat(); donuyor = true;
  const eski = S0('.sahife'), t = document.createElement('div'); t.innerHTML = sayfa(w, n); const yeni = t.firstChild; yon > 0 ? eski.before(yeni) : eski.after(yeni); Ses.cal(['page-1', 'page-2', 'page-3'][n % 3], .6);
  const P = 'perspective(1500px) ', o = { duration: azHareket ? 1 : 460, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'both' };
  await (yon > 0 ? eski : yeni).animate(yon > 0 ? [{ transform: P + 'rotateY(0)', filter: 'none' }, { transform: P + 'rotateY(-96deg)', filter: 'brightness(.82)' }] : [{ transform: P + 'rotateY(-96deg)' }, { transform: P + 'rotateY(0)' }], o).finished;
  eski.remove(); yeni.getAnimations().forEach(a => a.cancel()); sayfaNo = n; secilen = cevap = null; sahne.soru = yeni; donuyor = false; sayfaHazir();
}

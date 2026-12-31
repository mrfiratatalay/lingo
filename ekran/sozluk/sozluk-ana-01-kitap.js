// 1. Gerçek sözlük: ekran, harf harf oyulmuş kenarıyla basılı bir sözlük sayfasıdır.
const yaziBoyu = k => k.sinav.length >= 20 ? 'b1' : k.sinav.length >= 10 ? 'b2' : 'b3';
function sozlukYapragi(h) {
  const l = harfin(h);
  return el(`<div class="yaprak"><div class="kilavuz"><span>${l[0].soz}</span><span>${l.at(-1).soz}</span></div><div class="madde-kap"><div class="buyukharf">${h}<small>${h.toLowerCase()}</small></div>${l.map(k => `<button class="madde ${yaziBoyu(k)}" data-id="${k.id}"><b>${k.soz}</b> <span class="ok">${k.okunus.split(',')[0]}</span> <i>${TUR[k.tur] ?? ''}</i> ${k.anlam.slice(0, 3).map((a, i) => k.anlam.length > 1 ? `<em>${i + 1}</em> ${a}` : a).join(' ')} <span class="kac">${k.yer} yerde</span></button>`).join('')}</div></div>`);
}
function kitapDunyasi(e) {
  const kitap = el('<div class="kitap"><div class="yigin2"></div></div>'); e.append(kitap);
  let harf = 'M', yaprak = sozlukYapragi(harf), donuyor = false, sirada = null; kitap.append(yaprak);
  const kenar = harfKenari(e, h => { kutu.bosalt(); cevir(h); }, 'oyuk'); kenar.yak(harf);
  const kutu = yazKutusu('kelimeni yaz', 'kalemle', ara2); kitap.append(kutu);
  /** Aradaki harf kadar yaprak peş peşe döner, sonra aranan sayfa durur. */
  async function cevir(h) {
    if (donuyor) { sirada = h; return; } if (h === harf) return;
    donuyor = true; const ileri = h > harf, yeni = sozlukYapragi(h), kac = sakin() ? 1 : Math.min(5, Math.abs(HARFLER.indexOf(h) - HARFLER.indexOf(harf))), ms = sakin() ? 1 : 430;
    const ara = Array.from({ length: kac - 1 }, () => el('<div class="yaprak bos"></div>')), dizi = ileri ? [yaprak, ...ara] : [...ara, yeni];
    if (ileri) { kitap.insertBefore(yeni, yaprak); ara.reverse().forEach(a => kitap.insertBefore(a, yaprak)); ara.reverse(); } else dizi.forEach(y => kitap.insertBefore(y, kutu));
    const duz = 'perspective(1500px) rotateY(0deg)', kalkik = 'perspective(1500px) rotateY(-104deg)';
    await Promise.all(dizi.map((y, i) => { y.classList.add('donen'); return y.animate(ileri ? [{ transform: duz, filter: 'brightness(1)' }, { transform: kalkik, filter: 'brightness(.86)' }] : [{ transform: kalkik, filter: 'brightness(.86)' }, { transform: duz, filter: 'brightness(1)' }], { duration: ms, delay: i * 75, easing: ileri ? 'cubic-bezier(.5,.05,.6,1)' : 'cubic-bezier(.2,.6,.3,1)', fill: 'both' }).finished; }));
    ara.forEach(a => a.remove()); yaprak.remove(); yeni.getAnimations().forEach(a => a.cancel()); yeni.classList.remove('donen');
    yaprak = yeni; harf = h; kenar.yak(h); donuyor = false;
    if (sirada) { const s = sirada; sirada = null; if (s !== harf) return cevir(s); }
  }
  /** Yazdıkça kitap o harfe açılır, kelimenin üstünden fosforlu kalem geçer. */
  let no = 0;
  async function ara2(q) {
    const bu = ++no, l = q ? bul(q) : [], h = l[0]?.kucuk[0].toUpperCase();
    kutu.classList.toggle('yok', !!q && !l.length);
    if (h && h !== harf) { await cevir(h); while (donuyor) await new Promise(r => setTimeout(r, 60)); }
    if (bu !== no) return;
    const kap = yaprak.querySelector('.madde-kap'), var_ = new Set(l.map(k => k.id)), ilkMadde = cokCikan(l)[0];
    kap.classList.toggle('araniyor', !!l.length);
    kap.querySelectorAll('.madde').forEach(m => { m.classList.toggle('uyan', var_.has(m.dataset.id)); m.classList.toggle('fosfor', !!q && m.dataset.id === ilkMadde?.id); });
    const m = kap.querySelector('.fosfor'); if (m) kap.scrollTo({ top: m.offsetTop - 210, behavior: sakin() ? 'auto' : 'smooth' });
  }
  kitap.addEventListener('click', ev => { const m = ev.target.closest('.madde'); if (m) kelimeAc(e, SOZLER.find(k => k.id === m.dataset.id), m.querySelector('b'), 'soz'); });
}

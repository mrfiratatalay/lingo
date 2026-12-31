// Ortak: sayfa çevirme, sade sözlük yaprağı ve yazdıkça kelimeyi bulma.
const kelime2 = id => SOZLER.find(k => k.id === id);
const satir5 = k => `<button class="satir5 ${yaziBoyu(k)}" data-id="${k.id}"><b>${k.soz}</b><span>${k.anlam[0]}</span></button>`;
const sadeYaprak = h => el(`<div class="yaprak sade"><div class="liste5"><div class="harf5">${h}</div>${harfin(h).map(satir5).join('')}</div></div>`);

/** `kap` içinde yaprakları gerçek kitap gibi çevirir. Uzak harfe giderken arada boş yapraklar da döner. */
function cevirgec(kap, yap, harf, dondu = () => {}) {
  let yaprak = yap(harf), donuyor = false, sirada = null; kap.append(yaprak);
  const c = {
    get harf() { return harf; }, get yaprak() { return yaprak; },
    koy(h) { const y = yap(h); yaprak.replaceWith(y); yaprak = y; harf = h; dondu(h, y); },
    async git(h) {
      if (donuyor) { sirada = h; return; } if (h === harf) return;
      donuyor = true; const ileri = h > harf, yeni = yap(h), kac = sakin() ? 1 : Math.min(4, Math.abs(HARFLER.indexOf(h) - HARFLER.indexOf(harf)));
      const bos = Array.from({ length: kac - 1 }, () => el('<div class="yaprak bos"></div>')), dizi = ileri ? [yaprak, ...bos] : [...bos, yeni];
      dizi.forEach((y, i) => { y.classList.add('donen'); y.style.zIndex = ileri ? 7 - i : 4 + i; }); if (ileri) yeni.style.zIndex = 1; kap.append(...bos, yeni);
      const duz = { transform: 'perspective(1500px) rotateY(0deg)', filter: 'brightness(1)' }, kalkik = { transform: 'perspective(1500px) rotateY(-104deg)', filter: 'brightness(.88)' };
      await Promise.all(dizi.map((y, i) => y.animate(ileri ? [duz, kalkik] : [kalkik, duz], { duration: sakin() ? 1 : 440, delay: i * 75, easing: ileri ? 'cubic-bezier(.5,.05,.6,1)' : 'cubic-bezier(.2,.6,.3,1)', fill: 'both' }).finished));
      bos.forEach(b => b.remove()); yaprak.remove(); yeni.getAnimations().forEach(a => a.cancel()); yeni.classList.remove('donen'); yeni.style.zIndex = '';
      yaprak = yeni; harf = h; donuyor = false; dondu(h, yeni);
      if (sirada) { const s = sirada; sirada = null; if (s !== harf) await c.git(s); }
    },
    async dur() { while (donuyor) await new Promise(r => setTimeout(r, 50)); },
  };
  return c;
}
/** Yazılanı bulur: sayfa o harfe döner, kelimenin üstünden fosforlu kalem geçer. */
function sayfadaBul(c, kutu, bulundu) {
  let no = 0;
  return async q => {
    const bu = ++no, l = q ? cokCikan(bul(q)) : []; kutu.classList.toggle('yok', !!q && !l.length);
    if (l.length) { await c.git(l[0].kucuk[0].toUpperCase()); await c.dur(); } if (bu !== no) return;
    if (bulundu) return bulundu(l, q);
    const L = c.yaprak.querySelector('.liste5'), uyan = new Set(l.map(k => k.id)); L.classList.toggle('araniyor5', !!l.length);
    L.querySelectorAll('.satir5').forEach(s => { s.classList.toggle('uyan', uyan.has(s.dataset.id)); s.classList.toggle('fosfor', s.dataset.id === l[0]?.id); });
    const s = L.querySelector('.fosfor'); L.scrollTo({ top: s ? s.offsetTop - 220 : 0, behavior: sakin() ? 'auto' : 'smooth' });
  };
}
const satirDinle = (e, kap) => kap.addEventListener('click', ev => { const s = ev.target.closest('.satir5'); if (s) kelimeAc(e, kelime2(s.dataset.id), s.querySelector('b'), 'soz'); });

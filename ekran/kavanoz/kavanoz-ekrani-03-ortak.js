// Telefon: kavanoz, uçan uçaklar, katlarından açılan sayfa. On yolun hepsi bu parçaları kullanır.
const SESLER = {}; let sesAcik = true, sessiz = 0;
const AZ = matchMedia('(prefers-reduced-motion:reduce)').matches;
function cal(ad, g = .5) { if (!sesAcik || sessiz) return; const a = SESLER[ad] ??= new Audio(`../kaynak/ses/${ad}.wav`); a.volume = g; a.currentTime = 0; a.play().catch(() => {}); }
const el = (sinif, ic = '', ad = 'div') => { const e = document.createElement(ad); e.className = sinif; e.innerHTML = ic; return e; };
const bekle = ms => new Promise(r => setTimeout(r, AZ ? 0 : ms));

class Telefon {
  constructor(yuva, yol) { this.el = el('tel1'); yuva.append(this.el); this.yol = yol; this.sifirla(); }
  sifirla() {
    this.tur = (this.tur || 0) + 1; this.el.className = 'tel1'; this.el.innerHTML = ''; this.yigin = []; this.acik = null; this.mesgul = false; this.doner = 0; this.o = null;
    this.sahne = el('sahne'); this.kav = el('kav', '', 'button'); this.kav.setAttribute('aria-label', 'Kelime kavanozu');
    this.ust = el('ust'); this.tv = el('kat', '', 'canvas'); this.tv.width = 786; this.tv.height = 1704; this.geri = el('geri', 'Geri', 'button'); this.geri.hidden = true;
    this.el.append(this.sahne, this.kav, this.ust, this.tv, this.geri);
    this.kavCiz(); this.kavYer(26, 112, 1, 0);
    this.kav.onclick = () => this.yigin.length ? this.yol.kav?.(this) : this.basla();
    this.geri.onclick = e => { e.stopPropagation(); this.don(); };
    this.ust.onclick = e => { if (e.target === this.ust && this.acik) this.don(); };
  }
  basla() { cal('jarOpen'); this.gir(() => { cal('jarClose'); this.sifirla(); }); this.yol.ac(this); }
  gir(f) { this.yigin.push(f); this.geri.hidden = false; }
  don() { if (this.mesgul) return; const f = this.yigin.pop(); if (!this.yigin.length) this.geri.hidden = true; f?.(); }
  // Tur değiştiyse (başa dönüldüyse) eski zamanlayıcılar hiçbir şey yapmaz.
  sonra(ms, f) { const t = this.tur; setTimeout(() => t === this.tur && f(), AZ ? 0 : ms); }
  kavCiz(o = {}) { const n = hepsi().length; this.kav.innerHTML = kavanoz(o.n ?? n, { satir: `${n} sayfa`, ...o }); }
  kavYer(x, y, k, ms = 750) { this.kav.style.transition = `transform ${AZ ? 0 : ms}ms cubic-bezier(.3,.9,.25,1), opacity .4s`; this.kav.style.transform = `translate(${x}px,${y}px) scale(${k})`; this.agiz = { x: x + 170 * k, y: y + 60 * k }; }
  yer(e) { const a = this.el.getBoundingClientRect(), b = e.getBoundingClientRect(), o = a.width / 393; return { x: (b.left + b.width / 2 - a.left) / o, y: (b.top + b.height / 2 - a.top) / o, w: b.width / o }; }
  // Uçak düğmesi; (x, y) merkezine konur.
  ucak(s, x, y, w, kap = this.sahne, a = 0) { const b = el('uc', ucak(w, s.renk, { g: .92, on: .14, cizgi: Math.min(3, 130 / w) }), 'button'); b.setAttribute('aria-label', `${s.g} ${AYLAR[s.m]} sayfası`); b.style.cssText = `left:${x - w / 2}px;top:${y - w * .3775}px;width:${w}px;height:${w * .755}px;rotate:${a}deg`; b.onclick = e => { e.stopPropagation(); this.sayfaAc(s, b); }; kap.append(b); return b; }
  // Uçak kavanozun ağzından çıkıp yerine süzülür.
  uc(b, ms = 900, gec = 0) {
    if (AZ) return; const x = parseFloat(b.style.left) + b.offsetWidth / 2, y = parseFloat(b.style.top) + b.offsetHeight / 2, dx = this.agiz.x - x, dy = this.agiz.y - y;
    b.animate([{ transform: `translate(${dx}px,${dy}px) scale(.3) rotate(50deg)`, opacity: 0, easing: 'cubic-bezier(.2,.7,.4,1)' }, { opacity: 1, offset: .12 }, { transform: `translate(${dx * .35}px,${dy * .2 - 46}px) scale(1.12) rotate(-14deg)`, offset: .6, easing: 'cubic-bezier(.35,0,.3,1)' }, { transform: 'none', opacity: 1 }], { duration: ms, delay: gec, fill: 'backwards' });
  }
  oynat(q0, q1, ms, ciz, bit) { const t = this.tur, b = performance.now(); if (AZ) { ciz(q1); return bit(); } const f = n => { if (t !== this.tur) return; const k = kis((n - b) / ms); ciz(ara(q0, q1, k)); k < 1 ? requestAnimationFrame(f) : bit(); }; requestAnimationFrame(f); }
  kagitCiz(s, y, h, q) { const x = this.tv.getContext('2d'), k = 1 - q, yl = yum(k * 1.15); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 786, 1704); katCiz(x, q, sayfaResmi(s), s.renk, ara(y.x, h.x, yl), ara(y.y, h.y, yl) - Math.sin(yl * Math.PI) * 40, ara(y.w / KAT.w, h.o, yl)); }
  // Uçak kat kat açılır, sayfa olur. Geri: aynı katlardan yeniden uçak olup yerine döner.
  sayfaAc(s, kaynak, h = {}, bitince) {
    if (this.mesgul || this.acik) return; h = { x: 196.5, y: 410, o: 1.04, ...h }; const y = kaynak instanceof Element ? this.yer(kaynak) : kaynak; this.mesgul = true; cal('fold');
    if (kaynak instanceof Element) kaynak.style.visibility = 'hidden'; this.el.classList.add('okuyor');
    this.oynat(1, 0, 1000, q => this.kagitCiz(s, y, h, q), () => {
      const k = sayfaDom(s); k.style.cssText = `left:${h.x - W / 2}px;top:${h.y - H / 2}px;transform:scale(${h.o})`; this.ust.append(k); this.tv.getContext('2d').clearRect(0, 0, 786, 1704); this.acik = k; this.mesgul = false; bitince?.();
    });
    this.gir(() => this.sayfaKapat(s, y, h, kaynak));
  }
  sayfaKapat(s, y, h, kaynak, bitince) {
    this.mesgul = true; this.kagitCiz(s, y, h, 0); this.acik?.remove(); this.acik = null; cal('fold'); this.el.classList.remove('okuyor');
    this.oynat(0, 1, 750, q => this.kagitCiz(s, y, h, q), () => { this.tv.getContext('2d').clearRect(0, 0, 786, 1704); if (kaynak instanceof Element) kaynak.style.visibility = ''; this.mesgul = false; bitince?.(); });
  }
}

// Sayfa: söze dokununca öteki sözler çekilir, cümlesi aynı kâğıda yazılır. İkinci pencere yok.
function sayfaDom(s) {
  const k = el('kag'), r = sayfaResmi(s), c = el('', '', 'canvas'); c.width = r.width; c.height = r.height; c.getContext('2d').drawImage(r, 0, 0); k.append(c);
  s.soz.forEach((w, i) => {
    const b = el('satir', '', 'button'); b.style.top = `${113 + i * 74}px`; b.setAttribute('aria-label', w[0]); k.append(b);
    b.onclick = e => {
      e.stopPropagation(); cal('page-1', .4); const t = el('tek', `<div class="basi" style="--y:${i * 74}px"><b style="--r:${s.renk}">${w[0]}</b><i>${w[1]}</i></div><p class="ok1">${w[2]}</p><p class="en">${w[3]}</p><p class="tr">${w[4]}</p>`, 'button');
      t.onclick = e => { e.stopPropagation(); t.classList.add('git'); setTimeout(() => t.remove(), 260); }; k.append(t);
    };
  });
  return k;
}
// Satır içi söz: dokununca altı aralanır (takvim, uzun kâğıt, tek büyük sayfa).
function soz(w, r) { const d = el('soz', `<button><b style="--r:${r}">${w[0]}</b><i>${w[1]}</i></button><div class="arala"><div><p class="en">${w[3]}</p><p class="tr">${w[4]}</p></div></div>`); d.firstChild.onclick = e => { e.stopPropagation(); const a = d.classList.contains('acik'); d.parentNode.querySelectorAll('.soz.acik').forEach(x => x.classList.remove('acik')); d.classList.toggle('acik', !a); cal('page-1', .4); }; return d; }
const ayBasi = (a, f) => { const d = el('aybas', `<button aria-label="Önceki ay" ${a.once ? '' : 'disabled'}>‹</button><h3>${AYLAR[a.m]}</h3><button aria-label="Sonraki ay" ${a.sonra ? '' : 'disabled'}>›</button><p>${a.gun} gün · ${a.sayfa} sayfa · ${a.sayfa * 5} kelime</p>`); const [g, i] = d.querySelectorAll('button'); g.onclick = () => f(a.m - 1); i.onclick = () => f(a.m + 1); return d; };

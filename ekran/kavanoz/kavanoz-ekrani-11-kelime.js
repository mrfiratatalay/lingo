// Dokuzuncu adım: kâğıdın yeri ve sayfadaki kelimeye dokununca olan. 10-etiket.js üstüne kurulur; oradaki üç karar kesinleşti.
Object.assign(sec10, { e: 'baski', s: 'art', b: 'buyuk' });
const sec11 = { w: 'arala', k: 'orta' };
const masa11 = {
  ...masa10,
  // Kâğıt ortadayken takvim ona yer açar: sütunlar 2 birim daralır, 9 birim sağa başlar.
  ay(T, m) {
    masa10.ay.call(this, T, m); if (sec11.k !== 'orta') return; const f = c => 62 + (c - 53) * 46 / 48;
    T.d9.ay.querySelectorAll('.gn').forEach(e => { e.style.left = `${f(parseFloat(e.style.left) + 16) - 16}px`; }); T.d9.ay.querySelectorAll('.hg').forEach(e => { e.style.left = `${f(parseFloat(e.style.left) + 24) - 24}px`; });
    T.d9.u.forEach(u => { u.x = f(u.x); u.b.style.left = `${u.x - 22}px`; });
  },
};
const SERIT = 58, UST11 = 114, ACIK11 = 114; // şerit boyu, ilk şeridin yeri, açılan kısmın boyu
const dilim = (r, y, h) => { const c = el('', '', 'canvas'); c.width = r.width; c.height = h * 2.5; c.getContext('2d').drawImage(r, 0, y * 2.5, r.width, h * 2.5, 0, 0, r.width, h * 2.5); return c; };
const eskiSayfa = sayfaDom;
sayfaDom = function (s) { return { arala: sayfaArala, ayni: sayfaAyni, cevir: sayfaCevir }[sec11.w](s); };
function sayfaAyni(s) { const k = eskiSayfa(s); k.kapa = () => { const t = k.querySelector('.tek'); t?.click(); return t ? 270 : 0; }; return k; }
// Satır aralanır: ötekilerin Türkçesi çekilir, yer açılır, beş kelime de sayfada kalır.
function sayfaArala(s) {
  const k = el('kag arala11'), r = sayfaResmi(s), z = tuval(W, H - 108), ser = []; let acik = -1; kagitZemin(z[1], W, H - 108); z[0].className = 'alt11'; k.append(dilim(r, 0, H), z[0]);
  const diz = () => ser.forEach((b, i) => { b.style.transform = `translateY(${acik < 0 ? UST11 + i * 74 : 108 + i * 50 + (i > acik ? ACIK11 : 0)}px)`; b.classList.toggle('acik', i === acik); b.classList.toggle('geri11', acik >= 0 && i !== acik); });
  s.soz.forEach((w, i) => { const b = el('ser', `<i>${w[2]}</i><div><p class="en">${w[3]}</p><p class="tr">${w[4]}</p></div>`, 'button'); b.setAttribute('aria-label', w[0]); b.prepend(dilim(r, UST11 + i * 74, SERIT)); b.onclick = e => { e.stopPropagation(); cal('page-1', .4); acik = acik === i ? -1 : i; diz(); }; ser.push(b); k.append(b); });
  diz(); k.kapa = () => { if (acik < 0) return 0; acik = -1; diz(); return 380; }; return k;
}
// Kâğıt ters çevrilir: arkası uçağın renginde, yalnız o kelime.
function sayfaCevir(s) {
  const k = el('kag cevir11'), ic = el('ic11'), ar = el('arka11'); ar.style.background = acikRenk(s.renk, .72); ic.append(dilim(sayfaResmi(s), 0, H), ar); k.append(ic);
  s.soz.forEach((w, i) => { const b = el('satir', '', 'button'); b.style.top = `${113 + i * 74}px`; b.setAttribute('aria-label', w[0]); ic.append(b); b.onclick = e => { e.stopPropagation(); cal('page-1', .4); ar.innerHTML = `<b>${w[0]}</b><small>${w[2]}</small><i>${w[1]}</i><p class="en">${w[3]}</p><p class="tr">${w[4]}</p>`; k.classList.add('don11'); }; });
  k.onclick = () => { if (k.classList.contains('don11')) { cal('page-1', .4); k.classList.remove('don11'); } }; k.kapa = () => { const a = k.classList.contains('don11'); k.classList.remove('don11'); return a ? 560 : 0; }; return k;
}
// Kelime açıkken geri dönülürse önce kelime toplanır, sonra sayfa katlanır.
const don11 = Telefon.prototype.don; Telefon.prototype.don = function () { if (this.mesgul) return; const ms = this.acik?.kapa?.() || 0; if (!ms) return don11.call(this); this.mesgul = true; this.sonra(ms, () => { this.mesgul = false; don11.call(this); }); };
const sifirla11 = Telefon.prototype.sifirla; Telefon.prototype.sifirla = function () { sifirla11.call(this); yer11(this); };
function yer11(T) { ['orta', 'ust', 'alt'].forEach(k => T.el.classList.toggle(`k-${k}`, k === sec11.k)); }

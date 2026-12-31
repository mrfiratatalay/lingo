// Pencerenin saati: aynı tepeler, dört ışık. Liste kararlarının yardımcıları da burada.
Object.assign(ayar8, { saat: 'gun', sira: 'cok', satir: 'sayi', bulunmaz: 'yakin' });
const SAAT12 = {
  sabah: { ad: 'Sabah', saat: '09:41', gok: GOK10, isik: [92, 214, '#FFF3CF', 260], bulut: 1, kat: KAT10.map(k => [k[3], k[4]]) },
  ogle: { ad: 'Öğleden sonra', saat: '14:20', gok: ['#93C7DC', '#C9E5E8', '#F3F3DD'], isik: [300, 60, '#FFFCE8', 240], bulut: 1, kat: [['#B4D3D8', '#DCEAE2'], ['#9DC6BE', '#D6E8D4'], ['#88B8A2', '#CBE0BC'], ['#77AA82', '#C1D9A6'], ['#66996A', '#AECB8C'], ['#598B5B', '#90B577']] },
  aksam: { ad: 'Akşam', saat: '19:05', gok: ['#A9AFCB', '#EBC0B0', '#FFDDAA'], isik: [286, 372, '#FFE9B8', 230], bulut: .8, bulutRenk: 'sepia(.6) saturate(1.7) hue-rotate(-28deg)', kat: [['#D3B2B4', '#F3D3BC'], ['#B9A2AB', '#EBCDB6'], ['#9C989C', '#DCC5A9'], ['#82917F', '#CDBD94'], ['#6D866C', '#B4AF80'], ['#5D775D', '#949B6D']] },
  gece: { ad: 'Gece', saat: '22:30', koyu: 1, gok: ['#1D2B49', '#33496A', '#5C6F87'], isik: [322, 158, '#F6EFD6', 150], bulut: .16, ay: 1, kat: [['#455B77', '#566C82'], ['#3B5169', '#4C6377'], ['#32485B', '#445B69'], ['#2A3F4C', '#3B525A'], ['#22363F', '#314850'], ['#1A2C33', '#263C40']] },
};
let saat12 = 'sabah';
function gokCiz12(x, P) {
  const g = x.createLinearGradient(0, 40, 0, 500); P.gok.forEach((c, i) => g.addColorStop(i / 2, c)); x.fillStyle = g; x.fillRect(0, 0, 393, 800); const [a, b, c, R] = P.isik, n = x.createRadialGradient(a, b, 4, a, b, R); n.addColorStop(0, c); n.addColorStop(.12, c + (P.koyu ? '70' : 'D8')); n.addColorStop(.45, c + (P.koyu ? '20' : '50')); n.addColorStop(1, c + '00'); x.fillStyle = n; x.fillRect(0, 0, 393, 800);
  if (P.ay) { const r = tohum(77); for (let i = 0; i < 110; i++) { x.globalAlpha = .25 + r() * .65; x.fillStyle = '#FFF7DF'; x.beginPath(); x.arc(r() * 393, 60 + r() * 320, .5 + r() ** 4 * 1.5, 0, 7); x.fill(); } x.globalAlpha = 1; x.fillStyle = '#FBF3DA'; x.beginPath(); x.arc(a, b, 21, 0, 7); x.fill(); x.fillStyle = '#E4D9BC'; for (const [p, q, s] of [[-7, -5, 4], [6, 3, 5], [-3, 9, 3]]) { x.beginPath(); x.arc(a + p, b + q, s, 0, 7); x.fill(); } }
  KAT10.forEach((k, i) => sirt10(x, k[0], k[1], k[2], ...P.kat[i], k[5]));
  if (P.ay) { const r = tohum(12); for (let i = 0; i < 16; i++) { const p = 30 + r() * 330, q = 548 + r() * 90, l = x.createRadialGradient(p, q, 0, p, q, 7); l.addColorStop(0, '#FFE2A0'); l.addColorStop(.25, '#FFCF7AC0'); l.addColorStop(1, '#FFCF7A00'); x.fillStyle = l; x.fillRect(p - 8, q - 8, 16, 16); } }
}
pencereYap9 = function (A = ayar8, o = 2, hangi = saat12) {
  const P = SAAT12[hangi], n = el('<div class="pn9" style="--yak:0"><div class="cam9"></div><div class="cer9"></div></div>'), c = n.firstChild, ciz = x => gokCiz12(x, P), net = tuval9(393, 800, o * .75, ciz, 'net9'), bl = tuval9(393, 800, o * .75, bulutlar10, 'bul10');
  net.style.filter = `blur(${P.koyu ? .6 : 1}px)`; bl.style.opacity = .92 * P.bulut; if (P.bulutRenk) bl.style.filter = P.bulutRenk;
  c.append(net, bl, tuval9(393, 800, .4, ciz, 'pus9'), tuval9(393, 800, o, x => { bugu10(x, true); if (hangi === 'sabah' || hangi === 'ogle') return; x.globalCompositeOperation = 'source-atop'; x.fillStyle = P.koyu ? '#22374ADC' : '#FFEBD34A'; x.fillRect(0, 0, 393, 800); }, 'bug10')); n.lastChild.append(tuval9(393, 800, o, cam10, 'cev9')); return n;
};
/** Ekranı yeniden kurmadan saati değiştirir: yeni gökyüzü eskisinin üstünde yavaşça belirir. */
function saatKoy12(e, s, sure = 1400) {
  if (saat12 !== s) { saat12 = s; const eski = [...e.querySelectorAll(':scope > .pn9')], y = pencereYap9(); eski.at(-1).after(y); y.animate([{ opacity: 0 }, { opacity: 1 }], { duration: sakin() ? 1 : sure }).onfinish = () => eski.forEach(a => a.remove()); }
  e.classList.toggle('koyu9', !!SAAT12[s].koyu); e.classList.toggle('aks9', s === 'aksam'); e.querySelector('.durum span').textContent = SAAT12[s].saat; document.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s));
}
/** İki yazım arasındaki fark; yan yana iki harfin yer değiştirmesi tek hata sayılır. */
function fark12(a, b) { const D = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) D[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) D[i][j] = Math.min(D[i][j], D[i - 2][j - 2] + 1); } return D[a.length][b.length]; }
function yakin12(q) { if (ayar8.bulunmaz !== 'yakin' || q.length < 3) return []; return SOZLER.map(k => [k, Math.min(fark12(q, k.kucuk), fark12(q, k.kucuk.slice(0, q.length)) + .5) + (k.kucuk[0] === q[0] ? 0 : .6)]).filter(a => a[1] <= Math.max(1.5, q.length * .3)).sort((a, b) => a[1] - b[1] || b[0].sinav.length - a[0].sinav.length).slice(0, 3).map(a => a[0]); }
const ara12 = q => { const l = bul(q); return l.length ? [...l].sort((a, b) => b.yer - a.yer) : yakin12(q); };
const sirala12 = l => ayar8.sira === 'cok' ? [...l].sort((a, b) => b.yer - a.yer || b.sinav.length - a.sinav.length) : l;
const TUR12 = { conjunction: 'bağlaç', phrase: 'kalıp', quantifier: 'nicelik', verb: 'fiil', adjective: 'sıfat', noun: 'isim', phrasalVerb: 'fiil öbeği', adverb: 'zarf', expression: 'kalıp', dialogue: 'kalıp' };

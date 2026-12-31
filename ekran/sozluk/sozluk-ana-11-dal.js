// Dallar açıldı: hiçbir yaprak kelimeye değmez. İlk gün ve dokuzdan fazlası da burada.
Object.assign(ayar8, { dal: 'ust', ilk: 'tomurcuk', cok: 'cicek' });
const DAL11 = {
  ust: { ad: 'Adı üstte', not: 'Dal alttan yükselir, ad çiçeğin üstünde', ky: 40, orta: 31, uc: 15, son: 3, yon: Math.PI / 2 + .3 },
  yana: { ad: 'Yana uzanan', not: 'Dal düz çıkar, ad altta', ky: 16, orta: 3, uc: 1, son: 0, yon: Math.PI / 2 + .05 },
  sarkik: { ad: 'Sarkan', not: 'Çiçek yukarıdan iner, ad altta', ky: -14, orta: -31, uc: -27, son: -12, yon: .35 },
};
/** O karedeki kelime kutuları: [sol, üst, sağ, alt]. */
let KUTU11 = [];
const uzak11 = (x, y) => KUTU11.reduce((m, [a, b, c, d]) => Math.min(m, Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d))), 99);
/** Yaprak bir kelimeye yaklaştıkça küçülür; sallanırken de titremez. */
const yapEski11 = yap10; yap10 = function (x, px, py, boy, a, i, en = 1) {
  if (KUTU11.length) { const d = Math.min(...[.35, .7, 1.12].map(q => uzak11(px + Math.sin(a) * boy * q, py - Math.cos(a) * boy * q))); boy *= sik((d - 3) / 9); if (boy < 7) return; }
  yapEski11(x, px, py, boy, a, i, en);
};
/** Adsız küçük çiçek: dokuzdan önce kaydedilmiş bir kelime. */
function minik11(x, X, Y, r, i) {
  x.save(); x.translate(X, Y); x.rotate(i * 1.3); x.lineWidth = 1.4; x.strokeStyle = MUR; const c = ['#F3BE9B', '#E99A93', '#F6D3B4', '#D96C7C'][i % 4];
  for (let j = 0; j < 5; j++) { x.save(); x.rotate(j * Math.PI * .4); x.beginPath(); x.ellipse(0, -r * .62, r * .42, r * .5, 0, 0, 7); x.fillStyle = c; x.fill(); x.stroke(); x.restore(); }
  x.beginPath(); x.arc(0, 0, r * .3, 0, 7); x.fillStyle = '#FFFBF0'; x.fill(); x.stroke(); x.restore();
}
/** Dokuzdan fazlası: ana dalda ve saksının ağzında açan küçük çiçekler ya da sıklaşan yapraklar. */
function fazla11(x, Y, geo, n, u) {
  if (n <= 0 || u < .05 || ayar8.cok === 'yok') return; const cicek = ayar8.cok === 'cicek', L = Y.at(-1).s; let k = 0;
  for (let s = 40, i = 0; s < L - 44 && k < n; s += 22 + 20 * tit10(i, 5), i++) { const p = Y.find(p => p.s >= s), yon = tit10(i, 9) > .5 ? 1 : -1, a = p.a + yon * (.75 + .6 * tit10(i, 6)), b = 20 + 17 * tit10(i, 7), X = p.x + Math.sin(a) * b, Z = p.y - Math.cos(a) * b, f = sik((uzak11(X, Z) - 9) / 6) * u; if (f < .3) continue; k++;
    if (!cicek) { yap10(x, p.x, p.y, 27 * u, a, i); continue; } x.lineCap = 'round'; for (const [c, w] of [[MUR, 3.4], ['#6E9A5E', 1.4]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(p.x, p.y); x.quadraticCurveTo(mix(p.x, X, .6), p.y, X, Z); x.stroke(); } minik11(x, X, Z, (8 + 4 * tit10(i, 8)) * f, i); }
  for (let j = 0; j < 9 && k < n; j++, k++) { const q = (j - 4) / 4, X = geo.cx + q * geo.w * .33, Z = geo.S - 3 - (j % 2) * 10 + q * q * 3; if (Math.abs(q) < .2) continue; cicek ? minik11(x, X, Z, 9.5 * u, j) : yap10(x, X, Z + 4, 26 * u, q * 1.2, j); }
}
/** Hiç kelime yokken dalın ucu. */
function ilk11(x, p, u, t) {
  if (ayar8.ilk === 'filiz') { for (const q of [-1, 1]) yap8(x, p.x, p.y + 2, 34 * u, q * .62, 1); return; }
  if (ayar8.ilk === 'tomurcuk') { x.save(); x.translate(p.x, p.y); const b = 1.75 * u * (1 + Math.sin(t / 900) * .025); x.scale(b, b); tomur10(x, 0, 0, .5, Math.PI); x.restore(); return; }
  x.save(); x.translate(p.x, p.y - 26); x.globalAlpha = u; x.setLineDash([4, 4]); x.lineWidth = 1.8; x.strokeStyle = '#7A2340'; x.fillStyle = '#FFFBF0A0'; for (let j = 0; j < 8; j++) { x.save(); x.rotate(j * Math.PI / 4); x.beginPath(); x.ellipse(0, -19, 8, 12, 0, 0, 7); x.fill(); x.stroke(); x.restore(); } x.setLineDash([]); x.beginPath(); x.arc(0, 0, 8, 0, 7); x.fillStyle = '#FFFBF0'; x.fill(); x.stroke(); x.restore();
}
/** Ad yerine sığmıyorsa yazı küçülür; genişliği yaprakların kaçması için saklanır. */
function olcAd11(a, yer) { const b = a.n.querySelector('b'); b.style.fontSize = ''; let w = b.scrollWidth, r = document.createRange(); r.selectNodeContents(b); const z = a.n.offsetWidth ? a.n.getBoundingClientRect().width / a.n.offsetWidth : 1; w = r.getBoundingClientRect().width / z; if (w > yer) { const f = Math.max(12, 18 * yer / w); b.style.fontSize = f + 'px'; w *= f / 18; } a.w = w; }

// Dal, çanak yapraklar, tomurcuk ve pencerenin önündeki hayat.
Object.assign(ayar8, { pencere: 'tam', manzara: 'tepe', saat: 'sabah', zemin: 'mermer', yaprak: 'zeytin', yazma: 'cam', gecis: 'cek', boy: 9, boya: 'puslu', desen: 'gul', bicim: 'tombul', yazi: 'sade', harfler: 'soluk', bugu: 'damla', canli: 'meltem' });
const tit10 = (i, s) => karma9(i * 7 + 3, s * 13 + 31);
/** Yaprağı kısa bir sapla dala bağlar; her birinin boyu, açısı ve dönüklüğü biraz farklı. */
function yap10(x, px, py, boy, a, i, en = 1) {
  if (boy <= 2) return; const o = boy * YAP8[ayar8.yaprak].en / 116, s = boy * .16; x.save(); x.translate(px, py); x.rotate(a); x.lineCap = 'round'; for (const [c, w] of [[MUR, 3], ['#6E9A5E', 1.3]]) { x.strokeStyle = c; x.lineWidth = w * Math.min(1, boy / 20); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -s - 1); x.stroke(); }
  x.translate(0, -s); x.scale(en, 1); x.drawImage(yapDamga9(ayar8.yaprak, i % 3, boy < 18), -75 * o, -136 * o, 150 * o, 150 * o); x.restore();
}
sap8 = function (x, Y, t, { k0 = 3, k1 = 1.6, ara: aralik = 26, boy = 20, bas: b0 = 14, son = 0, faz = 0, boyu } = {}) {
  if (t <= 0 || Y.length < 2) return; const L = Y.at(-1).s, uc = L * t, N = [], kal = s => mix(k0, k1, s / L) * (t < 1 ? .55 + .45 * sik((uc - s) / 50) : 1); let s = b0, i = faz;
  for (const p of Y) if (p.s >= s && p.s < L - son) { if (p.s > uc) break; const yon = i % 2 ? 1 : -1, u = sik((uc - p.s) / 40 + (t >= 1 ? 1 : 0)), b = (boyu ? boyu(p, yon) : boy * (1 - .25 * p.s / L)) * (.84 + .34 * tit10(i, 1)); yap10(x, p.x, p.y, b * yay(u, 1.2), p.a + yon * (YAP8[ayar8.yaprak].ac + (tit10(i, 2) - .5) * .5), i, .78 + .24 * tit10(i, 3)); if (b > 8) N.push(p); s += aralik * (.86 + .3 * tit10(i, 4)); i++; }
  x.lineCap = 'round'; const Z = Y.filter(p => p.s <= uc), ciz = (renk, w, dx) => { x.strokeStyle = renk; for (let j = 1; j < Z.length; j++) { const k = kal(Z[j].s), n = Z[j].a, m = Z[j - 1].a; x.lineWidth = w(k); x.beginPath(); x.moveTo(Z[j - 1].x + Math.cos(m) * dx * k, Z[j - 1].y + Math.sin(m) * dx * k); x.lineTo(Z[j].x + Math.cos(n) * dx * k, Z[j].y + Math.sin(n) * dx * k); x.stroke(); } };
  const boğum = (renk, ek) => { x.fillStyle = renk; for (const p of N) { x.beginPath(); x.arc(p.x, p.y, kal(p.s) * .62 + ek, 0, 7); x.fill(); } };
  ciz(MUR, k => k + 2.3, 0); boğum(MUR, 1.2); ciz('#5D8A52', k => k, 0); boğum('#5D8A52', 0); if (k0 > 2.2) ciz('#A9CC86', k => k * .36, -.2);
};
/** Broşu arkadan tutan çanak yapraklar. yon: sapın geldiği taraf. */
function canak10(x, X, Y, b, yon, u) { if (u < .05) return; [-1.15, -.42, .42, 1.15].forEach((a, i) => yap10(x, X + Math.sin(yon) * b * .1, Y - Math.cos(yon) * b * .1, b * .52 * u, yon + a, i, .8)); }
/** Açılmadan önceki tomurcuk. */
function tomur10(x, X, Y, u, yon) { const b = Math.sin(sik((u - .22) / .56) * Math.PI) * 17; if (b < 1) return; x.save(); x.translate(X, Y); x.rotate(yon + Math.PI); x.lineWidth = 1.7; x.strokeStyle = MUR; x.lineJoin = 'round'; for (const [q, c] of [[-.32, '#E99A93'], [.32, '#F3BE9B'], [0, '#D96C7C']]) { x.save(); x.rotate(q); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-b * .6, -b * .5, -b * .34, -b * 1.15, 0, -b * 1.35); x.bezierCurveTo(b * .34, -b * 1.15, b * .6, -b * .5, 0, 0); x.fillStyle = c; x.fill(); x.stroke(); x.restore(); } x.restore(); for (const a of [-.6, .6]) yap10(x, X, Y, b * .85, yon + Math.PI + a, 1); }
const esinti10 = t => ayar8.canli === 'sakin' || sakin() ? 0 : Math.max(0, Math.sin(t / 2600)) ** 3;
const KELEBEK10 = `<svg viewBox="-24 -20 48 40" width="44" height="37" fill="none" stroke="${MUR}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${[-1, 1].map(q => `<g transform="scale(${q} 1)"><g class="kn10"><path d="M1-2C6-17 21-19 20-8C19-1 9 2 1 1Z" fill="#EBB750"/><path d="M1 1C9 1 17 5 14 11C11 16 3 11 1 3Z" fill="#D96C7C"/><path d="M6-5Q12-13 16-10M5 4Q9 6 10 9" stroke-width="1.100" opacity=".7"/></g></g>`).join('')}<path d="M0-6V8" stroke-width="3.400"/><path d="M0-6Q-2-12-6-13M0-6Q2-12 6-13" stroke-width="1.200"/></svg>`;
/** Meltem: arada bir yaprak uçar. Kelebek: gelir, bir kelimenin broşuna konar, gider. */
function canli10(e) {
  if (ayar8.canli === 'sakin' || sakin()) return; const evde = () => parseFloat(e.style.getPropertyValue('--v')) > .9 && !e.classList.contains('kv8') && !e.querySelector('.kelimeEk');
  if (ayar8.canli === 'meltem') { const uc = () => { if (!e.isConnected) return; if (evde()) { const c = tuval9(24, 24, 3, x => yap10(x, 12, 22, 19, 0, 0), 'uc10'), y = 150 + Math.random() * 190; e.append(c); c.animate([0, .25, .5, .75, 1].map((q, i) => ({ transform: `translate(${-30 + q * 460}px,${y + q * 190 + Math.sin(q * 9) * 32}px) rotate(${q * 520}deg) scaleX(${i % 2 ? .4 : 1})` })), { duration: 5200, easing: 'linear' }).onfinish = () => c.remove(); } setTimeout(uc, 11000 + Math.random() * 5000); }; setTimeout(uc, 3500); return; }
  const k = el(`<i class="kel10">${KELEBEK10}</i>`); e.append(k); let hal = 'yok', bas = 0, hedef = null, x0 = -40, y0 = 330; const yer = n => { const m = new DOMMatrix(getComputedStyle(n).transform), i = n.querySelector('i'); return [m.e + 60, m.f + i.offsetTop + i.offsetHeight / 2 - 9]; };
  const kare = t => { if (!e.isConnected) return; requestAnimationFrame(kare); bas ||= t; const s = (t - bas) / 1000, ok = evde() && (!hedef || hedef.isConnected); k.style.opacity = ok || hal === 'git' ? 1 : 0; if (!ok && hal !== 'git') { hal = 'yok'; bas = t; hedef = null; k.style.transform = 'translate(-80px,0)'; return; }
    if (hal === 'yok') { k.style.transform = 'translate(-80px,0)'; if (s > 1.4) { const l = [...e.querySelectorAll('.k8k.ac8')]; if (l.length) { hedef = l[Math.random() * l.length | 0]; hal = 'gel'; bas = t; x0 = Math.random() < .5 ? -40 : 430; y0 = 180 + Math.random() * 200; } } return; }
    const [hx, hy] = hedef ? yer(hedef) : [0, 0]; if (hal === 'gel') { const q = yum(0, 1, s / 3.2); k.style.transform = `translate(${mix(x0, hx, q) - 22}px,${mix(y0, hy, q) - 18 - Math.sin(q * 11) * 24 * (1 - q)}px) rotate(${Math.sin(s * 3) * 14 * (1 - q)}deg)`; if (s > 3.2) { hal = 'kon'; bas = t; k.classList.add('kon10'); } }
    else if (hal === 'kon') { k.style.transform = `translate(${hx - 22}px,${hy - 18}px) rotate(-9deg)`; if (s > 6) { hal = 'git'; bas = t; x0 = hx; y0 = hy; k.classList.remove('kon10'); } }
    else { const q = yum(0, 1, s / 3); k.style.transform = `translate(${mix(x0, 440, q) - 22}px,${mix(y0, 90, q) - 18 - Math.sin(q * 9) * 22 * q}px) rotate(${Math.sin(s * 3) * 14}deg)`; if (s > 3) { hal = 'yok'; bas = t + 3000; hedef = null; } } };
  requestAnimationFrame(kare);
}

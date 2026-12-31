// Saksılar ve yapraklar. Hepsi uygulamanın çizgisiyle: kalın mürekkep kontur, sert gölge.
const ayar7 = { saksi: 'toprak', yaprak: 'zeytin', duvar: 0, kart: 'ust', zaman: 1 };
const YOL7 = {
  zeytin: { d: 'M0 0C-36-24-34-72 0-100C34-72 36-24 0 0Z', yari: 'M0 0C36-24 34-72 0-100Z', kontur: 1, en: 1 },
  kalp: { d: 'M0-12C-12 8-54 2-49-38C-45-68-12-80 0-100C12-80 45-68 49-38C54 2 12 8 0-12Z', yari: 'M0-12C12 8 54 2 49-38C45-68 12-80 0-100Z', kontur: 1, en: .88 },
  ince: { d: 'M0 0C-20-28-19-66 5-100C19-66 20-28 0 0Z', yari: 'M0 0C20-28 19-66 5-100C2-60 2-30 0 0Z', kontur: 0, en: 1.05 },
};
for (const y of Object.values(YOL7)) { y.p = new Path2D(y.d); y.q = new Path2D(y.yari); y.m = new Path2D('M0-6V-74'); }
yap5 = function (x, px, py, boy, a) {
  if (boy <= 1) return; const r = R5(), y = YOL7[ayar7.yaprak], o = boy * y.en / 100; x.save(); x.translate(px, py); x.rotate(a); x.scale(o, o); x.lineJoin = x.lineCap = 'round';
  x.fillStyle = r.y1; x.fill(y.p); x.fillStyle = r.y2; x.fill(y.q); if (y.kontur) { x.strokeStyle = MUR; x.lineWidth = Math.min(1.7, boy / 9) / o; x.stroke(y.p); if (boy > 17) { x.globalAlpha = .45; x.lineWidth = 1 / o; x.stroke(y.m); } } x.restore();
};
/** Dal: yapraklar arkada, sap önde. Konturlu yapraklarda sap da konturlu. */
dal5 = function (x, Y, t, { kalin = 1.9, ara: aralik = 26, boy = 20, bas: basla = 16, ac = .95, son = 0, faz = 0 } = {}) {
  if (t <= 0) return; const L = Y.at(-1).s, ucu = L * t, kon = YOL7[ayar7.yaprak].kontur; let s = basla, i = faz;
  for (const p of Y) if (p.s >= s && p.s < L - son) { if (p.s > ucu) break; const u = Math.min(1, (ucu - p.s) / 46 + (t >= 1 ? 1 : 0)); yap5(x, p.x, p.y, boy * yay(u, 1.2) * (1 - .25 * p.s / L), p.a + (i % 2 ? 1 : -1) * ac); s += aralik; i++; }
  x.lineCap = x.lineJoin = 'round'; for (const [renk, ek] of kon ? [[MUR, 2.2], [R5().sap, 0]] : [[R5().sap, 0]]) { x.strokeStyle = renk; x.lineWidth = kalin + ek; x.beginPath(); for (const p of Y) { if (p.s > ucu) break; p === Y[0] ? x.moveTo(p.x, p.y) : x.lineTo(p.x, p.y); } x.stroke(); }
};
const yaprakSvg = (px, py, boy, a) => { const r = R5(), y = YOL7[ayar7.yaprak], o = boy * y.en / 100; return `<g transform="translate(${px} ${py}) rotate(${a}) scale(${o})"><path d="${y.d}" fill="${r.y1}" stroke="none"/><path d="${y.yari}" fill="${r.y2}" stroke="none"/><path d="${y.d}" ${y.kontur ? `stroke-width="1.7"` : 'stroke="none"'}/></g>`; };

const GOVDE7 = 'M34 66h132l-15 111a9 9 0 0 1-9 7H58a9 9 0 0 1-9-7z', AGIZ7 = 'M26 34h148a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6V40a6 6 0 0 1 6-6z';
const KUP7 = 'M32 38h136c9 0 13 6 12 14-3 58-20 132-42 132H62C40 184 23 110 20 52c-1-8 3-14 12-14z', KUPA7 = 'M38 38h118v128q0 18-18 18H56q-18 0-18-18z', KULP7 = 'M156 70h12q24 0 24 30t-24 30h-12', TEN7 = 'M36 40q0-6 6-6h116q6 0 6 6v138q0 6-6 6H42q-6 0-6-6z';
const SAKSI7 = {
  toprak: { ad: 'Toprak', y: 122, sil: [AGIZ7, GOVDE7], ic: `<path d="${GOVDE7}" fill="#D98A66"/><path d="M150 68h16l-15 109a9 9 0 0 1-9 7h-8z" fill="#C4734F" stroke="none"/><path d="${GOVDE7}"/><path d="${AGIZ7}" fill="#E8A07B"/><path d="M30 43h70" stroke="#F8CDB2" stroke-width="3.500"/>` },
  sir: { ad: 'Akan sır', y: 146, sil: [KUP7], ic: `<path d="${KUP7}" fill="#FFF6E6"/><path d="M32 38h136c9 0 13 6 12 14-1 14-2 26-5 40-4 14-13 12-15 0-2-13-14-12-16 2-2 24-18 24-20 4-2-14-14-14-16 0-2 14-14 14-16 0-2-14-16-14-18 4-3 28-20 26-22 2-2-13-12-12-14-2-4 8-12 4-14-8-2-14-4-28-4-42-1-8 3-14 12-14z" fill="#7A1F3D"/><path d="M32 47h84" stroke="#C56C84" stroke-width="3.500"/><path d="${KUP7}"/><path d="M50 162q50 7 100 0" stroke="#D6A045" stroke-width="3"/>` },
  kupa: { ad: 'Kupa', y: 116, sil: [KUPA7], ic: `<path d="${KULP7}" stroke-width="13"/><path d="${KULP7}" stroke="#F2D3D9" stroke-width="8"/><path d="${KUPA7}" fill="#F2D3D9"/><path d="M140 40h16v126q0 18-18 18h-8q10-6 10-20z" fill="#DDAEB9" stroke="none"/><path d="M38 62h118" stroke="#7A1F3D" stroke-width="4"/><path d="${KUPA7}"/>` },
  teneke: { ad: 'Teneke', y: 112, sil: [TEN7], ic: `<path d="${TEN7}" fill="#EBB750"/><path d="M146 36h12q6 0 6 6v136q0 6-6 6h-12z" fill="#CF9836" stroke="none"/><path d="M36 54h128M36 62h128M36 160h128M36 168h128" stroke-width="1.500" stroke="#9c6d1f"/><path d="M36 76h128v72H36z" fill="#FFFDF7"/><path d="${TEN7}"/>` },
  yuz: { ad: 'Yüzlü', y: 51, dar: 1, sil: [AGIZ7, GOVDE7], ic: `<path d="${GOVDE7}" fill="#F4C3A4"/><path d="M150 68h16l-15 109a9 9 0 0 1-9 7h-8z" fill="#E2A482" stroke="none"/><path d="${GOVDE7}"/><path d="${AGIZ7}" fill="#FBE3CC"/><g class="gz7"><circle cx="78" cy="112" r="13" fill="#fff"/><circle cx="122" cy="112" r="13" fill="#fff"/><g class="bb7" fill="#2A1A1F" stroke="none"><circle cx="78" cy="112" r="7.500"/><circle cx="122" cy="112" r="7.500"/><circle cx="81" cy="109" r="2.500" fill="#fff"/><circle cx="125" cy="109" r="2.500" fill="#fff"/></g></g><g fill="#F0909A" stroke="none"><ellipse cx="60" cy="134" rx="10" ry="6.500"/><ellipse cx="140" cy="134" rx="10" ry="6.500"/></g><path d="M90 134q10 10 20 0"/>` },
};
const yazili = (s, t) => { const uzun = t.length > 2, w = uzun ? (s.dar ? 128 : 112) : 50, h = s.dar ? 28 : uzun ? 34 : 42; return `<rect x="${100 - w / 2}" y="${s.y - h / 2}" width="${w}" height="${h}" rx="4" fill="#FFFDF7"/><text x="100" y="${s.y + (uzun ? 6 : s.dar ? 9 : 11)}" text-anchor="middle" font-family="${uzun ? 'FrI' : 'Fr'}" font-size="${uzun ? 18 : s.dar ? 25 : 32}" fill="#7A1F3D" stroke="none">${t}</text>`; };
function saksiSvg(tur, yazi = '', tutam = true) {
  const s = SAKSI7[tur]; return `<svg class="sk7" viewBox="0 0 200 190" fill="none" stroke="${MUR}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${tutam ? yaprakSvg(70, 30, 34, -58) + yaprakSvg(130, 30, 32, 56) + yaprakSvg(86, 26, 26, -24) : ''}${s.sil.map(d => `<path d="${d}" transform="translate(6 7)" fill="${MUR}"/>`).join('')}<path d="M40 38q60-26 120 0z" fill="#6B4636"/>${s.ic}<g class="yz7">${yazi ? yazili(s, yazi) : ''}</g></svg>`;
}
/** Saksıyı tabanı `alt`, ortası `cx` olacak şekilde koyar. */
function saksi7(kap, tur, cx, alt, en, yazi) {
  const d = el(`<button class="saksi7" aria-label="Saksı">${saksiSvg(tur, yazi)}</button>`); d.tur = tur;
  d.yer = (cx, alt, en) => { d.style.cssText = `left:${cx - en / 2}px;top:${alt - en * .92}px;width:${en}px;height:${en * .95}px`; };
  d.yaz = t => { d.querySelector('.yz7').innerHTML = t ? yazili(SAKSI7[d.tur], t) : ''; }; d.cesit = (t, yazi) => { d.tur = t; d.innerHTML = saksiSvg(t, yazi); };
  d.bak = (dx, dy) => d.querySelector('.bb7')?.setAttribute('style', `transform:translate(${dx}px,${dy}px)`);
  d.salla = (g = 1) => !sakin() && d.firstChild.animate([0, -7, 6, -3, 0].map(a => ({ transform: `rotate(${a * g}deg)` })), { duration: 520, easing: 'ease-in-out' }); d.yer(cx, alt, en); kap.append(d); return d;
}

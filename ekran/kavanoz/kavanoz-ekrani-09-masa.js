// Yedinci adım: tek ekran, "Masaya dizilsin". Uçaklar kavanozdaki yerinden kalkar; kavanoza dokununca geri girer, kapak kapanır.
const K9 = { x: 142, y: 688, k: .32 }, KAPAK9 = `<svg viewBox="0 0 340 90" width="340" height="90"><rect x="151" y="11" width="38" height="26" rx="9" fill="url(#agac)" stroke="#2A1A1F" stroke-width="3"/><rect x="80.5" y="32" width="179" height="45" rx="9" fill="url(#agac)" stroke="#2A1A1F" stroke-width="3"/>${LIFLER}<path d="M86 36H254" stroke="#FFE7C2" stroke-opacity=".45" stroke-width="4"/></svg>`;
// Etikette yalnız o ayın kelime sayısı (2. sorunun "Kavanozun üstünde" cevabı).
const etiket9 = n => `<g class="et9"><path d="M80 186Q170 194 260 186L266 194Q262 250 266 306L260 314Q170 322 80 314L74 306Q78 250 74 194Z" fill="url(#etiketRenk)" stroke="#2A1A1F" stroke-width="4"/><text x="170" y="256" text-anchor="middle" font-family="Fr" font-size="68" fill="#7A1F3D">${n}</text><text x="170" y="296" text-anchor="middle" font-family="Noteworthy" font-weight="700" font-size="34" fill="#2A1A1F">kelime</text></g>`;
const masa9 = {
  ciz(T, n, kelime) { let s = T.kav.querySelector('.cam9'); if (!s) { T.kav.innerHTML = `<span class="cam9"></span><span class="kapak9">${KAPAK9}</span>`; s = T.kav.firstChild; } s.innerHTML = kavanoz(n, { satir: `${hepsi().length} sayfa`, kapakli: false, on: kelime ? etiket9(kelime) : '' }); },
  hazir(T) { this.ciz(T, hepsi().length); T.geri.remove(); T.d9 = { ay: null, mesgul: false }; },
  ac(T) { const d = T.d9; d.mesgul = true; T.el.classList.add('acik9'); T.kavYer(K9.x, K9.y, K9.k, 800); T.sonra(640, () => this.ay(T, sonAy())); },
  // u: uçağın masadaki yeri, i: kavanozdaki sırası. Döner: içerideki hâl, ağız, havada.
  yol(u) { const p = YIGIN[u.i], o = 80 * K9.k / 44, dx = K9.x - u.x, dy = K9.y - u.y, ax = 170 * K9.k + dx + (p.x - 170) * .1; return [`translate(${dx + p.x * K9.k}px,${dy + p.y * K9.k}px) rotate(${p.a}deg) scale(${o})`, `translate(${ax}px,${dy + 52 * K9.k}px) rotate(${p.a * .4 - 30}deg) scale(${o * 1.12})`, `translate(${ax * .45}px,${(dy + 20) * .32 - 34}px) rotate(-12deg) scale(1.12)`]; },
  ay(T, m) {
    const a = ayBilgi(m), d = T.d9, top = Math.min(hepsi().length, YIGIN.length), k = el('ay9'); d.mesgul = true; d.m = m; d.u = [];
    k.append(el('bas9', `<button aria-label="Önceki ay" ${a.once ? '' : 'disabled'}>‹</button><h3>${AYLAR[m]}</h3><button aria-label="Sonraki ay" ${a.sonra ? '' : 'disabled'}>›</button>`), el('alt9 uc9', `${a.gun} gün · ${a.sayfa} sayfa · ${a.sayfa * 5} kelime`), el('alt9 tek9', `${a.sayfa * 5} kelime`));
    const [g0, g1] = k.querySelectorAll('button'); g0.onclick = () => this.gec(T, m - 1); g1.onclick = () => this.gec(T, m + 1);
    KISA.forEach((x, i) => { const h = el('hg', x); h.style.left = `${29 + i * 48}px`; k.append(h); }); T.sahne.append(k); d.ay = k;
    for (let g = 1; g <= a.son; g++) {
      const p = gunYeri(a, g), l = a.gunler[g], n = el(`gn${l ? ' var' : ' bosg'}${m === 2 && g === 25 ? ' bugun' : ''}`, g); n.style.cssText = `left:${p.x - 16}px;top:${p.y + 16}px`; k.append(n);
      l?.forEach((s, j) => { const x = p.x + (l.length > 1 ? j * 8 - 4 : 0), y = p.y - (j ? 9 : 0); d.u.push({ b: T.ucak(sayfaNe(m, g, s), x, y, 44, k), x, y }); });
    }
    const n = d.u.length; this.ciz(T, Math.max(0, top - n), a.sayfa * 5); d.u.forEach((u, j) => { u.i = Math.max(0, top - n + j); const f = this.yol(u); if (!AZ) u.b.animate([{ transform: f[0], easing: 'ease-in' }, { transform: f[1], offset: .3, easing: 'ease-out' }, { transform: f[2], offset: .68, easing: 'ease-in-out' }, { transform: 'none' }], { duration: 1050, delay: (n - 1 - j) * 34, fill: 'backwards' }); });
    cal('riffle', .4); T.sonra(1050 + n * 34, () => { d.mesgul = false; });
  },
  // Uçaklar içeri: süzül, ağızdan gir, yığına kon.
  topla(T, bit) {
    const d = T.d9, n = d.u.length, ad = Math.min(26, 520 / n); d.mesgul = true; cal('fold', .4); d.ay.classList.add('git9');
    d.u.forEach((u, j) => { const f = this.yol(u); if (!AZ) u.b.animate([{ transform: 'none', easing: 'ease-in-out' }, { transform: f[2], offset: .22, easing: 'ease-in' }, { transform: f[1], offset: .74, easing: 'ease-in' }, { transform: f[0] }], { duration: 780, delay: j * ad, fill: 'both' }); }); [0, .4, .8].forEach(x => T.sonra(560 + x * n * ad, () => cal('jarDrop', .25)));
    T.sonra(790 + n * ad, () => { this.ciz(T, hepsi().length, ayBilgi(d.m).sayfa * 5); d.ay.remove(); d.ay = null; bit(); });
  },
  gec(T, m) { if (T.d9.mesgul || T.acik || T.mesgul) return; this.topla(T, () => this.ay(T, m)); },
  kav(T) {
    if (T.d9.mesgul || T.acik || T.mesgul) return; this.topla(T, () => { T.el.classList.add('kapan9'); T.sonra(330, () => { cal('jarClose'); if (!AZ) T.kav.firstChild.animate([{ transform: 'none' }, { transform: 'scale(1.025,.975)' }, { transform: 'none' }], { duration: 220 }); });
      T.sonra(560, () => { this.ciz(T, hepsi().length); T.kavYer(26, 112, 1, 800); }); T.sonra(1380, () => T.sifirla()); });
  },
};
const sifirla9 = Telefon.prototype.sifirla; Telefon.prototype.sifirla = function () { sifirla9.call(this); this.yol.hazir(this); const g = el('ok9', '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M15 4l-8 8 8 8"/></svg>', 'button'), c = el('centik9', '<b>‹</b><span>Kavanoz</span>', 'button'); g.setAttribute('aria-label', 'Geri'); this.el.append(g, c); g.onclick = c.onclick = e => { e.stopPropagation(); this.acik ? this.don() : this.yol.kav(this); }; };
Telefon.prototype.kavCiz = function () {};

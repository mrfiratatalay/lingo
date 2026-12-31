// İnce dal: konturu yok, yaprağı az. Zemin rengi değişince dalın ve yazının rengi de birlikte değişir.
const RENK5 = [
  { ad: 'Kâğıt beyazı', z: 'linear-gradient(#FFFEFB,#FCF8F0)', ink: '#2A1A1F', soluk: '#7B6B6F', sap: '#8B9A78', y1: '#A9B696', y2: '#8B9C77', vurgu: '#7A1F3D', nokta: '#FFFDF7' },
  { ad: 'Şeftali', z: 'linear-gradient(#FDEFE2,#F9DCC6)', ink: '#3A1C20', soluk: '#80605A', sap: '#8A8F68', y1: '#A7AB80', y2: '#878D62', vurgu: '#8C2F3F', nokta: '#F6CBAA' },
  { ad: 'Adaçayı', z: 'linear-gradient(#EDF1E4,#D7DFC9)', ink: '#26332A', soluk: '#5D6B5C', sap: '#6F8564', y1: '#8FA481', y2: '#6F8764', vurgu: '#7A1F3D', nokta: '#C3CFB2' },
  { ad: 'Çam yeşili', z: 'linear-gradient(#2F4A3F,#213730)', ink: '#FBF1DD', soluk: '#B9C7B4', sap: '#D5B26B', y1: '#E2C584', y2: '#C49C50', vurgu: '#F3CFA4', nokta: '#2F4A3F' },
];
const ayar5 = { renk: 0 }, R5 = () => RENK5[ayar5.renk];
function yap5(x, px, py, boy, a) { // söğüt yaprağı: iki yarısı iki ton
  if (boy <= .5) return; const r = R5(); x.save(); x.translate(px, py); x.rotate(a); x.scale(boy, boy);
  for (const [q, renk] of [[-1, r.y1], [1, r.y2]]) { x.fillStyle = renk; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(q * .2, -.28, q * .19, -.66, .05, -1); x.bezierCurveTo(.02, -.6, .02, -.3, 0, 0); x.fill(); } x.restore();
}
/** Yol boyunca `ucu`na kadar ince sap ve seyrek yaprak. Sap uca doğru incelir. */
function dal5(x, Y, t, { kalin = 1.9, ara: aralik = 26, boy = 20, bas: basla = 16, ac = .95, son = 0, faz = 0 } = {}) {
  if (t <= 0) return; const L = Y.at(-1).s, ucu = L * t; x.strokeStyle = R5().sap; x.lineCap = 'round';
  for (let i = 1; i < Y.length && Y[i].s <= ucu; i++) { x.lineWidth = kalin * (1 - .6 * Y[i].s / L); x.beginPath(); x.moveTo(Y[i - 1].x, Y[i - 1].y); x.lineTo(Y[i].x, Y[i].y); x.stroke(); }
  let s = basla, i = faz; for (const p of Y) if (p.s >= s && p.s < L - son) { if (p.s > ucu) break; const u = Math.min(1, (ucu - p.s) / 46 + (t >= 1 ? 1 : 0)); yap5(x, p.x, p.y, boy * yay(u, 1.2) * (1 - .3 * p.s / L), p.a + (i % 2 ? 1 : -1) * ac); s += aralik; i++; }
}
/** A-Z dalı: aynı oyun, daha ince çizgi. Harfler dalın sağında; sol yanı kelimelere filiz verir. */
function kenar5(e, secildi, ALT = 736) {
  const UST = 150, n = HARFLER.length, ad = (ALT - UST) / (n - 1), yeri = i => UST + i * ad;
  const d = el(`<div class="kenar3 k5"><svg viewBox="273 0 120 780" width="120" height="780" aria-hidden="true"><path class="kok3"/>${HARFLER.map(h => `<g class="h3"><path/><text>${h}</text></g>`).join('')}<g class="acan3"><g transform="translate(-23 -23)">${miniBros(TAM_BROS, 46, false)}</g><circle r="11"/><text y="5.500"></text></g></svg><div class="tut3" role="slider" tabindex="0" aria-label="Harfler" aria-valuemin="1" aria-valuemax="${n}"></div></div>`);
  const kok = d.querySelector('.kok3'), H = [...d.querySelectorAll('.h3')], A = d.querySelector('.acan3'), tut = d.querySelector('.tut3'); let sec = -1, my = 440, g = .35, hy = 440, hg = .35, ac = 0, kare = 0;
  const bx = d.bx = y => 359 + Math.sin(y / 56) * 2.5 - g * 32 * Math.exp(-(((y - my) / 46) ** 2));
  function ciz() {
    let p = ''; for (let y = 126; y <= (ALT === 736 ? 790 : ALT + 26); y += 6) p += `${p ? 'L' : 'M'}${bx(y).toFixed(1)} ${y}`; kok.setAttribute('d', p); const r = R5();
    H.forEach((q, i) => { const o = i - sec, y = yeri(i) + (sec >= 0 && o ? Math.sign(o) * 8 * ac * Math.exp(1 - Math.abs(o)) : 0), x = bx(y), f = Math.exp(-(((y - my) / 46) ** 2)) * g, l = q.firstChild; q.lastChild.setAttribute('transform', `translate(${x + 15 + f * 5} ${y + 4}) scale(${1 + f * .8})`); q.lastChild.style.opacity = i === sec ? 0 : 1;
      if (i % 2) { l.setAttribute('d', 'M0 0C-3-4-3-10 0-15C3-10 3-4 0 0Z'); l.setAttribute('fill', r.y1); l.setAttribute('transform', `translate(${x} ${y + 12}) rotate(-52)`); } });
    if (sec >= 0) A.setAttribute('transform', `translate(${bx(yeri(sec)) + 3} ${yeri(sec)}) scale(${ac * (.84 + g * .4)})`);
  }
  const yuru = () => { my += (hy - my) * .26; g += (hg - g) * .18; ac += (1 - ac) * .2; ciz(); kare = Math.abs(hy - my) + Math.abs(hg - g) * 40 + (1 - ac) * 20 > .3 && d.isConnected ? requestAnimationFrame(yuru) : 0; };
  const oyn = () => { if (sakin()) { my = hy; g = hg; ac = 1; ciz(); } else kare ||= requestAnimationFrame(yuru); }; d.boya = ciz;
  d.yak = h => { const i = HARFLER.indexOf(h); if (i < 0 || i === sec) return; sec = i; ac = .4; if (!d.basili) hy = yeri(i); A.lastChild.textContent = h; tut.setAttribute('aria-valuenow', i + 1); tut.setAttribute('aria-valuetext', h); oyn(); };
  const git = i => { i = Math.max(0, Math.min(n - 1, i)); if (i !== sec) { d.yak(HARFLER[i]); secildi(HARFLER[i]); } }, bak = ev => { hy = Math.max(UST, Math.min(ALT, noktaY(e, ev))); git(Math.round((hy - UST) / ad)); oyn(); };
  tut.onpointerdown = ev => { tut.setPointerCapture(ev.pointerId); d.basili = true; hg = 1; bak(ev); }; tut.onpointermove = ev => d.basili && bak(ev);
  tut.onpointerup = tut.onpointercancel = () => { d.basili = false; hg = .35; hy = yeri(sec); oyn(); }; tut.onkeydown = ev => { const f = { ArrowDown: 1, ArrowUp: -1 }[ev.key]; if (f) { ev.preventDefault(); git(sec + f); } };
  e.append(d); return d;
}
/** Kutusuz arama: sayfanın büyük harfi aramanın kendisi. Yazınca harfin yerini yazdığın alır. */
function baslik5(degisti) {
  const d = el('<label class="bas5"><b>M</b><input type="text" aria-label="Kelime ara" placeholder="kelimeni yaz" autocomplete="off" autocapitalize="off" spellcheck="false"><button aria-label="Temizle" hidden>×</button></label>'), g = d.querySelector('input'), t = d.querySelector('button');
  const hal = () => { t.hidden = !g.value; d.classList.toggle('dolu5', !!g.value); }; g.oninput = () => { hal(); degisti(g.value.trim().toLowerCase()); }; t.onclick = ev => { ev.preventDefault(); g.value = ''; g.oninput(); g.focus(); };
  d.bosalt = () => { g.value = ''; hal(); }; d.harf = h => { d.firstChild.textContent = h; }; return d;
}
/** Broş dalından kopup karta takılır; ince dal kart ekranında da kalır ve broşu tutar. */
function kelime5(e, k, n) {
  kelimeAc(e, k, n, 'bros'); const ek = e.querySelector('.kelimeEk'); if (!ek || ek.querySelector('.dal5')) return;
  const z = el('<div class="zemin5"></div>'), c = tuval3(393, 784, 'dal5'), Y = kivrim([[383, 800], [384, 640], [380, 480], [383, 320], [380, 190], [356, 118], [306, 80], [248, 80], [200, 110]]); ek.prepend(z, c); z.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'backwards' });
  canlandir(c, 1.2, t => dal5(c.temiz(), Y, .6 + .4 * t, { kalin: 2.6, boy: 23, ara: 33, son: 44, ac: .85 }));
}

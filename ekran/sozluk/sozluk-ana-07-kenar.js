// A-Z dalı artık saksıdan çıkar: dikeyde dibi (ya da asılıysa tepesi) saksıya kıvrılır, yatayda masaya yayılır.
let K7 = {};
const yumus = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
kenar5 = function (e, secildi, ALT = 736) {
  const C = K7, UST = C.ust ?? 150, yat = C.yatay, bas = yat ? 24 : UST, sonu = yat ? 370 : ALT, n = HARFLER.length, adim = (sonu - bas) / (n - 1), yeri = i => bas + i * adim, BR = yat ? 40 : 46, YAY = yat ? 34 : 46;
  const d = el(`<div class="kenar3 k5 k7${yat ? ' yat7' : ''}"><svg viewBox="${yat ? '0 0 393 780' : '273 0 120 780'}" width="${yat ? 393 : 120}" height="780" aria-hidden="true"><path class="kokk7" pathLength="1"/><path class="kok3" pathLength="1"/>${HARFLER.map(h => `<g class="h3"><g class="yp7"></g><text>${h}</text></g>`).join('')}<g class="acan3"><g transform="translate(${-BR / 2} ${-BR / 2})">${miniBros(TAM_BROS, BR, false)}</g><circle r="11"/><text y="5.500"></text></g></svg><div class="tut3" role="slider" tabindex="0" aria-label="Harfler" aria-valuemin="1" aria-valuemax="${n}"></div></div>`);
  const koklar = [...d.querySelectorAll('.kokk7,.kok3')], H = [...d.querySelectorAll('.h3')], A = d.querySelector('.acan3'), tut = d.querySelector('.tut3'); let sec = -1, my = (bas + sonu) / 2, g = .35, hy = my, hg = .35, ac = 0, kare = 0;
  const y0 = C.y0 ?? UST - 24, y1 = C.y1 ?? ALT + 26, tumsek = v => g * (yat ? 20 : 32) * Math.exp(-(((v - my) / YAY) ** 2));
  const duz = d.bx = y => yat ? 330 : 359 + Math.sin(y / 56) * 2.5 - tumsek(y) + (C.dip ? (C.dip - 359) * yumus(ALT - 6, y1, y) : 0) + (C.tepe ? (C.tepe - 359) * (1 - yumus(y0, UST - 6, y)) : 0), yy = x => C.yatay + Math.sin(x / 40) * 3 - tumsek(x);
  function ciz() {
    const ac0 = ac, g0 = g; if (C.sade) ac = g = 0;
    let p = ''; if (yat) { p = `M${C.kok[0]} ${C.kok[1]}C${C.kok[0] - 40} ${C.kok[1] - 14} 2 ${C.yatay - 40} 12 ${yy(12)}`; for (let x = 18; x <= 384; x += 6) p += `L${x} ${yy(x).toFixed(1)}`; } else { const L = []; for (let y = y1; y >= y0; y -= 6) L.push(`${duz(y).toFixed(1)} ${y}`); if (C.tepe) { L.reverse(); L.unshift(`${C.tepe - 22} ${y0 + 6}`); } p = 'M' + L.join('L'); }
    koklar.forEach(k => k.setAttribute('d', p));
    H.forEach((q, i) => { const o = i - sec, v = yeri(i) + (sec >= 0 && o ? Math.sign(o) * (yat ? 9 : 8) * ac * Math.exp(1 - Math.abs(o)) : 0), f = Math.exp(-(((v - my) / YAY) ** 2)) * g, X = yat ? v : duz(v), Y = yat ? yy(v) : v; q.lastChild.setAttribute('transform', yat ? `translate(${X} ${Y + 20}) scale(${1 + f * .5})` : `translate(${X + 15 + f * 5} ${Y + 4}) scale(${1 + f * .8})`); q.lastChild.style.opacity = i === sec ? 0 : 1; if (i % 2 && Math.abs(o) > (yat ? 1 : 0)) { q.firstChild.style.opacity = 1; q.firstChild.setAttribute('transform', yat ? `translate(${X} ${Y})` : `translate(${X} ${Y + 12})`); } else q.firstChild.style.opacity = 0; });
    if (sec >= 0) { const v = yeri(sec); A.setAttribute('transform', `translate(${yat ? v : duz(v) + 3} ${yat ? yy(v) : v}) scale(${ac * (.84 + g * .4)})`); }
    ac = ac0; g = g0;
  }
  const yuru = () => { my += (hy - my) * .26; g += (hg - g) * .18; ac += (1 - ac) * .2; ciz(); kare = Math.abs(hy - my) + Math.abs(hg - g) * 40 + (1 - ac) * 20 > .3 && d.isConnected ? requestAnimationFrame(yuru) : 0; }, oyn = () => { if (sakin()) { my = hy; g = hg; ac = 1; ciz(); } else kare ||= requestAnimationFrame(yuru); };
  d.boya = () => { H.forEach((q, i) => { if (i % 2) q.firstChild.innerHTML = yaprakSvg(0, 0, 17, yat ? (i % 4 === 1 ? 24 : -30) : -54); }); d.classList.toggle('ince7', !YOL7[ayar7.yaprak].kontur); ciz(); }; d.svg = d.firstChild;
  d.yak = h => { const i = HARFLER.indexOf(h); if (i < 0 || i === sec) return; sec = i; ac = .4; if (!d.basili) hy = yeri(i); A.lastChild.textContent = h; tut.setAttribute('aria-valuenow', i + 1); tut.setAttribute('aria-valuetext', h); C.harf?.(h, i / (n - 1)); oyn(); };
  d.sec = h => { d.yak(h); secildi(h); }; const git = i => { i = Math.max(0, Math.min(n - 1, i)); if (i !== sec) d.sec(HARFLER[i]); };
  const bak = ev => { const a = e.getBoundingClientRect(), v = yat ? (ev.clientX - a.x) / (a.width / 393) : noktaY(e, ev); hy = Math.max(bas, Math.min(sonu, v)); git(Math.round((hy - bas) / adim)); oyn(); };
  tut.style.cssText = yat ? `left:0;right:auto;width:393px;top:${C.yatay - 26}px;height:58px` : `top:${UST - 22}px;height:${ALT - UST + 44}px`;
  tut.onpointerdown = ev => { tut.setPointerCapture(ev.pointerId); d.basili = true; hg = 1; C.tutuldu?.(); bak(ev); }; tut.onpointermove = ev => d.basili && bak(ev); tut.onpointerup = tut.onpointercancel = () => { d.basili = false; hg = .35; hy = yeri(sec); oyn(); };
  tut.onkeydown = ev => { const f = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[ev.key]; if (f) { ev.preventDefault(); C.tutuldu?.(); git(sec + f); } };
  C.kenar = d; e.append(d); return d;
};
/** Kart, saksının kendi dünyasında açılır. 'ust': saksı kartın üstüne oturur, dalı broşu tutar. 'dal': dal aşağıdan uzanır. */
const kayitli7 = [];
function kart7(e, n) {
  const k = kelime2(n.dataset.id); kelimeAc(e, k, n.querySelector('.mini'), 'bros'); const ek = e.querySelector('.kelimeEk'); if (!ek || ek.dataset.ev) return; ek.dataset.ev = 1; ek.classList.add('ek6');
  const z = el(`<div class="zemin6 duvar7">${ISIK7}</div>`); ek.prepend(z); z.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, fill: 'backwards' }); const kr = ek.querySelector('.kart') ?? ek.querySelector('.kaydir').firstChild;
  kr.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b && /kaydet|kalp|favori/i.test(b.getAttribute('aria-label') + b.className)) { const i = kayitli7.indexOf(k.id); i < 0 ? kayitli7.unshift(k.id) : kayitli7.splice(i, 1); } });
  if (ayar7.kart === 'dal') { const c = tuval3(393, 784, 'dal5'), Y = kivrim([[383, 800], [384, 640], [380, 480], [383, 320], [380, 190], [356, 118], [306, 80], [248, 80], [200, 110]]); z.after(c); canlandir(c, 1.2, u => dal5(c.temiz(), Y, .6 + .4 * u, { kalin: 2.6, boy: 24, ara: 33, son: 44, ac: .85 })); return ek; }
  const kat = el('<div class="kat7"></div>'), c = tuval3(393, 330); kat.style.cssText = 'left:-26px;top:-124px'; kat.append(c); kr.prepend(kat); saksi7(kat, K7.pot?.tur ?? ayar7.saksi, 314, 124, 70, '');
  const A = kivrim([[312, 72], [304, 58], [276, 54], [244, 64], [210, 92]], 4), B = kivrim([[328, 72], [352, 70], [371, 88], [377, 130], [373, 180], [379, 232], [375, 276]], 4); canlandir(c, 1.7, u => { const x = c.temiz(); dal5(x, B, ara(.35, 1, u), { kalin: 1.9, boy: 19, ara: 23, bas: 26, son: 3 }); dal5(x, A, ara(.25, .85, u), { kalin: 2.3, boy: 19, ara: 22, bas: 16, son: 34 }); }); return ek;
}
/** Saksıya dokununca sallanır ve içinden rastgele bir kelime çıkar. */
function sans7(e, pot) { if (e.querySelector('.kelimeEk')) return; pot.salla(1.4); const l = SOZLER.filter(k => k.sinav.length >= 10), k = l[Math.random() * l.length | 0], r = yerOlc(e, pot), n = el(`<i class="sans7" data-id="${k.id}" style="left:${r.x + r.w / 2 - 20}px;top:${r.y - 24}px">${miniBros(k, 40, false)}</i>`); e.append(n); n.animate([{ transform: 'translateY(40px) scale(.2)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,1.6,.5,1)' }).onfinish = () => { kart7(e, n); setTimeout(() => n.remove(), 900); }; }

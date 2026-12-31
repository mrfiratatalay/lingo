// A-Z artık dalın kendisi: harfler ince bir dalda durur, parmağın geçerken dal sana doğru eğilir, seçilen harf çiçek açar.
function dalKenari(e, secildi, cicekSvg = '<image width="62" height="62" x="-31" y="-31"/>') {
  const UST = 142, ALT = 738, n = HARFLER.length, ad = (ALT - UST) / (n - 1), yeri = i => UST + i * ad;
  const d = el(`<div class="kenar3"><svg viewBox="273 0 120 780" width="120" height="780" aria-hidden="true"><path class="kok3"/>${HARFLER.map((h, i) => `<g class="h3"><image href="${yaprak3(i).toDataURL()}" width="17" height="17"/><text>${h}</text></g>`).join('')}<g class="acan3">${cicekSvg}<circle r="12.500"/><text y="5.500"></text></g></svg><div class="tut3" role="slider" tabindex="0" aria-label="Harfler" aria-valuemin="1" aria-valuemax="${n}"></div></div>`);
  const kok = d.querySelector('.kok3'), H = [...d.querySelectorAll('.h3')], A = d.querySelector('.acan3'), tut = d.querySelector('.tut3');
  let sec = -1, my = 440, g = .5, hy = 440, hg = .5, ac = 0, kare = 0;
  const bx = y => 382 + Math.sin(y / 52) * 3 - g * 34 * Math.exp(-(((y - my) / 44) ** 2));
  function ciz() {
    let p = ''; for (let y = UST - 16; y <= ALT + 16; y += 6) p += `${p ? 'L' : 'M'}${bx(y).toFixed(1)} ${y}`; kok.setAttribute('d', p);
    H.forEach((q, i) => { const f0 = i - sec, y = yeri(i) + (sec >= 0 && f0 ? Math.sign(f0) * 9 * ac * Math.exp(1 - Math.abs(f0)) : 0), x = bx(y), f = Math.exp(-(((y - my) / 44) ** 2)) * g; q.lastChild.setAttribute('transform', `translate(${x - 11 - f * 5} ${y + 4}) scale(${1 + f * .75})`); q.firstChild.setAttribute('transform', `translate(${x} ${y}) rotate(${i % 2 ? 62 : 118}) translate(-8.500 -16)`); q.lastChild.style.opacity = i === sec ? 0 : 1; });
    if (sec >= 0) A.setAttribute('transform', `translate(${bx(yeri(sec)) - 9} ${yeri(sec)}) scale(${ac * (.72 + g * .42)})`);
  }
  const yuru = () => { my += (hy - my) * .28; g += (hg - g) * .2; ac += (1 - ac) * .2; ciz(); kare = Math.abs(hy - my) + Math.abs(hg - g) * 40 + (1 - ac) * 20 > .3 && d.isConnected ? requestAnimationFrame(yuru) : 0; };
  const bas0 = () => { if (sakin()) { my = hy; g = hg; ac = 1; ciz(); } else kare ||= requestAnimationFrame(yuru); };
  d.yak = h => { const i = HARFLER.indexOf(h); if (i < 0 || i === sec) return; sec = i; ac = .35; if (!d.basili) hy = yeri(i); A.firstChild.setAttribute('href', cicek3([0, 1, 4, 2][i % 4], i % 3).toDataURL()); A.lastChild.textContent = h; tut.setAttribute('aria-valuenow', i + 1); tut.setAttribute('aria-valuetext', h); bas0(); };
  const git = i => { i = Math.max(0, Math.min(n - 1, i)); if (i !== sec) { d.yak(HARFLER[i]); secildi(HARFLER[i]); } };
  const bak = ev => { hy = Math.max(UST, Math.min(ALT, noktaY(e, ev))); git(Math.round((hy - UST) / ad)); bas0(); };
  tut.onpointerdown = ev => { tut.setPointerCapture(ev.pointerId); d.basili = true; hg = 1; bak(ev); };
  tut.onpointermove = ev => d.basili && bak(ev);
  tut.onpointerup = tut.onpointercancel = () => { d.basili = false; hg = .5; hy = yeri(sec); bas0(); };
  tut.onkeydown = ev => { const f = { ArrowDown: 1, ArrowUp: -1 }[ev.key]; if (f) { ev.preventDefault(); git(sec + f); } };
  e.append(d); return d;
}
const ara3 = degisti => yazKutusu('Kelime ara', 'app3', degisti);
const satir3 = k => `<button class="satir3 ${yaziBoyu(k)}" data-id="${k.id}"><b>${k.soz}</b><span>${k.anlam[0]}</span></button>`;
const satirAc = (e, kap) => kap.addEventListener('click', ev => { const s = ev.target.closest('.satir3'); if (s) kelimeAc(e, kelime2(s.dataset.id), s.querySelector('b'), 'soz'); });

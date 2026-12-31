// On üçüncü adım: hepsi baştan sona. Oyun biter → sayfa yazılır → mühür → sen koparırsın → katlanır → uçar → kavanoza düşer → sonrası bizim kararlarımız.
const SOL15 = 26.5, UST15 = 158, DELIK = 14, delikX = i => 20 + i * 300 / 13;
const tel15 = (() => {
  let d = '', g = ''; for (let i = 0; i < DELIK; i++) { const x = delikX(i); d += `<rect x="${x - 3.5}" y="7" width="7" height="10" rx="3.5" fill="#6E4A2C" stroke="#2A1A1F" stroke-opacity=".55"/>`; const a = `M${x + 5.5} 1Q${x + 6.5} -9 ${x + 2.5} -11`, o = `M${x + 2.5} -11C${x - 3.5} -12 ${x - 3.5} 3 ${x - .5} 13`; g += `<path d="${a}" stroke="#2A1A1F" stroke-width="4.2"/><path d="${a}" stroke="#8E8689" stroke-width="2"/><path d="${o}" stroke="#2A1A1F" stroke-width="5"/><path d="${o}" stroke="url(#telg15)" stroke-width="2.6"/>`; }
  return `<svg class="teller" viewBox="0 -14 340 36" width="340" height="36"><defs><linearGradient id="telg15" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#C9C2C4"/><stop offset="1" stop-color="#9C9497"/></linearGradient></defs>${d}<g fill="none" stroke-linecap="round">${g}</g></svg>`;
})();
const YIRTIK = (() => { const r = rasgele(41), l = []; let x = 0; while (x < 340) { const e = Math.min(...Array.from({ length: DELIK }, (_, i) => Math.abs(delikX(i) - x))); l.push([x, 23 + (r() - .5) * 3.4 - Math.max(0, 1 - e / 9) * 3.2]); x += 2.2 + r() * 2.4; } l.push([340, 23]); return l; })();
const yol15 = l => l.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(','), GOVDE15 = `polygon(${yol15(YIRTIK)},340px 420px,0 420px)`, SERIT15 = `polygon(0 0,340px 0,${yol15([...YIRTIK].reverse())})`;
// Dolu kavanozda son uçak etiketin arkasında kalmasın: hemen altındaki görünen yer sona alınır, en üste çizilir.
const DUZ15 = [...YIGIN], DOLU15 = (() => { const l = [...YIGIN], g = l.filter(p => p.y > 346 && p.x > 90 && p.x < 250).sort((a, b) => a.y - b.y)[0]; l.splice(l.indexOf(g), 1); return [...l, g]; })();
Object.assign(Telefon.prototype, {
  // Oyun bitti: masada defter açık, bugünün sayfası boş.
  bastan() {
    this.sifirla(); const T = this, s = hepsi().at(-1); T.hal15 = 'yaz'; T.el.classList.add('basta'); T.kavYer(419, 112, 1, 0); T.yol.ciz(T, Math.min(hepsi().length, YIGIN.length) - 1); T.kav.style.pointerEvents = 'none'; T.el.style.backgroundPosition = '0 0,0 0,393px 0,0 0';
    const d = el('defter15', `<div class="govde15"></div>${tel15}`), t = tuval(W, H), govde = d.firstChild, durum = { yaz: [0, 0, 0, 0, 0], fos: [0, 0, 0, 0, 0], muhur: 0 }, ciz = () => defterSayfa(s, durum, t); d.style.cssText = `left:${SOL15}px;top:${UST15}px`; govde.append(t[0]); T.el.append(d); T.d15 = { d, govde, s, durum }; ciz(); d.animate({ opacity: [0, 1], transform: ['scale(.94)', 'none'] }, { duration: AZ ? 1 : 420, easing: 'ease-out' }); cal('riffle', .4);
    // Kart satıra uçar, satır yazılır; hepsi yazılınca fosfor tek tek geçer.
    let z = 650; s.soz.forEach((w, i) => {
      T.sonra(z, () => { cal('page-1', .35); const k = el('ucan15', `<i style="background:${s.renk}"></i><b>${w[0]}</b>`); T.el.append(k); const y = UST15 + 96 + i * 40 + 14, a = k.animate([{ transform: 'translate(146px,740px) rotate(-7deg) scale(1.15)', opacity: 0 }, { opacity: 1, offset: .2 }, { transform: `translate(84px,${y - 18}px) rotate(0deg) scale(.72)`, opacity: 1, offset: .92 }, { transform: `translate(84px,${y - 18}px) scale(.66)`, opacity: 0 }], { duration: AZ ? 1 : 470, easing: 'cubic-bezier(.3,.7,.3,1)' }); a.onfinish = () => k.remove(); });
      T.sonra(z + 400, () => { cal('write', .5); T.oynat(0, 1, 300, q => { durum.yaz[i] = q; ciz(); }, () => {}); }); z += 600;
    });
    z += 260; s.soz.forEach((w, i) => { T.sonra(z, () => { cal('eliminate', .45); T.oynat(0, 1, 290, q => { durum.fos[i] = q; ciz(); }, () => {}); }); z += 320; });
    T.sonra(z + 200, () => { cal('waxSeal', .6); T.oynat(0, 1, 620, q => { durum.muhur = q; ciz(); }, () => { cal('stamp', .5); d.animate({ transform: ['none', 'scale(.985)', 'none'] }, 180); T.sonra(350, () => { T.hal15 = 'kopar'; d.classList.add('kopar'); }); }); });
    let y0 = null; d.onpointerdown = e => { if (T.hal15 !== 'kopar') return; y0 = e.clientY; d.setPointerCapture?.(e.pointerId); }; d.onpointermove = e => { if (y0 !== null && e.clientY - y0 > 46) { y0 = null; T.kopar15(); } }; d.onpointerup = () => { if (y0 !== null) { y0 = null; T.kopar15(); } }; d.onclick = () => T.kopar15();
  },
  kopar15() {
    const T = this; if (T.hal15 !== 'kopar') return; T.hal15 = 'ucus'; const { d, govde, s } = T.d15; d.classList.remove('kopar'); const serit = el('serit15'); serit.append(dilim(defterSayfa(s), 0, H)); serit.style.clipPath = SERIT15; d.prepend(serit); govde.style.clipPath = GOVDE15; govde.style.filter = 'none';
    for (let i = 0; i < DELIK; i++) T.sonra(i * 32, () => cal(`tearHole-${i % 4 + 1}`, .5));
    T.oynat(0, 1, 460, q => { govde.style.transform = `translateY(${q * 7}px) rotate(${Math.sin(q * Math.PI) * 1.6 + q * .5}deg)`; }, () => { cal('tearFree', .6); T.oynat(0, 1, 330, q => { const e = yum(q); govde.style.transform = `translateY(${7 + e * 34}px) rotate(${.5 - e * .5}deg)`; }, () => T.katla15()); });
  },
  katla15() {
    const T = this, { d, govde, s } = T.d15, x = T.tv.getContext('2d'), r = defterSayfa(s), y0 = UST15 + 41 + H / 2; govde.style.visibility = 'hidden'; d.classList.add('bitti15'); [0, 330, 660].forEach(m => T.sonra(m, () => cal('fold', .5)));
    const ciz = (q, cx, cy, o, a = 0) => { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 786, 1704); katCiz(x, q, r, s.renk, cx, cy, o, a); };
    T.oynat(0, 1, 1150, q => { const e = yum(q); ciz(q, 196.5, ara(y0, 380, e), ara(1, 118 / KAT.w, e)); }, () => {
      // Geri yaslanır, fırlar; masa kavanozun köşesine kayar.
      cal('planeFlight', .6); const kapak = T.kav.querySelector('.kapak9'); T.sonra(180, () => { T.kavYer(26, 112, 1, 950); T.el.style.backgroundPosition = ''; if (!AZ) T.el.animate({ backgroundPosition: ['0 0,0 0,393px 0,0 0', '0 0,0 0,0px 0,0 0'] }, { duration: 950, easing: 'cubic-bezier(.3,.9,.25,1)' }); d.style.transform = 'translateX(-420px)'; });
      T.sonra(760, () => { cal('jarOpen'); kapak.style.transform = 'translate(-76px,-70px) rotate(-24deg)'; });
      T.oynat(0, 1, 1350, q => { const g = kis(q / .14), u = kis((q - .14) / .86), e = yum(u), b = (p0, p1, p2, p3) => { const m = 1 - e; return m * m * m * p0 + 3 * m * m * e * p1 + 3 * m * e * e * p2 + e * e * e * p3; }, gx = u ? 0 : Math.sin(g * Math.PI / 2) * -16; ciz(1, b(196.5, 330, 300, 196) + (u ? -16 * (1 - e) : gx), b(380, 300, 20, 158), ara(118, 80, e) / KAT.w, ara(0, 1.95, yum((u - .62) / .38)) - Math.sin(u * Math.PI) * .18); }, () => { x.clearRect(0, 0, 786, 1704); T.dus15(s, kapak); });
    });
  },
  // Ağızdan girer, en üste konar ve orada kalır. Kavanoz doluysa alttaki bir uçak çoktan sessizce eksilmiştir.
  dus15(s, kapak) {
    const T = this, n = Math.min(hepsi().length, YIGIN.length), p = YIGIN[n - 1], u = el('dusen15', ucak(80, RENK[(n - 1) % 6], { g: .4, cizgi: 1.7 })); T.kav.querySelector('.etk').before(u);
    const yer = (x, y, a) => `translate(${x - 40}px,${y - 30}px) rotate(${a}deg) scale(${p.t},1)`, son = yer(p.x, p.y, p.a); u.style.transform = son; if (!AZ) u.animate([{ transform: yer(170, 48, 112 * p.t), easing: 'ease-in' }, { transform: son, offset: .66 }, { transform: yer(p.x, p.y - 8, p.a), offset: .82, easing: 'ease-in' }, { transform: son }], { duration: 580 });
    T.sonra(385, () => { cal('jarDrop', .6); if (!AZ) T.kav.firstChild.animate({ transform: ['none', 'scale(1.02,.98)', 'none'] }, 240); });
    T.sonra(600, () => { T.yol.ciz(T, hepsi().length); u.remove(); }); T.sonra(950, () => { kapak.style.transform = ''; T.sonra(160, () => cal('jarClose')); T.sonra(450, () => { T.d15.d.remove(); T.d15 = null; T.hal15 = null; T.kav.style.pointerEvents = ''; T.el.classList.remove('basta'); }); });
  },
});
const sifirla15 = Telefon.prototype.sifirla; Telefon.prototype.sifirla = function () { YIGIN.splice(0, YIGIN.length, ...(hepsi().length >= DUZ15.length ? DOLU15 : DUZ15)); this.hal15 = null; this.el.style.backgroundPosition = ''; sifirla15.call(this); this.kav.style.pointerEvents = ''; };

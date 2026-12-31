// Onuncu adım: kelimeye dokununca Öğren kartı. Kart hiçbir zaman sayfanın üstüne binmez; ekranda hep tek büyük şey vardır.
sec11.k = 'orta'; const sec12 = { c: 'geri' };
const cz = (y, e = '') => `<svg class="cizim" viewBox="0 0 24 24" ${e}>${y}</svg>`, SES12 = cz('<path d="M4 9v6h4l5 4V5L8 9ZM16.5 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>'), KALP12 = cz('<path d="M12 20C2 13 4 5 9 5c2 0 3 2 3 2s1-2 3-2c5 0 7 8-3 15Z"/>');
const KADIN12 = '<svg viewBox="0 0 40 40"><path fill="#F6EFE8" d="M0 0h40v40H0z"/><g stroke="#2A1A1F" stroke-width="1.1"><path fill="#7A1F3D" d="M9 32C8.500 18 11.500 8 20 8s11.500 10 11 24l-4.500-1.500h-13Z"/><path fill="#913b57" d="M5 42c.5-8 5-11.500 10.500-12.500h9C30 30.500 34.500 34 35 42Z"/><path fill="#F3DCCB" d="M17.400 23h5.200v8h-5.200z"/><ellipse cx="20" cy="17.600" rx="6.400" ry="7.100" fill="#F3DCCB"/><path fill="#7A1F3D" d="M13.300 18.500c-.5-6 3.200-8.900 7.700-8.900 4 0 6.300 3.400 5.700 7.900-2.700-3.500-6.200-4.900-9.200-4.700-1.500 1.500-3 3-4.200 5.700Z"/></g></svg>';
const koyu12 = (w, s) => s.replace(new RegExp(`\\b${w.split(/[ (]/)[0].slice(0, -1).replace(/[^\w-]/g, '')}\\w*`, 'i'), '<b>$&</b>'), bas12 = t => `<div class="bas">${t}</div>`;
const no12 = (d, s) => d.length > 1 ? d.map((t, i) => `<div class="no"><b>${i + 1}</b><span class="${s}">${t}</span></div>`).join('') : `<div class="${s}${s === 'cevap' ? ' tek' : ''}">${d[0]}</div>`;
function on12(w) {
  const k = KART12[w[0]], h = k.v, n = k.t.length;
  return `<div class="sira"><span class="hap">${KADIN12}Kadın <em>⇄</em></span><span class="tus">${SES12}</span><span class="tus">${KALP12}</span></div><div class="soz"${w[0].length > 12 ? ' style="font-size:36px"' : ''}>${w[0]}</div>${h ? `${bas12('VERB FORMS')}<div class="hal"><div><i>V1</i>${w[0]}<small>${k.o}</small></div><div><i>V2</i>${h[0]}<small>${h[1]}</small></div><div><i>V3</i>${h[2]}<small>${h[3]}</small></div></div>` : `<div class="okunus">${k.o}</div>`}
  <div class="cizgi"></div>${bas12('DEFINITION' + (n > 1 ? 'S' : ''))}${no12(k.t, 'tanim')}${bas12('PATTERNS')}<ul class="kalip">${k.k.slice(0, n > 3 ? 2 : 3).map(p => `<li>${koyu12(w[0], p[0])}</li>`).join('')}</ul>${bas12('EXAMPLE')}<div class="ornek">${koyu12(w[0], w[3])}</div>`;
}
function arka12(w, s) {
  const k = KART12[w[0]], n = k.e.length + k.f.length, su = (ad, d) => `<div>${bas12(ad)}${d.map(x => `<p>${x[0]}<span class="kalem">${x[1]}</span></p>`).join('')}</div>`;
  return `<div class="silik">${w[0]}</div>${no12(k.a, 'cevap')}${n ? `<div class="altsekme"><button data-s="0" aria-pressed="${!s}">Kullanım</button><button data-s="1" aria-pressed="${!!s}">Eş anlamlı · Aile ${n}</button></div>` : ''}
  ${s ? `<div class="ikili">${su('SYNONYMS', k.e)}${su('WORD FAMILY', k.f)}</div>` : `${bas12('PATTERNS')}${k.k.slice(0, 3).map(p => `<div class="kalip">${koyu12(w[0], p[0])}</div><div class="kalem" style="margin-bottom:5px">${p[1]}</div>`).join('')}${bas12('EXAMPLE')}<div class="ornek">${koyu12(w[0], w[3])}<div class="kalem">${w[4]}</div></div>`}`;
}
const PS = 'perspective(1100px) ', sur = ms => AZ ? 1 : ms;
// Kart: dokununca önü arkası döner, sekmesi çalışır.
function kart12(w) {
  const d = el('kart12', `<div class="yuz">${on12(w)}</div>`); let arka = false, don = false;
  d.onclick = async e => {
    e.stopPropagation(); const s = e.target.closest?.('[data-s]'); if (s) return d.firstChild.innerHTML = arka12(w, +s.dataset.s); if (don || d.surdu) return; don = true; cal('page-1', .4);
    const a = d.animate({ transform: [PS + 'rotateY(0)', PS + 'rotateY(90deg)'] }, { duration: sur(180), easing: 'ease-in', fill: 'forwards' }); await a.finished; arka = !arka; d.dataset.yuz = +arka; d.firstChild.innerHTML = arka ? arka12(w, 0) : on12(w); d.firstChild.scrollTop = 0;
    const b = d.animate({ transform: [PS + 'rotateY(-90deg)', PS + 'rotateY(0)'] }, { duration: sur(180), easing: 'ease-out' }); a.cancel(); await b.finished; don = false;
  };
  return d;
}
Object.assign(Telefon.prototype, {
  kartAc(w, satir) {
    if (this.k12 || this.mesgul) return; const T = this, k = T.acik, y = T.yer(satir), d = kart12(w); T.mesgul = true; T.k12 = d; cal('fold', .5); T.ust.append(d);
    if (sec12.c === 'geri') { k.eski12 = k.style.transform; T.el.classList.add('kartta'); k.style.transform = 'translate(0px,337px) scale(.39) rotate(-3deg)'; k.classList.add('masada'); k.addEventListener('click', T.f12 = e => { e.stopPropagation(); T.kartKapat(); }, true); if (!AZ) d.animate([{ transform: `translate(${y.x - 196}px,${y.y - 345}px) scale(.55,.1)`, opacity: 0 }, { opacity: 1, offset: .25 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.25,.9,.3,1)' }); return T.sonra(490, () => { T.mesgul = false; }); }
    d.style.visibility = 'hidden'; T.el.classList.add('kartta'); if (!AZ) k.animate({ transform: [PS + 'scale(1.04) rotateY(0)', PS + 'scale(1.04) rotateY(90deg)'] }, { duration: 230, easing: 'ease-in' });
    T.sonra(225, () => { k.style.visibility = 'hidden'; d.style.visibility = ''; d.animate({ transform: [PS + 'rotateY(-90deg)', PS + 'none'.replace('none', 'rotateY(0)')] }, { duration: sur(260), easing: 'ease-out' }); }); T.sonra(500, () => { T.mesgul = false; });
  },
  kartKapat(bit) {
    const T = this, d = T.k12, k = T.acik; if (!d || T.mesgul) return; T.mesgul = true; cal('page-1', .4); const son = () => { d.remove(); T.k12 = null; T.mesgul = false; bit?.(); };
    if (sec12.c === 'geri') { k.removeEventListener('click', T.f12, true); k.classList.remove('masada'); k.style.transform = k.eski12; T.el.classList.remove('kartta'); if (!AZ) d.animate({ transform: ['none', 'translateY(60px) scale(.5)'], opacity: [1, 0] }, { duration: 300, easing: 'ease-in', fill: 'forwards' }); return T.sonra(500, son); }
    d.animate({ transform: [PS + 'rotateY(0)', PS + 'rotateY(90deg)'] }, { duration: sur(220), easing: 'ease-in', fill: 'forwards' }); T.sonra(215, () => { k.style.visibility = ''; T.el.classList.remove('kartta'); k.animate({ transform: [PS + 'scale(1.04) rotateY(-90deg)', PS + 'scale(1.04) rotateY(0)'] }, { duration: sur(240), easing: 'ease-out' }); }); T.sonra(470, son);
  },
});
sayfaDom = function (s) { return sec12.c === 'deste' ? deste12(s) : sayfa12(s); };
function sayfa12(s) {
  const k = el('kag'); k.append(dilim(sayfaResmi(s), 0, H));
  s.soz.forEach((w, i) => { const b = el('satir', '', 'button'); b.style.top = `${113 + i * 74}px`; b.setAttribute('aria-label', w[0]); k.append(b); b.onclick = e => { e.stopPropagation(); if (sec12.c !== 'yok') return tel.kartAc(w, b); k.querySelector('.dinle12')?.remove(); const d = el('dinle12', SES12); d.style.top = `${120 + i * 74}px`; k.append(d); if (sesAcik && !sessiz && window.speechSynthesis) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w[0]); u.lang = 'en-GB'; speechSynthesis.speak(u); } }; });
  return k;
}
// Sayfasız hâl: kâğıt açılır açılmaz beş kart olur; yana atınca sıradaki gelir, son karttan sonra başa döner.
function deste12(s) {
  const k = el('kag deste12'); k.append(dilim(sayfaResmi(s), 0, H)); let l = s.soz.map(w => kart12(w));
  const diz = () => l.forEach((d, i) => { d.classList.toggle('ustte', !i); d.style.zIndex = 9 - i; d.style.transition = 'translate .3s,rotate .3s'; d.style.translate = i ? `${[0, 5, -5, 3, -3][i]}px ${i * 4}px` : '0px 0px'; d.style.rotate = `${[0, 1.6, -1.8, 2.6, -2.8][i]}deg`; });
  l.forEach((d, i) => {
    k.append(d); let x0 = null, dx = 0; if (!AZ) d.animate({ transform: ['scale(.7)', 'none'], opacity: [0, 1] }, { duration: 340, delay: 60 * (4 - i), fill: 'backwards', easing: 'cubic-bezier(.2,1.2,.4,1)' });
    d.onpointerdown = e => { x0 = e.clientX; dx = 0; d.surdu = false; }; d.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; if (Math.abs(dx) > 8) { if (!d.surdu) { d.surdu = true; try { d.setPointerCapture(e.pointerId); } catch {} } d.style.transition = 'none'; d.style.translate = `${dx}px 0px`; d.style.rotate = `${dx * .04}deg`; } };
    d.onpointerup = d.onpointercancel = () => { if (x0 === null) return; x0 = null; if (Math.abs(dx) > 70) k.sonraki(dx); else diz(); };
  });
  k.sonraki = (yon = 1) => { const d = l[0]; cal('page-1', .4); d.style.transition = 'translate .22s,rotate .22s'; d.style.translate = `${Math.sign(yon) * 420}px 0px`; d.style.rotate = `${Math.sign(yon) * 14}deg`; setTimeout(() => { l = [...l.slice(1), d]; diz(); }, sur(210)); };
  diz(); requestAnimationFrame(() => k.classList.add('kartli')); k.kapa = () => { k.classList.remove('kartli'); l.forEach(d => d.animate({ opacity: [1, 0], transform: ['none', 'scale(.8)'] }, { duration: sur(240), fill: 'forwards' })); return 260; }; return k;
}
const don12 = Telefon.prototype.don; Telefon.prototype.don = function () { this.k12 ? this.kartKapat() : don12.call(this); };
const sifirla12 = Telefon.prototype.sifirla; Telefon.prototype.sifirla = function () { this.k12 = null; sifirla12.call(this); const b = this.el.querySelector('.k10.ay').cloneNode(true); b.className = 'k10 sayfa'; b.lastChild.textContent = 'Sayfa'; b.onclick = () => this.don(); this.el.append(b); };

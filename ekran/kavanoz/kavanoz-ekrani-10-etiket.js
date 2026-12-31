// Sekizinci adım: "Masaya dizilsin" + kapak + hep duran kâğıt + sayı kavanozun etiketinde. 09-masa.js üstüne kurulur.
let sec10 = { e: 'baski', s: 'art', b: 'buyuk' };
const BOY = { buyuk: { x: 125, y: 641, k: .42 }, ayni: { x: 142, y: 688, k: .32 } };
const KAGIT10 = (() => { const f = (k, q) => { const a = 74 + k, b = 266 - k, c = 186 + k, d = 312 - k; return `M${a + q} ${c}Q170 ${c + 8} ${b - q} ${c}A${q} ${q} 0 0 0 ${b} ${c + q}V${d - q}A${q} ${q} 0 0 0 ${b - q} ${d}Q170 ${d + 8} ${a + q} ${d}A${q} ${q} 0 0 0 ${a} ${d - q}V${c + q}A${q} ${q} 0 0 0 ${a + q} ${c}Z`; }; return `<path d="${f(0, 12)}" fill="url(#etiketRenk)" stroke="#2A1A1F" stroke-width="2.8"/><path d="${f(7, 8)}" fill="none" stroke="#7A1F3D" stroke-opacity=".8" stroke-width="1.5"/>`; })();
const ADI10 = `<text x="172" y="231" text-anchor="middle" font-family="Inter" font-weight="800" font-size="14" letter-spacing="4.2" fill="#7A1F3D">KELİME</text><path d="M134 244h23M183 244h23" stroke="#7A1F3D" stroke-opacity=".6"/><rect x="167" y="241" width="6" height="6" transform="rotate(45 170 244)" fill="#7A1F3D" opacity=".8"/><text x="170" y="281" text-anchor="middle" font-family="Fr" font-size="32" fill="#2A1A1F">Kavanozu</text>`;
const SAYI10 = n => `<g class="baski"><text x="170" y="254" text-anchor="middle" font-family="Fr" font-size="66" fill="#7A1F3D">${n}</text><text x="170" y="293" text-anchor="middle" font-family="Fr" font-size="33" fill="#2A1A1F">kelime</text></g><g class="kalem" transform="rotate(-3 170 250)" font-family="Noteworthy" font-weight="700" fill="#1F4A8C" text-anchor="middle"><text x="170" y="253" font-size="66">${n}</text><text x="170" y="293" font-size="36">kelime</text></g>`;
const masa10 = {
  ...masa9,
  ciz(T, n, kelime = 0) {
    let c = T.kav.querySelector('.cam9');
    if (!c) { T.kav.innerHTML = `<span class="cam9"><span class="dol"></span><svg class="etk" viewBox="0 0 340 500" width="340" height="500">${KAGIT10}<g class="yaz">${ADI10}</g></svg></span><span class="kapak9">${KAPAK9}</span>`; c = T.kav.firstChild; T.e10 = 0; }
    c.firstChild.innerHTML = kavanoz(n, { etiket: false, kapakli: false }); if (kelime !== T.e10) { T.e10 = kelime; this.etiket(T, kelime); }
  },
  // Etiketin yazısı: 0 ise kavanozun adı, değilse o ayın kelime sayısı.
  etiket(T, n) {
    const e = T.kav.querySelector('.etk'), y = e.lastElementChild, yaz = x => { y.innerHTML = x ? SAYI10(x) : ADI10; };
    if (AZ) return yaz(n);
    if (sec10.s === 'don') { e.animate([{ transform: 'none', easing: 'ease-in' }, { transform: 'scaleX(0)', offset: .5, easing: 'ease-out' }, { transform: 'none' }], 460); return T.sonra(230, () => yaz(n)); }
    if (n && sec10.s === 'art') { const u = n / 5; y.animate({ opacity: [0, 1] }, 260); yaz(5); for (let i = 2; i <= u; i++) T.sonra(200 + i * 34, () => yaz(i * 5)); return; }
    y.animate({ opacity: [1, 0, 1] }, 420); T.sonra(210, () => yaz(n));
  },
  ay(T, m) { masa9.ay.call(this, T, m); T.el.querySelector('.k10.ay').lastChild.textContent = AYLAR[m]; },
};
// Kenardaki kâğıt hep aynı yerde; üstünde dokununca varılacak yer yazar: Deste, Kavanoz ya da sayfa açıkken ay.
const sifirla10 = Telefon.prototype.sifirla; Telefon.prototype.sifirla = function () {
  Object.assign(K9, BOY[sec10.b]); sifirla10.call(this); this.el.querySelectorAll('.ok9,.centik9').forEach(x => x.remove());
  [['deste', 'Deste'], ['kavanoz', 'Kavanoz'], ['ay', 'Mart']].forEach(([k, ad]) => { const b = el(`k10 ${k}`, `<svg viewBox="0 0 12 16" width="11" height="15"><path d="M9 2.5L3.5 8L9 13.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${ad}</span>`, 'button'); this.el.append(b); b.onclick = () => k === 'ay' ? this.don() : k === 'kavanoz' ? this.yol.kav(this) : AZ || this.kav.animate({ translate: ['0', '46px', '0'] }, { duration: 520, easing: 'ease-in-out' }); });
  this.el.classList.add('g-kapak', 'y-yok', 'b-soluk'); giydir(this);
};
function giydir(T) { [...T.el.classList].filter(c => /^e-/.test(c)).forEach(c => T.el.classList.remove(c)); T.el.classList.add(`e-${sec10.e}`); }

// Altı sahne, tek karakter: masadaki saksı.
const ISIK7 = '<div class="isik7"><i></i><i></i><i></i><i></i></div>';
const DUVAR7 = [['Krem', ''], ['Sabah ışığı', 'isikli7'], ['Gül badana', ''], ['Çam yeşili', '']], D0 = RENK5.length;
const yesil7 = { sap: '#6C9160', y1: '#94B882', y2: '#719866' };
RENK5.push({ z: 'radial-gradient(circle at 50% 18%,#FFFBF2,#F3E6D3 62%)', ink: MUR, soluk: '#6A5A5E', vurgu: '#7A1F3D', ...yesil7 }, { z: 'linear-gradient(#F3E2C8,#EBD3B2)', ink: MUR, soluk: '#665348', vurgu: '#7A1F3D', ...yesil7 }, { z: 'linear-gradient(#F8E4E2,#EFCFD0)', ink: MUR, soluk: '#73555C', vurgu: '#7A1F3D', ...yesil7 }, { z: 'linear-gradient(#35554A,#28443A)', ink: '#FBF1DD', soluk: '#BFCDBB', vurgu: '#F3CFA4', sap: '#9CBF88', y1: '#B4D19E', y2: '#8FB57E' });
const masa7 = (e, y, ic = '') => { const m = el(`<div class="masa7" style="top:${y}px">${ic}</div>`); e.append(m); return m; };
const KALEM7 = cizim6(150, 34, `<g transform="rotate(-5 75 17)">${golgeli('M20 10h98v13H20L5 16.500z', '#EBB750', '<path d="M5 16.500l15-6.500v13z" fill="#F3DCCB"/><path d="M5 16.500l6-2.600v5.200z" fill="#2A1A1F"/><path d="M118 10h15v13h-15z" fill="#F0A9A6"/>', 3, 4)}</g>`, 'position:absolute;left:34px;top:16px');
const baksin = pot => (h, u) => { pot.yaz(h); pot.bak(-3 + Math.abs(u - .5), -6 + u * 5); pot.salla(.35); };
function liste7(e, duzen, alt, ayar) { K7 = ayar; ayar5.renk = D0 + ayar7.duvar; e.classList.add('duvar7', 'e7'); e.classList.toggle('isikli7', ayar7.duvar === 1); e.insertAdjacentHTML('beforeend', ISIK7); return ince(e, duzen, { alt, ac: n => kart7(e, n) }); }

/** 1. Köşedeki saksı: sevdiğin ekranın olgun hâli. */
function koseSahne(e, ek = {}) { const C = { dip: 334, y1: 664, ...ek }; const m = masa7(e, 706, ek.masa ?? KALEM7); liste7(e, ek.duzen ?? 'filiz', 622, C); e.append(m); const p = C.pot = saksi7(e, ek.tur ?? ayar7.saksi, 334, 742, 100, 'M'); C.harf = baksin(p); p.onclick = () => ek.pota ? ek.pota() : sans7(e, p); return C; }

/** 2. Önce saksı: açılışta yalnız senin bitkin. Yazınca ya da harfe dokununca köşeye çekilir. */
const YER7 = [[186, 214, 66], [88, 268, 58], [286, 262, 58], [186, 334, 60], [60, 386, 52], [312, 378, 52], [128, 448, 50], [250, 446, 50], [48, 506, 44], [324, 498, 44]];
function onceSahne(e) {
  const git = () => e.classList.contains('ev7') && (e.classList.remove('ev7'), p.yer(334, 742, 100), p.yaz(son), hedef = 0, C.sade = false, C.kenar.boya()), don = () => { e.classList.add('ev7'); C.sade = true; C.kenar.boya(); p.yer(186, 748, 184); p.yaz('kelimeni yaz'); p.bak(0, 0); hedef = 1; kurBitki(); };
  let hedef = 1, u = 0, son = 'M', Q = []; const C = koseSahne(e, { pota: () => e.classList.contains('ev7') ? (git(), e.querySelector('.bas5 input').focus()) : don(), tutuldu: () => git() }), p = C.pot, eski = C.harf; C.harf = (h, v) => { son = h; if (!e.classList.contains('ev7')) eski(h, v); };
  const c = tuval3(393, 784, 'bt7'), kat = el('<div class="bitki7"></div>'); kat.append(c); p.before(kat);
  function kurBitki() {
    const n = [3, 7, 10][ayar7.zaman], kay = [170, 56, 0][ayar7.zaman], l = [...new Set([...kayitli7, 'maintain', 'provide', 'however', 'despite', 'increase', 'reveal', 'lead to', 'although', 'require', 'cause', 'likely', 'develop', 'measure', 'efficient', 'effort'].map(a => typeof a === 'string' ? (SOZLER.find(k => k.kucuk === a) ?? SOZLER.find(k => k.id === a))?.id : a).filter(Boolean))].slice(0, n).map(kelime2);
    kat.querySelectorAll('.k7k').forEach(b => b.remove()); Q = l.map((k, i) => { const [x, y0, b] = YER7[i], y = y0 + kay * (1 - (y0 - 214) / 420), kok = 186 + (x - 186) * .22, d = el(`<button class="k7k" data-id="${k.id}" style="left:${x - 55}px;top:${y - b / 2}px"><i>${miniBros(k, b, false)}</i><b>${k.soz}</b></button>`); d.onclick = () => kart7(e, d); kat.append(d); return { d, x, y, b, Y: kivrim([[kok, 604], [186 + (x - 186) * .5, 604 - (604 - y) * .42], [x + (x < 186 ? -7 : 7), y + (604 - y) * .28], [x, y]]) }; });
  }
  function kare(t) { if (!c.isConnected) return; requestAnimationFrame(kare); u += Math.max(-.045, Math.min(.014, hedef - u)); if (sakin()) u = hedef; const x = c.temiz(); if (u < .01) return Q.forEach(q => q.d.classList.remove('ac7'));
    [...Q].reverse().forEach((q, j) => { const v = ara(0, .8, u * 1.25 - (Q.length - 1 - j) * .02); dal5(x, q.Y, v, { kalin: 3, boy: 25, ara: 32, bas: 70 + j % 3 * 9, son: q.b * .5 + 22, faz: j }); q.d.classList.toggle('ac7', v > .86); }); }
  e.classList.add('gec7'); don(); requestAnimationFrame(kare); C.bitki = kurBitki; setTimeout(() => e.classList.remove('gec7'), 60);
}
/** 3. Asma saksı: Ben'deki altın askıya asılı, dalı aşağı sarkıyor. */
function asmaSahne(e) {
  const C = { ust: 196, y0: 94, tepe: 350 }; liste7(e, 'filiz', 736, C); e.append(el(cizim6(393, 110, '<path d="M332 50L304 92M332 50L360 92" stroke-width="5"/><path d="M332 50L304 92M332 50L360 92" stroke="#EBC36A" stroke-width="2"/><path d="M324-6h16v50h-16z" fill="#E3B14E" stroke-width="2"/><circle cx="332" cy="49" r="7" fill="#FFF3D2" stroke-width="2"/>', 'position:absolute;left:0;top:0;z-index:7;pointer-events:none')));
  const p = C.pot = saksi7(e, ayar7.saksi, 332, 150, 74, 'M'); C.harf = baksin(p); p.classList.add('asili7'); p.onclick = () => sans7(e, p); e.classList.add('asma7');
}
/** 4. Her harfe bir saksı: raftaki saksının boyu o harfteki kelime sayısı kadar. */
function rafSahne(e) {
  const T = Object.keys(SAKSI7), cesit = i => T[(i * 3 + (i / 5 | 0)) % 5], C = koseSahne(e, { tur: 'toprak', pota: () => { e.classList.add('ev7'); } }), enCok = Math.max(...HARFLER.map(h => harfin(h).length)); e.classList.add('ev7', 'raflı7');
  const d = el(`<div class="raf7"><label class="ara7"><input type="text" placeholder="kelimeni yaz" aria-label="Kelime ara" autocomplete="off" spellcheck="false"></label>${[0, 1, 2, 3, 4].map(r => `<div class="kat7r">${HARFLER.slice(r * 5, r * 5 + 5).map((h, j) => { const i = r * 5 + j, b = Math.sqrt(harfin(h).length / enCok), Y = 24 + b * 34; let dl = ''; for (let s = 0; s < 1 + Math.round(b * 4); s++) { const y = 62 - 9 - s * 9; if (y < 62 - Y) break; dl += yaprakSvg(35, y, 15 + b * 6, s % 2 ? 58 : -58); } return `<button data-h="${h}" data-t="${cesit(i)}" aria-label="${h}"><svg viewBox="0 0 70 64" width="70" height="64" fill="none" stroke="${MUR}" stroke-linecap="round" stroke-linejoin="round"><path d="M35 66Q${33 + j} ${62 - Y / 2} 35 ${66 - Y}" stroke-width="3.600"/><path d="M35 66Q${33 + j} ${62 - Y / 2} 35 ${66 - Y}" stroke="${R5().sap}" stroke-width="1.800"/>${dl}${b > .32 ? `<g transform="translate(${35 - 8 - b * 5} ${66 - Y - 8 - b * 5})" stroke="none">${miniBros(cokCikan(harfin(h))[0], 16 + b * 10, false)}</g>` : ''}</svg>${saksiSvg(cesit(i), '', false)}<b>${h}</b></button>`; }).join('')}</div>`).join('')}</div>`); e.append(d);
  const git = (h, t, kay) => { C.pot.cesit(t, h); C.kenar.sec(h); e.classList.remove('ev7'); if (kay && !sakin()) { const a = yerOlc(e, kay), b = yerOlc(e, C.pot); C.pot.animate([{ transform: `translate(${a.x - b.x}px,${a.y - b.y}px) scale(${a.w / b.w})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: 520, easing: 'cubic-bezier(.4,.1,.2,1)' }); } };
  d.onclick = ev => { const b = ev.target.closest('[data-h]'); if (b) git(b.dataset.h, b.dataset.t, b.querySelector('.sk7')); }; d.querySelector('input').oninput = ev => { const g = e.querySelector('.bas5 input'), v = ev.target.value; if (!v) return; ev.target.value = ''; e.classList.remove('ev7'); g.value = v; g.oninput(); g.focus(); };
}
/** 5. Kalemlik: saksının yanında Öğren'in kalemleri. Kalemi çekince yalnız o tür kalıyor, kelimeler onun rengiyle çiziliyor. */
const KAL7 = [['Fiil', 'verb', '#EBCB52'], ['Fiil Öbeği', 'phrasalVerb', '#EFA258'], ['İsim', 'noun', '#F2989B'], ['Sıfat', 'adjective', '#CDA3C6'], ['Zarf', 'adverb', '#9FC3CB'], ['Bağlaç', 'conjunction', '#A8CF89']];
let tur7 = null; const suz7 = l => tur7 ? l.filter(k => k.tur === KAL7[tur7 - 1][1]) : l;
DUZEN.kalem7 = { boyu: l => DUZEN.filiz.boyu(suz7(l)), koy: l => DUZEN.filiz.koy(suz7(l)), ciz: DUZEN.filiz.ciz };
function kalemSahne(e) {
  tur7 = null; const kap = golgeli('M4 40h170v64q0 8-8 8H12q-8 0-8-8z', '#FFFDF7', '<path d="M4 52h170" stroke="#7A1F3D" stroke-width="4"/>', 4, 5), C = koseSahne(e, { duzen: 'kalem7', masa: ' ' }), d = el(`<div class="kal7">${KAL7.map((k, i) => `<button data-i="${i + 1}" aria-label="${k[0]}" aria-pressed="false" style="--r:${k[2]};left:${10 + i * 26.5}px"><i></i></button>`).join('')}${cizim6(186, 118, kap)}<b></b></div>`), yaz = d.querySelector('b'); e.append(d); e.classList.add('kalemli7');
  const goster = () => { d.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === tur7)); yaz.textContent = tur7 ? KAL7[tur7 - 1][0] : 'Hepsi'; const L = e.querySelector('.d5'); L.classList.toggle('fos7', !!tur7); L.style.setProperty('--fos', tur7 ? KAL7[tur7 - 1][2] : ''); L.dataset.bos = !L.querySelector('.s5') && tur7 ? `Bu harfte ${KAL7[tur7 - 1][0].toLocaleLowerCase('tr')} yok.` : ''; }, once = C.harf;
  C.harf = (h, u) => { once(h, u); setTimeout(goster); }; d.onclick = ev => { const b = ev.target.closest('[data-i]'); if (!b) return; tur7 = tur7 === +b.dataset.i ? null : +b.dataset.i; const g = e.querySelector('.bas5 input'); g.value ? g.oninput() : C.kenar.sec(e.querySelector('.acan3 text:last-child').textContent); goster(); }; goster();
}
/** 6. Masaya yayılan sarmaşık: harfler altta, başparmağın altında. */
DUZEN.sade7 = { boyu: l => 176 + l.length * 68 + 190, koy: l => l.map((k, i) => { const b = broBoy(k); return { n: satir5b(k, b, `left:30px;width:336px;top:${150 + i * 68}px;padding-left:62px`, `left:${24 - b / 2}px;top:${25 - b / 2}px`), y: 175 + i * 68 }; }), ciz(x, D, st, s) { D.forEach((q, i) => q.n.classList.toggle('ac5', s > .1 + Math.max(0, (q.y - st - 170) / 68) * .05)); } };
function yayilanSahne(e) { const C = { yatay: 716, kok: [66, 588] }, m = masa7(e, 638); liste7(e, 'sade7', 600, C); e.append(m); const p = C.pot = saksi7(e, ayar7.saksi, 84, 672, 100, 'M'); C.harf = (h, u) => { p.yaz(h); p.bak(-3 + u * 9, 3); p.salla(.35); }; p.onclick = () => sans7(e, p); e.append(C.kenar); e.classList.add('yayilan7'); }

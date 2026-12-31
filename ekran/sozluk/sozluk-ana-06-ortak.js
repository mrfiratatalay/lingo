// Ortak: uygulamanın çizgisi (kalın mürekkep kontur, sert gölge), harf şeridi, liste ve kartın yeni evi.
RENK5.push({ ad: 'tahta', z: 'none', ink: '#F6F0DF', soluk: '#C3D0C2', sap: '#E9E4D0', y1: '#E9E4D0', y2: '#CFD3BD', vurgu: '#F6F0DF' }, { ad: 'saksı', z: 'none', ink: '#2A1A1F', soluk: '#6A5A5E', sap: '#4F7257', y1: '#86A878', y2: '#5E8562', vurgu: '#7A1F3D' });
const MUR = '#2A1A1F', cizim6 = (en, boy, ic, stil = '') => `<svg class="cz6" viewBox="0 0 ${en} ${boy}" width="${en}" height="${boy}" style="${stil}" fill="none" stroke="${MUR}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${ic}</svg>`;
/** Aynı şekil bir de sert gölge olarak altına basılır. */
const golgeli = (yol, renk, ek = '', dx = 4, dy = 6) => `<path d="${yol}" transform="translate(${dx} ${dy})" fill="${MUR}"/><path d="${yol}" fill="${renk}"/>${ek}`;
const vars6 = (e, r = {}) => { const q = { i5: '#2A1A1F', s5: '#6A5A5E', v5: '#7A1F3D', z5: 'none', d5: '#6F8764', ...r }; for (const a in q) e.style.setProperty('--' + a, q[a]); };

/** Harfler bir eşyanın kenarında (cetvel, kurdele, fermuar…). Seçilenin üstünde broş kayar. */
function harf6(kap, e, sinif, secildi) {
  const n = HARFLER.length, d = el(`<div class="hf6 ${sinif}" role="slider" tabindex="0" aria-label="Harfler" aria-valuemin="1" aria-valuemax="${n}">${HARFLER.map(h => `<span>${h}</span>`).join('')}<i>${miniBros(TAM_BROS, 44, false)}<b></b></i></div>`), S = d.lastChild; let sec = -1, basili = false;
  d.yak = h => { const i = HARFLER.indexOf(h); if (i < 0 || i === sec) return; sec = i; S.style.top = `${(i + .5) / n * 100}%`; S.lastChild.textContent = h; d.setAttribute('aria-valuenow', i + 1); d.setAttribute('aria-valuetext', h); };
  const git = i => { i = Math.max(0, Math.min(n - 1, i)); if (i !== sec) { d.yak(HARFLER[i]); secildi(HARFLER[i]); } }, bak = ev => { const r = d.getBoundingClientRect(); git(Math.floor((ev.clientY - r.y) / r.height * n)); };
  d.onpointerdown = ev => { d.setPointerCapture(ev.pointerId); basili = true; d.classList.add('tutuk'); bak(ev); }; d.onpointermove = ev => basili && bak(ev); d.onpointerup = d.onpointercancel = () => { basili = false; d.classList.remove('tutuk'); };
  d.onkeydown = ev => { const f = { ArrowDown: 1, ArrowUp: -1 }[ev.key]; if (f) { ev.preventDefault(); git(sec + f); } }; kap.append(d); return d;
}
/** Liste + harf + arama: `ciz(kelimeler)` eşyanın içini doldurur. */
function sozluk6(e, kap, sinif, ciz) {
  let harf = 'M'; const ust = baslik5(q => { const s = q ? cokCikan(bul(q)) : harfin(harf); ust.classList.toggle('yok', !s.length); if (!s.length) return; harf = s[0].kucuk[0].toUpperCase(); hs.yak(harf); ust.harf(harf); ciz(s, harf); });
  const hs = harf6(kap, e, sinif, h => { harf = h; ust.bosalt(); ust.harf(h); ciz(harfin(h), h); }); e.append(ust); hs.yak('M'); ciz(harfin('M'), 'M'); return { ust, hs };
}
const satir6 = (k, b, i = 0) => `<button class="s6" data-id="${k.id}" style="--g:${Math.min(i, 9) * 35}ms"><i class="b6" style="width:${b}px;height:${b}px">${miniBros(k, b, false)}</i><span><b>${k.soz}</b><em>${k.anlam[0]}</em></span></button>`;
/** Kelime kartı, eşyanın kendi dünyasında açılır. `sahne`: kartın arkasındaki ve üstündeki çizim. */
function kart6(e, n, zemin, arka = '', on = '') {
  const m = n.querySelector('.mini'); kelimeAc(e, kelime2(n.dataset.id), m, 'bros'); const ek = e.querySelector('.kelimeEk'); if (!ek || ek.dataset.ev) return; ek.dataset.ev = 1; ek.classList.add('ek6');
  const z = el(`<div class="zemin6 ${zemin}">${arka}</div>`); ek.prepend(z); z.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, fill: 'backwards' }); if (on) ek.append(el(`<div class="on6">${on}</div>`)); return ek;
}
const tikla6 = (kap, ac) => kap.addEventListener('click', ev => { const s = ev.target.closest('.s6'); if (s) ac(s); });

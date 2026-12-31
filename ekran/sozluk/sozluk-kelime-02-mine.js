// 2. Mineli gül: sekiz yaprak sekiz yıl, her bölme bir sınav. Ben ekranındaki rozetin mine ve altın dili.
const SINAV_SAYISI = [2, 4, 12, 12, 12, 6, 3, 1];
const YAPRAK = 'M0-40C-13-56-45-88-43-117C-41-141-17-148 0-136C17-148 41-141 43-117C45-88 13-56 0-40Z';
const harman = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
/** Yaprağı sınav sayısı kadar eşit bölmeye ayırır; dipten uca sıralı. */
function bolmele(N, tohumu, bicim = YAPRAK, dis = -160) {
  const x = document.createElement('canvas').getContext('2d'), yol = new Path2D(bicim), ic = [], r = tohum(tohumu);
  for (let i = -50; i < 50; i += 2.2) for (let j = dis + 10; j < -34; j += 2.2) if (x.isPointInPath(yol, i, j)) ic.push([i, j]);
  let M = Array.from({ length: N }, () => ic[Math.floor(r() * ic.length)]);
  for (let t = 0; t < 40; t++) { const T = M.map(() => [0, 0, 0]); for (const p of ic) { let b = 0, u = 1e9; M.forEach((m, i) => { const q = (p[0] - m[0]) ** 2 + (p[1] - m[1]) ** 2; if (q < u) { u = q; b = i; } }); T[b][0] += p[0]; T[b][1] += p[1]; T[b][2]++; } M = T.map((q, i) => q[2] ? [q[0] / q[2], q[1] / q[2]] : M[i]); }
  M.sort((a, b) => b[1] - a[1]);
  return M.map((s, i) => { let P = [[-60, dis], [60, dis], [60, -20], [-60, -20]]; M.forEach((o, j) => { if (i === j) return; const nx = o[0] - s[0], ny = o[1] - s[1], f = p => (p[0] - (s[0] + o[0]) / 2) * nx + (p[1] - (s[1] + o[1]) / 2) * ny, Q = []; P.forEach((p, n) => { const q = P[(n + 1) % P.length], a = f(p), b = f(q); if (a <= 0) Q.push(p); if (a * b < 0) { const t = a / (a - b); Q.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); P = Q; }); return 'M' + P.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'z'; });
}
function gul(k, bicim = YAPRAK, sus = '', renkler = i => ['#E9A3AC', i % 2 ? '#8E1F42' : '#A8283F'], { cevap = '#E9AE3A', kenar = '#5a1020' } = {}) {
  const o = ozet(k), id = 'g' + Math.random().toString(36).slice(2, 7), enCok = Math.max(...k.sinav.map(s => s[3]));
  const yaprak = YILLAR.map((y, i) => {
    const S = k.sinav.filter(s => s[1] === y).sort((a, b) => b[3] - a[3]), B = bolmele(SINAV_SAYISI[i], i * 77 + 3, bicim), aci = i * 45;
    const hucre = B.map((yol, j) => { const s = S[j]; const renk = !s ? '#F3E9DB' : s[4] ? cevap : harman(...renkler(i), .18 + .82 * Math.sqrt(s[3] / enCok)); return `<path class="hucre" style="--g:${(.25 + i * .09 + j * .035).toFixed(2)}s" fill="${renk}" d="${yol}"/>`; }).join('');
    return `<g transform="rotate(${aci})"><g class="yap" data-y="${o.yil[i] ? i : ''}"><path d="${bicim}" fill="#EBDFCB" stroke="url(#${id}a)" stroke-width="7"/><g clip-path="url(#${id}k)">${hucre}<g fill="none" stroke="#C99A45" stroke-width="1.9">${B.map(b => `<path d="${b}"/>`).join('')}</g><path d="${bicim}" fill="none" stroke="${kenar}" stroke-opacity=".22" stroke-width="9"/><path d="M-60-160H60V-112Q0-82-60-104Z" fill="url(#${id}c)"/></g><path d="${bicim}" fill="none" stroke="#7d5418" stroke-width=".7" opacity=".55"/></g>
    <text class="yy" transform="translate(0 -164) rotate(${-aci})" y="5">${kisa(y)}</text></g>`;
  }).join('');
  const d = el(`<div class="y2 gul"><svg viewBox="-176 -176 352 352" width="345" height="345"><defs><linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#F7DE9C"/><stop offset=".35" stop-color="#C9973F"/><stop offset=".6" stop-color="#F3D486"/><stop offset="1" stop-color="#A3732A"/></linearGradient>
  <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity=".04"/></linearGradient><radialGradient id="${id}b" cx=".38" cy=".3"><stop stop-color="#fff"/><stop offset="1" stop-color="#F6EADB"/></radialGradient><clipPath id="${id}k"><path d="${bicim}"/></clipPath></defs>
  <g class="cicegi">${yaprak}</g>${sus}<circle r="47" fill="url(#${id}b)" stroke="url(#${id}a)" stroke-width="5"/><circle r="49.700" fill="none" stroke="#7d5418" stroke-width=".7" opacity=".5"/><text class="sayi" y="9">${k.yer}</text><text class="alti" y="26">yerde</text></svg></div>`);
  const sayi = d.querySelector('.sayi'), alti = d.querySelector('.alti'); let secili = null;
  d.basla = () => d.classList.add('basla');
  d.sec = i => { secili = i; d.querySelectorAll('.yap').forEach((g, j) => { g.classList.toggle('secili', i === j); g.classList.toggle('geri2', i != null && i !== j); }); sayi.textContent = i == null ? k.yer : o.yil[i]; alti.textContent = i == null ? 'yerde' : YILLAR[i]; };
  d.onclick = ev => { const g = ev.target.closest('.yap'); if (g?.dataset.y) d.secildi(+g.dataset.y === secili ? null : +g.dataset.y); else if (ev.target.closest('svg') && !g) d.secildi(null); };
  return d;
}

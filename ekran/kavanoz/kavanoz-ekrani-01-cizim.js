// Uygulamadaki gerçek çizimlerin web hâli: uçak (PaperFold.swift), kavanoz (WordJar.swift), ahşap (DeskSurface.swift).
const UCAK = [[0,0.03,"99.5,0.3 99.5,0.3 57.3,16.1 66.2,21.1"],[1,0.03,"99.5,0.5 99.5,0.5 99.5,0.5 99.5,0.5 99.5,0.5 21.3,49.3 0.2,37.5 99.5,0.5"],[1,0.03,"99.4,0.2 99.4,0.2 56.1,27.2 57.2,15.9"],[1,0.35,"99.1,0.1 99.1,0.1 99.1,0.1 99.1,0.1 47.7,32.2 52.6,26.3"],[1,0.35,"66.5,18.9 99.4,0.3 99.4,0.3 66.1,21.1"],[1,0.03,"99.5,0.2 99.5,0.2 74.7,31.6 57.1,28.1 99.5,0.2"],[0,0.03,"99.5,0.2 99.5,0.2 67.0,21.6 74.7,31.6"],[0,0.35,"99.5,0.5 99.5,0.5 99.5,0.5 99.5,0.5 22.0,44.2 21.3,49.3 99.5,0.5 99.5,0.5"],[1,0.37,"99.5,0.5 99.5,0.5 99.5,0.5 99.5,0.5 22.8,50.7 22.0,44.2 99.5,0.5 99.5,0.5"],[1,0.03,"99.5,0.5 99.5,0.5 99.5,0.5 41.2,74.2 22.8,50.7 99.5,0.5 99.5,0.5 99.5,0.5"],[0,0.37,"99.8,0.6 66.8,19.2 67.2,22.0"],[0,0.03,"99.4,0.0 0.1,37.1 0.0,37.8 48.0,32.1"],[0,0.35,"99.3,0.2 52.7,26.5 55.9,27.3"],[0,0.03,"99.6,0.0 99.6,0.0 99.6,0.0 49.2,33.1 40.2,73.6 41.2,73.8 99.6,0.0 99.6,0.0"],[0,0.37,"100.0,0.8 53.4,27.1 49.6,33.8"],[1,0.37,"57.3,28.5 53.2,26.9 53.2,26.9 99.8,0.6"]];
const RENK = ['#FFE02E', '#FF9438', '#5CC4FF', '#FF7DB0', '#6BDD8E', '#B690FF'];
// g: rengin gücü (uygulamada .22; ön yüz beyaz kalır). on: ön yüz de boyansın mı.
const ucak = (w, renk, { g = .22, on = 0, cizgi = 2, ek = '' } = {}) => `<svg class="ucak" ${ek} viewBox="-3 -3 106 80" width="${w}" height="${w * .755}" aria-hidden="true">${UCAK.map(([f, s, p]) =>
  `<g stroke-linejoin="round"><polygon points="${p}" fill="${f ? '#FFFDF7' : '#F1E8D6'}"/><polygon points="${p}" fill="${renk}" opacity="${f ? on : g}"/><polygon points="${p}" fill="#28140A" opacity="${s}"/><polygon points="${p}" fill="none" stroke="#2A1A1F" stroke-width="${cizgi}"/></g>`).join('')}</svg>`;

const rasgele = t => () => { t |= 0; t = t + 0x6D2B79F5 | 0; let r = Math.imul(t ^ t >>> 15, 1 | t); r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r; return ((r ^ r >>> 14) >>> 0) / 4294967296; };

// Yığın: sayfalar sütunlara düşer, en alçak sütun seçilir.
const YIGIN = (() => {
  const r = rasgele(27), w = 73.6, h = 48.7, sut = w * .62, sol = 30.8, sag = 309.2, n = 5, yuk = Array(n).fill(0), out = [];
  while (out.length < 200) {
    let b = 0; for (let i = 0; i < n; i++) if (yuk[i] + r() * 7 < yuk[b]) b = i;
    const x = Math.min(sag - w * .5, Math.max(sol + w * .5, sol + 12 + (b + .5) * sut + (r() - .5) * 9)), y = 467 - yuk[b] - h / 2;
    if (y - h < 182) break;
    yuk[b] += h * .72;
    for (const j of [b - 1, b + 1]) if (j >= 0 && j < n) yuk[j] = Math.max(yuk[j], yuk[b] - h * .8);
    out.push({ x, y, a: (r() - .5) * 57, t: r() < .5 ? -1 : 1 });
  }
  return out;
})();
const yiginUstu = n => Math.min(...YIGIN.slice(0, n).map(s => s.y)) - 22;
const GOVDE = 'M92 72V98C92 137 31 125 31 176V426Q31 473 78 473H262Q309 473 309 426V176C309 125 248 137 248 98V72Z';
const LIFLER = [0, 1, 2, 3].map(i => `<path d="M88 ${41 + i * 9.4}C135 ${36 + i * 9.4} 206 ${46 + i * 9.4} 252 ${40 + i * 9.4}" stroke="#7A4A26" stroke-opacity=".4" stroke-width="1.2" fill="none"/>`).join('');

/* satir: etiketin içine eklenen el yazısı · kapak: kapağa yazılan yazı · arka/on: camın arkasına/önüne eklenen çizim */
function kavanoz(n, { satir = '', kapak = '', on = '', etiket = true, kapakli = true } = {}) {
  const alt = satir ? 312 : 282, o = 12;
  const kagit = (k, q) => { const a = 78 + k, b = 262 - k, c = 188 + k, d = alt - k; return `M${a + q} ${c}Q170 ${c + 8} ${b - q} ${c}A${q} ${q} 0 0 0 ${b} ${c + q}V${d - q}A${q} ${q} 0 0 0 ${b - q} ${d}Q170 ${d + 8} ${a + q} ${d}A${q} ${q} 0 0 0 ${a} ${d - q}V${c + q}A${q} ${q} 0 0 0 ${a + q} ${c}Z`; };
  return `<svg class="kavanoz" viewBox="0 0 340 500" aria-hidden="true">
  <ellipse cx="178" cy="474" rx="152" ry="13" fill="#3B2414" opacity=".3" filter="url(#bulanik)"/>
  <path d="${GOVDE}" fill="#F3F8F4" fill-opacity=".5"/>
  <g clip-path="url(#govde)">${YIGIN.slice(0, n).map((s, i) => `<g transform="translate(${s.x} ${s.y}) rotate(${s.a}) scale(${s.t} 1) translate(-40 -30)">${ucak(80, RENK[i % 6], { g: .4, cizgi: 1.7 })}</g>`).join('')}</g>
  <path d="${GOVDE}" fill="url(#cam)"/><path d="${GOVDE}" clip-path="url(#govde)" fill="none" stroke="#7FB8A2" stroke-opacity=".32" stroke-width="19"/>
  <path d="M52 192C45 282 45 367 55 433" stroke="#fff" stroke-opacity=".8" stroke-width="8.5" stroke-linecap="round" fill="none"/><path d="M289 223V318" stroke="#fff" stroke-opacity=".55" stroke-width="4.7" stroke-linecap="round"/>
  <path d="${GOVDE}" fill="none" stroke="#2A1A1F" stroke-width="3.2" stroke-linejoin="round"/>
  <rect x="83" y="64" width="174" height="16" rx="8" fill="#EEF6F4" stroke="#2A1A1F" stroke-width="3"/>
  ${etiket ? `<path d="${kagit(0, o)}" fill="url(#etiketRenk)" stroke="#2A1A1F" stroke-width="2.4"/><path d="${kagit(7, 8)}" fill="none" stroke="#7A1F3D" stroke-opacity=".85" stroke-width="1.4"/><path d="${kagit(10, 6.5)}" fill="none" stroke="#7A1F3D" stroke-opacity=".55" stroke-width=".8"/>
  <text x="172" y="222" text-anchor="middle" font-family="Inter" font-weight="800" font-size="12.4" letter-spacing="3.8" fill="#7A1F3D">KELİME</text><path d="M138 232h21M181 232h21" stroke="#7A1F3D" stroke-opacity=".6"/><rect x="167.4" y="229.4" width="5.2" height="5.2" transform="rotate(45 170 232)" fill="#7A1F3D" opacity=".8"/>
  <text x="170" y="260" text-anchor="middle" font-family="Fr" font-size="26" fill="#2A1A1F">Kavanozu</text>
  ${satir ? `<path d="M100 295H240" stroke="#7A1F3D" stroke-opacity=".5" stroke-dasharray="1 4" stroke-linecap="round" stroke-width="1.6"/><text x="170" y="291" text-anchor="middle" font-family="Noteworthy" font-weight="700" font-size="19" fill="#1F4A8C" transform="rotate(-2 170 290)">${satir}</text>` : ''}` : ''}
  ${kapakli ? `<rect x="151" y="11" width="38" height="26" rx="9" fill="url(#agac)" stroke="#2A1A1F" stroke-width="3"/><rect x="80.5" y="32" width="179" height="45" rx="9" fill="url(#agac)" stroke="#2A1A1F" stroke-width="3"/>${LIFLER}<path d="M86 36H254" stroke="#FFE7C2" stroke-opacity=".45" stroke-width="4"/>` : ''}
  ${kapak}${on}</svg>`;
}
const TANIMLAR = `<svg width="0" height="0" style="position:absolute"><defs>
<filter id="bulanik" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="puruz" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter>
<filter id="murekkep" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="3" seed="11" result="n"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 -9 0 0 6.7" result="m"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2" result="k"/><feComposite in="k" in2="m" operator="in"/></filter>
<clipPath id="govde"><path d="${GOVDE}"/></clipPath>
<linearGradient id="cam"><stop stop-color="#fff" stop-opacity=".42"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".82" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".28"/></linearGradient>
<linearGradient id="agac" x2="0" y2="1"><stop stop-color="#D3A06A"/><stop offset="1" stop-color="#A8723F"/></linearGradient>
<linearGradient id="etiketRenk"><stop stop-color="#FFF8E8"/><stop offset=".55" stop-color="#FBF1DA"/><stop offset="1" stop-color="#EADBB8"/></linearGradient>
<linearGradient id="tel"><stop stop-color="#BDB3B5"/><stop offset=".5" stop-color="#F4F0F0"/><stop offset="1" stop-color="#A79C9F"/></linearGradient></defs></svg>`;

// Mum mühür: kenarı düzensiz leke, ortasında çerçeve halka ve yazı.
function muhur(w, yazi = 'K', renk = '#B3261E', acik = 0) {
  let d = ''; for (let i = 0; i < 60; i++) { const a = i / 60 * 6.2832, r = 41 * (1 + .07 * Math.sin(a * 5 + .6) + .04 * Math.sin(a * 9 + 1.3)); d += `${i ? 'L' : 'M'}${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`; }
  return `<svg class="muhur" viewBox="0 0 100 104" width="${w}" height="${w * 1.04}" aria-hidden="true"><path d="${d}Z" transform="translate(2 4)" fill="#3a0c08" opacity=".45"/><path d="${d}Z" fill="${renk}"/><path d="${d}Z" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="4"/><path d="M20 38Q28 18 50 15" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="50" cy="50" r="27" fill="#000" fill-opacity=".1" stroke="#000" stroke-opacity=".28" stroke-width="2.4"/><circle cx="51" cy="51.5" r="27" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.3"/><text x="51" y="61.5" text-anchor="middle" font-family="Fr" font-size="30" fill="#fff" fill-opacity=".3">${yazi}</text><text x="50" y="60" text-anchor="middle" font-family="Fr" font-size="${acik ? 36 : 30}" fill="${acik ? '#FFE9D6' : '#000'}" fill-opacity="${acik || .5}">${yazi}</text></svg>`;
}
const yildiz = `<svg class="yildiz" viewBox="-20 -20 40 40" width="40"><path d="${[...Array(10)].map((_, i) => { const r = i % 2 ? 8.5 : 17, a = -Math.PI / 2 + i * Math.PI / 5; return (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1); }).join('')}Z" fill="#F0C258" stroke="#9A6B12" stroke-width="1.8" stroke-linejoin="round"/></svg>`;

// Ahşap ve kâğıt dokusu bir kez çizilir, CSS değişkeni olur.
(() => {
  const r = rasgele(53), c = document.createElement('canvas'); c.width = c.height = 540; const x = c.getContext('2d');
  [0, .05, -.05].forEach((t, i) => { x.fillStyle = t >= 0 ? `rgba(255,255,255,${t})` : `rgba(90,50,20,${-t})`; x.fillRect(i * 180, 0, 180, 540); });
  for (let i = 0; i < 150; i++) {
    const x0 = r() * 540, a = .6 + r() * 3.9, k = 1 + Math.floor(r() * 3), f = r() * 6.28, b = Math.floor(x0 / 180) * 180;
    x.save(); x.beginPath(); x.rect(b + 1.5, 0, 177, 540); x.clip(); x.beginPath();
    for (let y = 0; y <= 540; y += 4) x.lineTo(x0 + a * Math.sin(y / 540 * 6.2832 * k + f), y);
    x.strokeStyle = r() < .75 ? `rgba(107,64,28,${.05 + r() * .11})` : `rgba(255,245,219,${.05 + r() * .07})`; x.lineWidth = .35 + r() * 1.25; x.stroke(); x.restore();
  }
  for (let i = 0; i < 3; i++) { x.fillStyle = 'rgba(69,38,15,.34)'; x.fillRect(i * 180, 0, 1.4, 540); x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(i * 180 + 1.4, 0, 1, 540); }
  document.documentElement.style.setProperty('--ahsap', `url(${c.toDataURL()})`);
  const p = document.createElement('canvas'); p.width = p.height = 220; const y = p.getContext('2d');
  for (let i = 0; i < 2600; i++) { y.fillStyle = `rgba(115,92,69,${.02 + r() * .06})`; y.fillRect(r() * 220, r() * 220, .4 + r() * .8, .4 + r() * .8); }
  document.documentElement.style.setProperty('--gren', `url(${p.toDataURL()})`);
})();

// Suluboya parçaları: çiçek, yaprak ve boyanmış harf. Çiçek fırçası 02-cicek.js'teki gelinciğin aynısı.
const BOYA = [['#F2A477', '#CF5F5A'], ['#E9808A', '#A63A50'], ['#F1BC55', '#C9761E'], ['#E2553D', '#9C1F35'], ['#F3B9A8', '#D9707E']];
const boyaDepo = new Map(), depoda = (ad, yap) => { if (!boyaDepo.has(ad)) boyaDepo.set(ad, yap()); return boyaDepo.get(ad); };
/** Tam açmış çiçeğin resmi (240'lık tuval, ortası 120,120, yarıçapı 104). */
const cicekResmi = (renk, tur) => depoda(`c${renk}-${tur}`, () => {
  const r = tohum(renk * 71 + tur * 13 + 9), S = Array.from({ length: 5 }, () => yaprakBoya(r, ...BOYA[renk]));
  return tuval(x => {
    x.translate(120, 120); x.scale(1, .92);
    for (const alt of [true, false]) S.forEach((p, i) => { x.save(); x.rotate((i * 2 % 5) / 5 * 6.283 + tur); x.scale(.52, .52); x.globalAlpha = .93; x.globalCompositeOperation = alt ? 'source-over' : 'multiply'; x.drawImage(alt ? altlik(p) : p, -120, -216); x.restore(); });
    x.scale(.27, .27); x.drawImage(gobekBoya(r, renk === 3), -120, -120);
  });
});
/** Tek yeşil yaprak; dibi (120,226). */
const yesilResmi = tur => depoda('y' + tur, () => {
  const r = tohum(tur * 37 + 5), [a, b] = [['#93AB6C', '#55743F'], ['#A9B97C', '#6E8548'], ['#7E9E78', '#46684C']][tur % 3];
  return tuval(x => {
    const ana = boz([[120, 228], [96, 180], [84, 120], [98, 62], [122, 12], [146, 66], [156, 122], [142, 182]], .22, r, 2);
    for (let i = 0; i < 18; i++) { x.fillStyle = i % 4 === 3 ? b : a; x.globalAlpha = .085; cizYol(x, boz(ana, .4, r, 3)); x.fill(); }
    x.strokeStyle = b; x.globalAlpha = .4; x.lineWidth = 2; x.beginPath(); x.moveTo(120, 226); x.quadraticCurveTo(114, 120, 122, 26); x.stroke(); x.globalAlpha = .22; cizYol(x, boz(ana, .15, r, 2)); x.stroke();
  });
});
/** Suluyla boyanmış iri harf (480'lik tuval). */
const harfResmi = h => depoda('h' + h, () => tuval(x => {
  const r = tohum(h.charCodeAt(0) * 5); x.font = '400px Fr'; x.textAlign = 'center'; x.fillStyle = '#7A1F3D';
  for (let i = 0; i < 7; i++) { x.globalAlpha = .34; x.fillText(h, 240 + (r() - .5) * 5, 382 + (r() - .5) * 5); }
  x.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 26; i++) { const a = r() * 480, b = r() * 480, s = 40 + r() * 90, g = x.createRadialGradient(a, b, 0, a, b, s), c = ['#C8475A', '#E08A6A', '#5B1230', '#A62C48'][i % 4]; g.addColorStop(0, c); g.addColorStop(1, c + '00'); x.globalAlpha = .42; x.fillStyle = g; x.fillRect(0, 0, 480, 480); }
  x.globalAlpha = .3; x.strokeStyle = '#4a0d25'; x.lineWidth = 5; x.strokeText(h, 240, 382);
}, 480, 480));
const bas = (x, resim, px, py, boy, don = 0, dip = 120) => { x.save(); x.translate(px, py); x.rotate(don); x.scale(boy / 240, boy / 240); x.drawImage(resim, -120, -dip); x.restore(); };
/** Kökten uca büyüyen sap; `t` 0-1. */
function sapCiz(x, [ax, ay], [bx, by], [cx, cy], t, kalin = 2.6) {
  if (t <= 0) return; x.save(); x.lineCap = 'round'; x.strokeStyle = '#7C9152'; x.lineWidth = kalin; x.globalAlpha = .85; x.beginPath(); x.moveTo(ax, ay);
  for (let i = 1; i <= 24; i++) { const u = i / 24 * t, v = 1 - u; x.lineTo(v * v * ax + 2 * v * u * bx + u * u * cx, v * v * ay + 2 * v * u * by + u * u * cy); } x.stroke(); x.restore();
}
/** `sn` saniye boyunca her karede çizer; ekran değişince kendi durur. */
function canlandir(c, sn, ciz) {
  if (sakin()) return ciz(1); let b = 0;
  const kare = t => { if (!c.isConnected) return; b ||= t; const u = Math.min(1, (t - b) / 1000 / sn); ciz(u); if (u < 1) requestAnimationFrame(kare); }; requestAnimationFrame(kare);
}

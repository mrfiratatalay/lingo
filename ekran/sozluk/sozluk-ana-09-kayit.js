// Kaydedilen kelimeler, harf şeridi ve yaprak damgası.
const ILK8 = ['maintain', 'however', 'despite', 'reveal', 'lead to', 'although', 'require', 'cause', 'measure'], BOY8 = [[0, 'İlk gün'], [3, '3 kelime'], [9, '9 kelime'], [40, '40 kelime']];
let kayitli8 = []; const kayitKur8 = () => { const a = ILK8.map(s => SOZLER.find(k => k.kucuk === s)).filter(Boolean); kayitli8 = [...a, ...cokCikan(SOZLER).filter(k => !a.includes(k))].slice(0, ayar8.boy); }; kayitKur8();
const HARF8 = ['♥', ...HARFLER];
/** Yaprak: arkasından ışık vuran, damarlı, kenarı mürekkepli. Bir kez boyanır, sonra damga gibi basılır. */
const damga9 = {}, yapDamga9 = (tur, t, kucuk) => damga9[tur + t + kucuk] ??= (() => {
  const c = document.createElement('canvas'); c.width = c.height = 150; const x = c.getContext('2d'), y = YAP8[tur], [a, b, d] = [['#C3DD97', '#7FB06C', '#4F8453'], ['#AFD08D', '#6FA163', '#44784B'], ['#D3E3A0', '#94BC74', '#5F9159']][t];
  x.translate(75, 136); x.scale(1.16, 1.16); x.lineJoin = x.lineCap = 'round'; const g = x.createLinearGradient(-34, -90, 26, 0); g.addColorStop(0, a); g.addColorStop(.55, b); g.addColorStop(1, d); x.fillStyle = g; x.fill(y.p);
  x.save(); x.clip(y.p); x.fillStyle = '#2F5E3E'; x.globalAlpha = .24; x.fill(y.q); x.globalAlpha = .5; x.strokeStyle = '#F2F7D2'; x.lineWidth = kucuk ? 4 : 2.6; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-2, -50, 0, -92); x.stroke();
  if (!kucuk) { x.lineWidth = 1.5; x.globalAlpha = .42; for (let i = 0; i < 5; i++) for (const q of [-1, 1]) { x.beginPath(); x.moveTo(0, -14 - i * 15); x.quadraticCurveTo(q * 14, -24 - i * 15, q * 30, -38 - i * 15); x.stroke(); } x.globalAlpha = .55; x.lineWidth = 4; x.strokeStyle = '#FBFFE6'; x.beginPath(); x.moveTo(-21, -36); x.quadraticCurveTo(-24, -60, -10, -80); x.stroke(); }
  x.restore(); x.strokeStyle = MUR; x.lineWidth = kucuk ? 8.5 : 5.4; x.stroke(y.p); return c;
})();
yap8 = function (x, px, py, boy, a, i) { if (boy <= 1.5) return; const o = boy * YAP8[ayar8.yaprak].en / 116; x.save(); x.translate(px, py); x.rotate(a); x.drawImage(yapDamga9(ayar8.yaprak, i % 3, boy < 18), -75 * o, -136 * o, 150 * o, 150 * o); x.restore(); };

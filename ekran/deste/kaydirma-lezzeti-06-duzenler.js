// Kelime ile cevap tek parça: birlikte yürür, birlikte büyür, görünen yerin ortasında durur.
const TAKIM = { sol: ['#C92F4E', '#EA6238'], yukari: ['#DC8A1C', '#D65B3E'], sag: ['#239A5C', '#74B43A'] };
const DUZENLER = [
  { ad: 'Kitap kapağı', ne: 'Kelime başlık olur, cevap altında ince ve eğik durur. İkisi de ortalı, etrafı boş. Başka hiçbir şey yok.', arti: 'En sade ve en rahat okunan. Boyanın güzelliği öne çıkar.', eksi: 'Sakin bir form; gösteriş boyaya kalır.', oneri: 1 },
  { ad: 'Beyaz yuvarlak', ne: 'Cevap yazıyla değil, çizimle söylenir. Kelimenin altındaki yuvarlak boyasız kalır, içinde düğmedeki işaret boyanın renginde durur.', arti: 'Okumadan anlarsın. Alttaki düğmeyle aynı işaret.', eksi: 'İşareti ilk kez gören biri düğmeye bakmak zorunda.' },
  { ad: 'Defter etiketi', ne: 'Okul defterinin üstündeki beyaz etiket. Kelime kendi bordosuyla, cevap boyanın rengiyle yazılır.', arti: 'Kelime kendi renginde kalır. Tanıdık ve sıcak.', eksi: 'Boyanın üstüne bir eşya daha koyuyor.' },
];
const kutu = (x, l, t, w, h, r) => { x.beginPath(); x.roundRect(l, t, w, h, r); };
// x kanalları: kırmızı = beyaz kâğıt/yazı, yeşil = bordo mürekkep, mavi = boyanın koyusu.
function kompozisyon(n, k) {
  const { satir, en } = satirla(k.kelime, k.boy), H = satir.length * k.boy * 1.15, c = 22 + en / 2, dip = k.ust + H / 2;
  const cevap = YON[k.yon].soz, olc = (f, m) => { olcer.font = f; return olcer.measureText(m).width; };
  const kelime = (x, renk) => { x.fillStyle = renk; x.font = `${k.boy}px Fr`; x.textAlign = 'center'; x.textBaseline = 'middle'; satir.forEach((s, i) => x.fillText(s, c, k.ust + (i - (satir.length - 1) / 2) * k.boy * 1.15)); };
  const yazi = (x, renk, boy, y, kalin) => { x.fillStyle = x.strokeStyle = renk; x.font = `${boy}px FrI`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText(cevap, c, y); x.lineWidth = kalin; x.lineJoin = 'round'; x.strokeText(cevap, c, y); };
  if (n === 2) {
    const W = Math.max(en, olc('29px FrI', cevap)) + 52, t = k.ust - H / 2 - 18, h = H + 78;
    return { c, en: W, tepe: t, dip: t + h, buyu: 1.12, golge: 1, ciz(x) {
      x.fillStyle = '#f00'; kutu(x, c - W / 2, t, W, h, 13); x.fill();
      x.strokeStyle = '#00f'; x.lineWidth = 1.8; kutu(x, c - W / 2 + 6, t + 6, W - 12, h - 12, 8); x.stroke();
      kelime(x, '#0f0'); yazi(x, '#00f', 29, dip + 37, .7);
      x.lineWidth = 1.2; x.globalAlpha = .55; x.beginPath(); x.moveTo(c - W / 2 + 22, dip + 7); x.lineTo(c + W / 2 - 22, dip + 7); x.stroke(); x.globalAlpha = 1;
    } };
  }
  if (n === 0) return { c, en: Math.max(en, olc('28px FrI', cevap)), tepe: k.ust - H / 2 + 6, dip: dip + 40, buyu: 1.3,
    ciz(x) { kelime(x, '#f00'); yazi(x, '#f00', 28, dip + 30, .8); } };
  return { c, en: Math.max(en, 96), tepe: k.ust - H / 2, dip: dip + 106, buyu: 1.25,
    ciz(x) {
      kelime(x, '#f00'); x.fillStyle = '#f00'; x.beginPath(); x.arc(c, dip + 62, 44, 0, 7); x.fill();
      x.save(); x.strokeStyle = '#00f'; x.lineWidth = k.yon === 'yukari' ? 2 : 2.7; x.lineCap = x.lineJoin = 'round'; const o = 1.75; x.translate(c - 16 * o, dip + 62 - (k.yon === 'sag' ? 15.4 : k.yon === 'sol' ? 14.5 : 16) * o); x.scale(o, o); x.stroke(new Path2D(CIZGI[k.yon])); x.restore();
    } };
}

// Her ekranın kabukla konuştuğu yer. Bugün hep 25 Mart 2027: örnek hesap üç aydır çalışıyor.
const DINLE = {}, KABUK = window.parent !== window; let D = { ad: 'Ayşe Yılmaz', sinav: 4, uye: false, bitti: false };
const soyle = (ne, veri = {}) => KABUK ? parent.postMessage({ ne, veri, kim: EKRANIM }, '*') : console.log('→', ne, veri);
addEventListener('message', e => { const m = e.data; if (!m || !m.ne) return; if (m.D) D = m.D; DINLE[m.ne]?.(m.veri || {}); });
{
  const Asil = Date, fark = Asil.UTC(2027, 2, 25, 6, 41) - Asil.now();
  window.Date = class extends Asil { constructor(...a) { a.length ? super(...a) : super(Asil.now() + fark); } static now() { return Asil.now() + fark; } };
}
/** Kelimenin kendi kaydı varsa o, yoksa telefonun İngilizce sesi. */
function seslendir(soz, erkek) {
  const f = typeof SESDOSYA !== 'undefined' && SESDOSYA[soz]; seslendir.a?.pause();
  if (f) { const a = seslendir.a = new Audio(`../veri/ses/${f[erkek ? 1 : 0]}.m4a`); a.play().catch(() => {}); return; }
  if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(soz.replace('…', ' ')); u.lang = 'en-GB'; u.rate = .95; speechSynthesis.speak(u);
}
const SESKUTU = {};
function ses(ad, g = .5) { const a = SESKUTU[ad] ??= new Audio(`../kaynak/ses/${ad}.wav`); a.volume = g; a.currentTime = 0; a.play().catch(() => {}); }
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('load', () => { const h = () => soyle('hazir'); window.HAZIR ? HAZIR.then(h) : h(); });
const AYADI = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
/** Ben ekranındaki sınav listesiyle aynı sıra: [oturum, ad, ay, gün]. */
const SINAVLAR_K = [[1, 'e-YDS', 0, 16], [2, 'e-YDS', 1, 6], [1, 'YDS', 2, 28], [4, 'e-YDS', 3, 24], [6, 'e-YDS', 5, 26], [9, 'e-YDS', 7, 21], [10, 'e-YDS', 8, 25], [11, 'e-YDS', 9, 16], [2, 'YDS', 10, 21], [12, 'e-YDS', 11, 18]];
const ilkAd = () => (D.ad || 'Aday').trim().split(/\s+/)[0];

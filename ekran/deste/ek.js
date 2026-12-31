// Desteyi kabuğa bağlar: kaydırma dersi, geri alma, kapatma.
document.body.insertAdjacentHTML('afterbegin', BOYALAR);
KELIMELER.push(...desteKur(null, 0)); const $ = s => document.querySelector(s); let ders = 0, dersGor = true, desteNo = 0;
const el = {}, derssiz = () => { clearTimeout(ders); dersGor = false; el.t?.dur(); };
const ana = telefon(suluboya(() => ({ nereden: 'kenar', kivam: 'sulu', karar: 'dalga', renkler: TAKIM, duzen: 0 })), { dokundu: derssiz }); el.t = elTak(ana); el.t.dur();
$('#yuva').append(ana.tel); ana.tel.style.transform = 'scale(1.0229,1.0258)';
const [carpi, geri] = ana.tel.querySelectorAll('.ust .yuvarlak'); carpi.onclick = () => { derssiz(); ses('close', .4); soyle('desteKapat'); };
geri.onclick = () => { const g = GECMIS.pop(); if (!g) return; KELIMELER.splice(0, 9, ...g[0]); BITEN = g[1]; ses('page-3', .5); ana.yenile(); };
DINLE.goster = v => {
  DESTE = desteKur(v.kalemler, desteNo++); KELIMELER.splice(0, 9, ...DESTE); GECMIS.length = 0; BITEN = 0; ana.yenile();
  ana.tel.querySelector('.kart').animate([{ translate: '0 760px', rotate: '8deg' }, { translate: '0 0', rotate: '0deg' }], { duration: 480, easing: 'cubic-bezier(.2,.9,.3,1.05)' }); ses('riffle', .5);
  clearTimeout(ders); if (dersGor) ders = setTimeout(() => dersGor && el.t.oynat(), 4000);
};
DINLE.gizle = () => { clearTimeout(ders); el.t.dur(); };
window.HAZIR = Promise.all(['20px Fr', '20px FrI', '20px Kalam'].map(f => document.fonts.load(f, 'ığş'))).then(() => Boya.unut());

// Akış: açılış → Öğren masası → deste → oyun → deftere yazma → kavanoz; Sözlük, Ben, çıkmış sorular ve Pro bileti.
const D = { ad: 'Ayşe Yılmaz', foto: true, sinav: 4, uye: false, bitti: false, bugun: 0, deste: 0, plan: 'yil' };
let sekme = 'ogren', cubukGizli = new Set(), ilkDeste = true, donus = null;
const cubuk = () => { $('#cubuk').classList.toggle('yok', cubukGizli.size > 0); $('#ayBitir').hidden = sekme !== 'ben' || cubukGizli.size > 0; };
const gizle = (k, v) => { v ? cubukGizli.add(k) : cubukGizli.delete(k); cubuk(); };
const ZEMIN = { ogren: '#E0BE8E', pratik: '#F3E6D3', sozluk: '#CFE3E4', ben: '#B2CDBA' };
const zemin = r => { document.body.style.background = r; };
const tik = ad => { const a = new Audio(`kaynak/ses/${ad}.wav`); a.volume = .4; a.play().catch(() => {}); };

function sekmeAc(s) {
  const eski = sekme; sekme = s; document.querySelectorAll('[data-sekme]').forEach(b => b.classList.toggle('acik', b.dataset.sekme === s)); zemin(ZEMIN[s]);
  const L = { ogren: ['masa', 'kavanoz'], pratik: ['pratik'], sozluk: ['sozluk'], ben: ['ben'] };
  if (eski !== s) L[eski].forEach(a => kapa(a, false)); L[s].forEach(a => ac(a)); if (s === 'ogren') konum(p); cubuk();
}
$('#cubuk').onclick = e => { const b = e.target.closest('[data-sekme]'); if (!b) return; tamEkran(); if (b.dataset.sekme !== sekme) { tik('select'); sekmeAc(b.dataset.sekme); } };
$('#ayBitir').onclick = () => yolla('ben', 'ayBitir');

// Masa ile kavanoz köşesi yan yana durur; masa kaydıkça kavanoz da gelir.
let p = 0; const konum = q => { p = q; const f = EKRAN.kavanoz?.f; if (f) { f.style.transform = `translateX(${402 * (1 - q)}px)`; f.style.visibility = q <= .001 && !yaziliyor ? 'hidden' : ''; } };
let yaziliyor = false;
function deftereYaz(kelimeler) {
  yaziliyor = true; gizle('defter', true); yolla('masa', 'bosalt', { bos: true }); EKRAN.kavanoz.f.style.transform = 'none'; EKRAN.kavanoz.f.style.visibility = ''; yolla('kavanoz', 'yaz', { kelimeler });
}
const OL = {
  hazir: (v, kim) => EKRAN[kim]?.tamam(),
  // açılış
  tamekran: () => tamEkran(),
  basla(v) { Object.assign(D, v); D.foto = false; sekmeAc('ogren'); setTimeout(() => kapa('acilis'), 500); setTimeout(onYukle, 1200); },
  // Öğren
  masaKaydi: v => { if (!yaziliyor) konum(v.p); },
  kavanozCek: v => yolla('masa', 'cek', v),
  masayaDon: () => yolla('masa', 'git', { p: 0 }),
  kavanozAcik: v => { gizle('kavanoz', v.acik); yolla('masa', 'kavanozAcik', v); },
  kavanozaKay() { yolla('masa', 'git', { p: 1, sure: 950 }); },
  yazildi() { yaziliyor = false; konum(1); yolla('masa', 'bosalt', { bos: false }); gizle('defter', false); },
  yeniDeste(v) { if (!ilkDeste && !D.uye) return teklif(); D.kalemler = v.kalemler; gizle('deste', true); ac('deste', v); },
  desteBitti(v) { ac('oyun', v); setTimeout(() => kapa('deste', false), 320); },
  desteKapat() { kapa('deste'); gizle('deste', false); },
  oyunBitti(v) { ilkDeste = false; D.bugun++; D.bitti = true; kapa('oyun'); gizle('deste', false); if (sekme !== 'ogren') sekmeAc('ogren'); yolla('masa', 'desteBitti'); deftereYaz(v.kelimeler); },
  oyunKapat() { kapa('oyun'); gizle('deste', false); },
  // Çıkmış sorular her yerden aynı ekranla açılır
  cikmis(v, kim) { donus = kim; gizle('poset', true); ac('poset', v); },
  cikmisKapat() { kapa('poset'); gizle('poset', false); if (donus) yolla(donus, 'dondu'); },
  kelimeAcik: v => gizle('kelime', v.acik),
  // Ben ve Pro
  kisi(v) { Object.assign(D, v); },
  uyeOldu(v) { D.uye = true; Object.assign(D, v); yolla('masa', 'uye'); },
  teklif: () => teklif(),
  biletKapat() { kapa('bilet'); gizle('bilet', false); },
  biletAlindi(v) { D.uye = true; D.plan = v.plan; kapa('bilet'); gizle('bilet', false); yolla('masa', 'uye'); yolla('ben', 'uye'); },
};
function teklif() { gizle('bilet', true); ac('bilet'); }
addEventListener('message', e => { const m = e.data; if (m && OL[m.ne]) OL[m.ne](m.veri || {}, m.kim); });
/** Kullanıcı masaya bakarken öteki ekranlar sırayla, sessizce yüklenir. */
let yuklendi = false;
async function onYukle() { if (yuklendi) return; yuklendi = true; for (const a of ['deste', 'sozluk', 'ben', 'oyun', 'poset', 'pratik', 'bilet']) { await yukle(a); await new Promise(r => setTimeout(r, 250)); } }
// Deneme kolaylığı: #ben, #sozluk gibi bir adres açılışı atlar.
const adres = location.hash.slice(1);
if (ZEMIN[adres]) { sekmeAc(adres); if (adres === 'ogren') setTimeout(onYukle, 1200); } else { gizle('acilis', true); zemin('#FBF5EC'); ac('acilis').then(() => Promise.all([yukle('masa'), yukle('kavanoz')])).then(onYukle); const b = OL.basla; OL.basla = v => { b(v); gizle('acilis', false); }; }

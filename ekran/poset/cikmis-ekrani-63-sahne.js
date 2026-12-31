// Bütün görüntü beş sayıdan çıkar: yirt (px), cik, kalk, fos, not. Aynı sayılar "Adım adım" karelerini de çizer.
const PX = 32, PY = 152, KY = PY + YIRTIK + 15; // poşetin ve içindeki kitapçığın yeri
const BAS = 30; // bandın ucu baştan bu kadar kalkıktır
const karis = (a, b, t) => a + (b - a) * t, yum = t => yumusak(0, 1, t);
const UST = 'M0,0 Q150,40 300,0 V13 Q150,36 0,13Z', ALT = 'M0,37 Q150,12 300,37 V50 Q150,8 0,50Z';

const kelimePunto = k => {
  const kisa = k.length <= 13, uzun = Math.max(...k.split(' ').map(s => s.length));
  return kisa ? Math.min(66, 326 / (k.length * .56)) : Math.min(44, 326 / (uzun * .56));
};
const kapakYaz = w => {
  const p = kelimePunto(w.kelime), n = w.anlamlar.length;
  return `<div class="doku"><div class="nokta"></div><div class="golge"></div>
    <div class="bas"><i></i><i></i><i class="d"></i><i></i><i></i><br>Çıkmış Sorular</div>
    <svg class="serid" viewBox="0 0 300 50" preserveAspectRatio="none"><path d="${ALT}" fill="url(#yes)"/><path d="${UST}" fill="url(#lac)"/></svg>
    <div class="sag">YABANCI DİL BİLGİSİ<br>SEVİYE TESPİT SINAVI<div class="kel" style="font-size:${p.toFixed(1)}px"><span>${w.kelime}</span></div>
      <div class="say">${w.toplam === 1 ? 'Sınavda 1 kez çıktı' : `Sınavda ${w.toplam} yerde çıktı`}</div></div>
    ${n > 1 ? `<div class="not" style="font-size:${n > 3 ? 17 : 20}px">${w.anlamlar.map(a => `<p><b>${a.n}</b>${a.ad}</p>`).join('')}</div>` : ''}
    <div class="ipu">Yukarı kaydır</div></div><div class="tel1" style="top:23%"></div><div class="tel1" style="top:70%"></div>`;
};
const soruYazEski = w => `<div class="soru"><div class="serit"><span class="x">×</span><span class="a">${w.soru.kod}</span><span class="b">TEST OF ENGLISH</span><span class="c"></span></div>
  <div class="orta"><div class="yon">Choose the best word or expression to fill the space.</div><div class="metin"><span>${w.soru.no}.</span><div>${w.soru.metin}</div></div>
  <div class="sik">${w.soru.sik.map((s, i) => `<p>${'ABCDE'[i]}) ${s}</p>`).join('')}</div></div>
  <div class="alt"><i>Go on to the next page.</i><b>${w.soru.sira} / ${w.burada}</b></div></div>`;

/** Masanın damarı; bir kez çizilir. */
const damar = (() => { let u; return () => { if (u) return u;
  const c = document.createElement('canvas'), g = c.getContext('2d'), r = rastgele(5), n = gurultu(3); c.width = 390; c.height = 844;
  for (let i = 0; i < 150; i++) { const x0 = r() * 400; g.strokeStyle = `rgba(122,74,26,${.05 + r() * .16})`; g.lineWidth = .4 + r() * 1.2; g.beginPath(); for (let y = 0; y <= 844; y += 14) g.lineTo(x0 + n(x0 * .02, y * .004) * 34, y); g.stroke(); }
  return u = c.toDataURL(); }; })();

class Sahne {
  constructor(kok, olcek) {
    kok.innerHTML = `<div class="cer" style="width:${390 * olcek}px;height:${844 * olcek}px;--yk:${54 * olcek}px"><div class="tel" style="transform:scale(${olcek})"></div></div>`;
    this.tel = kok.querySelector('.tel'); this.olcek = olcek;
  }
  kur(w, kapali) {
    this.w = w; this.kapali = kapali;
    ['--r', '--f', '--k'].forEach((a, i) => this.tel.style.setProperty(a, w.renk[i]));
    this.tel.innerHTML = `<img class="damar" src="${damar()}" alt="" draggable="false">${soruYaz(w)}<div class="kit">${kapakYaz(w)}</div>${kapali ? '<div class="pos"></div><canvas class="bant" width="780" height="1688"></canvas>' : ''}`;
    const bul = s => this.tel.querySelector(s);
    this.soru = bul('.soru'); this.kit = bul('.kit'); this.pos = bul('.pos'); this.bant = bul('.bant'); this.ipu = bul('.ipu'); this.not = [...this.tel.querySelectorAll('.not p')];
    if (kapali) {
      const c = document.createElement('canvas'); c.width = PW * KAT; c.height = PH * KAT; c.getContext('2d').drawImage(plastik(), 0, 0);
      c.style.cssText = `left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;filter:drop-shadow(0 9px 9px #3b241447)`; this.pos.append(c);
    }
    this.ciz({ yirt: BAS, kivrim: .055, cik: kapali ? 0 : 1, kalk: 0, fos: 0, not: 0, gel: 0 });
  }
  ciz(yeni) {
    const d = this.d = { ...this.d, ...yeni }, { cik, kalk } = d;
    // önce poşetten biraz yükselir, sonra büyür
    const yuk = yum(Math.min(1, cik / .42)), buy = yum(Math.max(0, (cik - .34) / .66)), s = karis(.758, 1, buy);
    const x = karis(PX + 19, 8, buy), y = karis(KY - 52 * yuk, 54, buy) + d.gel * 820 - kalk * 900, boy = karis(556, 772, buy);
    this.kit.style.height = boy + 'px';
    this.kit.style.transform = `translate(${x}px,${y}px) scale(${s}) rotate(${-kalk * 5}deg)`;
    // yaprak sayısı kadar kalınlık
    const kat = Math.min(6, 1 + Math.ceil(Math.sqrt(this.w.burada) * .75)), k = [];
    for (let i = 1; i <= kat; i++) k.push(`${i * 1.3}px ${i * 1.3}px 0 ${i % 2 ? '#d3cabb' : '#fbf8f2'}`);
    const u = kat * 1.3 + 4 + buy * 4 + kalk * 14; k.push(`${u * .4}px ${u}px ${u * 2}px rgba(59,36,20,${karis(.34, .4, buy)})`);
    this.kit.style.boxShadow = k.join(',');
    this.kit.style.setProperty('--fos', d.fos * 100 + '%');
    this.ipu.style.opacity = Math.max(0, d.fos * (1 - kalk * 5));
    this.not.forEach((p, i) => { const t = Math.min(1, Math.max(0, d.not * (this.not.length * .55 + .45) - i * .55)); p.style.clipPath = `inset(-6px ${(1 - t) * 100}% -6px 0)`; });
    this.soru.style.visibility = buy < 1 || d.gel > 0 ? 'hidden' : '';
    if (!this.kapali) return;
    const dus = Math.max(0, cik - .1) / .9;
    this.pos.style.transform = `translateY(${dus * dus * 1150}px) rotate(${dus * -5}deg)`;
    const g = this.bant.getContext('2d'); g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, 390, 844);
    if (cik === 0) agizCiz(g, PX, PY, Math.min(PW, d.yirt));
    if (cik < 1) bantiCiz(g, this.w.renk[0], PX, PY, Math.min(PW, d.yirt), d.kivrim, cik);
  }
}

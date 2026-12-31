// Parmağın işi: bandı yırtmak, sonra kapağı kaldırmak. Yırtılan yer geri kapanmaz.
const azHareket = matchMedia('(prefers-reduced-motion:reduce)').matches;
let secili = Object.keys(KELIMELER)[0], tur = 0, asama = 'bekle', bas = null;
const olcek = 402 / 390;
const sahne = new Sahne(document.querySelector('#sahne'), olcek), tel = sahne.tel;
tel.tabIndex = 0; tel.setAttribute('role', 'button');

/** Bir ya da birkaç sayıyı hedefe sürer; yeni tur başlayınca eskisi kendiliğinden susar. */
function sur(hedef, sure, egri = yum, her) {
  const t = tur, ilk = { ...sahne.d }, t0 = performance.now(), no = sur.no = (sur.no || 0) + 1;
  return new Promise(bitti => {
    const adim = simdi => {
      if (t !== tur || no !== sur.no) return;
      const k = azHareket ? 1 : Math.min(1, Math.max(0, (simdi - t0) / sure)), v = {};
      for (const a in hedef) v[a] = karis(ilk[a], hedef[a], egri(k));
      her?.(v); sahne.ciz(v);
      if (k < 1) requestAnimationFrame(adim); else bitti();
    };
    requestAnimationFrame(adim);
  });
}
const cik = t => 1 - (1 - t) ** 3;

/** Bandın kalkık ucu nefes alır: nereden tutulacağını söyler. */
function nefes() {
  const t = tur, t0 = performance.now();
  const adim = z => { if (t !== tur || asama !== 'kapali' || bas || sahne.d.yirt > BAS) return; sahne.ciz({ kivrim: .045 + (1 - Math.cos((z - t0) / 480)) * .016 }); requestAnimationFrame(adim); };
  if (!azHareket) requestAnimationFrame(adim);
}
async function basla(kapali) {
  tur++; bas = null; asama = 'gelir';
  sahne.kur(KELIMELER[secili], kapali); tel.setAttribute('aria-label', kapali ? 'Poşeti yırt' : 'Kapağı kaldır');
  if (kapali) { asama = 'kapali'; nefes(); return; }
  sahne.ciz({ gel: 1 }); Ses.cal('lift', .5);
  await sur({ gel: 0 }, 480, cik); yazilir();
}
/** Kapak yerinde: fosfor çekilir, anlamlar kurşun kalemle yazılır. Bunlar sürerken de kaldırılabilir. */
async function yazilir() {
  asama = 'kapak'; tel.setAttribute('aria-label', 'Kapağı kaldır');
  await sur({ fos: 1 }, 340, cik); await sur({ not: 1 }, 260 + sahne.not.length * 150, t => t);
}
async function yirtilsin(sure = 300) {
  asama = 'yirtik'; let onceki = sahne.d.yirt;
  await sur({ yirt: PW, kivrim: .055 }, sure * (1 - onceki / PW) + 90, t => t, v => { Ses.yirt(v.yirt - onceki); onceki = v.yirt; });
  Ses.cal('tearFree', .5); navigator.vibrate?.(12);
  setTimeout(() => Ses.cal('open', .5), 160);
  await sur({ cik: 1 }, 1050, t => t); yazilir();
}
async function kalksin() { asama = 'soru'; Ses.cal('page-1', .7); await sur({ kalk: 1, fos: 1, not: 1 }, 420, cik); }

tel.addEventListener('pointerdown', e => {
  if (e.button || !['kapali', 'kapak'].includes(asama)) return;
  tel.setPointerCapture(e.pointerId); sur.no++;
  bas = { x: e.clientX, y: e.clientY, d: { ...sahne.d }, z: performance.now() };
});
tel.addEventListener('pointermove', e => {
  if (!bas) return;
  const dx = (e.clientX - bas.x) / olcek, dy = (e.clientY - bas.y) / olcek;
  if (asama === 'kapali') {
    const y = Math.min(PW, Math.max(sahne.d.yirt, bas.d.yirt + dx * 1.12));
    if (y > sahne.d.yirt) Ses.yirt(y - sahne.d.yirt);
    // parmak aşağı kayarsa bant daha sıkı kıvrılır
    sahne.ciz({ yirt: y, kivrim: .055 * Math.min(1.5, Math.max(.6, 1 + dy / 260)) });
    if (y >= PW) { bas = null; yirtilsin(); }
  } else sahne.ciz({ kalk: Math.min(1, Math.max(0, -dy / 620)) });
});
const birak = e => {
  if (!bas) return;
  const b = bas; bas = null;
  const dx = (e.clientX - b.x) / olcek, dy = (e.clientY - b.y) / olcek, z = Math.max(40, performance.now() - b.z), dokunus = Math.hypot(dx, dy) < 8;
  if (asama === 'kapali') {
    // dokunmak ve yukarı itmek de açar; kimse poşette takılı kalmaz
    if (e.type !== 'pointercancel' && (dokunus || sahne.d.yirt > PW * .5 || dx / z > .45 || dy < -70)) return yirtilsin(dokunus ? 520 : 300);
    return nefes();
  }
  if (e.type !== 'pointercancel' && (dokunus || -dy > 130 || -dy / z > .45)) return kalksin();
  sur({ kalk: 0, fos: 1, not: 1 }, 260, cik);
};
tel.addEventListener('pointerup', birak); tel.addEventListener('pointercancel', birak);
tel.addEventListener('keydown', e => { if (!['Enter', ' '].includes(e.key)) return; e.preventDefault(); if (asama === 'kapali') yirtilsin(520); else if (asama === 'kapak') kalksin(); });

const sec = s => document.querySelector(s);
sec('#ilk').onclick = () => basla(true); sec('#ikinci').onclick = () => basla(false);
sec('#ses').onclick = e => { Ses.acik = !Ses.acik; e.currentTarget.textContent = Ses.acik ? 'Ses açık' : 'Ses kapalı'; e.currentTarget.setAttribute('aria-pressed', Ses.acik); };
sec('nav').innerHTML = Object.entries(KELIMELER).map(([k, w]) => `<button data-k="${k}">${w.kelime}<small>${w.toplam === 1 ? '1 kez çıkmış' : w.toplam + ' yerde'}${w.anlamlar.length > 1 ? `, ${w.anlamlar.length} anlam` : ''}</small></button>`).join('');

const KARELER = [
  ['Kapalı gelir', 'Bandın ucu hafif kalkıktır, tutacağın yeri gösterir.', { yirt: 34, kivrim: .07 }],
  ['Sen yırtarsın', 'Bant parmağını izler. Bırakırsan yırtık olduğu yerde kalır.', { yirt: 205 }],
  ['Kitapçık çıkar', 'Poşet aşağı düşer, kapak büyüyerek ekrana oturur.', { yirt: PW, cik: .5 }],
  ['Kapak', 'Kelime fosforlanır, anlamlar kurşun kalemle yazılır.', { yirt: PW, cik: 1, fos: 1, not: 1 }],
  ['Kaldırırsın', 'Sorularla aynı hareket. Kendi kendine açılmaz.', { yirt: PW, cik: 1, fos: 1, not: 1, kalk: .4 }],
];
sec('#kareler').innerHTML = KARELER.map(([a, b]) => `<figure><div></div><figcaption><b>${a}</b>${b}</figcaption></figure>`).join('');
const kareler = [].map(el => { const s = new Sahne(el, 212 / 390); s.tel.style.cursor = 'default'; s.tel.style.touchAction = 'auto'; return s; });

function kelimeSec(k) {
  secili = k; document.documentElement.style.setProperty('--rr', KELIMELER[k].renk[0]);
  document.querySelectorAll('nav button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  kareler.forEach((s, i) => { s.kur(KELIMELER[k], true); s.ciz(KARELER[i][2]); });
  basla(true);
}
sec('nav').onclick = e => { const b = e.target.closest('button'); if (b) kelimeSec(b.dataset.k); };


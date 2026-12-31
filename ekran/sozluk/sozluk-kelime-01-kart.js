// Ortak parçalar: gerçek Öğren kartı, kitapçık kapağı, poşet ve sayı yardımcıları.
const TURLER = [['Kelime', 1, 6], ['Dil bilgisi', 7, 16], ['Boşluk doldurma', 17, 26], ['Cümle tamamlama', 27, 36], ['Çeviri', 37, 42], ['Okuma parçası', 43, 62], ['Diyalog', 63, 67], ['Yakın anlam', 68, 71], ['Paragraf tamamlama', 72, 75], ['Anlam bütünlüğü', 76, 80]];
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const topla = d => d.reduce((a, b) => a + b, 0);
const sakin = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const svg = (yol, ek = '') => `<svg class="cizim" viewBox="0 0 24 24" aria-hidden="true" ${ek}>${yol}</svg>`;
const SIMGE = {
  geri: svg('<path d="m15 5-7 7 7 7"/>'), ara: svg('<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>'),
  ses: svg('<path d="M4 9v6h4l5 4V5L8 9ZM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>'),
  kalp: svg('<path d="M12 20C2 13 4 5 9 5c2 0 3 2 3 2s1-2 3-2c5 0 7 8-3 15Z"/>'), sag: svg('<path d="m9 5 7 7-7 7"/>', 'width="20"'),
};
const KADIN = '<svg viewBox="0 0 40 40"><path fill="#F6EFE8" d="M0 0h40v40H0z"/><g stroke="#2A1A1F" stroke-width="1.100"><path fill="#7A1F3D" d="M9 32C8.500 18 11.500 8 20 8s11.500 10 11 24l-4.500-1.500h-13Z"/><path fill="#913b57" d="M5 42c.5-8 5-11.500 10.500-12.500h9C30 30.500 34.500 34 35 42Z"/><path fill="#F3DCCB" d="M17.400 23h5.200v8h-5.200z"/><ellipse cx="20" cy="17.600" rx="6.400" ry="7.100" fill="#F3DCCB"/><path fill="#7A1F3D" d="M13.300 18.500c-.5-6 3.200-8.900 7.700-8.900 4 0 6.300 3.400 5.700 7.900-2.700-3.500-6.200-4.900-9.200-4.700-1.500 1.500-3 3-4.200 5.700Z"/></g></svg>';

/** Sayılar: yıla, türe ve sınava göre. */
function ozet(k) {
  const yil = k.yilTur.map(topla), cevapYil = k.yilCevap.map(topla);
  return {
    yil, cevapYil, tur: TURLER.map((_, i) => topla(k.yilTur.map(y => y[i]))),
    cevap: topla(cevapYil), sinav: k.sinav.length, sinavYil: YILLAR.map(y => k.sinav.filter(s => s[1] === y).length),
    soz: { 'as-conj': 'Sözlükteki 3940 kelime içinde 1. sırada', maintain: 'Sözlükteki 3940 kelime içinde 103. sırada', resilient: 'İki sınavda çıktı, birinde doğru cevaptı' }[k.id],
  };
}
const koyu = (k, s) => s.replace(new RegExp(`\\b${k.soz}\\w*`, 'i'), '<b>$&</b>');

function onYuz(k) {
  const h = k.halleri, n = k.tanim.length;
  return `<div class="sira"><span class="hap">${KADIN}Kadın <em>⇄</em></span><button class="tus" aria-label="Dinle" data-dur>${SIMGE.ses}</button><button class="tus kalp" aria-label="Kaydet" data-dur>${SIMGE.kalp}</button></div>
  <div class="soz">${k.soz}</div>${h ? `<div class="bas">VERB FORMS</div><div class="hal"><div><i>V1</i>${k.soz}<small>${k.okunus}</small></div><div><i>V2</i>${h.past}<small>${h.pastPronunciation}</small></div><div><i>V3</i>${h.pastParticiple}<small>${h.pastParticiplePronunciation}</small></div></div>` : `<div class="okunus">${k.okunus}</div>`}
  <div class="cizgi"></div><div class="bas">DEFINITION${n > 1 ? 'S' : ''}</div>${k.tanim.map((t, i) => n > 1 ? `<div class="no"><b>${i + 1}</b><span class="tanim">${t}</span></div>` : `<div class="tanim">${t}</div>`).join('')}
  <div class="bas">PATTERNS</div><ul class="kalip">${k.kalip.slice(0, n > 4 ? 2 : 3).map(p => `<li>${koyu(k, p[0])}</li>`).join('')}</ul>
  <div class="bas">EXAMPLE</div><div class="ornek">${koyu(k, k.ornek[0])}</div>`;
}
function arkaYuz(k, sekme) {
  const tek = k.anlam.length === 1, sayi = k.es.length + k.aile.length;
  const kullanim = `<div class="bas">PATTERNS</div>${k.kalip.map(p => `<div class="kalip">${koyu(k, p[0])}</div><div class="kalem" style="margin-bottom:5px">${p[1]}</div>`).join('')}
  <div class="bas">EXAMPLE</div><div class="ornek">${koyu(k, k.ornek[0])}<div class="kalem">${k.ornek[1]}</div></div>`;
  const sutun = (ad, d) => `<div><div class="bas">${ad}</div>${d.map(x => `<p>${x[0]}<span class="kalem">${x[x.length - 1]}</span></p>`).join('') || '<span class="gri">yok</span>'}</div>`;
  return `<div class="silik">${k.soz}</div>${k.anlam.map((a, i) => tek ? `<div class="cevap tek">${a}</div>` : `<div class="no"><b>${i + 1}</b><span class="cevap">${a}</span></div>`).join('')}
  <div class="altsekme"><button data-s="0" aria-pressed="${!sekme}">Kullanım</button><button data-s="1" aria-pressed="${!!sekme}">Eş anlamlı · Aile ${sayi}</button></div>
  ${sekme ? `<div class="ikili">${sutun('SYNONYMS', k.es)}${sutun('WORD FAMILY', k.aile)}</div>` : kullanim}`;
}

/** Çevrilen kart. `boy`: sabit yükseklik; `ek`: üçüncü yüz gibi fazladan yüzler. */
function kart(k, { boy, ek = [], degisti } = {}) {
  const d = el('<div class="kart"><div class="yuz"></div></div>'), yuz = d.firstElementChild;
  const yuzler = [() => onYuz(k), s => arkaYuz(k, s), ...ek];
  let sira = 0, kalpli = false, donuyor = false;
  if (boy) d.style.height = boy + 'px'; else d.style.minHeight = '560px';
  const ciz = s => {
    yuz.innerHTML = yuzler[sira](s); yuz.scrollTop = 0; d.dataset.yuz = sira;
    d.querySelector('.kalp')?.classList.toggle('dolu', kalpli);
  };
  d.git = async n => {
    if (donuyor || n === sira) return;
    donuyor = true; degisti?.(n);
    const o = { duration: sakin() ? 1 : 190, fill: 'forwards' }, p = 'perspective(1100px) ';
    const a = d.animate([{ transform: p + 'rotateY(0)' }, { transform: p + 'rotateY(90deg)' }], { ...o, easing: 'ease-in' });
    await a.finished; sira = n; ciz();
    const b = d.animate([{ transform: p + 'rotateY(-90deg)' }, { transform: p + 'rotateY(0)' }], { ...o, easing: 'ease-out' });
    await b.finished; a.cancel(); b.cancel(); donuyor = false;
  };
  d.onclick = e => {
    if (d.kilitli) return;
    const s = e.target.closest('[data-s]');
    if (s) return ciz(+s.dataset.s);
    if (e.target.closest('.kalp')) { kalpli = !kalpli; return e.target.closest('.kalp').classList.toggle('dolu', kalpli); }
    if (e.target.closest('[data-dur]')) return;
    d.git((sira + 1) % yuzler.length);
  };
  ciz();
  return d;
}

function kitapcik(k, { olcek = 1, konu, notlu } = {}) {
  const n = k.yer > 50 ? '<small>50 tanesi burada</small>' : '';
  const not = notlu && k.anlam.length > 1 ? `<div class="kel">${k.anlam.map((a, i) => `<div><b>${k.anlamSayi[i]}</b>${a}</div>`).join('')}</div>` : '';
  return el(`<button class="kit${not ? ' uzun' : ''}" style="zoom:${olcek}" aria-label="Çıkmış soruları aç"><div class="kb"><i></i><i></i><i></i><i></i><i></i><br>Çıkmış Sorular</div>
  <svg class="ks" viewBox="0 0 348 70"><path fill="#0b3a6e" d="M0 0Q174 52 348 0V17Q174 48 0 17Z"/><path fill="#1691c7" d="M60 24q114 24 228 0-114 34-228 0Z"/><path fill="#0f6b46" d="M0 70Q174 18 348 70V53Q174 26 0 53Z"/></svg>
  <div class="ky">YABANCI DİL BİLGİSİ<br>SEVİYE TESPİT SINAVI<span class="kk" style="${k.soz.length > 7 ? 'font-size:46px' : ''}">${k.soz}</span><div class="kn" style="font-weight:400">${konu ?? `Sınavda ${k.yer} yerde çıktı${n}`}</div></div>${not}</button>`);
}
function poset(k, o = {}) {
  const d = el(`<div class="poset" style="zoom:${o.olcek ?? 1}"><div class="band">Bu poşeti aday kendisi açar</div><div class="plas"></div></div>`);
  d.append(kitapcik(k, { ...o, olcek: 1 }));
  return d;
}
/** Çıkmış sorular açılır: uygulamadaki poşet ekranının kaba hâli. */
function posetAc(e, k, konu) {
  const p = el(`<div class="perde ahsap asagi"><button class="geri" aria-label="Geri">${SIMGE.geri}</button></div>`);
  p.append(poset(k, { olcek: .84, konu }));
  p.querySelector('.geri').onclick = ev => { ev.stopPropagation(); p.classList.add('asagi'); setTimeout(() => p.remove(), 430); };
  e.append(p); p.offsetWidth; p.classList.remove('asagi');
}
const geri = () => el(`<button class="geri" aria-label="Geri">${SIMGE.geri}</button>`);
const cozDugme = (e, k) => { const b = el(`<button class="coz">Çıkmış soruları çöz${SIMGE.sag}</button>`); b.onclick = () => soyle('cikmis', { id: k.id, soz: k.soz, yil: +(b.textContent.match(/20\d\d/) || [0])[0] }); return b; };
/** Üstte geri düğmesi, altında kaydırılan sayfa. */
function sayfa(e, renk) {
  if (renk) e.style.setProperty('--t', renk);
  const s = el('<div class="kaydir"></div>'); e.append(s, el('<div class="tepe"></div>'), geri());
  return s;
}

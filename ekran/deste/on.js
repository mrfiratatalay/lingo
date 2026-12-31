// Destenin kelimeleri, gerçek kartın iki yüzü ve kartta dokunulan düğmeler.
const KELIMELER = [], GECMIS = []; let BITEN = 0, TOPLAM = 5, ERKEK = false; const KALPLI = new Set();
const desteKayit = h => ({ ...h, yer: (h.s || []).reduce((a, s) => a + s[1], 0) });
/** Seçili kalemlerin kelimeleri sırayla karışır; kalem yoksa Karışık destesi gelir. */
function desteKur(kalemler, no) {
  const l = kalemler?.length ? kalemler.map(i => DESTELER[i + 1]) : null, hep = [], g = new Set();
  if (!l) hep.push(...DESTELER[0]);
  for (let i = 0; i < 10; i++) for (const d of l || [1, 2, 3, 4, 5, 6].map(i => DESTELER[i])) if (d[i]) hep.push(d[i]);
  const tek = hep.filter(k => !g.has(k.id) && g.add(k.id)), b = no * 5 % (tek.length - tek.length % 5); return tek.slice(b, b + 5).map(desteKayit);
}
const cz = y => `<svg class="cizim" viewBox="0 0 24 24">${y}</svg>`;
const yuzSvg = e => `<svg viewBox="0 0 40 40"><path fill="#F6EFE8" d="M0 0h40v40H0z"/><g stroke="#2A1A1F" stroke-width="1.1">${e ? '' : '<path fill="#7A1F3D" d="M9 32C8.500 18 11.500 8 20 8s11.500 10 11 24l-4.500-1.500h-13Z"/>'}<path fill="${e ? '#1F4A8C' : '#913b57'}" d="M5 42c.5-8 5-11.500 10.500-12.500h9C30 30.500 34.500 34 35 42Z"/><path fill="#F3DCCB" d="M17.400 23h5.200v8h-5.200z"/><ellipse cx="20" cy="17.600" rx="6.400" ry="7.100" fill="#F3DCCB"/><path fill="${e ? '#3b2414' : '#7A1F3D'}" d="M13.300 18.500c-.5-6 3.200-8.900 7.700-8.900 4 0 6.300 3.400 5.700 7.900-2.700-3.500-6.200-4.900-9.200-4.700-1.500 1.500-3 3-4.200 5.700Z"/></g></svg>`;
const koyuYaz = (k, s) => s.replace(new RegExp(`\\b${k.soz.split(/[ (]/)[0].replace(/[^\w-]/g, '').slice(0, -1)}\\w*`, 'i'), '<b>$&</b>');
const basYaz = t => `<div class="bas">${t}</div>`, noYaz = (d, s) => d.length > 1 ? d.map((t, i) => `<div class="no"><b>${i + 1}</b><span class="${s}">${t}</span></div>`).join('') : `<div class="${s}${s === 'cevap' ? ' tek' : ''}">${d[0]}</div>`;
function onYuz(k) {
  const h = k.halleri, n = k.tanim.length;
  return `<div class="ic gk"><div class="sira"><span class="hap">${yuzSvg(ERKEK)}${ERKEK ? 'Erkek' : 'Kadın'} <em>⇄</em></span><span class="tus dinle">${cz('<path d="M4 9v6h4l5 4V5L8 9ZM16.5 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>')}</span><span class="tus kalp${KALPLI.has(k.id) ? ' dolu' : ''}">${cz('<path d="M12 20C2 13 4 5 9 5c2 0 3 2 3 2s1-2 3-2c5 0 7 8-3 15Z"/>')}</span></div>
  <div class="soz"${k.soz.length > 11 ? ` style="font-size:${k.soz.length > 16 ? 29 : 36}px"` : ''}><span>${k.soz}</span></div>${h ? `${basYaz('VERB FORMS')}<div class="hal"><div><i>V1</i>${k.soz}<small>${k.okunus}</small></div><div><i>V2</i>${h.past}<small>${h.pastPronunciation || ''}</small></div><div><i>V3</i>${h.pastParticiple}<small>${h.pastParticiplePronunciation || ''}</small></div></div>` : `<div class="okunus">${k.okunus}</div>`}
  <div class="cizgi"></div>${basYaz('DEFINITION' + (n > 1 ? 'S' : ''))}${noYaz(k.tanim, 'tanim')}${basYaz('PATTERNS')}<ul class="kalip">${k.kalip.slice(0, n > 2 ? 2 : 3).map(p => `<li>${koyuYaz(k, p[0])}</li>`).join('')}</ul>${basYaz('EXAMPLE')}<div class="ornek">${koyuYaz(k, k.ornek[0])}</div></div>`;
}
function arkaYuz(k, s = 0) {
  const n = k.es.length + k.aile.length, su = (ad, d) => `<div>${basYaz(ad)}${d.map(x => `<p>${x[0]}<span class="kalem">${x.at(-1)}</span></p>`).join('')}</div>`;
  return `<div class="ic gk arka"><div class="silik soz"><span>${k.soz}</span></div>${noYaz(k.anlam, 'cevap')}${n ? `<div class="altsekme"><button data-s="0" aria-pressed="${!s}">Kullanım</button><button data-s="1" aria-pressed="${!!s}">Eş anlamlı · Aile ${n}</button></div>` : ''}
  ${s ? `<div class="ikili">${su('SYNONYMS', k.es)}${su('WORD FAMILY', k.aile)}</div>` : `${basYaz('PATTERNS')}${k.kalip.slice(0, k.anlam.length > 3 ? 2 : 3).map(p => `<div class="kalip">${koyuYaz(k, p[0])}</div><div class="kalem">${p[1]}</div>`).join('')}${basYaz('EXAMPLE')}<div class="ornek">${koyuYaz(k, k.ornek[0])}<div class="kalem">${k.ornek[1]}</div></div>`}</div>`;
}
/** Kart içindeki düğmeler; dokunuş bir düğmeye denk geldiyse doğru döner. */
function KARTTUS(hedef, k, yuz) {
  const t = hedef?.closest?.('.tus,.hap,[data-s]'); if (!t) return false;
  if (t.matches('.dinle')) seslendir(k.soz, ERKEK);
  else if (t.matches('.hap')) { ERKEK = !ERKEK; t.innerHTML = `${yuzSvg(ERKEK)}${ERKEK ? 'Erkek' : 'Kadın'} <em>⇄</em>`; seslendir(k.soz, ERKEK); }
  else if (t.matches('.kalp')) { const v = !KALPLI.has(k.id); v ? KALPLI.add(k.id) : KALPLI.delete(k.id); t.classList.toggle('dolu', v); ses(v ? 'favoriteOn' : 'favoriteOff', .5); }
  else { yuz.innerHTML = arkaYuz(k, +t.dataset.s); ses('tap-1', .3); }
  return true;
}
/** Atılan kartın kararı. Deste bittiyse doğru döner. */
function KARAR(yon) {
  if (yon === 'yukari') { const k = KELIMELER[0]; soyle('cikmis', { id: k.id, soz: k.soz }); return false; }
  GECMIS.push([[...KELIMELER], BITEN]); ses(yon === 'sag' ? 'page-1' : 'page-2', .5); const k = KELIMELER.shift();
  if (yon === 'sag') BITEN++; else KELIMELER.push(k);
  if (KELIMELER.length) return false; soyle('desteBitti', { kelimeler: DESTE }); return true;
}
let DESTE = [];

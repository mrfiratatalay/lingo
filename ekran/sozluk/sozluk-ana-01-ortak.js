// Ortak parçalar: kelime listesi, küçük broş, harf kenarı, telefon ve onaylı kelime ekranına geçiş.
const $ = s => document.querySelector(s);
const kisa = y => `’${String(y).slice(2)}`, EKI = ['te', 'te', 'te', 'da', 'de', 'de', 'da', 'da'];
const SOZLER = HAM.map(w => {
  const sinav = w.s.map(([i, n, c]) => [...SINAVLAR[i], n, c]), say = j => YILLAR.map(y => [topla(sinav.filter(s => s[1] === y).map(s => s[j]))]);
  return { ...w, sinav, yer: topla(sinav.map(s => s[3])), yilTur: say(3), yilCevap: say(4), anlamSayi: [], kucuk: w.soz.toLowerCase().replace(/^[^a-z]+/, '') };
}).sort((a, b) => a.kucuk < b.kucuk ? -1 : 1);
const HARFLER = [...new Set(SOZLER.map(k => k.kucuk[0].toUpperCase()))];
const harfin = h => SOZLER.filter(k => k.kucuk[0] === h.toLowerCase());
const cokCikan = l => [...l].sort((a, b) => b.sinav.length - a.sinav.length || b.yer - a.yer);
const bul = q => SOZLER.filter(k => k.kucuk.startsWith(q.trim().toLowerCase()));
const TUR = { noun: 'i.', verb: 'f.', adjective: 's.', adverb: 'z.', conjunction: 'bağ.', phrasalVerb: 'f. öb.', phrase: 'söz', expression: 'söz', quantifier: 's.', dialogue: 'söz' };

const TAKIM = TAKIMLAR[1];
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="mba" x2="1" y2="1"><stop stop-color="#F7DE9C"/><stop offset=".35" stop-color="#C9973F"/><stop offset=".6" stop-color="#F3D486"/><stop offset="1" stop-color="#A3732A"/></linearGradient><linearGradient id="mbc" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs></svg>`);
/** Kelimenin kendi broşu, kapalı hâli. Koyu yaprak çok çıktığı yıl, bordo yaprak doğru cevap olduğu yıl. */
function miniBros(k, boy, sayili = true) {
  const o = ozet(k), cok = Math.max(...o.yil);
  return `<svg class="mini" viewBox="-160 -160 320 320" width="${boy}" height="${boy}" aria-hidden="true">${o.yil.map((n, i) => {
    const r = !n ? '#F6EDE0' : o.cevapYil[i] ? TAKIM.cevap : harman(...TAKIM.renkler(i), .1 + .9 * n / cok);
    return `<g transform="rotate(${i * 45})"><path d="${YAPRAK}" fill="${r}" stroke="url(#mba)" stroke-width="8"/><path d="M-36-116C-34-136-14-140 0-126 14-140 34-136 36-116Q0-94-36-116Z" fill="url(#mbc)"/></g>`;
  }).join('')}<circle r="47" fill="#FFF9EF" stroke="url(#mba)" stroke-width="7"/>${sayili ? `<text y="14" text-anchor="middle" font-family="Fr" font-size="40" fill="#2A1A1F">${k.yer}</text>` : ''}</svg>`;
}

/** Ekrandaki yer, telefonun kendi ölçüsünde (yakınlaştırma hesaba katılır). */
function yerOlc(e, n) {
  const a = e.getBoundingClientRect(), b = n.getBoundingClientRect(), z = a.width / 393;
  return { x: (b.x - a.x) / z, y: (b.y - a.y) / z, w: b.width / z, h: b.height / z };
}
const noktaY = (e, ev) => { const a = e.getBoundingClientRect(); return (ev.clientY - a.y) / (a.width / 393); };

/** Sağ kenardaki harfler. Dokun ya da parmağını üstünde gezdir. */
function harfKenari(e, secildi, sinif = '') {
  const d = el(`<div class="harfler ${sinif}" role="group" aria-label="Harfler">${HARFLER.map(h => `<button data-h="${h}"><span>${h}</span></button>`).join('')}</div>`);
  let son; const sec = h => { if (h && h !== son) { d.yak(h); secildi(h); } };
  d.yak = h => { son = h; d.querySelectorAll('button').forEach(b => b.classList.toggle('secili', b.dataset.h === h)); };
  const bak = ev => { const r = d.getBoundingClientRect(), i = Math.floor((ev.clientY - r.y) / r.height * HARFLER.length); sec(HARFLER[Math.max(0, Math.min(HARFLER.length - 1, i))]); };
  d.onpointerdown = ev => { d.setPointerCapture(ev.pointerId); d.basili = true; bak(ev); };
  d.onpointermove = ev => d.basili && bak(ev);
  d.onpointerup = d.onpointercancel = () => d.basili = false;
  d.onclick = ev => { if (!ev.detail) sec(ev.target.closest('button')?.dataset.h); }; // klavye
  e.append(d); return d;
}
function yazKutusu(yazi, sinif, degisti) {
  const d = el(`<label class="yaz ${sinif}">${SIMGE.ara}<input type="text" placeholder="${yazi}" aria-label="${yazi}" autocomplete="off" autocapitalize="off" spellcheck="false"><button aria-label="Temizle" hidden>×</button></label>`), g = d.querySelector('input'), x = d.querySelector('button');
  g.oninput = () => { x.hidden = !g.value; degisti(g.value.trim().toLowerCase()); };
  x.onclick = ev => { ev.preventDefault(); g.value = ''; g.oninput(); g.focus(); };
  d.bosalt = () => { g.value = ''; x.hidden = true; };
  return d;
}

function dalgalan(g, v) {
  clearTimeout(g.dalga); if (!v) return;
  g.dalga = setTimeout(() => g.querySelectorAll('.yap:not([data-y=""])').forEach((p, i) => p.animate([{ transform: 'none' }, { transform: 'scale(1.07)' }, { transform: 'none' }], { duration: 460, delay: i * 85, easing: 'ease-in-out' })), 1950);
}
/**
 * Onaylı kelime ekranını açar. `nasil`: 'kart' (kaynak kartın kendisi büyür), 'bros' (broş uçup karta takılır),
 * 'soz' (kelime uçup kartın başlığı olur). `n` dokunulan parçadır.
 */
function kelimeAc(e, k, n, nasil) {
  if (e.querySelector('.kelimeEk')) return;
  const r = yerOlc(e, n), ek = el('<div class="kelimeEk canli"><div class="kaydir"></div></div>'), { kr, n: g } = broslu(k, { ...TAKIM, acildi: dalgalan });
  for (const [a, v] of Object.entries(TAKIM.ekran)) ek.style.setProperty(a, v);
  const d = cozDugme(e, k), yazi = d.firstChild; d.dataset.dur = '';
  g.secildi = y => { g.sec(y); yazi.textContent = y == null ? 'Çıkmış soruları çöz' : `${YILLAR[y]} sorularını çöz`; };
  kr.append(d); if (Math.max(...k.soz.split(' ').map(w => w.length)) > 12) kr.style.setProperty('--soz', '38px');
  const don = geri(); ek.firstChild.append(kr); ek.append(don); e.append(ek); g.secildi(null);
  don.onclick = () => { ek.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: 'forwards' }).onfinish = () => { ek.remove(); n.style.visibility = ''; }; };
  const ms = sakin() ? 1 : 520, yay = 'cubic-bezier(.3,1.15,.4,1)', son = yerOlc(e, kr);
  ek.animate([{ backgroundColor: '#FBF3E400' }, { backgroundColor: '#FBF3E4' }], { duration: ms * .6, fill: 'both' });
  don.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, delay: ms / 2, fill: 'backwards' });
  if (nasil === 'kart') {
    n.style.visibility = 'hidden';
    kr.animate([{ transformOrigin: '0 0', transform: `translate(${r.x - son.x}px,${r.y - son.y}px) scale(${r.w / son.w})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: ms, easing: yay }).onfinish = () => g.basla();
    return;
  }
  const hedef = nasil === 'bros' ? { x: son.x + 172.5 - 46, y: son.y - 10 - 46, w: 92 } : (() => { const s = document.createRange(); s.selectNodeContents(kr.querySelector('.soz')); const q = yerOlc(e, s); return q; })();
  const baslik = kr.querySelector('.soz'), u = nasil === 'bros' ? n.cloneNode(true) : el(`<b class="ucansoz" style="font-size:${getComputedStyle(baslik).fontSize}">${k.soz}</b>`); if (nasil === 'soz') baslik.style.visibility = 'hidden';
  u.classList.add('ucan'); u.style.cssText += `;position:absolute;left:0;top:0;margin:0;transform-origin:0 0`; e.append(u); n.style.visibility = 'hidden';
  const bas = nasil === 'bros' ? 1 : r.w / hedef.w, olcek = nasil === 'bros' ? hedef.w / r.w : 1, orta = { x: (r.x + hedef.x) / 2 + (nasil === 'bros' ? 26 : 0), y: Math.min(r.y, hedef.y) * .5 + hedef.y * .5 - 16 };
  u.animate([{ transform: `translate(${r.x}px,${r.y}px) scale(${bas})` }, { transform: `translate(${orta.x}px,${orta.y}px) scale(${(bas + olcek) / 2 * (nasil === 'bros' ? 1.35 : 1)})`, offset: .55 }, { transform: `translate(${hedef.x}px,${hedef.y}px) scale(${olcek})` }], { duration: ms * 1.35, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' }).onfinish = () => { u.remove(); baslik.style.visibility = ''; g.basla(); };
  kr.animate(nasil === 'bros' ? [{ transform: 'translateY(640px)' }, { transform: 'none' }] : [{ opacity: 0, transform: 'scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: ms, delay: ms * .5, easing: nasil === 'bros' ? yay : 'ease-out', fill: 'backwards' });
}

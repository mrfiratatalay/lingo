// İkinci adım: beğenilen masa (takvim yukarıda, kavanoz aşağıda) aynen durur; raf ve yol onun çevresine kurulur.
const ayDolu = m => Math.max(1, Math.round(ayBilgi(m).sayfa / 31 * 70)), sonAy = () => aylar().at(-1);
const gunYeri = (a, g, ust = 0) => { const i = g + a.bas - 1; return { x: 53 + (i % 7) * 48, y: ust + 236 + Math.floor(i / 7) * 78 }; };
const haftaSay = a => Math.ceil((a.bas + a.son) / 7);

// Bir ayı masaya dizer. o.kap: nereye, o.ust: ne kadar aşağıdan, o.ok: ay okları olsun mu, o.ucus: uçaklar kavanozdan gelsin mi.
function ayDiz(T, m, o = {}) {
  const a = ayBilgi(m), k = el('ay'), ust = o.ust || 0, bas = ayBasi(a, y => o.git?.(y)); let sira = 0; k.dataset.m = m;
  if (!o.git) bas.querySelectorAll('button').forEach(b => { b.style.visibility = 'hidden'; });
  bas.style.top = `${ust + 96}px`; k.append(bas); (o.kap || T.sahne).append(k); k.ucaklar = [];
  KISA.forEach((d, i) => { const h = el('hg', d); h.style.cssText = `left:${29 + i * 48}px;top:${ust + 186}px`; k.append(h); });
  for (let g = 1; g <= a.son; g++) {
    const p = gunYeri(a, g, ust), l = a.gunler[g], n = el(`gn${l ? ' var' : ''}${m === 2 && g === 25 ? ' bugun' : ''}`, g); n.style.cssText = `left:${p.x - 16}px;top:${p.y + 16}px`; k.append(n);
    l?.forEach((s, j) => { const b = T.ucak(sayfaNe(m, g, s), p.x + (l.length > 1 ? j * 8 - 4 : 0), p.y - (j ? 9 : 0), 44, k); k.ucaklar.push(b); if (o.ucus !== false) T.uc(b, 850, sira++ * 38); });
  }
  if (o.ucus !== false) cal('riffle', .4); return k;
}
// Uçaklar kavanozun ağzına geri uçar, sonra takvim kalkar.
function ayTopla(T, k, bit) {
  if (!k) return bit(); cal('fold', .4); k.querySelectorAll('.aybas,.hg,.gn').forEach(e => { e.style.transition = 'opacity .4s'; e.style.opacity = 0; });
  k.ucaklar.forEach((b, i) => { const x = parseFloat(b.style.left) + 22, y = parseFloat(b.style.top) + 17, dx = T.agiz.x - x, dy = T.agiz.y - y; if (!AZ) b.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${dy * .4 - 30}px) rotate(80deg) scale(.9)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) rotate(110deg) scale(.25)`, opacity: .3 }], { duration: 560, delay: i * 14, easing: 'ease-in', fill: 'both' }); });
  T.sonra(600 + k.ucaklar.length * 14, () => { k.remove(); bit(); });
}
// Ayın küçük kavanozu. acik: kapağı açık ve içi boş, çünkü uçakları masada.
function ayKav(T, kap, m, x, y, k, tikla) {
  const b = el('kk', '', 'button'); b.style.cssText = `left:${x}px;top:${y}px;width:${340 * k}px;height:${500 * k}px`; b.dataset.m = m; b.setAttribute('aria-label', `${AYLAR[m % 12]} kavanozu`);
  b.agiz = { x: x + 170 * k, y: y + 60 * k }; b.ciz = acik => { b.innerHTML = kavanoz(acik ? 0 : m > 11 ? 0 : ayDolu(m), { etiket: false, kapakli: !acik }); b.classList.toggle('sec', !!acik); }; b.ciz(false); if (tikla) b.onclick = () => tikla(m); kap.append(b); return b;
}
// Raftaki kavanozlardan birine geç: masadakiler kendi kavanozuna döner, yenininkiler çıkar.
function ayaGec(T, m) {
  if (T.gecis || T.ayNo === m || T.acik || T.mesgul) return; T.gecis = true; const eski = T.kavlar[T.ayNo], yeni = T.kavlar[m];
  const cik = () => { T.ayNo = m; yeni.ciz(true); T.agiz = yeni.agiz; cal('jarOpen'); T.el.querySelectorAll('[data-ad]').forEach(e => e.classList.toggle('sec', +e.dataset.ad === m)); T.ayKap = ayDiz(T, m); T.sonra(500, () => { T.gecis = false; }); };
  if (!eski) return cik(); T.agiz = eski.agiz; ayTopla(T, T.ayKap, () => { eski.ciz(false); cal('jarClose'); cik(); });
}
const bayrak = (x, y) => { const b = el('bayrak', '<i></i><b>Sınav</b>'); b.style.cssText = `left:${x}px;top:${y}px`; return b; };
// Kesik çizgili yol; çizilerek belirir. d: geçilen, k: kalan (noktalı).
let maskeNo = 0;
function yolCiz(h, d, k = '', gec = .5) { const n = `mk${maskeNo++}`; return el('yolsvg', `<svg viewBox="0 0 393 ${h}" width="393" height="${h}"><mask id="${n}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="433" height="${h + 40}"><path class="mask" pathLength="1" style="animation-delay:${gec}s" d="${d}"/></mask><path class="gecti" mask="url(#${n})" d="${d}"/>${k ? `<path class="kaldi" style="animation:belir .7s ${gec + 1.5}s both" d="${k}"/>` : ''}</svg>`); }
const gizle = T => { T.kav.style.opacity = 0; T.kav.style.pointerEvents = 'none'; };

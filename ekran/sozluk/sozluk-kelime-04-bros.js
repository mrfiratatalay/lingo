// Karta takılı broş: kapalıyken sade bir mücevher, büyüyünce her yaprak sınavlarına ayrılır.
const YERLER = [
  { ad: 'Kelimenin yanında', ne: 'Broş kelimenin sağında. Kelime uzunsa kendisi bir satır aşağı iner.', yer: 'yan', olcu: 80 },
  { ad: 'Kartın tepesinde', ne: 'Broş kartın üst kenarına, tam ortaya takılı. Yarısı kartın dışında. Hiçbir kelimeyle çakışmaz.', yer: 'tepe', olcu: 86 },
];

function broslu(k, f) {
  const kr = kart(k, { boy: f.boy ?? 566 }), bicim = f.bicim ?? YAPRAK, g = gul(k, bicim, f.sus, f.renkler, f), o = ozet(k), enCok = Math.max(...o.yil), olcek = f.olcu / 322;
  const x = el('<div class="bx"><div class="by"></div></div>'), y = x.firstChild, kalip = el(`<svg class="kalip3" viewBox="-176 -176 352 352" width="${f.olcu * 1.09}" height="${f.olcu * 1.09}">${YILLAR.map((_, i) => `<path d="${bicim}" transform="rotate(${i * 45})"/>`).join('')}<circle r="47"/></svg>`);
  // Kapalıyken yaprak tek renk mine: koyusu çok çıktığı yıl, altını doğru cevap olduğu yıl.
  g.querySelectorAll('.yap').forEach((p, i) => {
    const ic = p.children[1], renk = !o.yil[i] ? '#F6EDE0' : o.cevapYil[i] ? f.cevap ?? '#E9AE3A' : harman(...(f.renkler?.(i) ?? ['#E08C99', i % 2 ? '#8E1F42' : '#A8283F']), .1 + .9 * o.yil[i] / enCok);
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'path'); t.setAttribute('d', bicim); t.setAttribute('fill', renk); t.setAttribute('class', 'tekrenk'); t.style.setProperty('--g', `${i * .05}s`);
    ic.insertBefore(t, ic.lastElementChild);
  });
  if (f.cevap) kr.style.setProperty('--cevap', f.cevap);
  const yazi = el('<div class="kunye"></div>'), isik = el('<i class="isik"></i>'); g.append(isik); y.append(g); kr.append(kalip, yazi, x);
  let acik = false;
  const olc = s => { const n = kr.querySelector(s); if (!n) return null; const z = kr.getBoundingClientRect(), b = document.createRange(); b.selectNodeContents(n); const r = [...b.getClientRects()].at(-1), q = z.width / 345; return { sag: (r.right - z.left) / q, ust: (r.top - z.top) / q, alt: (r.bottom - z.top) / q }; };
  const koy = () => {
    const arka = kr.dataset.yuz === '1', soz = olc(arka ? '.silik' : '.soz') ?? { sag: 0, ust: 70, alt: 124 };
    let cx, cy, s = olcek;
    if (f.yer === 'tepe') [cx, cy] = [172, f.ust ?? -4]; else if (arka) [cx, cy, s] = [300, 42, olcek * .72];
    else [cx, cy] = [288, soz.sag > 240 ? soz.alt + 34 : (soz.ust + soz.alt) / 2 + 2];
    kalip.style.transform = `translate(${cx - f.olcu * .545}px,${cy - f.olcu * .545}px) scale(${s / olcek})`;
    if (acik) { const ust = soz.alt + 6, sigan = Math.min(.96, (566 - ust - 74) / 345); s = sigan; cx = 172; cy = ust + 172.5 * s; yazi.style.top = `${ust + 345 * s + 2}px`; }
    x.style.transform = `translateX(${cx - 172.5}px)`; y.style.transform = `translateY(${cy - 172.5}px) scale(${s})`;
  };
  const yaz = i => {
    const cevap = i == null ? o.cevap : o.cevapYil[i], sinav = i == null ? k.sinav.length : o.sinavYil[i];
    yazi.innerHTML = `<p>${i == null ? 'YDS’de' : `${YILLAR[i]}’${EKI[i]}`} <b>${sinav} sınavda</b>, <b>${i == null ? k.yer : o.yil[i]} yerde</b> çıktı</p>${cevap ? `<p class="alt-in"><i></i>${cevap} kez doğru cevap oldu</p>` : ''}`;
  };
  const icSec = g.onclick; g.degistir = () => { dur(); ac(!acik); }; g.onclick = null;
  const ac = v => { acik = v; kr.kilitli = v; if (v) kr.querySelector('.yuz').scrollTop = 0; kr.classList.toggle('bacik', v); if (!v) g.secildi(null); koy(); if (!sakin()) { f.hareket?.(g, v); f.acildi?.(g, v); } };
  const sec0 = g.sec; g.sec = i => { sec0(i); yaz(i); };
  let kendi; const dur = () => clearTimeout(kendi);
  x.onclick = ev => { ev.stopPropagation(); dur(); if (!acik) return ac(true); ev.target.closest('.yap') ? icSec(ev) : ac(false); };
  kr.addEventListener('click', ev => { dur(); if (acik && !ev.target.closest('[data-dur],.bx')) { ev.stopPropagation(); ac(false); } }, true);
  x.addEventListener('click', ev => ev.stopPropagation());
  new MutationObserver(koy).observe(kr, { attributes: true, attributeFilter: ['data-yuz'] });
  g.basla0 = g.basla; g.basla = () => { x.style.transition = y.style.transition = 'none'; koy(); x.offsetWidth; x.style.transition = y.style.transition = ''; g.basla0(); kr.classList.add('takildi'); f.kur2?.({ kr, g, ac }); if (f.ders?.({ kr, g, o, ac })) return; if (f.kendi !== false) kendi = setTimeout(() => { if (!kr.isConnected) return; ac(true); kendi = setTimeout(() => { if (kr.isConnected) ac(false); }, 4200); }, 1500); };
  return { kr, n: g };
}

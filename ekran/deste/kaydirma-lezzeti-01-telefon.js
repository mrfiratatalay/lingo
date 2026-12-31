// Bir telefon: kart, sürükleme ve formun çizimi. Yan yana ekranda da aynısı kullanılır.
const SES = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9ZM17 8.5a5 5 0 0 1 0 7"/></svg>';
const KALP = '<svg viewBox="0 0 24 24"><path d="M12 20C2 13 4 5 9 5c2 0 3 2 3 2s1-2 3-2c5 0 7 8-3 15Z"/></svg>';
function onYuzTaslak(k) {
  const h = k.halleri;
  return `<div class="ic"><div class="sira"><span class="hap">Kadın ⇄</span><span class="tus">${SES}</span><span class="tus">${KALP}</span></div>
  <div class="soz"><span>${k.soz}</span></div>${h ? `<div class="bas" style="margin-top:0">VERB FORMS</div><div class="hal"><div>${k.soz}<small>${k.okunus}</small></div><div>${h.past}<small>${h.pastPronunciation}</small></div><div>${h.pastParticiple}<small>${h.pastParticiplePronunciation}</small></div></div>` : `<div style="color:var(--soluk)">${k.okunus}</div>`}
  <div class="cizgi"></div><div class="bas">DEFINITION</div><div class="tanim">${k.tanim}</div>
  <div class="bas">PATTERNS</div><ul>${k.kalip.map(p => `<li>${p.en}</li>`).join('')}</ul><div class="bas">EXAMPLE</div><div class="ornek">${k.ornek.en}</div></div>`;
}
const arkaYuzTaslak = k => `<div class="ic"><div style="font:20px Fr;color:#6a5a5e99">${k.soz}</div><div class="soz" style="font-size:40px"><span>${k.anlam[0]}</span></div>
  <div class="tanim" style="color:var(--bordo)">${k.anlam.slice(1).join(' · ')}</div><div class="cizgi"></div><div class="bas">KULLANIM</div>
  ${k.kalip.map(p => `<div>${p.en}</div><div class="tr">${p.tr}</div>`).join('')}<div class="bas">ÖRNEK</div><div>${k.ornek.en}</div><div class="tr">${k.ornek.tr}</div></div>`;

function egim(x, y) {
  if (-y > Math.abs(x) && y < -12) return ['yukari', Math.min(-y / 110, 1)];
  if (Math.abs(x) > 12) return [x > 0 ? 'sag' : 'sol', Math.min(Math.abs(x) / 100, 1)];
  return [null, 0];
}

function telefon(form, { canli = true, dokundu = () => {} } = {}) {
  const tel = document.createElement('div'); tel.className = 'tel';
  tel.innerHTML = `<div class="ekran"><div class="ust"><span class="yuvarlak">✕</span><span class="minik"></span><span class="yuvarlak">↶</span></div>
  <div class="arka2"></div><div class="arka1"></div><div class="kart"><div class="alt"></div><div class="yuz"></div><div class="ustu"></div></div>
  <div class="dugmeler">${['sol', 'yukari', 'sag'].map(y => `<button data-yon="${y}" ${canli ? '' : 'tabindex="-1"'}>${y === 'yukari' ? '<svg viewBox="0 0 32 32"><path d="M8 4.5H19.5L25 10V27.5H8ZM19.5 4.5V10H25" opacity=".6"/><path d="M10.8 19.4C14 18.5 17.8 18.9 22 18.4"/></svg>' : `<svg viewBox="0 0 32 32"><path d="${CIZGI[y]}"/></svg>`}${YON[y].soz}${y === 'yukari' ? ' <i class="yer"></i>' : ''}</button>`).join('')}</div></div>`;
  if (!canli) tel.innerHTML = tel.innerHTML.replaceAll('<button', '<span').replaceAll('</button', '</span');
  const q = s => tel.querySelector(s), kart = q('.kart'), yuz = q('.yuz'), alt = q('.alt'), ustu = q('.ustu');
  let sira = 0, arkada = false, yer = { x: 0, y: 0 }, eski = null, jeton = {}, mesgul = false;
  const kelime = (n = 0) => KELIMELER[(sira + n) % KELIMELER.length];

  function ciz() {
    const k = kelime();
    yuz.innerHTML = arkada ? arkaYuz(k) : onYuz(k);
    q('.arka1').innerHTML = KELIMELER.length > 1 ? onYuz(kelime(1)) : ''; tel.dataset.kalan = KELIMELER.length; q('.yer').textContent = k.yer ?? '';
    q('.minik').innerHTML = [0, 1, 2, 3, 4].map(i => `<i class="${i < BITEN ? 'bitti' : i === BITEN ? 'simdi' : ''}"></i>`).join('');
    eski = undefined; koy(yer.x, yer.y);
  }
  function koy(x, y) {
    yer = { x, y };
    const gy = y > 0 ? 36 * (1 - Math.exp(-y / 60)) : y, [yon, g] = egim(x, y);
    kart.style.transform = `translate(${x}px,${gy}px) rotate(${x / 18}deg)`;
    if (yon !== eski) {
      eski = yon;
      alt.innerHTML = yon && form.alt?.(yon, kelime()) || ''; ustu.innerHTML = yon && form.ust?.(yon, kelime()) || '';
      kart.className = `kart f${FORMLAR.indexOf(form)} ${yon ? 'y-' + yon : ''}`;
      const kel = ustu.querySelector('.kel'), s = yuz.querySelector('.soz');
      if (kel) { kel.textContent = s.textContent; kel.style.cssText = `top:${s.offsetTop + 2}px;font-size:${getComputedStyle(s).fontSize}`; }
    }
    kart.classList.toggle('tam', g >= 1); kart.style.setProperty('--g', g);
    form.her?.(kart, yon, g, kelime(), x);
    const p = Math.min(Math.max(Math.abs(x), -y, 0) / 160, 1);
    q('.arka1').style.transform = `translate(${-4 * (1 - p)}px,${6 * (1 - p)}px) rotate(${-3 * (1 - p)}deg)`;
    tel.querySelectorAll('.dugmeler [data-yon]').forEach(b => { const n = b.dataset.yon === yon ? g : 0, c = b.querySelector('path:last-child').style; c.opacity = .45 + .55 * n; c.strokeWidth = 2.5 + 1.2 * n; });
  }
  function gotur(x, y, ms = 420, egri = t => 1 - (1 - t) ** 3) {
    jeton.oldu = true; const j = jeton = {}, a = { ...yer };
    if (!ms) { koy(x, y); return Promise.resolve(true); }
    return new Promise(tamam => {
      let t0; const kare = t => {
        if (j.oldu) return tamam(false);
        t0 ??= t; const p = Math.min((t - t0) / ms, 1), e = egri(p);
        koy(a.x + (x - a.x) * e, a.y + (y - a.y) * e); p < 1 ? requestAnimationFrame(kare) : tamam(true);
      }; requestAnimationFrame(kare);
    });
  }
  async function at(yon) {
    if (mesgul) return; mesgul = true;
    if (egim(yer.x, yer.y)[1] < 1) await gotur(YON[yon].x * 105, YON[yon].y * 115, 260);
    const bitti = await gotur(YON[yon].x * 640 || yer.x, yon === 'yukari' ? -1000 : yer.y, 300, t => t * t);
    if (!bitti) { mesgul = false; return; }
    if (yon !== 'yukari') arkada = false; if (KARAR(yon)) return; if (yon === 'yukari') await new Promise(r => setTimeout(r, 420));
    yer = { x: 0, y: 0 }; ciz(); mesgul = false;
  }
  async function cevir() {
    await kart.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: 130, easing: 'ease-in' }).finished;
    arkada = !arkada; ciz();
    kart.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 190, easing: 'ease-out' });
  }
  if (canli) {
    let bas = null; const olcek = () => tel.getBoundingClientRect().width / 393;
    kart.onpointerdown = e => { if (mesgul) return; dokundu(); jeton.oldu = true; kart.setPointerCapture(e.pointerId); bas = { x: e.clientX, y: e.clientY, x0: yer.x, y0: yer.y, cekti: false, iz: [], hedef: e.target }; };
    kart.onpointermove = e => {
      if (!bas) return;
      const dx = (e.clientX - bas.x) / olcek(), dy = (e.clientY - bas.y) / olcek();
      if (Math.hypot(dx, dy) > 8) bas.cekti = true;
      if (bas.cekti) koy(bas.x0 + dx, bas.y0 + dy);
      bas.iz.push([performance.now(), yer.x, yer.y]); bas.iz = bas.iz.slice(-5);
    };
    kart.onpointerup = kart.onpointercancel = () => {
      if (!bas) return; const { cekti, iz, hedef } = bas; bas = null;
      const i = iz[0], sure = i ? performance.now() - i[0] : 0, h = sure > 0 && sure < 120 ? 120 / Math.max(sure, 16) : 0;
      const [yon, g] = egim(yer.x + (i ? (yer.x - i[1]) * h : 0), yer.y + (i ? (yer.y - i[2]) * h : 0));
      if (cekti && g >= 1) return at(yon);
      if (!cekti && !yer.x && !yer.y) return KARTTUS(hedef, kelime(), yuz) || (ses('flip-1', .5), cevir());
      gotur(0, 0, 260);
    };
    tel.querySelectorAll('.dugmeler button').forEach(b => b.onclick = () => { dokundu(); at(b.dataset.yon); });
  }
  ciz();
  return { tel, koy, yenile() { sira = 0; mesgul = false; arkada = false; yer = { x: 0, y: 0 }; jeton.oldu = true; ciz(); }, gotur, cek: (yon, g, ms) => gotur(YON[yon].x * 101 * g, YON[yon].y * 111 * g, ms), form(f) { form = f; eski = null; jeton.oldu = true; koy(0, 0); } };
}

// Sahneyi telefona sığdırır ve ekranları (iframe) açıp kapar.
const $ = s => document.querySelector(s), sahne = $('#sahne'), ekranlar = $('#ekranlar');
/** Kısa ekranda üstteki boş durum çubuğu yeri ve en alt kırpılır; uzun ekranda sahne çok az uzar. */
function sigdir() {
  const v = innerWidth, h = innerHeight, o = Math.min(v / 402, h / (874 - 58)), bos = h - 874 * o;
  const sy = bos > 0 ? Math.min(o * 1.09, h / 874) : o, ust = bos < 0 ? bos * .77 : (h - 874 * sy) / 2;
  sahne.style.transform = `translate(${(v - 402 * o) / 2}px,${ust}px) scale(${o},${sy})`;
  const d = $('#ayBitir'); d.style.right = (v - 402 * o) / 2 + 14 * o + 'px'; d.style.top = Math.max(8, ust + 14 * sy) + 'px';
}
addEventListener('resize', sigdir); sigdir();
const tamEkran = () => { if (!document.fullscreenElement && matchMedia('(pointer:coarse)').matches) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {}); };

const EKRAN = {}; const Z = { masa: 1, kavanoz: 2, pratik: 3, sozluk: 3, ben: 3, bilet: 40, deste: 30, oyun: 31, poset: 35, acilis: 90 };
/** Ekranı yükler; hazır olunca tamamlanan bir söz döner. */
function yukle(ad) {
  if (EKRAN[ad]) return EKRAN[ad].hazir;
  const f = document.createElement('iframe'), e = EKRAN[ad] = { f, acik: false }; f.allow = 'autoplay; fullscreen'; f.title = ad; f.className = 'bekler'; f.style.zIndex = Z[ad]; f.src = `ekran/${ad}.html`;
  e.hazir = new Promise(r => { e.tamam = r; setTimeout(r, 15000); }); ekranlar.append(f);
  e.hazir.then(() => { if (!e.acik) f.className = 'gizli'; }); return e.hazir;
}
const yolla = (ad, ne, veri) => EKRAN[ad]?.f.contentWindow?.postMessage({ ne, veri, D }, '*');
async function ac(ad, veri) {
  const yeni = !EKRAN[ad], t = setTimeout(() => $('#yukle').classList.add('on'), yeni ? 0 : 200), e = (yukle(ad), EKRAN[ad]); e.acik = true;
  e.f.classList.remove('gizli'); await e.hazir; clearTimeout(t); $('#yukle').classList.remove('on'); if (!e.acik) return; yolla(ad, 'goster', veri); e.f.classList.remove('bekler');
}
function kapa(ad, soluk = true) {
  const e = EKRAN[ad]; if (!e || !e.acik) return; e.acik = false; yolla(ad, 'gizle'); if (!soluk) return e.f.classList.add('gizli');
  e.f.classList.add('bekler'); setTimeout(() => { if (!e.acik) e.f.classList.add('gizli'); }, 230);
}

// Uygulamadaki kaydırma dersinin aynısı (SwipeLesson.swift): el kartı bir kez tutar, hiç bırakmadan gezdirir.
const E3 = { io: t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2, cik: t => 1 - (1 - t) ** 3, gir: t => t * t };
const DEGME = { x: .394 * 345, y: .51 * 587 };
function elTak(t) {
  const ekran = t.tel.querySelector('.ekran'), kart = t.tel.querySelector('.kart');
  const el = document.createElement('div'); el.className = 'el3'; el.innerHTML = elSvg('isaret'); ekran.append(el);
  const nokta = document.createElement('i'); nokta.className = 'nokta'; nokta.style.cssText = `left:${DEGME.x}px;top:${DEGME.y}px`; kart.append(nokta);
  const DUR = { x: 0, y: 0, kalkik: 0, hx: 0, hy: 520, hava: 1, bas: 0, tut: false };
  let k = { ...DUR }, jeton = {};
  function koy() {
    t.koy(k.x, k.y); kart.style.scale = 1 + .025 * k.kalkik; nokta.style.opacity = k.bas;
    kart.classList.toggle('havada', k.kalkik > .5);
    const d = { x: 24 + DEGME.x, y: 121 + DEGME.y }; let uc = { x: d.x + k.hx, y: d.y + k.hy };
    if (k.tut) { const e = ekran.getBoundingClientRect(), n = nokta.getBoundingClientRect(), o = e.width / 393; uc = { x: (n.x + n.width / 2 - e.x) / o, y: (n.y + n.height / 2 - e.y) / o }; }
    const b = { x: d.x + 92 + (uc.x - d.x) * .38, y: d.y + 500 + (uc.y - d.y) * .8 }, aci = Math.atan2(uc.x - b.x, b.y - uc.y);
    el.style.transform = `translate(${uc.x - 122 * .95}px,${uc.y - 44 * .95 - 20 * k.hava}px) rotate(${aci}rad) scale(${.95 * (1 + .06 * k.hava)})`;
    el.style.opacity = 1;
  }
  const kareler = (ms, fn, j) => new Promise((ok, dur) => { let t0; const f = z => { if (j.oldu) return dur('dur'); t0 ??= z; const p = Math.min((z - t0) / ms, 1); fn(p); koy(); p < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); });
  const git = (j, ms, son, e = E3.io) => { const a = { ...k }; return kareler(ms, p => { for (const n in son) k[n] = typeof son[n] === 'number' ? a[n] + (son[n] - a[n]) * e(p) : son[n]; }, j); };
  function cek(j, yon, ms) {
    const a = { ...k }, d = YON[yon], son = { x: d.x * 116, y: d.y * 122 };
    return kareler(ms, p => {
      const geri = -5 * Math.sin(Math.min(p * 5, 1) * Math.PI), yol = Math.max(0, (p - .12) / .88), yay = Math.sin(Math.PI * yol) * 9, e = E3.io(yol);
      k.x = a.x + (son.x - a.x) * e + d.x * geri + (d.y ? yay * .7 : 0); k.y = a.y + (son.y - a.y) * e + d.y * geri - (d.y ? 0 : yay);
    }, j);
  }
  const s = {
    el,
    dur() { jeton.oldu = true; el.style.opacity = 0; nokta.style.opacity = 0; kart.style.scale = ''; kart.classList.remove('havada'); k = { ...DUR }; },
    // El kartı o yönde tutar ve bekler.
    tut(yon, g, elli = true) {
      jeton.oldu = true; k = { ...DUR, x: YON[yon].x * 116 * g, y: YON[yon].y * 122 * g, kalkik: elli ? 1 : 0, hava: 0, bas: elli ? 1 : 0, tut: true };
      koy(); if (!elli) el.style.opacity = 0;
    },
    async oynat(yonler = ['sag', 'sol', 'yukari'], her = () => {}) {
      s.dur(); const j = jeton = {};
      try {
        await git(j, 720, { hx: 14, hy: 26 }, E3.cik); await git(j, 160, {});
        await git(j, 260, { hx: 0, hy: 0, hava: .55 }); await git(j, 130, { hava: 0, bas: 1 }, E3.gir);
        k.tut = true; await git(j, 250, { kalkik: 1 }, E3.cik);
        for (const y of yonler) {
          her(y);
          if (y === 'yukari' && (k.x || k.y)) { await git(j, 480, { x: 0, y: 0 }); await git(j, 120, {}); }
          await cek(j, y, k.x ? 980 : 760); await git(j, 900, {});
        }
        her(null); await git(j, 560, { x: 0, y: 0 }); await git(j, 120, {}); k.tut = false;
        await git(j, 190, { hava: 1, bas: 0, kalkik: 0 }, E3.cik); await git(j, 520, { hx: 60, hy: 620 }, E3.gir);
        s.dur(); return true;
      } catch (e) { if (e !== 'dur') throw e; return false; }
    },
  };
  return s;
}

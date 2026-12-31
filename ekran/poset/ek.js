// Kitapçığın kabuğa bağlanması. Her kelimenin poşeti bir kez yırtılır.
const acilmis = new Set(), kapat = () => soyle('cikmisKapat');
sec('#sahne').addEventListener('click', e => {
  if (asama !== 'soru') return; const b = e.target.closest('button'); if (!b) return;
  if (b.matches('.x')) return kapat(); if (b.matches('.kelime')) return b.classList.toggle('on');
  if (b.dataset.i && cevap === null) { secilen = +b.dataset.i; sahne.tel.querySelectorAll('.sik button').forEach(x => x.classList.toggle('secik', x === b)); Ses.cal('tap-1', .4); return dugmeler(); }
  if (b.matches('.tk')) { KUTU.Ses.kur(); return turkcesi(); } if (b.matches('.ver')) return cevapla(); if (b.matches('.ileri')) return cevir(1);
});
// Yana kaydırma da sayfayı çevirir.
let kay0 = null;
sec('#sahne').addEventListener('pointerdown', e => { kay0 = asama === 'soru' && !e.target.closest('.kutu:not(.bitti)') ? { x: e.clientX, y: e.clientY } : null; }, true);
sec('#sahne').addEventListener('pointerup', e => { if (!kay0) return; const dx = e.clientX - kay0.x, dy = e.clientY - kay0.y; kay0 = null; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8) cevir(dx < 0 ? 1 : -1); }, true);
DINLE.goster = v => {
  const id = v.id && YERLER[v.id] ? v.id : SOZDEN[v.soz] || 'maintain'; KELIMELER[id] = kelimeKaydi(id, v.yil); secili = id; const ilk = !acilmis.has(id); acilmis.add(id);
  if (!KELIMELER[id].burada) { soyle('cikmisKapat'); return; } basla(ilk);
};
window.HAZIR = document.fonts.ready;

// Sözlük: bütün kelimeler, kendi klavyesi, kalp ve broş. "Çıkmış soruları çöz" kitapçığı açar.
sigdir = () => {}; 
let acikEk = false;
new MutationObserver(() => { const a = !!document.querySelector('.kelimeEk'); if (a !== acikEk) { acikEk = a; soyle('kelimeAcik', { acik: a }); } }).observe($('#yuva'), { childList: true, subtree: true });
addEventListener('click', e => {
  const ek = e.target.closest('.kelimeEk'); if (!ek) return;
  if (e.target.closest('[aria-label="Dinle"]')) { e.stopImmediatePropagation(); seslendir(ek.querySelector('.soz').textContent); return; }
}, true);
DINLE.goster = () => S15?.gir?.();

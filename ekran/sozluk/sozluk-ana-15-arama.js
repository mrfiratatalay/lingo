// Arama yeri, listenin başlığı, yazarken ve yazmadan önce.
Object.assign(ayar8, { arama: 'dugme', bas: 'yazi', yazis: 'kutu', bos: 'son' });
const MG15 = '<i class="mg15"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.600 15.600 5 5"/></svg></i>';
const ust15 = () => el(`<div class="ust15" role="search">${MG15}<b></b><span></span><button aria-label="Temizle">×</button></div>`);
const KALP15 = '<svg viewBox="0 0 24 24"><path d="M12 21C2 14 2.500 4.500 8.500 4.500c2.300 0 3.500 2 3.500 2s1.200-2 3.500-2C21.500 4.500 22 14 12 21Z" fill="currentColor"/></svg>';
/** Son açılan kelimeler; taslakta birkaç örnekle başlar. */
let son15 = ['means', 'such as', 'while', 'medium'].map(a => SOZLER.find(k => k.kucuk === a)).filter(Boolean);
const baktim15 = k => { son15 = [k, ...son15.filter(a => a !== k)].slice(0, 6); };
/** Listenin üstünde ne yazacağı: [sınıf, içerik, ilk satırın yeri]. */
function baslik15(q, hk, harf, l, tam) {
  if (q) return l.length && !tam ? ['kucuk', 'Bunu mu aradın?', 206] : ['', '', 172];
  if (hk) return !l.length ? ['', '', 172] : ['kucuk', ayar8.bos === 'son' ? 'Son baktıkların' : 'Sınavda en çok çıkanlar', 206];
  if (ayar8.bas !== 'yazi') return ['', '', 172]; return harf === '♥' ? ['soz', 'Kaydettiklerin', 222] : ['harf', harf, 222];
}
const bosken15 = () => ayar8.bos === 'son' ? son15 : ayar8.bos === 'cok' ? sirala12(cokCikan(SOZLER).slice(0, 6)) : [];

// Poşetin istediği kelime kaydı, çıkmış soru verisinden kurulur.
const GRUPRENK = { verb: 0, phrasalVerb: 1, phrase: 1, expression: 1, dialogue: 1, noun: 2, adjective: 3, quantifier: 3, adverb: 4, conjunction: 5 };
const RENKLER = [['#FFE02E', '#FFE45C', '#9B1B3A'], ['#FF9438', '#FFC48A', '#8F2F0B'], ['#FF7DB0', '#FFB3D1', '#8E0F4C'], ['#B690FF', '#D9C6FF', '#55259B'], ['#5CC4FF', '#A8DFFF', '#0E4583'], ['#6BDD8E', '#A5EDBB', '#0A5550']];
const SOZDEN = Object.fromEntries(Object.entries(YERLER).map(([i, v]) => [v[0], i]).reverse());
function kelimeKaydi(id, yil) {
  const [soz, tur, toplam, anlam, yer] = YERLER[id], g = GRUPRENK[tur] ?? 1, l = yil ? [...yer].sort((a, b) => (SORU[b[0]][0].startsWith(yil) ? 1 : 0) - (SORU[a[0]][0].startsWith(yil) ? 1 : 0)) : yer;
  return { id, kelime: soz, grup: g, renk: RENKLER[g], toplam, burada: l.length, anlamlar: anlam.slice(0, 5).map(([ad, n]) => ({ ad: ad.length > 34 ? ad.split(/[,;]/)[0] : ad, n })), yer: l };
}
const KELIMELER = { ilk: kelimeKaydi('maintain') };

// Destedeki beş kelimeden sorular kurar.
const karistir = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
const TANIDIK = Object.values(DESTELER).flat(), SURE = { bosluk: 60, es: 60, kur: 40, kalip: 30, tanim: 25, anlam: 20 };
const BASLIK = { bosluk: 'BOŞLUĞU DOLDUR', anlam: 'ANLAMI BUL', kalip: 'KALIBI TAMAMLA', tanim: 'TANIMDAN BUL', es: 'KALIBI EŞLEŞTİR', kur: 'KELİMEYİ KUR' };
/** Aynı türden, eş anlamlısı olmayan üç yanlış şık. */
function yanlislar(k, kac = 3) {
  const es = new Set([k.soz, ...k.es.map(e => e[0])]), g = new Set(), a = new Set(k.anlam.flatMap(x => x.split(/[,;]\s*/)));
  const uy = TANIDIK.filter(w => !es.has(w.soz) && !w.es.some(e => es.has(e[0])) && !w.anlam.some(x => x.split(/[,;]\s*/).some(y => a.has(y))) && !g.has(w.soz) && g.add(w.soz));
  return [...karistir(uy.filter(w => w.tur === k.tur)), ...karistir(uy.filter(w => w.tur !== k.tur))].slice(0, kac);
}
/** Cümledeki kelimeyi bulur: hangi hâlde geçtiyse şıklar da o hâlde yazılır. */
function boslukla(k, metin) {
  const h = k.halleri, l = [['past', h?.past], ['pastParticiple', h?.pastParticiple], ['soz', k.soz]];
  for (const [hal, s] of l) { if (!s) continue; const m = metin.search(new RegExp(`(?<![\\w-])${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`, 'i')); if (m >= 0) return { once: metin.slice(0, m), sonra: metin.slice(m + s.length), cevap: metin.substr(m, s.length), hal, bas: !metin.slice(0, m).trim() }; }
  return null;
}
const YAP = {
  bosluk(k) {
    const b = boslukla(k, k.ornek[0]); if (!b) return null; const y = yanlislar(k).map(w => (b.hal !== 'soz' && w.halleri?.[b.hal]) || w.soz).map(s => b.bas ? s[0].toUpperCase() + s.slice(1) : s);
    return { ...b, sik: karistir([b.cevap, ...y]) };
  },
  kalip(k) { for (const p of karistir(k.kalip)) { const b = boslukla({ soz: k.soz }, p[0]); if (b) return { ...b, tr: p[1], sik: karistir([b.cevap, ...yanlislar(k).map(w => w.soz)]) }; } return null; },
  anlam: k => ({ cevap: k.anlam[0], tek: 1, sik: karistir([k.anlam[0], ...yanlislar(k).map(w => w.anlam[0])]) }),
  tanim: k => ({ cevap: k.soz, metin: k.tanim[0], sik: karistir([k.soz, ...yanlislar(k).map(w => w.soz)]) }),
  kur: k => /^[a-z]{3,11}$/i.test(k.soz) ? { cevap: k.soz, harf: karistir([...k.soz]) } : null,
};
/** Her kelimeye bir soru, sonunda dört kalıplık eşleştirme. */
function soruKur(kelimeler) {
  const sira = ['bosluk', 'anlam', 'kur', 'kalip', 'tanim'], l = karistir(kelimeler).map((k, i) => { for (let j = 0; j < 5; j++) { const t = sira[(i + j) % 5], s = YAP[t](k); if (s) return { tur: t, k, ...s }; } });
  const c = kelimeler.slice(0, 4).map(k => [k.soz, k.kalip[0][0], k.kalip[0][1]]); l.push({ tur: 'es', k: kelimeler[0], cift: c, sol: karistir([0, 1, 2, 3].slice(0, c.length)), sag: karistir([0, 1, 2, 3].slice(0, c.length)) }); return l;
}

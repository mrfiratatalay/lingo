// Bu turda arama yeri ve kalp. 14. turun üç anı önerildiği gibi çalışıyor.
const KAR15 = {
  arama: { dugme: ['Düğme', 'Öğren’deki “Yeni deste” gibi'], tabela: ['Asılı tabela', 'İple sarkar'], bugu: ['Buğulu yer', 'Camda yazılacak bir şerit'] },
  bas: { yazi: ['Başlık', 'Harfin ya da listenin adı'], arka: ['Arkada dev', 'Harf ve kalp camda'], yok: ['Başlıksız', 'Sağdaki çiçek yeter'] },
  yazis: { kutu: ['Yerinde', 'Düğme genişler, içine yazarsın'], cam: ['Camda büyük', 'Kutu kalkar, yazı büyür'] },
  bos: { son: ['Son baktıkların', 'Aynı kelimeye dönmek kolay'], cok: ['En çok çıkanlar', 'Herkese aynı liste'], bos: ['Boş cam', 'Yazmanı bekler'] },
};
const ONERI15 = { arama: 'dugme', bas: 'yazi', yazis: 'kutu', bos: 'son' }, GERCEK = ['learn', 'practice', null, 'me']; let S15, no15 = 0;
function sekmeAc(e, i) { e.querySelector('.gercek')?.remove(); e.querySelector('.tabtut')?.remove(); if (!GERCEK[i]) { S15?.gir(); return; } const t = el(`<div class="tabtut">${['Öğren', 'Pratik', 'Sözlük', 'Ben'].map(a => `<button aria-label="${a}"></button>`).join('')}</div>`); [...t.children].forEach((b, j) => { b.onclick = () => sekmeAc(e, j); }); e.append(el(`<img class="gercek" src="06-gercek/${GERCEK[i]}.jpg" alt="Uygulamadaki gerçek ekran">`), t); }
function kur() {
  saksiSec10(); kayitKur8(); const A = ayar8, t = el('<div class="tel"><div class="ekran"></div></div>'), e = t.firstChild; $('#yuva').replaceChildren(t); e.classList.add('yu8', 'yz-' + A.yazi, 'hf-' + A.harfler, 'bg-' + A.bugu);
  e.append(el('<div class="durum"><span>09:41</span><svg viewBox="0 0 66 13"><path d="M0 9h3v4H0zM5 6h3v7H5zM10 3h3v10h-3zM15 0h3v13h-3zM38 1h22a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H38a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3Z"/></svg></div>'), el('<div class="sekme"><span style="--r:#bd8f9b">Öğren</span><span style="--r:#f6e0b6">Pratik</span><span class="acik">Sözlük</span><span style="--r:#f2f8f0">Ben</span></div>'));
  [...e.querySelector('.sekme').children].forEach((s, i) => { s.onclick = () => sekmeAc(e, i); }); S15 = sahne15(e); canli10(e); new MutationObserver(() => e.classList.toggle('ev8', parseFloat(e.style.getPropertyValue('--v')) > .5)).observe(e, { attributes: true, attributeFilter: ['style'] }); e.classList.add('ev8');
  document.querySelectorAll('[data-k]').forEach(g => g.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', A[g.dataset.k] == b.dataset.v)));
  const ayni = Object.keys(ONERI15).every(a => A[a] === ONERI15[a]); $('#oneri9').setAttribute('aria-pressed', ayni); $('#oneri9 b').textContent = ayni ? 'Benim önerim seçili' : 'Benim önerimi göster'; sigdir();
}
function sigdir() { const z = Math.min(1, Math.max(.7, (innerHeight - 40) / 872)); $('#yuva').style.cssText = `width:${411 * z}px;height:${870 * z}px`; $('.tel').style.zoom = z; }
const grup15 = (ad, k, sinif = 'uc3') => `<h3>${ad}</h3><div class="sec8k yazi ${sinif}" data-k="${k}">${Object.entries(KAR15[k]).map(([v, [b, n]]) => `<button data-v="${v}">${b}<small>${n}</small></button>`).join('')}</div>`;
$('nav').insertAdjacentHTML('beforeend', '<button id="oneri9"><b></b><span>Düğme gibi arama, ayrı başlık, yerinde yazma, son baktıkların</span></button>' + grup15('Arama nerede, neye benziyor?', 'arama') + grup15('Listenin başlığı', 'bas') + grup15('Yazarken', 'yazis', 'iki12') + grup15('Daha tek harf yazmadan', 'bos'));
$('aside').innerHTML = '<h3>Ekranın hâlleri</h3><div class="git15"><button class="dug12" data-git="ev">İlk açılış</button><button class="dug12" data-git="m">M harfi</button><button class="dug12" data-git="kalp">Kalp</button><button class="dug12" data-git="bos">Aramaya dokun</button><button class="dug12" data-git="yaz">Kelime yaz</button></div><p class="not11">Her seçeneği bu beş hâlde de dene.</p>';
const bekle15 = ms => new Promise(r => setTimeout(r, ms));
async function git15(h) { const n = ++no15, s = S15; if (h === 'ev') return s.git(1); if (h === 'm') { s.git(1); s.harfe(HARF8.indexOf('M')); return; } if (h === 'kalp') { s.git(1); return s.harfe(0); } s.git(1); await bekle15(250); if (n !== no15 || s !== S15) return; s.klavye(1); if (h === 'yaz') for (const c of 'main') { await bekle15(330); if (n !== no15 || s !== S15) return; s.yaz(c); } }
const HAL15 = { arama: 'ev', bas: 'kalp', yazis: 'yaz', bos: 'bos' };
document.addEventListener('click', ev => { const d = ev.target.closest('[data-git]'); if (d) return git15(d.dataset.git); const b = ev.target.closest('[data-k] [data-v]'); if (!b) return; const k = b.closest('[data-k]').dataset.k; ayar8[k] = b.dataset.v; kur(); const s = S15; setTimeout(() => { if (s === S15) git15(HAL15[k]); }, 450); });
$('#oneri9').onclick = () => { no15++; Object.assign(ayar8, ONERI15); kayitKur8(); kur(); }; addEventListener('resize', sigdir); kur();

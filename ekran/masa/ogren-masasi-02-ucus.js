// Uçak yolu: her şey p ile çizilir (0 deste, 1 kavanoz), bu yüzden parmak durunca uçak da durur.
// Kutu 402×50. Yol kavanozun ağzında biter; DALIS uçağı içeri indirir.
const DALIS = ' Q305 8 304 33';
const UCUS = [
  { ad: 'Yay', ne: 'Desteden kalkar, tek bir yay çizer, kavanozun kapağı açılır, içine süzülür.', arti: 'En sakin ve en okunaklı.', eksi: 'Sürprizi yok.', yol: 'M110 22C150 4 250 -6 298 5' },
  { ad: 'Takla atar', oneri: true, ne: 'Yolun ortasında bir takla atar, sonra kavanoza dalar.', arti: 'Kâğıt uçağın en sevilen hareketi. Yavaş çekince parmağınla takla attırıyorsun.', eksi: 'Yol biraz daha kalabalık.', yol: 'M110 22C140 35 178 43 205 34C226 26 224 3 206 3C188 3 187 27 208 33C240 42 262 4 298 5' },
  { ad: 'Dalgalı süzülüş', ne: 'Hafifçe alçalıp yükselir, gerçek kâğıt uçak gibi süzülür.', arti: 'En doğal uçuş.', eksi: 'Küçük boyda dalga az seçiliyor.', yol: 'M110 22C134 0 160 4 184 20S228 42 252 24S284 3 298 5' },
  { ad: 'Yolunu çizer', ne: 'Önünde yol yoktur. Uçtukça arkasında kesik kurşun kalem izi bırakır, geri dönünce iz silinir.', arti: 'Dururken en temiz görünen.', eksi: 'Durgunken kaydırılacağını söylemiyor.', yol: 'M110 22C150 4 250 -6 298 5', izsiz: true },
  { ad: 'Sayfa uçak olur', ne: 'Destenin üstünde küçük bir defter sayfası durur. Kaydırınca katlanır, uçak olur, kavanoza gider.', arti: 'Uygulamadaki gerçek olayın minyatürü: biten sayfa katlanıp kavanoza giriyor.', eksi: 'Bu boyda katlanma çok küçük kalıyor.', yol: 'M110 20C150 2 250 -6 298 5', sayfa: true }
];
const ara = (p, a, b) => { const t = Math.min(1, Math.max(0, (p - a) / (b - a))); return t * t * (3 - 2 * t); };
// Uygulamadaki açılışın köşeleri (PaperUnfold): uçak → ok → ev → tam sayfa
const KAT = [[0, [50, 20, 50, 20, 74, 66, 50, 56, 50, 56, 26, 66]], [.35, [50, 8, 50, 8, 86, 74, 50, 58, 50, 58, 14, 74]], [.65, [50, 0, 50, 0, 100, 36, 100, 100, 0, 100, 0, 36]], [1, [0, 0, 100, 0, 100, 36, 100, 100, 0, 100, 0, 36]]];
function katNokta(t) { let i = 1; while (KAT[i][0] < t) i++; const [a, x] = KAT[i - 1], [b, y] = KAT[i], k = (t - a) / (b - a); return x.map((v, j) => ((v + (y[j] - v) * k) * (j % 2 ? .22 : .17)).toFixed(2)).join(' '); }

function ucusKur(f) {
  $('#nokta').innerHTML = `<svg width="402" height="50" viewBox="0 0 402 50"><defs><filter id="yum" x="-50%" y="-150%" width="200%" height="400%"><feGaussianBlur stdDeviation="1.500"/></filter><mask id="gecti" maskUnits="userSpaceOnUse" x="0" y="-20" width="402" height="90"><path id="acan" d="${f.yol}" fill="none" stroke="#fff" stroke-width="9"/></mask></defs>
<ellipse cx="98" cy="45" rx="17" ry="2.600" fill="#3b2414" opacity=".3" filter="url(#yum)"/><ellipse cx="304" cy="45.500" rx="17" ry="2.600" fill="#3b2414" opacity=".3" filter="url(#yum)"/>
<path d="${f.yol}" class="yolCizgi" fill="none" stroke="#3B2414" stroke-width="1.700" stroke-dasharray="3.500 4.500" stroke-linecap="round" opacity="${f.izsiz ? 0 : .32}"/>
<g mask="url(#gecti)"><path d="${f.yol}" fill="none" stroke="#7A1F3D" stroke-width="2" stroke-dasharray="3.500 4.500" stroke-linecap="round" opacity=".85"/></g>
<path id="tam" d="${f.yol}${DALIS}" fill="none"/>
<ellipse id="ug" cy="45" rx="8" ry="2" fill="#3b2414" filter="url(#yum)"/>
<g id="md" class="kon"><rect x="-11" y="-13" width="20" height="27" rx="4" fill="#7A1F3D" transform="rotate(-11)"/><rect x="-10" y="-13.500" width="20" height="27" rx="4" fill="#FFE45C" transform="rotate(-4)"/><rect x="-9" y="-14" width="20" height="27" rx="4" fill="#E8B04B"/><circle cx="1" cy="-.5" r="5.600" fill="none" stroke-width="1.100" stroke-dasharray="2 1.700" opacity=".6"/></g>
<g id="mk" class="kon"><path d="M-8 -10H8V-7C8 -4 14 -3 14 3V12Q14 17 9 17H-9Q-14 17 -14 12V3C-14 -3 -8 -4 -8 -7Z" fill="#fffdf7" fill-opacity=".72"/><g transform="translate(-10 4) scale(.3) rotate(8)">${UCAK('#5CC4FF')}</g><g transform="translate(1 6) scale(.3) rotate(-14)">${UCAK('#FF7DB0')}</g></g>
<g id="ucak"></g>
<g id="mo" class="kon"><path d="M-8 -10H8V-7C8 -4 14 -3 14 3V12Q14 17 9 17H-9Q-14 17 -14 12V3C-14 -3 -8 -4 -8 -7Z" fill="none"/><path d="M-9.500 3V10" stroke="#fff" stroke-width="2" stroke-linecap="round"/><g id="kpk"><rect x="-10" y="-16" width="20" height="6.500" rx="2" fill="#B98550"/><path d="M-7 -12.700H7" stroke="#8a5c30" stroke-width=".9"/></g></g></svg>`;
  const q = s => $('#nokta ' + s), tam = q('#tam'), acan = q('#acan'), ucak = q('#ucak'), L = tam.getTotalLength(), Ly = acan.getTotalLength();
  let sonP = null, yon = 1, hedefYon = 1, donus = 0;
  const ciz = p => {
    // Yolun sonunda, ağızda biraz yavaşlar; dalış son payda.
    const u = L * p, n = tam.getPointAtLength(u), a = tam.getPointAtLength(Math.max(0, u - 3)), b = tam.getPointAtLength(Math.min(L, u + 3));
    const aci = Math.atan2(b.y - a.y, b.x - a.x) * 57.296, dal = ara(p, .88, 1), kalk = ara(p, 0, .1), boy = (.62 + .1 * Math.sin(Math.PI * p)) * (1 - .36 * dal);
    acan.setAttribute('stroke-dasharray', `${Math.min(Ly, u)} ${Ly * 2}`);
    const katli = f.sayfa ? ara(p, .02, .24) : 1, y = n.y - (1 - kalk) * 2;
    if (katli < 1) ucak.innerHTML = `<polygon points="${katNokta(1 - katli)}" fill="#FFFDF7" stroke="#2A1A1F" stroke-width="1.400" stroke-linejoin="round"/>`;
    else ucak.innerHTML = UCAK(S.alinan.length ? TUR[S.alinan.at(-1)].renk : '#FFFDF7');
    ucak.setAttribute('transform', katli < 1 ? `translate(${n.x - (1 - katli) * 11} ${y + (1 - katli) * 5}) rotate(${-6 + katli * 40}) translate(-8.500 -11)`
      : `translate(${n.x} ${y}) rotate(${aci * (.35 + .65 * kalk)}) scale(${yon} 1) rotate(32) scale(${boy}) translate(-19 -14)`);
    const g = q('#ug'), yuk = Math.max(0, 40 - n.y) / 40; g.setAttribute('cx', n.x + 5 * yuk); g.setAttribute('rx', 9 - 3 * yuk); g.setAttribute('opacity', (.42 - .2 * yuk) * ara(p, .05, .16) * (1 - ara(p, .78, .9)));
    // Deste kalkışta silkinir; kavanozun kapağı uçak gelirken açılır, girince kapanır, kavanoz esner.
    q('#md').setAttribute('transform', `translate(98 28) scale(${1.04 - .14 * p}) rotate(${-5 * Math.sin(Math.PI * ara(p, 0, .16))})`);
    const es = Math.sin(Math.PI * ara(p, .93, 1)) * .07, kv = `translate(304 45) scale(${(.92 + .12 * p) * (1 + es)} ${(.92 + .12 * p) * (1 - es)}) translate(0 -17)`;
    q('#mk').setAttribute('transform', kv); q('#mo').setAttribute('transform', kv);
    const ac = ara(p, .66, .84) * (1 - ara(p, .95, 1)); q('#kpk').setAttribute('transform', `translate(${ac * 5} ${-ac * 3}) rotate(${ac * 62} 10 -10)`);
  };
  const don = () => { yon += (hedefYon - yon) * .22; if (Math.abs(hedefYon - yon) < .02) { yon = hedefYon; donus = 0; } else donus = requestAnimationFrame(don); ciz(sonP); };
  return p => {
    // Geri çekince uçak burnunu çevirir; desteye konunca yeniden ileri bakar.
    const fark = sonP === null ? 0 : p - sonP, yeni = p <= .001 ? 1 : Math.abs(fark) > .0015 ? Math.sign(fark) : hedefYon;
    sonP = p; ciz(p);
    if (yeni !== hedefYon) { hedefYon = yeni; if (!donus) donus = requestAnimationFrame(don); }
  };
}

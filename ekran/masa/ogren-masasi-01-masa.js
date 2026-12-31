// Masanın kendisi: ahşap, deste, kalemler, kavanoz. Ölçü ve renkler uygulamadan.
const $ = s => document.querySelector(s);
const TUR = [
  { ad: 'Fiil', cok: 'fiiller', renk: '#FFE02E', say: 799, ornek: ['maintain', 'reveal', 'rely', 'enhance', 'preserve', 'adopt'] },
  { ad: 'Fiil Öbeği', cok: 'fiil öbekleri', renk: '#FF9438', say: 406, ornek: ['carry out', 'result in', 'cope with', 'take over', 'make up', 'lead to'] },
  { ad: 'İsim', cok: 'isimler', renk: '#FF7DB0', say: 1327, ornek: ['issue', 'benefit', 'lack', 'feature', 'access', 'trait'] },
  { ad: 'Sıfat', cok: 'sıfatlar', renk: '#B690FF', say: 981, ornek: ['crucial', 'current', 'massive', 'fertile', 'specific', 'domestic'] },
  { ad: 'Zarf', cok: 'zarflar', renk: '#5CC4FF', say: 288, ornek: ['hardly', 'eventually', 'virtually', 'severely', 'initially', 'gradually'] },
  { ad: 'Bağlaç', cok: 'bağlaçlar', renk: '#6BDD8E', say: 152, ornek: ['although', 'unless', 'whereas', 'despite', 'due to', 'even if'] }
];
/** alinan: seçili türlerin sırası (boş: Karışık) · kilit: yarım deste · p: 0 deste köşesi, 1 kavanoz köşesi */
const S = { alinan: [], kilit: false, p: 0 };
const secili = () => S.alinan.map(i => TUR[i]);
const adi = () => S.alinan.length ? secili().map(t => t.ad).join(' + ') : 'Karışık';
/** i. kalemin tuvaldeki ortası (0 Karışık, 1–6 türler) */
const kalemX = i => 201 + (i - 3) * 45 * 1.22;

function ahsapCiz() {
  const N = 540, c = Object.assign(document.createElement('canvas'), { width: N * 2, height: N * 2 }), g = c.getContext('2d');
  let t = 54108; const r = (a, b) => { t = (t * 1664525 + 1013904223) % 4294967296; return a + (b - a) * t / 4294967296; };
  g.scale(2, 2);
  ['rgba(255,255,255,0)', 'rgba(255,255,255,.045)', 'rgba(89,51,20,.03)'].forEach((f, i) => { g.fillStyle = f; g.fillRect(i * 180, 0, 180, N); });
  for (let k = 0; k < 150; k++) {
    const x0 = r(0, N), a = r(.6, 4.5), w = Math.ceil(r(0, 3)), f = r(0, 6.28), koyu = r(0, 1) < .75, tahta = Math.floor(x0 / 180) * 180;
    g.save(); g.beginPath(); g.rect(tahta + 1.5, 0, 177, N); g.clip(); g.beginPath();
    for (let y = 0; y <= N; y += 4) g.lineTo(x0 + a * Math.sin(y / N * 6.2832 * w + f), y);
    g.strokeStyle = koyu ? `rgba(107,64,28,${r(.05, .16)})` : `rgba(255,245,219,${r(.05, .12)})`; g.lineWidth = r(.35, 1.6); g.stroke(); g.restore();
  }
  for (let k = 0; k < 4200; k++) { g.fillStyle = r(0, 1) < .5 ? `rgba(77,43,15,${r(.03, .09)})` : `rgba(255,255,255,${r(.03, .07)})`; const s = r(.5, 1.3); g.fillRect(r(0, N), r(0, N), s, s * r(1, 3.5)); }
  for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(69,38,15,.34)'; g.fillRect(i * 180, 0, 1.4, N); g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(i * 180 + 1.4, 0, 1, N); }
  $('#ahsap').style.backgroundImage = `url(${c.toDataURL()}),linear-gradient(#E5C597,#D2A976)`;
}

const UCAK = r => `<path d="M2 15 34 2 25 27 17 20Z" fill="${r}" stroke="#2A1A1F" stroke-width="2" stroke-linejoin="round"/><path d="M34 2 17 20 15.500 28 20.500 22.800" fill="#fffdf7" stroke="#2A1A1F" stroke-width="2" stroke-linejoin="round"/>`;
function kavanozCiz() {
  const yer = [[60, 250, -8], [112, 262, 12], [168, 250, -4], [88, 222, 20]];
  $('#kavanoz').innerHTML = `<svg viewBox="0 0 280 330" width="280"><rect x="66" y="6" width="148" height="34" rx="9" fill="#B98550" stroke="#2A1A1F" stroke-width="3"/><path d="M72 24H208" stroke="#8a5c30" stroke-width="2"/>
<path d="M78 42H202V58C202 72 246 78 246 112V286Q246 318 214 318H66Q34 318 34 286V112C34 78 78 72 78 58Z" fill="#ffffff66" stroke="#2A1A1F" stroke-width="3.500"/>
${yer.map(([x, y, a], i) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(1.500)">${UCAK(TUR[i].renk)}</g>`).join('')}
<path d="M54 120V250" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/></svg><div><b>4</b> SAYFA</div>`;
}

function desteCiz() {
  const alt = ['#7A1F3D', '#FFE45C', '#7A1F3D', '#7A1F3D'];
  $('#deste').innerHTML = `<div id="fis"></div>` + alt.map((r, i) => `<div class="k" style="background:${r};top:${(4 - i) * 4}px;bottom:${-(4 - i) * 4}px"></div>`).join('') +
    `<div class="k ust"><div class="say">10<small>kelime</small></div><div class="hap"><i>▶</i>Başla</div></div>`;
}

function kalemCiz() {
  $('#kalemler').innerHTML = [{ ad: 'Karışık', renk: 'var(--karisik)' }, ...TUR].map((t, i) =>
    `<button class="kalem${i ? '' : ' cok'}" data-kalem="${i}" style="--r:${t.renk}" aria-label="${t.ad} kalemi"><i class="uc"></i><i class="govde" style="font-style:normal"><span>${t.ad}</span></i><i class="kapak"></i></button>`).join('');
}

/** Kalemlerin ve fişin seçime göre hâli */
function masaTazele(karissin) {
  document.querySelectorAll('.kalem').forEach((k, i) => {
    const al = i ? S.alinan.includes(i - 1) : !S.alinan.length;
    k.classList.toggle('alindi', al); k.setAttribute('aria-pressed', al);
  });
  $('#ekran').classList.toggle('kilitli', S.kilit);
  const f = $('#fis'), r = secili().map(t => t.renk);
  f.textContent = adi();
  f.style.background = !r.length ? 'var(--karisikYan)' : r.length === 1 ? r[0] : `linear-gradient(90deg,${r[0]} 50%,${r[1]} 0)`;
  if (karissin) { $('#deste').classList.add('karis'); setTimeout(() => $('#deste').classList.remove('karis'), 260); }
}

/** Uygulamadaki kural: en çok iki kalem, üçüncü alınınca ilki bırakılır */
function kalemAl(i) {
  if (!i) S.alinan = [];
  else if (S.alinan.includes(i - 1)) S.alinan = S.alinan.filter(x => x !== i - 1);
  else S.alinan = [...S.alinan, i - 1].slice(-2);
}

// Kalemlerin çağırışı. Her fikir bir kez oynar; ne zaman oynayacağını 02-sayfa.js bilir.
// Yalnız Karışık alınmışken oynar: 1–6 türler, 0 Karışık (kapağı zaten açık).
const HIZ = { k: 1 }; // ağır çekimde 4
const oynat = (el, kareler, sure, bekle = 0, egri = 'ease-in-out') => el.animate(kareler, { duration: sure * HIZ.k, delay: bekle * HIZ.k, easing: egri });
const turler = () => [...document.querySelectorAll('.kalem')].slice(1);
const yumusak = 'cubic-bezier(.3,0,.3,1)';

/** Bir kalemin zıplayışı: çöker, kalkar, iner, hafifçe yaylanır. Gölgesi masada kalır. */
function zipla(k, bekle, boy = 13, egim = -3) {
  oynat(k, [
    { translate: '0 0', scale: '1 1', rotate: '0deg', easing: 'ease-out' },
    { translate: '0 0', scale: '1.04 .965', rotate: '0deg', offset: .16, easing: 'cubic-bezier(.2,.7,.3,1)' },
    { translate: `0 ${-boy}px`, scale: '.985 1.02', rotate: `${egim}deg`, offset: .46, easing: 'cubic-bezier(.6,0,.8,.5)' },
    { translate: '0 0', scale: '1.03 .975', rotate: '0deg', offset: .74, easing: 'ease-out' },
    { translate: '0 -2px', scale: '1 1', rotate: '0deg', offset: .87 },
    { translate: '0 0', scale: '1 1', rotate: '0deg' }
  ], 640, bekle, 'linear');
  oynat(k.querySelector('.yer'), [{ opacity: 0, translate: '0 0' }, { opacity: 0, offset: .18 }, { opacity: .45, translate: `0 ${boy}px`, offset: .46 }, { opacity: 0, translate: '0 0', offset: .74 }, { opacity: 0 }], 640, bekle, 'linear');
}
/** Kapak aralanır, uç bir an görünür, “tık” diye kapanır */
const arala = (k, bekle, boy = 13, sure = 460) => oynat(k.querySelector('.kapak'), [
  { translate: '0 0', rotate: '0deg', easing: 'cubic-bezier(.2,.8,.3,1)' }, { translate: `-1px ${-boy}px`, rotate: '-9deg', offset: .45, easing: 'cubic-bezier(.6,0,.9,.6)' },
  { translate: '0 1px', rotate: '0deg', offset: .85 }, { translate: '0 0', rotate: '0deg' }], sure, bekle, 'linear');

let sonTek = -1;
const CAGRI = [
  { ad: 'Zıplar, kapağı aralanır', oneri: true, ne: 'Kalemler soldan sağa sırayla zıplar. En tepedeyken kapakları bir an aralanır, renkli uç görünür, tık diye kapanır.', arti: 'Dokununca ne olacağını önceden gösteriyor: kapak açılacak.', eksi: 'En zengin hareket bu, sık oynarsa yorar.',
    oyna() { turler().forEach((k, i) => { zipla(k, i * 95); arala(k, i * 95 + 170); }); } },
  { ad: 'Yalnız zıplar', ne: 'İlk taslaktaki hareketin inceltilmişi: önce hafif çöker, kalkar, inince yaylanır. Gölgesi masada kalır.', arti: 'Seçtiğin hâle en yakın.', eksi: 'Dokununca ne olacağını söylemiyor.',
    oyna() { turler().forEach((k, i) => zipla(k, i * 90)); } },
  { ad: 'Domino', ne: 'Karışık yanındakine dokunur. Her kalem ötekine yaslanır, dalga sağa gider, hepsi geri doğrulur.', arti: 'Kalemler birbirine değiyormuş gibi, en sevimlisi.', eksi: '“Beni al” demekten çok oyun oynuyor.',
    oyna() { [...document.querySelectorAll('.kalem')].forEach((k, i) => oynat(k, [{ rotate: '0deg', easing: 'ease-in' }, { rotate: `${i === 6 ? 9 : 6}deg`, offset: .28, easing: yumusak }, { rotate: '-2.5deg', offset: .62, easing: yumusak }, { rotate: '1deg', offset: .82 }, { rotate: '0deg' }], 900, i * 80, 'linear')); } },
  { ad: 'Bir kalem uzanır bakar', ne: 'Her seferinde başka bir kalem yavaşça yükselir, kapağını aralar, bekler, yerine iner.', arti: 'En sakini. Masa durgun kalıyor, göz bir anda bir şeye bakıyor.', eksi: 'Bütün kalemlerin alınabildiği daha geç anlaşılıyor.',
    oyna() { const t = turler(); let i; do i = Math.floor(Math.random() * 6); while (i === sonTek); sonTek = i; const k = t[i];
      oynat(k, [{ translate: '0 0', rotate: '0deg', easing: 'cubic-bezier(.3,1.4,.5,1)' }, { translate: '0 -16px', rotate: '-5deg', offset: .3 }, { translate: '0 -16px', rotate: '-5deg', offset: .68, easing: 'cubic-bezier(.5,0,.6,1)' }, { translate: '0 0', rotate: '0deg' }], 1500, 0, 'linear');
      oynat(k.querySelector('.kapak'), [{ translate: '0 0', rotate: '0deg' }, { translate: '0 0', rotate: '0deg', offset: .24, easing: 'ease-out' }, { translate: '-3px -17px', rotate: '-13deg', offset: .4 }, { translate: '-3px -17px', rotate: '-13deg', offset: .6, easing: 'ease-in' }, { translate: '0 0', rotate: '0deg', offset: .74 }, { translate: '0 0', rotate: '0deg' }], 1500, 0, 'linear'); } },
  { ad: 'Kapaklar tıkırdar', ne: 'Gövdeler yerinde durur. Yalnız kapaklar sırayla açılıp kapanır.', arti: 'Küçük ve zarif, piyano tuşu gibi.', eksi: 'Uzaktan bakınca kolay kaçar.',
    oyna() { turler().forEach((k, i) => arala(k, i * 85, 11, 420)); } }
];

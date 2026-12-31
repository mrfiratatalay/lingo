// Broşun üç açılışı. Yer (kartın tepesi), şekil (kalp yapraklı) ve renk (mercandan bordoya) belli.
const GECIS = [['#F4B3A0', '#D9543A'], ['#F2A99C', '#CF4338'], ['#EFA09B', '#C2343A'], ['#EB9A9E', '#B32A3D'], ['#E694A0', '#A32440'], ['#E08FA0', '#932042'], ['#D98AA0', '#831D40'], ['#D0839B', '#701A3A']];
const ortak = { yer: 'tepe', olcu: 92, ust: -10, renkler: i => GECIS[i] };
const durdur = h => h.getAnimations().filter(a => !(a instanceof CSSTransition)).forEach(a => a.cancel());

/** Yapraklar yolda kapanıp tomurcuk olur, yerine varınca yıl yıl açılır. */
function tomurcuk(g, ac) {
  g.querySelectorAll('.yap').forEach((p, i) => {
    const yil = p.nextElementSibling; durdur(p); durdur(yil); if (!ac) return;
    const kapali = 'rotate(-55deg) scale(.52)', t = 1750, bas = .3 + i * .055;
    p.animate([{ transform: 'none', easing: 'ease-in' }, { transform: kapali, offset: .16 }, { transform: kapali, offset: bas, easing: 'cubic-bezier(.25,.9,.35,1)' }, { transform: 'rotate(3deg) scale(1.06)', offset: bas + .22, easing: 'ease-in-out' }, { transform: 'none', offset: bas + .3 }, { transform: 'none' }], { duration: t });
    yil.animate([{ opacity: 0 }, { opacity: 0, offset: bas + .12 }, { opacity: 1, offset: bas + .24 }, { opacity: 1 }], { duration: t }); // yılın adı kendi yaprağıyla gelir
  });
}
/** Yapraklar fırıldak gibi bir tur döner; ortadaki sayı hep düz kalır. */
function firildak(g, ac) {
  const c = g.querySelector('.cicegi'); durdur(c);
  c.animate(ac ? [{ transform: 'rotate(-360deg)' }, { transform: 'rotate(9deg)', offset: .8, easing: 'ease-in-out' }, { transform: 'rotate(0deg)' }] : [{ transform: 'rotate(225deg)' }, { transform: 'rotate(0deg)' }], { duration: ac ? 1250 : 700, easing: 'cubic-bezier(.2,.75,.3,1)' });
}
const ACILIS = [
  { ...ortak, ad: 'Sakin', ne: 'Şimdiye kadar gördüğün. Broş kartın ortasına süzülerek büyür, yapraklar sınavlarına ayrılır.' },
  { ...ortak, ad: 'Çiçek gibi açılsın', ne: 'Broş yolda kapanıp tomurcuk olur. Ortaya gelince yaprakları 2013’ten 2026’ya sırayla açar.', hareket: tomurcuk },
  { ...ortak, ad: 'Fırıldak', ne: 'Broş bir tur dönerek gelir ve yerine oturur. Kapanırken geriye döner. Ortadaki sayı hep düz kalır.', hareket: firildak },
];

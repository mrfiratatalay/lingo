// Solda nerede olduğumuz, sağda sıradaki dokunuş yazar; "Kendisi oynasın" bütün yolu parmakla gezer.
const $ = s => document.querySelector(s); document.body.insertAdjacentHTML('afterbegin', TANIMLAR); let tel, gosTur = 0, enUzak = 0;
const ADIMLAR = ['Kelimeler deftere yazılıyor', 'Sayfayı sen koparıyorsun', 'Katlanıp kavanoza uçuyor', 'Kavanoz masada', 'Uçaklar takvime diziliyor', 'Uçak açılıp sayfa oluyor', 'Kelimenin kartı öne geliyor'];
const SIRA = ['İzle. Oyun bitti, bugünün sayfası yazılıyor.', 'Sayfaya dokun ya da aşağı çek, kopsun.', 'İzle.', 'Kavanoza dokun.', 'Bir uçağa dokun. Kavanoza dokunursan kapanır.', 'Bir kelimeye dokun.', 'Karta dokun, arkası dönsün. Küçük sayfaya dokun, geri dön.'];
$('#adimlar').innerHTML = ADIMLAR.map(a => `<li>${a}</li>`).join('');
const hal = T => T.hal15 === 'yaz' ? 0 : T.hal15 === 'kopar' ? 1 : T.hal15 === 'ucus' ? 2 : T.k12 ? 6 : T.acik || T.yigin.length > 1 ? 5 : T.yigin.length ? 4 : 3;
setInterval(() => { if (!tel) return; const h = hal(tel); enUzak = h ? Math.max(enUzak, h) : 0; [...$('#adimlar').children].forEach((l, i) => { l.classList.toggle('simdi', i === h); l.classList.toggle('gecti', i !== h && i <= enUzak); }); if ($('#sirasi').textContent !== SIRA[h]) $('#sirasi').textContent = SIRA[h]; }, 120);
function dur() { gosTur++; tel?.el.querySelector('.parmak')?.remove(); }
async function oynat15() {
  dur(); const t = gosTur, T = tel; T.bastan(); const p = el('parmak');
  const olsun = async f => { while (t === gosTur && !f()) await new Promise(r => setTimeout(r, 80)); return t === gosTur; }, bos = () => !T.mesgul && !T.d9?.mesgul;
  const bas = async (h, x, y, son) => { if (t !== gosTur) return; if (!p.isConnected) { p.style.cssText = `left:${x}px;top:${y + 90}px;opacity:0`; T.el.append(p); await bekle(30); } const yk = h(); if (!yk) return; const m = x === null ? T.yer(yk) : { x, y }; p.style.cssText = `left:${m.x}px;top:${m.y}px;opacity:1`; await bekle(480); if (t !== gosTur) return; p.classList.add('bas'); await bekle(150); if (t !== gosTur) return; p.classList.remove('bas'); yk.click(); await bekle(200); p.style.opacity = 0; await bekle(son); };
  const q = s => () => [...T.el.querySelectorAll(s)].at(-1);
  if (!await olsun(() => hal(T) === 1)) return; await bekle(700); await bas(q('.defter15'), 200, 400, 0); if (!await olsun(() => hal(T) === 3)) return; await bekle(700); await bas(() => T.kav, 196, 380, 300); if (!await olsun(() => hal(T) === 4 && bos())) return; await bekle(900);
  await bas(q('.ay9 .uc'), null, 0, 300); if (!await olsun(() => T.acik && bos())) return; await bekle(1100); await bas(() => T.el.querySelectorAll('.satir')[1], null, 0, 1700); await bas(q('.kart12'), 196, 330, 2200); await bas(q('.k10.sayfa'), null, 0, 1200); await bas(q('.k10.ay'), null, 0, 300); if (!await olsun(() => hal(T) === 4 && bos())) return; await bekle(700); await bas(() => T.kav, 196, 770, 0); if (t === gosTur) p.remove();
}
const boyut = () => { tel.el.style.transform = 'scale(1.0229,1.0258)'; };
$('#goster').onclick = oynat15; $('#basa').onclick = () => { dur(); tel.bastan(); }; $('#ses').onclick = e => { sesAcik = !sesAcik; e.target.textContent = sesAcik ? 'Ses açık' : 'Ses kapalı'; };
document.querySelectorAll('#doluluk button').forEach(b => b.onclick = () => { dur(); dolu = !!+b.dataset.d; document.querySelectorAll('#doluluk button').forEach(c => c.setAttribute('aria-pressed', c === b)); tel.bastan(); });
Promise.all([gren.decode().catch(() => {}), ...['58px Fr', '16px FrI', '17px FrT', '17px KalamL', '800 13px Inter', '700 12px Inter', '700 26px Noteworthy', '300 17px Noteworthy'].map(x => document.fonts.load(x, 'Aşğ25'))]).then(() => { tel = new Telefon($('#yuva'), masa11); tel.el.addEventListener('pointerdown', e => { if (e.isTrusted) dur(); }, true); boyut(); addEventListener('resize', boyut); sessiz = 1; tel.sifirla(); sessiz = 0; });

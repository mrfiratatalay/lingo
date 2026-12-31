// 1. sekme: üye olunca üç son. 2. sekme: seçilen her şey tek telefonda.
const G={yol:"uyku",on:ustundeOn,alt:ustundeAlt,P:{...ORNEK,yol:"uyku",arka:true,uye:false}};
KONU[1]={soru:"Biletin üstüne dokun: arkadaşın bileti sana verdikten sonra ne olsun? Askın ve kartının kenarı üçünde de altına döner.",yollar:[
 {...G,ad:"Altın arkadaşın",oneri:1,ne:"Koçan kopar, altın bilete ve oradan arkadaşına yayılır. Üyeliğin sürdükçe her ayın arkadaşı kartının arkasında altından durur.",arka:proArka("arkadas")},
 {...G,ad:"Biletin altın olur",ne:"Arkadaşın kendi renginde kalır, sevinir. Elindeki bilet baştan sona altın varak olur, üstünde adın yazar.",arka:proArka("bilet")},
 {...G,ad:"Yola çıkarsınız",ne:"Bilet katlanıp altın bir uçak olur, arkadaşın üstüne atlar. Kartın arkası gökyüzüne döner. Hikâyesi en güçlü olan.",arka:proArka("yol")}]};
// Takvimli telefonda ad, fotoğraf ve sınav da kartın üstünde değişir.
const bOnTam=P=>{const s=SV[P.sinav],g=s.no-B.b;let x=bOn(P).replace(/<b>-?\d+ gün<\/b>[^<]*/,`<b>${g} gün</b>${sinavli(P)}`).replace(/font-size:40px/,`font-size:${adBoy(P,266,40)}px`);
  if(P.duzen)x=x.replace(/<h3 class="ad"[\s\S]*?<\/h3>/,()=>adGir(P,266,40)).replace(/<div class="sayi"><div>([\s\S]*?)<\/div>/,(_,i)=>`<div class="sayi"><button data-e="sinavAc" aria-pressed="${!!P.sinavAcik}">${i}</button>`).replace('<div class="bilgiler">',`<label class="fotob">${KAMERA}${fotoGir}</label><div class="bilgiler">`);return x};
KONU[2]={soru:"",yollar:[{...G,ad:"",ne:"",on:bOnTam,arka:proArka("arkadas"),alt:P=>P.duzen&&P.sinavAcik?altSinav(P):bAlt(),P:{...YENI,yol:"uyku",uye:false}}]};
const PANEL2=`<div class="yanpan"><h2>Hepsi bir arada</h2><p>Yeni indiren birinin ekranı. Telefonun her yerine dokunabilirsin.</p>
<h3>Takvim</h3><div class="adim"><button data-b="bitir">Bugünün kelimelerini bitir</button><button data-b="ertesi">Ertesi gün</button><button data-b="ay">Ayı bitir, rozet karta takılsın</button></div>
<h3>Kart</h3><div class="adim"><button data-g="cevir">Kartı çevir</button><button data-g="duzenle">Adını, fotoğrafını, sınavını değiştir</button><button data-g="pro">Pro üye ol</button></div>
<h3>Pro olunca</h3><div class="sec"><button data-son="arkadas" aria-pressed="true">Arkadaşın altın</button><button data-son="bilet" aria-pressed="false">Biletin altın</button><button data-son="yol" aria-pressed="false">Yola çıkarsınız</button></div>
<h3>Baştan başla</h3><div class="sec"><button data-bas="4">Ayın 4'ünde indirdi</button><button data-bas="28">Ayın 28'inde indirdi</button></div></div>`;
function konfeti(t){
  const a=$(".aski",t.el);
  for(let i=0;i<26;i++){const k=document.createElement("span"),y=7+i%4*3,r=i/26*6.283,u=120+(i*53)%110;k.className="konfeti";k.style.cssText=`left:${201-y/2}px;top:300px;width:${y}px;height:${y}px`;
    k.innerHTML=`<svg viewBox="-10 -10 20 20" width="${y}"><path d="M0-10Q1.500-1.500 10 0 1.500 1.500 0 10-1.500 1.500-10 0-1.500-1.500 0-10z" fill="${["#E8B04B","#F7DF9A","#C9973F","#FFF0BE"][i%4]}"/></svg>`;a.append(k);
    k.animate([{transform:"scale(.2)",opacity:1},{transform:`translate(${Math.cos(r)*u}px,${Math.sin(r)*u*.95}px) scale(1.4) rotate(120deg)`,opacity:1,offset:.55,easing:"ease-in"},{transform:`translate(${Math.cos(r)*u*1.12}px,${Math.sin(r)*u+110}px) scale(.5) rotate(260deg)`,opacity:0}],{duration:1500,easing:"cubic-bezier(.1,.7,.4,1)"});setTimeout(()=>k.remove(),1480)}
}
function askiyiHazirla(t){S.uye=true;$(".ip",t.el).insertAdjacentHTML("afterend",ip({pin:"kart",aski:"bordo",no:"a"+telNo++}).replace('class="ip"','class="ip altinip"'));S.uye=false}
function uyelik(t,v){const n=t.P.no=(t.P.no||0)+1;t.P.uye=v;t.el.classList.toggle("hemen",v!=="an");t.el.classList.toggle("pro",!!v);ciz(t,"arka");return n}
async function uyeOl(t){
  const P=t.P;if(P.uye)return;if(P.duzen){P.duzen=P.sinavAcik=false;ciz(t)}
  if(!P.arka){P.arka=true;ciz(t);await bekle(750)}
  const n=uyelik(t,"an");await bekle(1050);if(P.no!==n)return;salla(t);konfeti(t);
  await bekle(1900);if(P.no!==n)return;P.uye=true;ciz(t,"arka");
}
const yap18=yap;yap=async function(t,emir){
  const P=t.P;
  if(emir==="pro")return P.uye?yap18(t,emir):uyeOl(t);
  if(emir.startsWith("duzenle")){P.duzen=true;P.arka=false;P.sinavAcik=false;ciz(t);return salla(t)}
  return yap18(t,emir);
};
const konu18=konuAc;konuAc=function(k){
  k=KONU[k]?k:1;konu18(k);acikTel.forEach(askiyiHazirla);
  if(k===1){$("#ara .sec").remove();$("#ara").insertAdjacentHTML("beforeend",`<div class="yanyana"><button class="oynat" data-hep>Üçünü birlikte izle</button><div class="sec"><button data-hal="0" aria-pressed="true">Üye değil</button><button data-hal="1" aria-pressed="false">Pro üye</button></div></div><div class="hayvanlar" aria-label="Ayın arkadaşı">${[...Array(12)].map((_,a)=>`<button data-hay="${a}" aria-label="${AY[a]}, ${CIZ[a].ad}" aria-pressed="${a===2}">${uyur(a,34)}</button>`).join("")}</div>`)}
  else{$(".yanpan").remove();$(".buyukyol").insertAdjacentHTML("beforeend",PANEL2);dugmeler()}
};
const sec=(q,b)=>document.querySelectorAll(q).forEach(x=>x.setAttribute("aria-pressed",x===b));
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset,t=acikTel[0];
  if("hep" in d){acikTel.forEach(async t=>{t.P.arka=true;uyelik(t,false);ciz(t);await bekle(500);uyeOl(t)})}
  if(d.hal){sec("[data-hal]",b);acikTel.forEach(t=>uyelik(t,d.hal==="1"))}
  if(d.hay){sec("[data-hay]",b);acikTel.forEach(t=>{t.P.hay=+d.hay;t.P.arka=true;ciz(t)})}
  if(d.g)yap(t,d.g);
  if(d.son){sec("[data-son]",b);t.P.son3=d.son;t.P.arka=true;ciz(t);if(t.P.uye)uyelik(t,true)}
  if(d.bas){Object.assign(t.P,{arka:false,duzen:false,sinavAcik:false});uyelik(t,false);ciz(t)}
});
konuAc(+location.hash.slice(1)||1);

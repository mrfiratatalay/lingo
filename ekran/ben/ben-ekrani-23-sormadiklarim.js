// Fırat'a sorulmadan görev dosyasına yazılan ya da hiç yazılmayan dokuz nokta. Düğmeler: data-z.
const TAM={...ORNEK,yol:"uyku",uye:false,arka:false,onp:"yaldiz",ik2:"ikisi",basti:true};
const gunKur=gun=>{bKur(BASLA);B.b=gunNo(2027,0,gun);for(let n=BASLA;n<B.b;n++)if((n*7919)%17>2||n===BASLA)B.is[n]=kacKelime(n)};
const takvimAlt=P=>{B.tk=P.tk!==false;return bAlt().replace('data-e="btak"','data-z="tak"')};
// Sınavı ya da adı olmayan kişi: çizim örnekle yapılır, olmayan bilgi çıkarılır.
const onS=P=>{const h=ustundeOn({...P,sinav:P.sinav??4,ad:P.ad||"Aday"});return P.sinav==null?h.replace(/<b>-?\d+ gün<\/b>[^<]*/,'<b class="sec-sinav">Hedef<br>sınavını seç</b>'):h};
const arkaS=P=>{
  let h=proArka("durul")({...P,sinav:P.sinav??4,ad:P.ad||"Aday"});
  if(P.sinav==null)h=h.replace(/>-?\d+ gün<\/text>/g,"></text>").replace(/>Bugün<\/text>/g,"></text>").replace(/>\d+ [A-ZŞ][a-zşğ]{2}<\/text>/g,"></text>");
  if(!P.ad&&P.adsiz==="bos")h=h.replace(/>Aday<\/text>/g,"></text>").replace(/>Yolcu<\/text>/g,"></text>");
  if(P.denemesiz)h=h.replace(/<text x="226" y="49"[\s\S]*?<\/g>/,'<text x="226" y="64" font-family="Fr" font-size="34">Pro</text>');
  if(P.aylik)h=h.replace(/Yıllık üye/g,"Aylık üye");
  if(P.sureAn)h=h.replace("günlük kelime",`günde ~${P.hiz*2} dk`);
  return h};
const y23=(no,ad,ne,P,ek={})=>({no,ad,ne,yol:"uyku",on:P=>proOn(P,onS(P)),arka:arkaS,alt:P=>P.duzen&&P.sinavAcik?altSinav({...P,sinav:P.sinav??-1})+(P.kaldir==="yazi"&&P.sinav!=null?`<button class="kaldir-yazi" data-z="sinavsil">Sınav seçimini kaldır</button>`:""):altHal(P),P:{...TAM,...P},...ek});
Object.assign(KONU,{
11:{soru:"En önemlisi bu. Ben sekmesine her girişte takvim ne yapsın? İki telefon aynı kişi, aynı gün.",yollar:[
 y23("A","Takvim açık kalır","Dosyaya bunu yazdım. Arkadaşın bugünün karesinde uyuyarak seni bekler, sen gidene kadar oradadır. Takvime dokunursan rozete döner.",{tk:true},{oneri:1,on:P=>bOnTam(P),alt:takvimAlt}),
 y23("B","Toplanıp rozet olur","Uygulama bugün böyle, bunu sen istemiştin. Takvim bir saniye görünür, günler toplanıp rozet olur. Bekleyen arkadaşı görmek için rozete dokunman gerekir.",{tk:true,topla:true},{on:P=>bOnTam(P),alt:takvimAlt})]},
12:{soru:"Bunlar bugün uygulamada var, ama eski pencerelerin içinde. Pencereler kalkınca yersiz kalıyorlar.",yollar:[
 y23("2","Fotoğrafı kaldırmak","Altın kamera düğmesine dokun. Fotoğrafın varsa telefonun kendi menüsü açılır, kaldırmak orada durur.",{duzen:true}),
 y23("3","Sınavı kaldırmak","Seçili sınav koyu duruyor. Kaldırmak için ona bir daha dokunursun. Öteki yol, altına bir yazı koymak.",{duzen:true,sinavAcik:true,kaldir:"tas"},{sec:["kaldir",["tas","Taşa yeniden dokun"],["yazi","Altına yazı koy"]]}),
 y23("4","Günde kaç dakika sürer","Bugün ayrı bir sayfa “10 kelime, günde ~20 dk” diyor. O sayfa kalkıyor, bunu sana söylememiştim. Karttaki 10'a dokun: süre kısa bir an yazsın mı?",{arka:true,sure:"goster"},{sec:["sure",["goster","Kısa bir an yazsın"],["yok","Hiç yazmasın"]]})]},
13:{soru:"Taslakta bilet hep adı, sınavı ve deneme hakkı olan biri içindi. Öteki kişiler ne görecek?",yollar:[
 y23("5","Adını ve sınavını yazmamış","Kartın önünde bugün de “Aday” yazıyor. Bilette de aynısı yazsın, gün ve tarih boş kalsın. Dosyaya ad yeri de boş kalsın diye yazmıştım.",{arka:true,ad:"",sinav:null,portreli:false,adsiz:"aday"},{sec:["adsiz",["aday","“Aday” yazsın"],["bos","Boş kalsın"]]}),
 y23("6","Deneme hakkını kullanmış","Bir kez deneyene Apple ikinci ücretsiz deneme vermiyor. “7 gün ücretsiz” yalan olur, yerine yalnız “Pro” yazar.",{arka:true,denemesiz:true}),
 y23("7","Aylık üye olan","“Yıllık üye” yerine “Aylık üye” yazar. Altın bilete dokun: üyeliği değiştirmek ya da bitirmek için Apple'ın sayfası açılır.",{arka:true,uye:true,aylik:true})]},
14:{soru:"Son iki nokta.",yollar:[
 y23("8","Başka sekmede Pro olunca","Diyelim Öğren'deyken üye oldu. Ben'e ilk girişinde kart kendiliğinden arkasına dönsün ve altın bilet anı oynasın mı? Bunu dosyaya hiç yazmamıştım.",{an8:"oynar"},{sec:["an8",["oynar","An oynasın"],["hazir","Kart zaten altın olsun"]],bas:"Ben sekmesine gir"}),
 y23("9","Hiç çalışmamış kişinin yazısı","“10 kelime, bugün seni bekliyor” yazısını ben ekledim. Uygulama bugün “0 kelime, öğrendin” yazıyor.",{...YENI,an:0,yazi:"bekliyor"},{on:P=>{const h=ustundeOn(P);return P.yazi==="sifir"?h.replace(/<b>10 kelime<\/b>[^<]*/,"<b>0 kelime</b>öğrendin"):h},alt:takvimAlt,sec:["yazi",["bekliyor","10 kelime, bugün seni bekliyor"],["sifir","0 kelime, öğrendin"]]})]}});
const dostKoy=t=>{const d=$(".dost",t.el),u=$(".t17 .bugun",t.el);if(d&&u){d.style.left=u.offsetLeft+u.offsetWidth/2-21+"px";d.style.top=u.offsetTop+u.offsetHeight-41+"px"}};
const ciz22=ciz;ciz=function(t,ne="on arka alt"){ciz22(t,ne);if(konu<11)return;if(!t.P.ad)t.el.querySelectorAll(".harf").forEach(x=>x.textContent="A");if(ne.includes("alt"))dostKoy(t);
  if(konu===12&&t.y.no==="2"&&t.P.portreli){const f=$(".fotob",t.el);if(f){const b=document.createElement("button");b.className="fotob";b.dataset.z="foto";b.setAttribute("aria-label","Fotoğrafı değiştir");b.innerHTML=KAMERA;f.replaceWith(b)}}};
// Bugünkü açılış: günler toplanır, rozet olur.
async function acilis(){
  const bu=tur;acikTel.forEach(t=>{t.P.tk=true;t.P.arka=false;ciz(t)});const no=acilis.no=(acilis.no||0)+1,dur=()=>bu!==tur||no!==acilis.no;
  const t=acikTel.find(t=>t.P.topla);await bekle(1200);if(dur()||t.P.tk===false)return;
  const S0=$(".sahne",t.el);$(".dost",S0).style.opacity=0;$(".bas",S0).style.opacity=0;
  S0.querySelectorAll(".tak u,.tak i").forEach((u,i)=>u.animate([{transform:"none",opacity:1},{transform:`translate(${153-u.offsetLeft-u.offsetWidth/2}px,${76-u.offsetTop-u.offsetHeight/2}px) scale(.4)`,opacity:.2}],{duration:620,delay:i*9,easing:"cubic-bezier(.5,0,.4,1)",fill:"forwards"}));
  await bekle(980);if(dur())return;t.P.tk=false;ciz(t,"alt");$(".rz .mine",t.el).animate([{transform:"scale(.6)",opacity:.3},{transform:"scale(1.07)"},{transform:"none",opacity:1}],{duration:380});
}
async function benGir(t){const bu=tur;uyelik(t,t.P.an8==="hazir");t.P.arka=false;t.P.gordu=true;ciz(t);if(t.P.an8==="hazir")return;await bekle(900);if(bu===tur)uyeOl(t)}
const pencere=(t,ic)=>{$(".perde",t.el)?.remove();t.el.insertAdjacentHTML("beforeend",`<div class="perde">${ic}</div>`)};
const yap22=yap;yap=async function(t,emir){
  if(konu<11)return yap22(t,emir);const P=t.P;
  if(emir==="pro"){if(P.uye)pencere(t,`<div><h4>Aboneliğin</h4><p>Apple'ın kendi sayfası burada açılır: paketi değiştir ya da aboneliği iptal et.</p></div><div><button data-z="kapat">Kapat</button></div>`);return}
  if(emir==="sinav:"+P.sinav&&P.sinavAcik){if(P.kaldir!=="yazi"){P.sinav=null;ciz(t,"on alt")}return}
  await yap22(t,emir);
  if(emir.startsWith("sinav:"))ciz(t,"alt");
  if(emir.startsWith("koy:hiz")&&P.sure==="goster"){P.sureAn=true;ciz(t,"arka");clearTimeout(t.sz);t.sz=setTimeout(()=>{P.sureAn=false;ciz(t,"arka")},1800)}
};
konuAc=function(k){
  k=k>10&&KONU[k]?k:11;if(k===11)gunKur(14);if(k===14)gunKur(4);konuOnce(k);
  acikTel.forEach(t=>{askiyiHazirla(t);uyelik(t,!!t.P.uye)});
  document.querySelectorAll(".yol").forEach((s,i)=>{const y=KONU[k].yollar[i];$("h2",s).firstChild.textContent=(k===11?y.no+". ":y.no+". ")+y.ad;
    $(".yer",s).insertAdjacentHTML("beforebegin",k===11?"":`<div class="sec23">${y.sec?y.sec.slice(1).map(([v,ad],j)=>`<button data-z="sec:${y.sec[0]}:${v}" data-tel="${i}" aria-pressed="${!j}">${ad}</button>`).join(""):""}${y.bas?`<button class="bastan" style="background:#7A1F3D;color:#fff" data-z="gir" data-tel="${i}">${y.bas}</button>`:""}</div>`)});
  if(k===11){$("#ara").insertAdjacentHTML("beforeend",`<button class="bastan" data-z="bastan">Ekranı baştan aç</button>`);acilis()}
};
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-z]");if(!b)return;const[z,k,v]=b.dataset.z.split(":"),t=b.dataset.tel?acikTel[b.dataset.tel]:acikTel.find(x=>x.el.contains(b));
  if(z==="bastan")acilis();
  if(z==="tak"){t.P.tk=t.P.tk===false;ciz(t,"alt")}
  if(z==="foto")pencere(t,`<div><button data-z="kapat">Fotoğraf seç</button><button class="kirmizi" data-z="fotosil">Fotoğrafı kaldır</button></div><div><button data-z="kapat">Vazgeç</button></div>`);
  if(z==="fotosil"){t.P.portreli=false;ciz(t)}
  if(z==="fotosil"||z==="kapat")$(".perde",t.el)?.remove();
  if(z==="sinavsil"){t.P.sinav=null;ciz(t,"on alt")}
  if(z==="gir")benGir(t);
  if(z==="sec"){t.P[k]=v;b.parentNode.querySelectorAll('[data-z^="sec"]').forEach(x=>x.setAttribute("aria-pressed",x===b));
    if(k==="kaldir")t.P.sinav??=4;if(k==="an8")return benGir(t);ciz(t)}
});
konuAc(+location.hash.slice(1)||11);

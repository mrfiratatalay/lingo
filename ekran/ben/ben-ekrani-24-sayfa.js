// Son sayfa: 1 arkadaş ne zaman uyur, iki yol, 2 bütün kararlar tek telefonda.
document.body.insertAdjacentHTML("beforeend",BOYALAR);
const kisi=(bas,b,calis)=>{const s={bas,b,is:{},tk:true,bekle:"uyku",ay:tarih(b).a};if(calis)for(let n=bas;n<b;n++)if((n*7919)%17>2||n===bas)s.is[n]=kacKelime(n);return s};
const KISI={uc:()=>kisi(BASLA,gunNo(2027,2,25),true),yeni:()=>kisi(BASLA,BASLA),son:()=>kisi(gunNo(2027,0,28),gunNo(2027,0,28))};
const on24=P=>{B=P.s;let h=bOnTam({...P,sinav:P.sinav??4,ad:P.duzen?P.ad:P.ad||"Aday"}).replace(/<b>10 kelime<\/b>bugün seni bekliyor/,"<b>0 kelime</b>öğrendin");
  if(P.sinav==null)h=h.replace(/<b>-?\d+ gün<\/b>[^<]*/,'<b class="sec-sinav">Hedef<br>sınavını seç</b>');return proOn(P,h)};
const alt24=P=>P.duzen&&P.sinavAcik?altSinav({...P,sinav:P.sinav??-1}):`<div class="s24"></div>`;
const y24=(ad,ne,ek,oneri)=>({yol:"uyku",ad,ne,oneri,on:on24,arka:P=>{B=P.s;return arkaS(P)},alt:alt24,P:{...TAM,...ek}});
const SAYFA={
1:{soru:"İkisinde de bugünün kelimeleri daha bitmedi. Rozete dokun, sonra küçük arkadaşına dokunup geri dön. Hangisi sana mantıklı geliyor?",yollar:[
 y24("Takvimde uyur","Rozetken gözleri açık, sana bakar. Dokununca bugünün üstüne gidip yatar. Dokununca uyanıp sana gelir. Kelimeler bitince takvimde de uyanık kalır.",{uyku:"yatar"},1),
 y24("Hep uyur","Rozetken de, giderken de, takvimde de uyur. Dokunmak onu uyandırmaz, uyuyan kediyi yatağına taşımak gibi. Onu yalnız kelimelerini bitirmek uyandırır.",{uyku:"uyur"})]},
2:{soru:"",yollar:[y24("","",{uyku:"yatar",basti:false})]}};
// ---- çizim: sahne ancak gerçekten değişince yeniden kurulur, kart dönerken hareketi bozulmaz
const izi=P=>JSON.stringify([P.s,P.uyku,P.nefes,P.sinav,P.duzen&&P.sinavAcik]);
const ciz23=ciz;ciz=function(t,ne="on arka alt"){
  if(!t.P.s)return ciz23(t,ne);
  const yeni=izi(t.P),ayni=t.iz===yeni;if(ne.includes("alt")&&ayni)ne=ne.replace("alt","");
  ciz23(t,ne);
  if(ne.includes("on")){t.el.querySelectorAll(".sira span").forEach(x=>x.classList.toggle("bakilan",+x.dataset.ay===t.P.s.ay));if(t.P.portreli){const f=$(".fotob",t.el);if(f){const b=document.createElement("button");b.className="fotob";b.dataset.z="foto";b.setAttribute("aria-label","Fotoğrafı değiştir");b.innerHTML=KAMERA;f.replaceWith(b)}}if(!t.P.ad&&!t.P.duzen)t.el.querySelectorAll(".harf").forEach(x=>x.textContent="A")}
  if(ne.includes("alt")){t.iz=yeni;if($(".s24",t.el))kur(t)}};
const yap23=yap;yap=async function(t,emir){
  const P=t.P;if(!P.s)return yap23(t,emir);
  if(emir==="pro"&&P.uye)return pencere(t,`<div><h4>Aboneliğin</h4><p>Apple'ın kendi sayfası burada açılır.</p></div><div><button data-z="kapat">Kapat</button></div>`);
  if(emir==="sinav:"+P.sinav&&P.sinavAcik){P.sinav=null;return ciz(t,"on alt")}
  if(emir==="sinavAc"&&!P.duzen)return;
  await yap23(t,emir);if(emir.startsWith("sinav:"))ciz(t,"alt")};
// ---- anlar
async function acil(t){
  const bu=tur,M0=(t.P.arka=t.P.duzen=false,t.P.s.ay=tarih(t.P.s.b).a,t.iz=null,t.m=null,ciz(t),kur(t,true),t.m),el=t.elle;await bekle(1100);if(bu===tur&&t.m===M0&&t.elle===el)await ak(t,false)}
const tazele=(t,sinif)=>{t.iz=null;ciz(t,"on alt");if(sinif)t.m.k.classList.add(sinif)};
async function calis24(t){const s=t.P.s;if(s.is[s.b])return;s.ay=tarih(s.b).a;s.is[s.b]=kacKelime(s.b);tazele(t,"sevin24");salla(t);$(`.t24[data-n="${s.b}"]`,t.m.k)?.classList.add("doldu24")}
function hopla(t,e){const y=t.m.dost,g=t.m.goc[1];if(!e||!t.m.ac)return;const X=e[0]-y[0],Y=e[1]-y[1],s=g.style.transform;
  g.animate([{transform:`translate(${X}px,${Y}px) ${s}`,easing:"ease-out"},{transform:`translate(${X/2}px,${Y/2-26}px) ${s}`,easing:"ease-in"},{transform:s}],{duration:t.hizli?80:440})}
async function yarin(t){
  const s=t.P.s,a=tarih(s.b).a,e=t.m.ac&&s.ay===a?t.m.dost:null;if(tarih(s.b+1).a!==a)return bitis(t);
  s.ay=a;s.b++;tazele(t);hopla(t,e)}
async function bitis(t){
  const s=t.P.s,bu=tur,a=tarih(s.b).a,son=gunNo(2027,a+1,1)-1,dur=()=>bu!==tur;if(a>=5)return;kilit(true);t.P.arka=false;s.ay=a;t.iz=null;ciz(t);
  if(s.b<son||!s.is[s.b]){if(!t.m.ac){await ak(t,true);await bekle(250)}t.hizli=true;
    for(;;){if(dur())return;if((s.b*7919)%17>2||s.b===son)s.is[s.b]??=kacKelime(s.b);tazele(t);await bekle(95);if(s.b===son)break;const e=t.m.dost;s.b++;tazele(t);hopla(t,e)}t.hizli=false;await bekle(450)}
  if(dur())return;await ak(t,false);await bekle(700);if(dur())return;
  // Ay bitti: rozet parlak mine olur, yerinden kalkar, karttaki yerine takılır.
  const D=t.m.D;$(".tam24",t.m.k).innerHTML=mine(D.m,BUY);await bekle(500);if(dur())return;
  const g=$(".tam24",t.m.k),h=$(`.sira [data-ay="${a}"]`,t.el),z=t.el.currentCSSZoom||1,R=g.getBoundingClientRect(),H=h.getBoundingClientRect(),X=(H.left+H.width/2-R.left-R.width/2)/z,Y=(H.top+23*z-R.top-R.height/2)/z;$(".yuz24",t.m.k).style.opacity=0;$(".alti24",t.m.k).style.opacity=0;
  $(".sahne",t.el).style.zIndex=5;g.animate([{transform:"none"},{transform:`translate(${X/2+34}px,${Y/2-34}px) scale(.82)`,offset:.45},{transform:`translate(${X}px,${Y}px) scale(.303)`}],{duration:900,easing:"ease-in-out",fill:"forwards"});await bekle(900);if(dur())return;
  $(".sahne",t.el).style.zIndex="";s.b=son+1;s.ay=a+1;tazele(t);$(`.sira [data-ay="${a}"]`,t.el).classList.add("takildi");salla(t);kilit(false)}
const kilit=v=>document.querySelectorAll("[data-y]").forEach(b=>b.disabled=v);
// İlk kez açana el gösterir: rozete dokunur, sonra uyuyan arkadaşa.
let dersNo=0;const EL=Object.keys(DURUS)[0];
async function ders24(t){
  const no=++dersNo;document.querySelectorAll(".ders").forEach(x=>x.remove());await acil(t);const el24=t.elle,ok=()=>no===dersNo&&t.elle===el24&&t.m&&t.el.isConnected;await bekle(900);if(!ok())return;
  const d=document.createElement("div");d.className="ders";d.innerHTML=`<div class="ders-golge">${elSvg(EL,"golge")}</div>${elSvg(EL)}`;t.el.append(d);
  const git=(x,y,ms)=>{d.style.transitionDuration=ms+"ms";d.style.translate=`${48+x}px ${572+y}px`},bas=async f=>{d.classList.add("basti");await bekle(200);if(ok())f();d.classList.remove("basti")},kac=()=>{d.classList.remove("gorun");setTimeout(()=>d.remove(),350)};
  git(250,240,0);d.offsetWidth;d.classList.add("gorun");git(161,78,800);await bekle(950);if(!ok())return kac();await bas(()=>ak(t,true));git(268,226,600);await bekle(2300);if(!ok())return kac();
  const[x,y]=[t.m.dost[0]+2,t.m.dost[1]-14];git(x,y,750);await bekle(950);if(!ok())return kac();await bas(()=>ak(t,false));await bekle(450);git(280,250,600);kac()}
// ---- sayfalar
const PANEL24=`<div class="yanpan"><h2>Hepsi bir arada</h2><p>Bütün kararların bu telefonda. Her yerine dokunabilirsin.</p>
<h3>Takvim</h3><div class="adim"><button data-y="calis">Bugünün kelimelerini bitir</button><button data-y="yarin">Ertesi gün</button><button data-y="ay">Ayı bitir, rozet karta takılsın</button><button data-y="ders">İlk kez açana el gösterir</button></div>
<h3>Kart</h3><div class="adim"><button data-g="duzenle">Adını, fotoğrafını, sınavını değiştir</button><button data-g="pro">Pro üye ol</button></div>
<h3>Kim açıyor?</h3><div class="sec"><button data-kisi="uc" aria-pressed="true">Üç aydır kullanan</button><button data-kisi="yeni" aria-pressed="false">Bugün indiren</button><button data-kisi="son" aria-pressed="false">Ayın 28'inde indiren</button></div>
<h3 style="margin-top:14px">Bugün çalışmadıysan arkadaşın</h3><div class="sec"><button data-uyku="yatar" aria-pressed="true">Takvimde uyur</button><button data-uyku="uyur" aria-pressed="false">Hep uyur</button></div></div>`;
konuAc=function(k){
  k=k===2?2:1;dersNo++;KONU[2]=SAYFA[k];SAYFA[k].yollar.forEach(y=>y.P.s=KISI.uc());konuOnce(2);document.querySelectorAll("[data-konu]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.konu===k));history.replaceState(null,"","#"+k);
  acikTel.forEach(t=>{askiyiHazirla(t);uyelik(t,false)});document.querySelectorAll(".oynat").forEach(x=>x.remove());
  if(k===1)$("#ara").insertAdjacentHTML("beforeend",`<button class="bastan" data-y="bastan">Ekranı baştan aç</button><button class="bastan" data-y="hepsi">Bugünün kelimelerini bitir</button><div class="sec" style="margin-top:10px"><span>Uyurken nefesi</span><button data-nefes="az" aria-pressed="true">Çok hafif</button><button data-nefes="hic" aria-pressed="false">Hiç kıpırdamasın</button></div>`);
  else{$("#ara").innerHTML="";const y=$(".yer");$("#dizi").innerHTML=`<div class="buyukyol"></div>`;$(".buyukyol").append(y);y.insertAdjacentHTML("afterend",PANEL24)}
  acikTel.forEach(acil)};
document.addEventListener("click",e=>{
  const ay=e.target.closest(".sira [data-ay]"),t0=acikTel[0];
  if(ay&&t0.P.s){const t=acikTel.find(x=>x.el.contains(ay));if(!t.P.duzen){e.stopImmediatePropagation();t.elle=(t.elle||0)+1;const a=+ay.dataset.ay;if(a===t.P.s.ay)return ak(t,!t.m.ac);t.P.s.ay=a;tazele(t);return}}
  const b=e.target.closest("button");if(!b||!t0.P.s)return;const d=b.dataset;
  if(d.y==="bastan")acikTel.forEach(acil);if(d.y==="ders")ders24(t0);if(d.y==="calis")calis24(t0);if(d.y==="yarin")yarin(t0);if(d.y==="ay")bitis(t0);
  if(d.kisi){tur++;sec("[data-kisi]",b);kilit(false);Object.assign(t0.P,{s:KISI[d.kisi](),basti:false,duzen:false,sinavAcik:false,sinav:4},d.kisi==="uc"?{ad:"Ayşe Yılmaz",portreli:true}:{ad:"Musa",portreli:false});uyelik(t0,false);acil(t0)}
  if(d.uyku){sec("[data-uyku]",b);t0.P.uyku=d.uyku;tazele(t0)}
  if(d.nefes){sec("[data-nefes]",b);acikTel.forEach(t=>{t.P.nefes=d.nefes;tazele(t)})}
  if(d.y==="hepsi")acikTel.forEach(calis24)
},true);
konuAc(+location.hash.slice(1)||1);

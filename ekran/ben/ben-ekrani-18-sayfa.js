Object.keys(KONU).forEach(k=>delete KONU[k]);
const T={yol:"uyku",on:ustundeOn,alt:ustundeAlt,P:{...ORNEK,yol:"uyku",arka:true}},h=(ad,ne,s,r,oneri)=>({...T,ad,ne,oneri,arka:hava(s,r)});
Object.assign(KONU,{
1:{soru:"Bu sefer önce resme bak, düğmelere değil. Ayarlar altısında da aynı yerde, değişen yalnız hava. Hangisine bakınca için ısınıyor?",yollar:[
 h("Biletin ve arkadaşın","Bu ayın arkadaşı biletin arkasından bakıyor. Her ay başka hayvan uzatır. Renk, Ben sekmesinin nane yeşili.","nane",tutanR,1),
 h("Gökyüzü","Biletin yerine yolculuğun kendisi: kâğıt uçağın güneşe gidiyor. Üye olunca güneşe yaklaşır.","gok",gokR),
 h("Altın arkadaş","Altın yüzün sevimlisi. Koca bir Pro yazısı yerine bu ayın arkadaşı altından.","alt2",altinR),
 h("Uçak postası","Kartın arkası sana gelmiş bir zarf. Pulda bu ayın arkadaşı, adın mavi kalemle.","posta",postaR),
 h("Gece","Arkadaşın takımyıldızı olmuş. Ön yüz gündüz, arka yüz gece.","gc",geceR),
 h("Kabartma","En sessizi. Hayvan kâğıda basılmış, yalnız yazı altın yaldız.","kb",kabartmaR)]},
2:{soru:"Seçtiğin takvim, yakından.",yollar:[{...T,ad:"",ne:"",on:bOn,arka:hava("nane",tutanR),alt:()=>bAlt(),P:{...YENI,yol:"uyku",arka:false}}]}});
const tel1=()=>acikTel[0],dost=()=>$(".dost",tel1().el);
function yerlestir(eski){
  const el=tel1().el,d=dost(),u=$(".t17 .bugun",el);if(!d||!u)return null;
  const x=u.offsetLeft+u.offsetWidth/2-21,y=u.offsetTop+u.offsetHeight-41;d.style.left=x+"px";d.style.top=y+"px";
  if(eski)d.animate([{transform:`translate(${eski.x-x}px,${eski.y-y}px)`,easing:"ease-out"},{transform:`translate(${(eski.x-x)/2}px,${(eski.y-y)/2-30}px) scale(1.07)`,easing:"ease-in"},{transform:"scale(1.08,.88)",offset:.86},{transform:"none"}],{duration:B.hizli?90:460});
  return B.yer={x,y};
}
const cizOnce=ciz;ciz=function(t,ne="on arka alt"){cizOnce(t,ne);if(konu===2&&ne.includes("alt"))yerlestir()};
const bCiz=(eski)=>{cizOnce(tel1(),"on alt");yerlestir(eski);dugmeler()};
function dugmeler(mesgul){const c=bCalisti();[["bitir",c],["ertesi",false],["ay",false]].forEach(([k,x])=>{const b=$(`[data-b="${k}"]`);if(b)b.disabled=!!mesgul||x})}
const kacKelime=n=>n%3?10:5;
async function bitir(){B.is[B.b]=kacKelime(B.b);B.poz="sevin";bCiz();await bekle(B.hizli?0:760);B.poz=""}
function ertesi(){const e=B.yer,a=tarih(B.b).a;B.b++;B.poz="";bCiz(tarih(B.b).a===a?e:null)}
async function ayBitir(){
  const bu=tur,a=tarih(B.b).a,son=gunNo(2027,a+1,1)-1,el=tel1().el;if(a>=5)return;dugmeler(true);B.hizli=true;
  while(B.b<=son){if((B.b*7919)%17>2||B.b===son||bHic())B.is[B.b]??=kacKelime(B.b);bCiz(B.yer);dugmeler(true);await bekle(105);if(bu!==tur)return;if(B.b===son)break;const e=B.yer;B.b++;bCiz(e);dugmeler(true)}
  B.hizli=false;await bekle(500);if(bu!==tur)return;
  B.tk=false;B.ayBitti=true;bCiz();dugmeler(true);const r=$(".sahne .mine",el);r.animate([{transform:"scale(.3)",opacity:0},{transform:"scale(1.08)"},{transform:"none",opacity:1}],{duration:480});await bekle(1150);if(bu!==tur)return;
  // Rozet yerinden kalkıp karttaki yerine uçar.
  const z=.94,s=$(`[data-ay="${a}"]`,el),R=r.getBoundingClientRect(),H=s.getBoundingClientRect();
  $(".sahne",el).style.zIndex=5;
  r.animate([{transform:"none"},{transform:`translate(${(H.left+23-R.left-R.width/2)/2+30}px,${(H.top-R.top)/2-30}px) scale(.8)`,offset:.45},{transform:`translate(${(H.left+H.width/2)-(R.left+R.width/2)}px,${(H.top+H.width/2)-(R.top+R.height/2)}px) scale(.315)`}],{duration:850,easing:"ease-in-out",fill:"forwards"});await bekle(850);if(bu!==tur)return;
  $(".sahne",el).style.zIndex="";B.b=son+1;B.sonTakilan=a;B.ayBitti=false;B.tk=true;bCiz();salla(tel1());B.sonTakilan=null;
}
const yapOnce=yap;yap=async function(t,emir){
  if(emir==="btak"){B.tk=!B.tk;return bCiz()}
  if(emir==="pro"){t.el.querySelectorAll(".hay").forEach(x=>{x.classList.remove("zipla");x.getBoundingClientRect();x.classList.add("zipla")});return}
  if(konu===2&&emir.startsWith("duzenle"))return;
  return yapOnce(t,emir);
};
const konuOnce=konuAc;konuAc=function(k){
  k=KONU[k]?k:1;if(k===2)bKur();konuOnce(k);document.querySelectorAll(".oynat").forEach(x=>x.remove());
  if(k===1)$("#ara").insertAdjacentHTML("beforeend",`<div class="sec"><button data-uye="0" aria-pressed="true">Üye değil</button><button data-uye="1" aria-pressed="false">Pro üye</button></div>`);
  else{$("#ara").innerHTML="";const y=$(".yer");$("#dizi").innerHTML=`<div class="buyukyol"></div>`;$(".buyukyol").append(y);$(".buyukyol").insertAdjacentHTML("beforeend",PANEL());bCiz()}
};
document.addEventListener("click",async e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.uye){document.querySelectorAll("[data-uye]").forEach(x=>x.setAttribute("aria-pressed",x===b));acikTel.forEach(t=>{t.P.uye=d.uye==="1";ciz(t)})}
  if(d.b){tel1().P.arka=false;if(!B.tk){B.tk=true;bCiz();await bekle(200)}
    if(d.b==="bitir"){b.disabled=true;await bitir()}else if(d.b==="ertesi")ertesi();else await ayBitir()}
  if(d.bekle){document.querySelectorAll("[data-bekle]").forEach(x=>x.setAttribute("aria-pressed",x===b));B.bekle=d.bekle;bCiz()}
  if(d.bas){tur++;bKur(gunNo(2027,0,+d.bas));bCiz()}
});
konuAc(+location.hash.slice(1)||1);

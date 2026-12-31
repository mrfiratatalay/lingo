// 26: "Aynı oda"ya yaklaşma. Tek telefon; soldan seçilen şey hemen duvara işlenir.
const SEC26={
 renk:["Duvarın rengi",{adacayi:"Adaçayı",koyu:"Koyu adaçayı",deniz:"Deniz yeşili",fistik:"Fıstık",gok:"Gök mavisi"}],
 cita:["Ortadaki çıta",{ince:"İnce",oymali:"Oymalı",askili:"Pirinç düğmeli"}],
 alt:["Rozetin arkası",{tahta:"Tahta",pano:"Çerçeveli",duz:"Düz"}],
 isik:["Duvara düşen ışık",{sakin:"Sakin",pencere:"Pencereden",dal:"Dalın gölgesi"}],
 ark:["Kartın arkası",{nane:"Nane, bugünkü",cerceve:"Nane, beyaz kenar",seftali:"Şeftali"}]};
const ONERI26={renk:"adacayi",cita:"oymali",alt:"pano",isik:"dal",ark:"seftali"},A26={...ONERI26};
let hal26="rozet";const T26=()=>acikTel[0];
function boya26(){
  const t=T26(),el=t.el,k=A26.renk+A26.cita+A26.alt;
  if(t.k26!==k){const c=ODA26.duvar(A26),eski=[...el.querySelectorAll(".duvar")];c.className="duvar"+(eski.length?" yeni":"");eski.length?eski.at(-1).after(c):el.prepend(c);setTimeout(()=>eski.forEach(x=>x.remove()),500);t.k26=k}
  el.querySelector(".isik26")?.remove();
  if(A26.isik!=="sakin"){const d=document.createElement("div");d.className="isik26"+(A26.isik==="pencere"?" pen":"");if(A26.isik==="dal")d.append(ODA26.dal());else d.innerHTML=[[-96,-40],[66,-80],[228,-120],[-96,226],[66,186],[228,146]].map(([x,y])=>`<i style="left:${x}px;top:${y}px"></i>`).join("");[...el.querySelectorAll(".duvar")].at(-1).after(d)}
  el.classList.remove("ak-nane","ak-cerceve","ak-seftali");el.classList.add("ak-"+A26.ark);
  document.querySelectorAll("[data-a26]").forEach(b=>b.setAttribute("aria-pressed",A26[b.dataset.a26]===b.dataset.v));
  const ay=Object.keys(ONERI26).every(x=>A26[x]===ONERI26[x]),o=$(".oneri26");o.setAttribute("aria-pressed",ay);o.textContent=ay?"Benim önerim seçili":"Benim önerimi göster"}
function halKoy26(h){
  hal26=h;tur++;kilit(false);komsu26(3);const t=T26(),ilk=h==="harf";Object.assign(t.P,{s:KISI[ilk?"yeni":"uc"](),arka:false,duzen:false,sinavAcik:false,ad:ilk?"Musa":"Ayşe Yılmaz",portreli:!ilk});
  uyelik(t,h==="pro"||h==="proArka");t.P.arka=h==="arka"||h==="proArka";t.iz=null;t.m=null;ciz(t);kur(t,h==="takvim");document.querySelectorAll("[data-h26]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.h26===h))}
/** Sekmeler çalışır: Öğren ve Sözlük'ten Ben'e geçişi hissetmek için. */
function komsu26(i){const el=T26().el;el.querySelector(".komsu26")?.remove();const r=["ogren",null,"sozluk"][i];if(r){const m=new Image();m.className="komsu26";m.src=`25-resim/${r}.jpg`;m.alt="";el.append(m)}}
const kucuk26=(k,v)=>{const K=.5,A={...ONERI26,...(k==="renk"?{}:{renk:A26.renk}),[k]:v},c=document.createElement("canvas");c.width=130;c.height=70;const kay=ODA26.duvar(A,K),[x,y,w,h]=k==="renk"?[90,150,130,70]:k==="cita"?[0,505,104,56]:[90,560,230,124];c.getContext("2d").drawImage(kay,x*K,y*K,w*K,h*K,0,0,130,70);return c};
function ac26(){
  const P={...y24("","",{uyku:"yatar",basti:false})};P.P.s=KISI.uc();KONU[2]={soru:"",yollar:[P]};konuOnce(2);const t=T26();askiyiHazirla(t);document.querySelectorAll(".oynat").forEach(x=>x.remove());$("#ara").innerHTML="";
  const y=$(".yer"),d=$("#dizi");d.className="oda26";d.replaceChildren(y);
  y.insertAdjacentHTML("beforebegin",`<div class="sol26"><h2>Aynı oda</h2><p>Bir seçeneğe dokun, duvar hemen değişir.</p><button class="oneri26"></button>${Object.entries(SEC26).map(([k,[ad,s]])=>`<h3>${ad}</h3><div class="sec26" style="--n:${Object.keys(s).length}">${Object.entries(s).map(([v,a])=>`<button data-a26="${k}" data-v="${v}">${a}</button>`).join("")}</div>`).join("")}</div>`);
  y.insertAdjacentHTML("afterend",`<div class="sag26"><h3>Her hâlinde bak</h3><div class="dug">${[["rozet","Rozet"],["takvim","Takvim"],["arka","Kartın arkası"],["pro","Pro üye"],["proArka","Pro üye, arkası"],["harf","Fotoğrafsız, ilk gün"]].map(([k,a])=>`<button data-h26="${k}">${a}</button>`).join("")}</div><p>Telefonun altındaki Öğren ve Sözlük sekmelerine de dokun, sonra Ben'e dön.</p></div>`);
  t.el.insertAdjacentHTML("beforeend",`<div class="sekme26">${["Öğren","","Sözlük","Ben"].map((a,i)=>`<button data-s26="${i}" ${a?`aria-label="${a}"`:"tabindex=-1 disabled"}></button>`).join("")}</div>`);
  document.querySelectorAll("[data-a26]").forEach(b=>{const k=b.dataset.a26;if(["renk","cita","alt"].includes(k))b.prepend(kucuk26(k,b.dataset.v))});
  halKoy26("rozet");boya26();sigdir26()}
const sigdir26=()=>$("#dizi").style.setProperty("--z",Math.min(1,Math.max(.62,(innerHeight-108)/894)));
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.a26){A26[d.a26]=d.v;const arka=T26().P.arka;if(d.a26==="ark"&&!arka)halKoy26("arka");else if(d.a26!=="ark"&&arka)halKoy26("rozet");boya26()}
  if(d.h26)halKoy26(d.h26);if(d.s26)komsu26(+d.s26);if(b.matches(".oneri26")){Object.assign(A26,ONERI26);boya26()}});
addEventListener("resize",sigdir26);ac26();
// adresle deneme: #renk=koyu&hal=arka
new URLSearchParams(ILK26).forEach((v,k)=>{if(k==="hal")halKoy26(v);else if(A26[k]){A26[k]=v}});boya26();

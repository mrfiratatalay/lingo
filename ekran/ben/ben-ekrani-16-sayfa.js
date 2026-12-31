const $=(s,k=document)=>k.querySelector(s),bekle=ms=>new Promise(r=>setTimeout(r,ms));
let konu=0,acikTel=[],tur=0;
function ciz(t,ne="on arka alt"){
  const{el,y,P}=t;P.yol=y.yol;
  if(ne.includes("on"))$(".on .ic",el).innerHTML=y.on(P);
  if(ne.includes("arka"))$(".ark .ic",el).innerHTML=y.arka(P);
  if(ne.includes("alt"))$(".sahne",el).innerHTML=y.alt(P);
  el.classList.toggle("arka",!!P.arka);el.classList.toggle("duzende",!!P.duzen);el.classList.toggle("sayfa2",!!P.sayfa2);
  const a=$(".ayar",el);a.classList.toggle("bitti",!!P.duzen);a.innerHTML=P.duzen?"Bitti":AYAR;a.dataset.e=P.duzen?"bitti":"cevir";a.hidden=!!P.form;
}
const salla=t=>{const a=$(".aski",t.el);a.classList.remove("salla");a.offsetWidth;a.classList.add("salla")};
async function kartDegis(t,degis,parlak){
  const a=$(".aski",t.el);a.classList.add("yukari");await bekle(520);
  const d=$(".doner",t.el);d.style.transition="none";degis();ciz(t);d.offsetWidth;d.style.transition="";
  a.classList.remove("yukari");await bekle(430);salla(t);
  if(parlak){const o=$(".on",t.el);o.classList.remove("isik");o.offsetWidth;o.classList.add("isik")}
}
async function yap(t,emir){
  const[e,k,v]=emir.split(":"),P=t.P;
  if(e==="cevir"){P.arka=!P.arka;P.sayfa2=false;P.acik=null;ciz(t);salla(t)}
  else if(e==="duzenle"||e==="duzenleSinav"){
    if(P.yol==="arkada"){P.sayfa2=true;t.el.classList.add("sayfa2")}
    else if(P.yol==="yenikart")await kartDegis(t,()=>{P.arka=false;P.form=true});
    else if(konu===3)return;
    else{P.duzen=true;P.arka=false;P.sinavAcik=e==="duzenleSinav";P.acik=null;ciz(t);salla(t)}
  }
  else if(e==="bitti"){
    if(!P.ad.trim())P.ad="Aday";
    if(P.sayfa2){P.sayfa2=false;t.el.classList.remove("sayfa2");ciz(t,"on")}
    else if(P.form)await kartDegis(t,()=>{P.form=false},true);
    else{P.duzen=P.sinavAcik=false;ciz(t);salla(t)}
  }
  else if(e==="sinavAc"){P.sinavAcik=!P.sinavAcik;ciz(t,"on alt")}
  else if(e==="sinav"){P.sinav=+k;t.el.querySelectorAll(".sinavlar button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.e===emir));if(!P.form)ciz(t,"on")}
  else if(e==="koy"){P[k]=k==="hiz"?+v:v;ciz(t,"arka")}
  else if(e==="adim"){P.hiz=Math.min(20,Math.max(5,P.hiz+ +k));ciz(t,"arka")}
  else if(e==="sesler"){P.sesler=!P.sesler;ciz(t,"arka")}
  else if(e==="ac"){P.acik=P.acik===k?null:k;if(P.yol==="sade")t.el.querySelectorAll(".sade .kat").forEach(x=>x.classList.toggle("acik",!!$(`[data-e="ac:${P.acik}"]`,x)));else ciz(t,"arka")}
  else if(e==="takvim"){P.takvim=!P.takvim;ciz(t,"alt")}
}
async function izle(t,dugme){
  const bu=tur,dur=()=>bu!==tur;dugme.disabled=true;
  Object.assign(t.P,{...t.y.P,takvim:false,duzen:false,form:false,sayfa2:false,sinavAcik:false});ciz(t);await bekle(900);if(dur())return;
  await yap(t,"duzenle");await bekle(1300);if(dur())return;
  const g=$("[data-ad]",t.el),yeni="Ayşe Kaya";
  for(let i=g.value.length;i>=5;i--){g.value=yeni.slice(0,5)+"Yılmaz".slice(0,i-5);await bekle(60)}
  for(let i=5;i<=yeni.length;i++){g.value=yeni.slice(0,i);await bekle(90)}
  t.P.ad=yeni;await bekle(600);if(dur())return;
  if(t.P.duzen){await yap(t,"sinavAc");await bekle(1200);if(dur())return}
  await yap(t,"sinav:8");await bekle(1200);if(dur())return;
  await yap(t,"bitti");if(t.P.arka){await bekle(600);if(dur())return;await yap(t,"cevir")}
  dugme.disabled=false;
}
function konuAc(k){
  konu=k;tur++;const K=KONU[k];
  document.querySelectorAll("[data-konu]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.konu==k));
  $("#ara").innerHTML=`<p>${K.soru}</p>`+(k===3?`<div class="sec">${["Yeni indirdi","10. gün","3. ay"].map((x,i)=>`<button data-an="${i}" aria-pressed="${!i}">${x}</button>`).join("")}</div>`:"");
  $("#dizi").innerHTML=K.yollar.map((y,i)=>`<section class="yol"><h2>${i+1}. ${y.ad}${y.oneri?"<em>Benim önerim</em>":""}</h2><p>${y.ne}</p>${k===1?`<button class="oynat" data-izle="${i}">İzle</button>`:""}<div class="yer">${iskelet()}</div></section>`).join("");
  acikTel=[...document.querySelectorAll(".tel")].map((el,i)=>({el,y:K.yollar[i],P:{...K.yollar[i].P}}));
  acikTel.forEach(t=>{ciz(t)});scrollTo(0,0);history.replaceState(null,"","#"+k);
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button,label,input"),el=e.target.closest(".tel");
  if(b?.dataset.konu)return konuAc(+b.dataset.konu);
  if(b?.dataset.izle)return izle(acikTel[b.dataset.izle],b);
  if(b?.dataset.an){document.querySelectorAll("[data-an]").forEach(x=>x.setAttribute("aria-pressed",x===b));return acikTel.forEach(t=>{t.P.an=+b.dataset.an;ciz(t)})}
  if(!el)return;const t=acikTel.find(x=>x.el===el);
  if(b?.dataset.e)return yap(t,b.dataset.e);
  if(!b&&e.target.closest(".yuz")&&!t.P.duzen&&!t.P.form&&!t.P.sayfa2)yap(t,"cevir");
});
document.addEventListener("input",e=>{const t=acikTel.find(x=>x.el.contains(e.target));if(t&&e.target.matches("[data-ad]")){t.P.ad=e.target.value;if(t.P.duzen)e.target.style.fontSize=adBoy(t.P,266,40)+"px"}});
document.addEventListener("change",e=>{if(!e.target.matches("[data-foto]")||!e.target.files[0])return;const r=new FileReader();r.onload=()=>{S.foto=r.result;acikTel.forEach(t=>ciz(t))};r.readAsDataURL(e.target.files[0])});
konuAc(+location.hash.slice(1)||1);

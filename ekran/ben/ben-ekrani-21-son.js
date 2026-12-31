// Son iki konu: ayar simgesi ve Pro üyenin ön yüzü.
const MINIBILET=pro=>`<svg viewBox="0 0 35 47"><circle cx="17" cy="15" r="7.500" fill="#A9B4CF"/><path d="M10.500 13V6l5 3zM23.500 13V6l-5 3z" fill="#A9B4CF"/><circle cx="14.300" cy="14.500" r="1.200" fill="#2A1A1F"/><circle cx="19.700" cy="14.500" r="1.200" fill="#2A1A1F"/><rect x="4" y="19" width="27" height="15" rx="2.500" fill="${pro?"url(#gvarak)":"#FFFDF7"}" stroke="#2A1A1F" stroke-width="1"/>${pro?"":`<path d="M23 19.500h5.500a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H23z" fill="#EDB850"/>`}<path d="M23 21v11" stroke="#2A1A1F" stroke-width="1" stroke-dasharray=".4 2" stroke-linecap="round"/><path d="M8 24h10M8 28.500h6" stroke="${pro?"#7D5418":"#1F4B3C"}" stroke-width="1.700" stroke-linecap="round"/><path d="M8 40.500h19" stroke="#1F4B3C" stroke-width="1.700" stroke-linecap="round" opacity=".35"/></svg>`;
const DISLI=(()=>{let d="",yap="";const R=["#8CC7A5","#F2B98A","#8FB8DC","#EDB850"];for(let i=0;i<8;i++){const a=i*45;yap+=`<g transform="rotate(${a} 32 32)"><path d="M26 13l1.500-8.500h9L38 13z" fill="#C9983F" stroke="#8A5E1E" stroke-width="1" stroke-linejoin="round"/><path d="M32 32L24.300 13.500a20 20 0 0 1 15.400 0z" fill="${R[i%4]}" stroke="#C9983F" stroke-width="1.800" stroke-linejoin="round"/></g>`}return`<svg class="disli" viewBox="0 0 64 64">${yap}<circle cx="32" cy="32" r="20.500" fill="none" stroke="#C9983F" stroke-width="2.600"/><circle cx="32" cy="32" r="7.500" fill="#FFF9EC" stroke="#C9983F" stroke-width="2.600"/><path d="M17 25q6-10 17-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>`})();
const SUS=`<svg viewBox="0 0 64 66"><path d="M0 6Q14 2 28 14" fill="none" stroke="#C9983F" stroke-width="2"/><g class="sl"><circle cx="28" cy="15" r="4" fill="none" stroke="#C9983F" stroke-width="2.200"/><circle cx="30" cy="38" r="18.500" fill="#A9D8BE" stroke="url(#galtin)" stroke-width="4"/><path d="M20 33h5M34 33h7M20 44h8M37 44h4" stroke="#1F4B3C" stroke-width="2.700" stroke-linecap="round"/><circle cx="29.500" cy="33" r="3.700" fill="#FFF9EC" stroke="#1F4B3C" stroke-width="2.300"/><circle cx="32.500" cy="44" r="3.700" fill="#FFF9EC" stroke="#1F4B3C" stroke-width="2.300"/><path d="M17 32q4-8 13-8" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".6"/></g></svg>`;
const IP=pro=>`<svg viewBox="0 0 29 22"><path d="M4-6L14.500 13 25-6" fill="none" stroke="${pro?"#D9A441":"#8E2A4B"}" stroke-width="4.500"/><circle cx="14.500" cy="16" r="3.500" fill="none" stroke="#9a9aa2" stroke-width="2"/></svg>`;
const ikonCiz=t=>{
  const P=t.P,k=P.ik||"kart";let b=$(".ikon",t.el);
  if(!b||b.dataset.k!==k){b?.remove();b=document.createElement("button");b.className="ikon"+(k==="sus"?" sus":"");b.dataset.k=k;b.dataset.e="cevir";b.setAttribute("aria-label","Ayarlar");(k==="sus"?$(".aski",t.el):t.el).append(b);b.innerHTML=k==="disli"?DISLI:k==="sus"?SUS:`<div class="kkart"><i class="ipi"></i><div class="cv"><span></span><span></span></div></div>`}
  if(k==="kart"){const s=b.querySelectorAll(".cv>span");s[0].innerHTML=resim(P);s[1].innerHTML=MINIBILET(!!P.uye);$(".kkart>svg,.ipi",b).outerHTML=IP(!!P.uye)}
};
// ---- Pro ön yüz
const minikBilet=`<svg class="minib" viewBox="0 0 62 27"><path d="M5 0h52a5 5 0 0 1 5 5v4a4.500 4.500 0 0 0 0 9v4a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5v-4a4.500 4.500 0 0 0 0-9V5a5 5 0 0 1 5-5z" fill="url(#gvarak)" stroke="#7D5418" stroke-width="1.200"/><text x="31" y="19.500" text-anchor="middle" font-family="Fr" font-size="17" fill="#4A3005">Pro</text></svg>`;
const madalyon=(()=>{let d="";for(let i=0;i<=48;i++){const a=i/24*3.1416,r=i%2?36:39;d+=(i?"L":"M")+(40+r*Math.cos(a)).toFixed(1)+" "+(40+r*Math.sin(a)).toFixed(1)}return`<svg class="madal" viewBox="0 0 80 80"><path d="${d}z" fill="url(#gvarak)" stroke="#7D5418" stroke-width="1.200" stroke-linejoin="round"/><circle cx="40" cy="40" r="29.500" fill="url(#gvarak)" stroke="#7D5418" stroke-width="1"/><circle cx="40" cy="40" r="26" fill="none" stroke="#7D5418" stroke-width="1.300" stroke-dasharray=".5 3.700" stroke-linecap="round"/><text x="40" y="47" text-anchor="middle" font-family="Fr" font-size="22" fill="#4A3005" style="text-shadow:0 1px 0 #FFF3CF">Pro</text><path d="M18 30q6-13 20-15" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/></svg>`})();
const kocanOn=(()=>{let d="M0 0H70V84";for(let i=0;i<14;i++)d+=`l-5 ${i%2?-3.500:3.500}`;return`<svg class="kbilet" viewBox="0 0 70 90"><path d="${d}z" fill="url(#gvarak)" stroke="#7D5418" stroke-width="1.300" stroke-linejoin="round"/><path d="M6 0V78M64 0V78" stroke="#7D5418" stroke-width="1" opacity=".45"/><g transform="translate(35 32) scale(.42) rotate(4)">${UCAKB}<path d="M-34 4 42-22 14 30-3 12Z" fill="none" stroke="#7D5418" stroke-width="3" stroke-linejoin="round"/></g><text x="35" y="70" text-anchor="middle" font-family="Fr" font-size="25" fill="#4A3005" style="text-shadow:0 1px 0 #FFF3CF">Pro</text></svg>`})();
const proOn=(P,h)=>{
  if(!P.uye)return h;const k=P.onp||"yaldiz";
  if(k==="yaldiz"){h=h.replace('class="ad"','class="ad foil"').replace(/<div class="harf">([^<]*)<\/div>/,(_,x)=>`${isikk(hal("#FFFFFF",56)+huzme("#FFFDF0",20,.085,330),.6)}<div class="harf"><i class="foil">${x}</i></div>`).replace('<div class="bilgiler">',m=>m+(P.duzen?"":minikBilet));if(!P.duzen)h+=yildizz(3)}
  else h+=k==="madal"?madalyon:kocanOn;
  return`<div class="onp onp-${k}">${h}</div>`;
};
const ortakP={...ORNEK,yol:"uyku",uye:false,arka:false},ON21=P=>proOn(P,ustundeOn(P));
const yolu=(ad,ne,ek,oneri)=>({yol:"uyku",ad,ne,oneri,on:ON21,arka:proArka("durul"),alt:ustundeAlt,P:{...ortakP,...ek}});
KONU[1]={soru:"Simgeye dokun: kart döner. Üçü de aynı işi yapıyor, hangisi bu ekrana ait duruyor?",yollar:[
 yolu("Küçük kartın","Simge, kartının minik eşi. Sana hep öteki yüzü gösterir: öndeyken biletini, arkadayken seni. Dokununca ikisi birlikte döner. Pro olunca o da altınlaşır.",{ik:"kart"},1),
 yolu("Mineli dişli","Herkesin tanıdığı ayar dişlisi, ama rozetlerin gibi mine ve altından. Dokununca çark gibi döner. En çabuk anlaşılanı.",{ik:"disli"}),
 yolu("Askıdaki süs","Bugünkü simge yuvarlak bir süs olmuş, askıdan sallanıyor. Kartla birlikte hareket eder. Sağ üst köşe bomboş kalır.",{ik:"sus"})]};
KONU[3]={soru:"Pro üye kartının önüne bakınca ne görsün?",yollar:[
 yolu("Altın yaldız","Pembe zemin şampanya rengine döner, adın altın yaldızla yazılır. Adının üstünde küçük bir altın bilet durur. Işık arkadakiyle aynı.",{onp:"yaldiz",uye:true},1),
 yolu("Pro madalyonu","Kart olduğu gibi kalır, üstüne altın bir madalyon takılır. Rozetlerinin yanında en büyük ödülün gibi durur.",{onp:"madal",uye:true}),
 yolu("Biletin önde","Altın biletinin koçanı kartın üst kenarından sarkar. Arkadaki hikâyeyi öne taşıyan en doğrudan yol.",{onp:"kocan",uye:true})]};
{const y=KONU[2].yollar[0];y.on=P=>proOn(P,bOnTam(P))}
const ciz20=ciz;ciz=function(t,ne="on arka alt"){ciz20(t,ne);ikonCiz(t)};
const uyelik20=uyelik;uyelik=function(t,v){const n=uyelik20(t,v);t.P.gordu=v!=="an";ciz(t,"on");return n};
const yap20=yap;yap=async function(t,emir){
  const r=yap20(t,emir),P=t.P;
  // Üye olduktan sonra öne ilk dönüşte altın ışık bir kez geçer.
  if(emir==="cevir"&&P.uye&&!P.arka&&!P.gordu){P.gordu=true;const o=$(".on",t.el);o.classList.remove("isik");o.getBoundingClientRect();o.classList.add("isik")}
  return r;
};
const PANEL21=PANEL20.replace(/<h3>Pro ışığı<\/h3>[\s\S]*?<\/div>/,`<h3>Simge</h3><div class="sec"><button data-ik="kart" aria-pressed="true">Küçük kart</button><button data-ik="disli" aria-pressed="false">Dişli</button><button data-ik="sus" aria-pressed="false">Süs</button></div><h3>Pro ön yüz</h3><div class="sec"><button data-onp="yaldiz" aria-pressed="true">Altın yaldız</button><button data-onp="madal" aria-pressed="false">Madalyon</button><button data-onp="kocan" aria-pressed="false">Bilet önde</button></div>`);
const konu20=konuAc;konuAc=function(k){
  k=KONU[k]?k:1;
  if(k===2){konu20(2);$(".yanpan").remove();$(".buyukyol").insertAdjacentHTML("beforeend",PANEL21);dugmeler();ikonCiz(acikTel[0]);return}
  konuOnce(k);document.querySelectorAll(".oynat").forEach(x=>x.remove());$("#ara .sec")?.remove();acikTel.forEach(t=>{askiyiHazirla(t);uyelik(t,!!t.P.uye)});
  $("#ara").insertAdjacentHTML("beforeend",`<div class="yanyana">${k===3?`<button class="oynat" data-ol>Pro ol, sonra öne dön</button>`:""}<div class="sec"><button data-hal="0" aria-pressed="${k===1}">Üye değil</button><button data-hal="1" aria-pressed="${k===3}">Pro üye</button></div><div class="sec"><button data-foto2="1" aria-pressed="true">Fotoğraflı</button><button data-foto2="0" aria-pressed="false">Fotoğrafsız</button></div></div>`);
};
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.foto2){sec("[data-foto2]",b);acikTel.forEach(t=>{t.P.portreli=d.foto2==="1";t.P.ad=t.P.portreli?"Ayşe Yılmaz":"Musa";ciz(t)})}
  if("ol" in d){b.disabled=true;sec("[data-hal]",$('[data-hal="1"]'));const bu=tur;Promise.all(acikTel.map(async t=>{t.P.arka=true;uyelik(t,false);ciz(t);await bekle(900);await uyeOl(t);await bekle(500);if(bu===tur&&t.P.arka)yap(t,"cevir")})).then(()=>b.disabled=false)}
  if(d.ik){sec("[data-ik]",b);acikTel[0].P.ik=d.ik;ikonCiz(acikTel[0])}
  if(d.onp){sec("[data-onp]",b);const t=acikTel[0];t.P.onp=d.onp;t.P.arka=false;if(!t.P.uye)uyelik(t,true);ciz(t)}
});
konuAc(+location.hash.slice(1)||1);

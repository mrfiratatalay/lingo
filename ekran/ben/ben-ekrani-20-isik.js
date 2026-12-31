// Altın biletin arkasındaki ışık: üç kıvam. m: 0 az, 1 orta, 2 çok.
let miktar=1;
const saat=()=>(-performance.now()/1000).toFixed(2)+"s"; // yeniden çizilince ışık yerinden sıçramasın
const huzme=(renk,n,en,uz)=>{let d="";for(let i=0;i<n;i++){const t=i/n*6.283,a=en*(i%2?.62:1),r=uz*(i%2?.82:1);d+=`M300 300L${(300+r*Math.cos(t-a)).toFixed(1)} ${(300+r*Math.sin(t-a)).toFixed(1)}L${(300+r*Math.cos(t+a)).toFixed(1)} ${(300+r*Math.sin(t+a)).toFixed(1)}z`}
const k="h"+Math.random().toString(36).slice(2,8);return`<svg class="don" style="animation-delay:${saat()}" viewBox="0 0 600 600"><defs><radialGradient id="${k}" gradientUnits="userSpaceOnUse" cx="300" cy="300" r="${uz}"><stop offset=".12" stop-color="${renk}" stop-opacity=".95"/><stop offset=".6" stop-color="${renk}" stop-opacity=".55"/><stop offset="1" stop-color="${renk}" stop-opacity="0"/></radialGradient></defs><path d="${d}" fill="url(#${k})"/></svg>`};
const hal=(ic,g)=>`<div class="hal" style="background:radial-gradient(circle,${ic},transparent ${g}%)"></div>`;
const isikk=(ic,op,sinif="")=>`<div class="isikk ${sinif}"><div style="position:absolute;inset:0;opacity:${op}">${ic}</div></div>`;
const YER=[[58,66,.95],[247,58,.85],[270,102,.55],[36,104,.6],[86,42,.5],[222,92,.5],[284,72,.4],[24,60,.4],[212,40,.42],[60,94,.36],[262,36,.36]];
const yildizz=(n,renk="#D99F33")=>`<svg class="ykat" width="306" height="262" viewBox="0 0 306 262">${YER.slice(0,n).map(([x,y,s],i)=>`<g transform="translate(${x} ${y}) scale(${s})"><path style="animation-delay:${(-performance.now()/1000-i*1.37).toFixed(2)}s" d="M0-11Q1.300-1.300 11 0 1.300 1.300 0 11-1.300 1.300-11 0-1.300-1.300 0-11z" fill="${renk}"/></g>`).join("")}</svg>`;
const OP=[.45,.75,1],YN=[3,6,11];
const ISIK={
altin:()=>isikk(hal("#FFE9A6",62)+huzme("#FFE79A",20,.085,330),OP[miktar])+yildizz(YN[miktar]),
sut:()=>isikk(hal("#FFFFFF",58)+huzme("#FFFFFF",20,.085,330),OP[miktar])+yildizz(YN[miktar]),
durul:P=>isikk(hal("#FFF6D8",60)+huzme("#FFFBEA",20,.085,300),OP[miktar]*.62)+(P.uye==="an"?isikk(hal("#FFE08A",70)+huzme("#FFD978",24,.1,360),1,"patla"):"")+yildizz(YN[miktar])};
const altinSon=k=>P=>`<div class="kat tamb">${ISIK[k](P)}${P.uye==="an"?`<div class="kat bekleyen"><div class="kat eskiyuz">${hayv(P)}</div><div class="kat yeniyuz">${hayv(P,"",mutlu)}</div><div class="bilet3 hop">${kagitBilet(P,"b")}</div></div>`:hayv(P,"",mutlu)}<div class="kat yaldizla"><div class="bilet3 hop">${altinBilet(P)}</div>${P.uye==="an"?"":`<div class="bilet3 parlak" style="width:${EN}px;height:${BOY}px;filter:none;clip-path:path('${tam}')"></div>`}</div><i class="ucis"></i>${patiler(P)}</div>`;
Object.assign(SON,{altin:altinSon("altin"),sut:altinSon("sut"),durul:altinSon("durul")});
KONU[1]={soru:"Bilet altın, arkadaşın kendi renginde. Arkasındaki ışık hangi kıvamda olsun?",yollar:[
 {...G,ad:"Altın ışık",ne:"Beğendiğin sarı ışıkların aynısı, biletin arkasında. En şenliklisi.",arka:proArka("altin")},
 {...G,ad:"Patlar, durulur",oneri:1,ne:"Pro olduğun an altın ışık patlar. Sonra yumuşak bir parıltıya iner ve hep öyle kalır.",arka:proArka("durul")},
 {...G,ad:"Süt beyazı ışık",ne:"Işık beyaz, ekranda altın olan yalnız biletin. En sakini, bilet en çok burada öne çıkar.",arka:proArka("sut")}]};
KONU[2].yollar[0].arka=proArka("durul");
const PANEL20=PANEL2.replace(/<h3>Pro olunca<\/h3>[\s\S]*?<\/div>/,`<h3>Pro ışığı</h3><div class="sec"><button data-son="altin" aria-pressed="false">Altın</button><button data-son="durul" aria-pressed="true">Patlar, durulur</button><button data-son="sut" aria-pressed="false">Süt beyazı</button></div>`);
const konu19=konuAc;konuAc=function(k){
  konu19(k);
  if(konu===1)$(".yanyana").insertAdjacentHTML("beforeend",`<div class="sec"><span>Işık miktarı</span>${["Az","Orta","Çok"].map((x,i)=>`<button data-miktar="${i}" aria-pressed="${i===miktar}">${x}</button>`).join("")}</div>`);
  else{$(".yanpan").remove();$(".buyukyol").insertAdjacentHTML("beforeend",PANEL20);dugmeler()}
};
document.addEventListener("click",e=>{if(e.target.closest("[data-hep]"))sec("[data-hal]",$('[data-hal="1"]'));const b=e.target.closest("[data-miktar]");if(!b)return;miktar=+b.dataset.miktar;sec("[data-miktar]",b);
  sec("[data-hal]",$('[data-hal="1"]'));acikTel.forEach(t=>{t.P.arka=true;ciz(t);uyelik(t,true)})});
konuAc(+location.hash.slice(1)||1);

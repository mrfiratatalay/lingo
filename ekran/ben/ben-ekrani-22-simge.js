// Ayar simgesinin son turu. k: "ikisi" kart + dişli, "kart" sade küçük kart, "disli" tek renk dişli.
const disliYol=(cx,cy,R,t,n=8)=>{let d="";for(let i=0;i<=160;i++){const a=i/160*6.28319,r=R+t*Math.tanh(2.8*Math.cos(n*a));d+=(i?"L":"M")+(cx+r*Math.cos(a-Math.PI/2)).toFixed(2)+" "+(cy+r*Math.sin(a-Math.PI/2)).toFixed(2)}return d+"z"};
const halka=(cx,cy,r)=>`M${cx+r} ${cy}a${r} ${r} 0 1 0 ${-2*r} 0a${r} ${r} 0 1 0 ${2*r} 0z`;
const ipcik=pro=>`<svg class="ipcik" viewBox="0 0 26 22"><path d="M2-3L13 16 24-3" fill="none" stroke="${pro?"#D9A441":"#8E2A4B"}" stroke-width="5"/><circle cx="13" cy="17.500" r="3.400" fill="none" stroke="#8b8b94" stroke-width="2.200"/></svg>`;
const kartDisli=pro=>`<svg viewBox="0 0 42 50"><path fill-rule="evenodd" d="${disliYol(21,29,12.4,1.9)}${halka(21,29,4.7)}" fill="${pro?"#4A3005":"#1F4B3C"}"/></svg>`;
const kartBilet=(P,pro)=>{const c=CIZ[hayvan(P)],y=gozY(hayvan(P)),o=.46;return`<svg viewBox="0 0 42 50"><g transform="translate(${21-32*o} ${22.5-y*o}) scale(${o})">${c.e}<path d="${c.d}" fill="${karis(c.r2,c.r,.25)}" stroke="#2A1A1F" stroke-width="2.600"/>${c.y}</g><path d="M0 30h42v20H0z" fill="${pro?"#EBC566":"#C2E4D1"}"/><g transform="rotate(-4 21 37)"><rect x="4" y="28" width="34" height="17" rx="3.500" fill="${pro?"url(#gvarak)":"#FFFDF7"}" stroke="#2A1A1F" stroke-width="1.600"/>${pro?"":`<path d="M27.500 28.800H34.500a2.700 2.700 0 0 1 2.700 2.700V41.500a2.700 2.700 0 0 1-2.700 2.700H27.500z" fill="#EDB850"/>`}<path d="M27.500 29.500v14" stroke="#2A1A1F" stroke-width="1.500" stroke-dasharray=".4 2.600" stroke-linecap="round"/><path d="M9 34h12M9 39h7" stroke="${pro?"#6b4710":"#1F4B3C"}" stroke-width="2.200" stroke-linecap="round"/></g></svg>`};
const buyukDisli=(pro,delik)=>{const g=disliYol(26,26,20.6,3.2),k=pro?["url(#gvarak)","#8E611C"]:["#A9DBC0","#5E9E7E"];return`<svg viewBox="0 0 52 56"><path d="${disliYol(26,30.500,20.6,3.2)}" fill="${k[1]}" stroke="#2A1A1F" stroke-width="1.800"/><g class="ust2"><path d="${g}" fill="${k[0]}" stroke="#2A1A1F" stroke-width="1.800" stroke-linejoin="round"/><path d="M11.500 20q4-9 14-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>${delik?`<circle cx="26" cy="26" r="7.800" fill="${pro?"#FFF6DB":"#FBF5EC"}" stroke="#2A1A1F" stroke-width="1.800"/>`:""}</g></svg>`};
const simgeIc=(P,k,pro)=>k==="disli"?`<span class="cv ds"><span class="y">${buyukDisli(pro,true)}</span><span class="y">${buyukDisli(pro,false)}<span class="kafa">${resim(P)}</span></span></span>`:`${ipcik(pro)}<span class="cv kt"><span class="y">${k==="kart"?kartBilet(P,pro):kartDisli(pro)}</span><span class="y">${resim(P)}</span></span>`;
const simge=t=>{const P=t.P,k=P.ik2||"ikisi";let b=$(":scope>.ik2",t.el);if(!b){b=document.createElement("button");b.dataset.e="cevir";t.el.append(b)}
  b.className=`ik2${P.uye?" pro2":""}${P.basti?"":" davet"}`;b.setAttribute("aria-label",P.arka?"Kartın ön yüzü":"Ayarlar");
  const iz=[k,!!P.uye,P.ad,P.portreli,!!S.foto,hayvan(P)].join();if(b.dataset.iz!==iz){b.dataset.iz=iz;b.innerHTML=simgeIc(P,k,!!P.uye)}};
const yakin=(P,k)=>`<div class="yakin">${[["Önde",0,0],["Arkada",1,0],["Pro, önde",0,1],["Pro, arkada",1,1]].map(([a,r,p])=>`<div><button class="ik2 ${r?"arkada":""} ${p?"pro2":""}" aria-label="${a}">${simgeIc(P,k,!!p)}</button>${a}</div>`).join("")}</div>`;
const Y22=(ad,ne,k,oneri)=>({...yolu(ad,ne,{ik2:k,onp:"yaldiz"},oneri),k});
KONU[1]={soru:"Üçü de uygulamanın düğmeleri gibi kalın kenarlı, basınca aşağı iner. İlk dokunuşa kadar arada bir kıpırdayıp kendini gösterir, sonra susar.",yollar:[
 Y22("Kart ve dişli birlikte","Önde: küçük kartının üstünde bildiğimiz ayar dişlisi. Arkada: sen. Kart buraya ait, dişli ne olduğunu söylüyor.","ikisi",1),
 Y22("Küçük kartın, sadeleşmiş","Geçen seferkinin büyümüş, temizlenmiş hâli. Bu ayın arkadaşı biletiyle bakıyor, sen dönünce yerine sen geliyorsun.","kart"),
 Y22("Dişli, tek renk","Dört renk yok, yalnız nane yeşili. Altın yalnız Pro olunca gelir. Arkadayken göbeğinde sen varsın.","disli")]};
const ciz21=ciz;ciz=function(t,ne="on arka alt"){ciz21(t,ne);simge(t)};
const PANEL22=PANEL21.replace(/<h3>Simge<\/h3>[\s\S]*?<h3>Baştan/,`<h3>Simge</h3><div class="sec"><button data-ik2="ikisi" aria-pressed="true">Kart ve dişli</button><button data-ik2="kart" aria-pressed="false">Küçük kart</button><button data-ik2="disli" aria-pressed="false">Dişli</button></div><h3>Baştan`);
const konu21=konuAc;konuAc=function(k){
  k=k===2?2:1;konu21(k);
  if(k===2){$(".yanpan").remove();$(".buyukyol").insertAdjacentHTML("beforeend",PANEL22);dugmeler();simge(acikTel[0]);return}
  document.querySelectorAll(".yol").forEach((y,i)=>$(".yer",y).insertAdjacentHTML("beforebegin",yakin(acikTel[i].P,KONU[1].yollar[i].k)+`<button class="oynat" data-goster="${i}">Birine göster</button>`));
};
// Birine göster: ekranda yalnız telefon kalır, ayarı ne kadar sürede bulduğunu ölçer.
let sinama=null;
function sinamaBitir(){sinama=null;document.body.classList.remove("deneme");$(".sorgu")?.remove();konuAc(1)}
function sinamaBasla(i){
  const t=acikTel[i];$(".sorgu")?.remove();document.querySelectorAll(".yol").forEach((y,j)=>y.classList.toggle("sinanan",i===j));document.body.classList.add("deneme");
  Object.assign(t.P,{arka:false,basti:false});ciz(t);sinama={i,t,bos:0,an:performance.now()};
  $("#dizi").insertAdjacentHTML("beforebegin",`<div class="sorgu">Bu ekranda ayarları açar mısın?</div>`);scrollTo(0,0);
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button"),el=e.target.closest(".tel"),t=acikTel.find(x=>x.el===el),ik=!!e.target.closest(".tel>.ik2");
  if(t&&ik&&!t.P.basti){t.P.basti=true;simge(t)}
  if(sinama&&t){
    if(t.P.arka||ik){const s=((performance.now()-sinama.an)/1000).toFixed(1).replace(".",","),{bos,i}=sinama;sinama=null;
      $(".sorgu").innerHTML=`${ik?"Simgeden buldu":"Karta dokunup buldu"}: ${s} saniye<p>${bos?`Önce ${bos} kez başka yere dokundu.`:"İlk dokunuşta buldu."}</p><button data-goster="${i}">Bir daha</button><button data-cik>Seçeneklere dön</button>`}
    else sinama.bos++;
  }
  if(!b)return;const d=b.dataset;
  if(d.goster)return sinamaBasla(+d.goster);if("cik" in d)return sinamaBitir();
  if(d.ik2){sec("[data-ik2]",b);acikTel[0].P.ik2=d.ik2;acikTel[0].P.basti=false;simge(acikTel[0])}
});
konuAc(+location.hash.slice(1)||1);

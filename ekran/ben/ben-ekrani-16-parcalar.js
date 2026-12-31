// Ortak parçalar: örnek kişi, aylar, rozetler, sınav taşları, telefonun iskeleti.
var sinif=g=>`${g.hal} d${g.d||0}`;
const KISA=["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"];
const SV=[["e-YDS",1,0,16,"e"],["e-YDS",2,1,6,"ye"],["YDS",1,2,28,"e"],["e-YDS",4,3,24,"e"],["e-YDS",6,5,26,"ya"],["e-YDS",9,7,21,"a"],["e-YDS",10,8,25,"a"],["e-YDS",11,9,16,"e"],["YDS",2,10,21,"ye"],["e-YDS",12,11,18,"ye"]]
 .map(([t,n,a,g,ek])=>({t,ad:`${t} 2027/${n}`,ek,a,g,no:gunNo(2027,a,g)}));
// Kişi 4 Ocak 2027'de indirdi, sınavı 26 Haziran. bugün: 0 hiç çalışmadı, 1 onuncu gün, 2 üçüncü ay.
const BASLA=gunNo(2027,0,4),ANLAR=[BASLA,gunNo(2027,0,14),gunNo(2027,2,25),gunNo(2027,0,28)],BASLAR=[BASLA,BASLA,BASLA,ANLAR[3]];
const calisilan=(n,an)=>{const b=ANLAR[an];if(an===0||an===3||n<BASLA||n>b)return 0;const x=(n*7919)%17;return x<3&&n!==b?0:[5,10,10,15,20][x%5]};
function ay(a,an){
  const ilk=gunNo(2027,a,1),N=gunNo(2027,a+1,1)-ilk,b=ANLAR[an],G=[];
  for(let i=0;i<N;i++){const n=ilk+i,k=calisilan(n,an);G.push({n,g:i+1,k,d:Math.ceil(k/5),hal:n===b?(k?"bugun":"bekliyor"):n<b&&n>=BASLAR[an]?"gecti":"gelecek"})}
  const calis=G.filter(g=>g.k);
  return{a,ad:AY[a],G,gun:calis.length,kelime:calis.reduce((t,g)=>t+g.k,0),bitti:ilk+N<=b,simdi:tarih(b).a===a,yil:1};
}
const aylar=an=>[0,1,2,3,4,5].map(a=>ay(a,an));
const ogrenilen=an=>Math.round(aylar(an).reduce((t,m)=>t+m.kelime,0)*.62);
// Uyuyan arkadaş: aynı çizim, kendi renginin açığı, gözleri kapalı.
const uyuyanYuz=y=>y.replace(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" fill="#FFFDF7"\/><circle[^>]*\/><circle[^>]*\/>/g,(_,x,y,r)=>cizgi(`M${x-r} ${y}q${r} ${r*1.1} ${2*r} 0`,2));
const uyur=(a,b=46)=>{const c=CIZ[a],k="u"+Math.random().toString(36).slice(2,8),p=karis("#FFF8EE",c.r2,.5),q=karis("#FFF8EE",c.r2,.85);return`<svg class="uyur" width="${b}" height="${b}" viewBox="-3 -3 70 70"><defs><linearGradient id="${k}" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="${p}"/><stop offset="1" stop-color="${q}"/></linearGradient><clipPath id="c${k}"><path d="${c.d}"/></clipPath></defs><g opacity=".7">${c.e}</g><path d="${c.d}" fill="url(#${k})" stroke="#D9B670" stroke-width="2.4" stroke-linejoin="round"/><g opacity=".72">${uyuyanYuz(c.y)}</g><path clip-path="url(#c${k})" d="M-4-4h72v24Q34 34-4 20z" fill="#fff" opacity=".22"/></svg>`};
const FILIZ=`<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="#F7B9A4" stroke="url(#galtin)" stroke-width="5"/><path d="M8 42q24-10 48 0a27 27 0 0 1-48 0z" fill="#8A4A2E"/><path d="M32 43V25" stroke="#2E7A4C" stroke-width="3.6" stroke-linecap="round"/><path d="M32 29C31 17 21 13 13 16c1 10 9 15 19 13zM32 26c0-11 8-16 18-14 0 10-7 16-18 14z" fill="#4FA769" stroke="#2E7A4C" stroke-width="1.4"/><path d="M12 20q14-13 34-9" stroke="#fff" stroke-width="3" opacity=".4" fill="none" stroke-linecap="round"/></svg>`;
const KAMERA=`<svg viewBox="0 0 24 24" fill="none" stroke="#4a3005" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.600"/></svg>`;
const resim=P=>P.portreli||S.foto?portre():`<div class="harf">${temiz(P.ad.trim()[0]||"?")}</div>`;
const adBoy=(P,en,max)=>Math.min(max,en/(Math.max(P.ad.length,4)*.56)).toFixed(1);
const kalan=P=>P.sinav==null?null:SV[P.sinav].no-ANLAR[P.an];
const sinavli=P=>SV[P.sinav].ad+"’"+SV[P.sinav].ek;
const sinavlar=P=>`<div class="sinavlar">${SV.map((s,i)=>s.no>ANLAR[P.an]?`<button data-e="sinav:${i}" style="--s:${i}" aria-pressed="${P.sinav===i}" aria-label="${s.ad}, ${s.g} ${AY[s.a]}"><b>${s.g}</b>${KISA[s.a]}<em>${s.t}</em></button>`:"").join("")}</div>`;
const fotoGir=`<input type="file" accept="image/*" data-foto aria-label="Fotoğraf seç">`;
const adGir=(P,en,max)=>`<input class="duzen-ad" data-ad value="${temiz(P.ad)}" maxlength="22" aria-label="Adın soyadın" style="font-size:${adBoy(P,en,max)}px">`;

function sayilar(P,secilir){
  const g=kalan(P),x=`<b>${g} gün</b>${sinavli(P)}`,k=ogrenilen(P.an);
  return`<div class="sayi">${secilir?`<button data-e="sinavAc" aria-pressed="${!!P.sinavAcik}">${x}</button>`:`<div>${x}</div>`}<div>${k?`<b>${k} kelime</b>öğrendin`:`<b>10 kelime</b>bugün seni bekliyor`}</div></div>`;
}
function sira(P){
  const A=aylar(P.an);
  return`<div class="sira">${A.map(m=>`<span class="${m.simdi?"su":""}">${m.bitti?mine(m,46):P.yol==="uyku"?(m.simdi?minePastel(m,46):uyur(m.a)):P.yol==="hediye"?(m.simdi?rozetSoluk(m):`<i class="civi"></i>`):rozetSoluk(m)}</span>`).join("")}</div>`;
}
const rozetSoluk=m=>rozet({...m,basladi:false},46);
const minePastel=(m,b)=>`<div class="pastel" style="--pas:${karis("#FFF8EE",CIZ[m.a].r2,.5)}">${mine(m,b)}</div>`;
const onYuz=P=>`<div class="kf">${resim(P)}</div><div class="bilgiler"><h3 class="ad" style="font-size:${adBoy(P,266,40)}px">${temiz(P.ad)}</h3>${sayilar(P)}</div>${sira(P)}`;
const ozet=m=>m.gun?`${m.gun} gün &nbsp;${m.kelime} kelime`:"ilk günün seni bekliyor";
const simdikiAy=P=>aylar(P.an).find(m=>m.simdi);
const altRozet=P=>{const m=simdikiAy(P),r=P.yol==="uyku"?minePastel(m,146):mine(m,146);return`<button class="rz" data-e="takvim">${r}<b>${m.ad}</b><small>${ozet(m)}</small></button>`};
function altTakvim(P){
  const m=simdikiAy(P),c=CIZ[m.a],bos=(new Date(m.G[0].n*864e5).getUTCDay()+6)%7,ton=[0,.12,.42,.72,1],pas=karis("#FFF8EE",c.r2,.5);
  return`<button class="rz" data-e="takvim" style="text-align:left"><div class="bas">${P.yol==="uyku"?minePastel(m,34):mine(m,34)}${m.ad}<small>${ozet(m)}</small></div><div class="tak">${["P","S","Ç","P","C","C","P"].map(x=>`<i>${x}</i>`).join("")}${"<u class='bos'></u>".repeat(bos)}${m.G.map(g=>`<u class="${g.k?"dolu":""} ${g.n===ANLAR[P.an]?"bugun":""}" style="${g.k?`background:${karis(c.r2,c.r,ton[Math.max(2,g.d)])}`:P.yol==="uyku"?`background:${pas}`:""}">${g.g}</u>`).join("")}</div></button>`;
}
const altHal=P=>P.takvim?altTakvim(P):altRozet(P);
let telNo=0;
const iskelet=()=>{S.uye=false;return`<div class="tel"><div class="durum">09:41</div><button class="ayar" data-e="cevir" aria-label="Ayarlar">${AYAR}</button><div class="aski">${ip({pin:"kart",aski:"bordo",no:"k"+telNo++})}<div class="doner"><div class="yuz on"><div class="ic"></div></div><div class="yuz ark"><div class="ic"></div></div></div></div><div class="sahne"></div><div class="alt"><div>Öğren</div><div>Pratik</div><div>Sözlük</div><div>Ben</div></div></div>`};

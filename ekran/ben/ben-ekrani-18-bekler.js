// "Arkadaşın bekler" yakından: tek telefon, gün gün ilerler. B: bu telefonun durumu.
const HARF=["P","S","Ç","P","C","C","P"],sinavGun=SV[4].no;
let B;
const bKur=(bas=BASLA)=>{B={bas,b:bas,is:{},tk:true,bekle:B?.bekle??"uyku",poz:"",yeniAy:false}};
const pazartesi=n=>n-((new Date(n*864e5).getUTCDay()+6)%7),haftaKac=n=>["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"][new Date(n*864e5).getUTCDay()];
const bAy=a=>{const ilk=gunNo(2027,a,1),N=gunNo(2027,a+1,1)-ilk;return{a,yil:1,ad:AY[a],ilk,son:ilk+N-1,G:[...Array(N)].map((_,i)=>{const k=B.is[ilk+i]||0;return{n:ilk+i,k,d:Math.ceil(k/5),hal:"gelecek"}})}};
const bCalisti=()=>!!B.is[B.b],bHic=()=>!Object.keys(B.is).length;
const uyuyor=()=>B.bekle==="uyku"&&!bCalisti();
// Dolan bölmeleri olan ama gözü kapalı arkadaş.
const mineUyku=(m,b)=>uyuyanYuz(minePastel(m,b));
const bSira=()=>`<div class="sira">${[0,1,2,3,4,5].map(a=>{const m=bAy(a),su=tarih(B.b).a===a;return`<span data-ay="${a}" class="${su?"su":""}">${m.son<B.b&&!(B.takilan===a)?`<div class="${B.sonTakilan===a?"takildi":""}">${mine(m,46)}</div>`:su?(bHic()?uyur(a):minePastel(m,46)):uyur(a)}</span>`}).join("")}</div>`;
function bOn(P){const k=Object.values(B.is).reduce((t,x)=>t+x,0);
  return`<div class="kf">${resim(P)}</div><div class="bilgiler"><h3 class="ad" style="font-size:40px">${temiz(P.ad)}</h3><div class="sayi"><div><b>${sinavGun-B.b} gün</b>e-YDS 2027/6’ya</div><div>${k?`<b>${k} kelime</b>öğrendin`:`<b>10 kelime</b>bugün seni bekliyor`}</div></div></div>${bSira()}`}
function bAlt(){
  const m=bAy(tarih(B.b).a),dolu=m.G.filter(g=>g.k),kel=dolu.reduce((t,g)=>t+g.k,0),ton=[0,.12,.42,.72,1];
  const soz=bCalisti()?`${dolu.length} gün &nbsp;${kel} kelime`:bHic()?"ilk günün":"seni bekliyor";
  if(!B.tk)return`<button class="rz" data-e="btak">${uyuyor()&&!B.ayBitti?mineUyku(m,146):minePastel(m,146)}<b>${m.ad}</b><small>${dolu.length?`${dolu.length} gün &nbsp;${kel} kelime`:"ilk günün seni bekliyor"}</small></button>`;
  const ilk=pazartesi(Math.max(B.bas,m.ilk)),az=m.son-B.bas<10&&B.b<=m.son&&B.bas>=m.ilk,son=az?ilk+34:m.son,G=[];
  for(let n=ilk;n<=son;n++){const t=tarih(n),q=CIZ[t.a],k=B.is[n]||0;G.push(n<Math.max(B.bas,m.ilk)?`<u class="bos"></u>`:`<u class="${k?"dolu":""} ${n===B.b?"bugun":""} ${n===B.b&&k?"doldu":""}" style="background:${k?karis(q.r2,q.r,ton[Math.max(2,Math.ceil(k/5))]):karis("#FFF8EE",q.r2,.5)}">${t.g}</u>`)}
  return`<button class="t17" data-e="btak"><div class="bas">${az?`${m.ad}, ${AY[m.a+1]}`:m.ad}<small>${soz}</small></div><div class="tak genis ${G.length>35?"alti-sira":""}">${HARF.map(x=>`<i>${x}</i>`).join("")}${G.join("")}</div><span class="dost ${B.poz||(uyuyor()?"nefes":bCalisti()?"":"bakin")}">${uyuyor()?mineUyku(m,42):minePastel(m,42)}</span></button>`;
}
const PANEL=()=>`<div class="yanpan"><h2>Bir günü yaşa</h2><p>Sırayla bas ve pengueni izle.</p><div class="adim"><button data-b="bitir">Bugünün kelimelerini bitir</button><button data-b="ertesi">Ertesi gün</button><button data-b="ay">Ayı bitir, rozet karta takılsın</button></div>
<h3>Sen çalışana kadar arkadaşın ne yapsın?</h3><div class="sec"><button data-bekle="uyku" aria-pressed="true">Uyusun</button><button data-bekle="bak" aria-pressed="false">Uyanık beklesin</button></div><p>Benim önerim uyuması. Kartta da bütün arkadaşlar uyuyor. İlk kelimelerini bitirince penguen uyanır, ilk günün hediyesi bu olur.</p>
<h3>Baştan başla</h3><div class="sec"><button data-bas="4">Ayın 4'ünde indirdi</button><button data-bas="28">Ayın 28'inde indirdi</button></div></div>`;

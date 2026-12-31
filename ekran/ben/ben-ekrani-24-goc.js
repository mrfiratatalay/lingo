// Rozet takvime göçer: parçalar günlerine dağılır, arkadaş küçülüp bugünün üstüne konar. Dönüşte aynı yoldan büyür.
// P.uyku "yatar": rozetken uyanık, takvimde yerine yatıp uyur. "uyur": sen çalışana kadar iki yerde de uyur, hiç uyanmaz.
const N24=28,SURE24=640,ARA24=15,UST=64,GEN=306,BUY=152,KUC=40,yum=t=>t<.5?4*t*t*t:1-(2-2*t)**3/2,ara01=x=>Math.max(0,Math.min(1,x));
const parcaBellek={};
// Rozetin her bölmesi: ortası ve kenar noktaları (64'lük çizimde).
function parca24(a,N){
  const an=a+"-"+N;if(parcaBellek[an])return parcaBellek[an];
  const x=document.createElement("canvas").getContext("2d"),sekil=new Path2D(CIZ[a].d);
  return parcaBellek[an]=bolmeler(a,N).map(q=>{const p=new Path2D(q.d),ic=(u,v)=>x.isPointInPath(p,u,v)&&x.isPointInPath(sekil,u,v);let c=[q.x,q.y];
    if(!ic(...c)){let en=1e9;for(let u=0;u<64;u++)for(let v=0;v<64;v++)if(ic(u,v)){const k=(u-q.x)**2+(v-q.y)**2;if(k<en){en=k;c=[u,v]}}}
    return{c,A:Array.from({length:N24},(_,i)=>{const t=i/N24*2*Math.PI;let r=0;while(r<40&&ic(c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r))r+=.25;return[Math.cos(t)*r,Math.sin(t)*r]})}})}
const kareNok=(w,h,yr=7)=>Array.from({length:N24},(_,i)=>{const t=i/N24*2*Math.PI,cx=Math.cos(t),sy=Math.sin(t),k=(u,v)=>{const dx=Math.abs(u)-w+yr,dy=Math.abs(v)-h+yr;return Math.hypot(Math.max(dx,0),Math.max(dy,0))+Math.min(Math.max(dx,dy),0)-yr<0};let R=0;while(k(cx*R,sy*R))R+=.2;return[cx*R,sy*R]});
// Bakılan ay: günlerin kareleri, arkadaşın durduğu gün, hâli.
function duzen(P){
  const s=P.s,a=s.ay,bu=tarih(s.b).a;B=s;const m=bAy(a),simdi=a===bu,bitti=m.son<s.b,ilkAy=tarih(s.bas).a===a,alt=ilkAy?Math.max(s.bas,m.ilk):m.ilk;
  const az=simdi&&ilkAy&&m.son-s.bas<10,bs=pazartesi(alt),son=az?bs+34:m.son,sat=Math.ceil((son-bs+1)/7),h=sat>5?25.4:29,w=GEN/7,yer=n=>[((n-bs)%7+.5)*w,UST+(Math.floor((n-bs)/7)+.5)*h];
  const c=CIZ[a],ton=[0,.12,.42,.72,1],sv=P.sinav==null?null:SV[P.sinav].no,renk=n=>{const k=s.is[n]||0,q=CIZ[tarih(n).a];return n===sv?"#E0AE4B":k?karis(q.r2,q.r,ton[Math.max(2,Math.min(4,Math.ceil(k/5)))]):karis("#FFF8EE",q.r2,.5)};
  const dostGun=simdi?s.b:bitti?m.son:m.ilk,uyku=simdi?!s.is[s.b]:!bitti;
  return{m,a,simdi,bitti,az,alt,bs,son,h,w,yer,renk,sv,dostGun,uyku,c,N:m.G.length}}
const govdeSvg=ic=>`<svg width="${BUY}" height="${BUY}" viewBox="-3 -3 70 70">${ic}</svg>`;
const tamHal=(D,kapali)=>D.bitti?mine(D.m,BUY):D.simdi?(kapali?mineUyku(D.m,BUY):minePastel(D.m,BUY)):uyur(D.a,BUY);
const ozet24=D=>{const d=D.m.G.filter(g=>g.k),k=d.reduce((t,g)=>t+g.k,0);return d.length?`${d.length} gün &nbsp;${k} kelime`:"Henüz başlamadı"};
const gunSozu=(P,D,n)=>{const k=P.s.is[n];return n===D.sv?"sınav günün":k?`${k} kelime`:n===P.s.b?"seni bekliyor":n<P.s.b?"dinlendin":D.sv>n?`sınava ${D.sv-n} gün`:""};
function kur(t,ac=t.m?.ac){
  const P=t.P,D=duzen(P),k=$(".sahne",t.el),kw=D.w-4.4,kh=D.h-4.4,G=[];
  t.m?.dur?.();const M=t.m={ac:!!ac,D,p:0,q:ac?1:0,sec:null,T:SURE24+ARA24*D.N};M.p=ac?M.T:0;
  for(let n=D.alt;n<=D.son;n++)G.push(n);
  const[dx,dy]=D.yer(D.dostGun);M.dost=[dx,dy+kh/2-1];
  const K=kareNok(kw/2,kh/2),sifir=K.map(()=>[0,0]),o=BUY/70;
  M.P=parca24(D.a,D.N).map((q,j)=>{const n=D.m.ilk+j,var_=n>=D.alt;return{n,a:[(q.c[0]+3)*o+(GEN-BUY)/2,(q.c[1]+3)*o],A:q.A.map(z=>[z[0]*o,z[1]*o]),k:var_?D.yer(n):M.dost,K:var_?K:sifir}});
  const c=D.c,hep=!D.simdi&&!D.bitti||D.uyku&&P.uyku==="uyur",yatar=D.simdi&&D.uyku&&!hep,ak=n=>P.s.is[n]||n===D.sv?' class="ak"':"";
  k.innerHTML=`<div class="s24 ${hep?"hep24":""} ${yatar?"yatar24":""} ${P.nefes==="hic"?"nefessiz":""} ${ac?"kondu24":""}"><div class="goc alti24">${govdeSvg(`${c.e}<path d="${c.d}" fill="#F3E7D5" stroke="url(#galtin)" stroke-width="4.6" stroke-linejoin="round"/>`)}</div>
<svg class="tas24" width="306" height="222" viewBox="0 0 306 222"><g class="hf son24">${HARF.map((x,i)=>`<text x="${(i+.5)*D.w}" y="43">${x}</text>`).join("")}</g>${G.filter(n=>n>D.m.son).map(n=>{const[x,y]=D.yer(n);return`<rect class="t24 son24" data-n="${n}" x="${x-kw/2}" y="${y-kh/2}" width="${kw}" height="${kh}" rx="7" fill="${D.renk(n)}"/>`}).join("")}
${M.P.map(q=>`<path class="t24 tas" data-n="${q.n}" fill="${D.renk(q.n)}" stroke="#2a1a1f1c" stroke-width="1"/>`).join("")}${D.simdi?`<rect class="son24" x="${dx-kw/2-1}" y="${dy-kh/2-1}" width="${kw+2}" height="${kh+2}" rx="8" fill="none" stroke="#D9982B" stroke-width="2"/>`:""}
<g class="son24">${G.map(n=>{const[x,y]=D.yer(n);return`<text x="${x}" y="${y+4}"${ak(n)}>${tarih(n).g}</text>`}).join("")}</g></svg>
<div class="goc ustu"><div class="ruh yuz24">${govdeSvg((hep?uyuyanYuz(c.y):c.y)+basi(D.a,1))}</div><div class="ruh tam24">${tamHal(D,hep)}</div>${D.simdi&&!hep?`<div class="ruh goz24">${tamHal(D,true)}</div>`:""}</div>
<h3 class="ad24"></h3><i class="ok24"><svg viewBox="0 0 16 10" width="15" height="9.4"><path d="M2 2l6 6 6-6"/></svg></i><span class="oz24"></span></div>`;
  M.k=$(".s24",k);M.tas=[...M.k.querySelectorAll(".tas")];M.son=[...M.k.querySelectorAll(".son24")];M.goc=[...M.k.querySelectorAll(".goc")];M.tam=$(".tam24",M.k);
  M.dur=()=>{M.bitti=true};baslik(t);boya(t);document.fonts.ready.then(()=>t.m===M&&baslik(t));dokun(t)}
function boya(t){
  const M=t.m,{p,q,T}=M,dik=M.dost[1]-KUC;
  M.tas.forEach((e,j)=>{const w=M.P[j],z=yum(ara01((p-j*ARA24)/SURE24)),x=w.a[0]+(w.k[0]-w.a[0])*z,y=w.a[1]+(w.k[1]-w.a[1])*z-Math.sin(Math.PI*z)*14;
    e.setAttribute("d","M"+w.A.map((r,i)=>(x+r[0]+(w.K[i][0]-r[0])*z).toFixed(1)+" "+(y+r[1]+(w.K[i][1]-r[1])*z).toFixed(1)).join("L")+"z")});
  M.son.forEach(e=>e.style.opacity=ara01(p/T*3-2));$(".tas24",M.k).style.visibility=p>0?"visible":"hidden";M.goc[0].style.visibility=p>0&&q<.97?"visible":"hidden";
  const e=yum(q),s=1+(KUC/BUY-1)*e,X=(GEN-BUY)/2+(M.dost[0]-KUC/2-(GEN-BUY)/2)*e,Y=dik*e-Math.sin(Math.PI*e)*24;
  M.goc.forEach(g=>g.style.transform=`translate(${X.toFixed(2)}px,${Y.toFixed(2)}px) scale(${s.toFixed(4)})`);
  M.goc[0].style.opacity=1-ara01((e-.7)*4);M.tam.style.opacity=Math.max(ara01((e-.42)/.4),1-ara01(p/170))}
// Başlık: ayın adı ve özeti; takvim açılınca yukarı yürür, gün seçilince o günü söyler.
function baslik(t,gec){
  const M=t.m,k=M.k,D=M.D,ad=$(".ad24",k),oz=$(".oz24",k),ok=$(".ok24",k),n=M.sec,sol=0;
  k.classList.toggle("gecer",!!gec);k.classList.toggle("acik24",M.ac);
  ad.textContent=n?`${tarih(n).g} ${AY[tarih(n).a]}`:M.ac&&D.az?`${D.m.ad}, ${AY[D.a+1]}`:D.m.ad;oz.innerHTML=t.soz||(n?gunSozu(t.P,D,n):ozet24(D));
  oz.classList.toggle("sayi24",!!(n&&t.P.s.is[n]));const W=e=>e.offsetWidth,koy=(e,x,y,s=1)=>e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s})`;
  if(M.ac){const s=Math.min(.76,(GEN-sol-W(oz)-34)/W(ad));koy(ad,sol,0+(.76-s)*16,s);koy(ok,sol+W(ad)*s+8,11);koy(oz,GEN-W(oz),n&&t.P.s.is[n]?5:6)}
  else{const w=W(ad)*.8;koy(ad,(GEN-w)/2-11,156,.8);koy(ok,(GEN+w)/2-4,169);koy(oz,(GEN-W(oz))/2,189)}
  k.querySelectorAll(".hf text").forEach((x,i)=>x.classList.toggle("sutun",n!=null&&(n-D.bs)%7===i));k.querySelectorAll(".t24").forEach(x=>x.classList.toggle("secili",+x.dataset.n===n))}
const sec24=(t,n)=>{if(t.m.sec===n)return;t.m.sec=n;baslik(t)};
// Hedefe akar; yolda yeniden dokunulursa olduğu yerden döner.
function ak(t,ac){
  const M=t.m;if(M.ac===ac)return Promise.resolve();M.ac=ac;M.sec=null;M.k.classList.remove("kondu","otur24","sevin24","kondu24");baslik(t,true);
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){M.p=ac?M.T:0;M.q=ac?1:0;boya(t);return Promise.resolve()}
  return new Promise(son=>{const no=M.no=(M.no||0)+1;let on=performance.now(),kondu=false;
    const adim=z=>{if(M.bitti||M.no!==no)return son();const d=Math.min(40,z-on);on=z;M.p=Math.max(0,Math.min(M.T,M.p+(ac?d:-d*1.3)));M.q=ara01(M.q+(ac?d/720:-d/640));boya(t);
      if(ac&&M.q===1&&!kondu){kondu=true;M.k.classList.add("kondu","kondu24")}
      if(M.p!==(ac?M.T:0)||M.q!==(ac?1:0))return requestAnimationFrame(adim);
      if(!ac){M.k.classList.add("otur24");$(".tam24",M.k).querySelectorAll(".bolme").forEach((x,j)=>x.animate([{filter:"none"},{filter:"brightness(1.3)"},{filter:"none"}],{duration:420,delay:120+j*18}))}son()};
    requestAnimationFrame(adim)})}
function dokun(t){
  const M=t.m,k=M.k,D=M.D;let b=null;
  const nokta=e=>{const r=k.getBoundingClientRect();return[(e.clientX-r.x)/r.width*306,(e.clientY-r.y)/r.height*222]};
  const dostMu=([x,y])=>Math.abs(x-M.dost[0])<22&&y>M.dost[1]-KUC+7&&y<M.dost[1]+3;
  const gun=([x,y])=>{if(y<UST-6||x<0||x>=GEN)return null;const n=D.bs+Math.floor((y-UST)/D.h)*7+Math.floor(x/D.w);return n>=D.alt&&n<=D.son?n:null};
  k.onpointerdown=e=>{t.elle=(t.elle||0)+1;const y=nokta(e);b={ac:M.ac,y,dost:M.ac&&dostMu(y),n:M.ac?gun(y):null,gezdi:false};k.setPointerCapture(e.pointerId);
    if(!M.ac||b.dost)k.classList.add("basili");else if(b.n){b.ayni=M.sec===b.n;sec24(t,b.n)}};
  k.onpointermove=e=>{if(!b||!b.ac)return;const y=nokta(e);if(Math.hypot(y[0]-b.y[0],y[1]-b.y[1])>9)b.gezdi=true;if(b.gezdi&&(b.n||b.dost)){k.classList.remove("basili");const n=gun(y);if(n)sec24(t,n)}};
  k.onpointerup=()=>{k.classList.remove("basili");const c=b;b=null;if(!c)return;if(!c.ac)return ak(t,true);if(c.gezdi)return;if(c.dost||c.y[1]<UST-22)return ak(t,false);if(!c.n||c.ayni)sec24(t,null)};
  k.onpointercancel=()=>{b=null;k.classList.remove("basili")}}

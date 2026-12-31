// "Aynı oda", yakından: boya kabartısı, çıta ve ahşap gerçek ışıkla hesaplanır. 402x874 sahne, k = nokta yoğunluğu.
const ODA26=(()=>{
const W=402,H=874,rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),kis=(v,a,b)=>v<a?a:v>b?b:v;
const kar=(a,b,k)=>{const x=rgb(a),y=rgb(b);return"#"+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,"0")).join("")},ton=(h,k)=>kar(h,k<0?"#2b2013":"#fffdf4",Math.abs(k));
const rast=s=>()=>((s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296));
const N=256,IZ=(()=>{const r=rast(4711),a=new Float32Array(N*N);for(let i=0;i<a.length;i++)a[i]=r();return a})();
/** Yumuşak rastgele yüzey; x ve y hücre cinsinden. */
const puruz=(x,y)=>{const a=Math.floor(x),b=Math.floor(y);let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);const p=(i,j)=>IZ[(j&255)*N+(i&255)],s=p(a,b),t=p(a,b+1);return s+(p(a+1,b)-s)*u+(t+(p(a+1,b+1)-t)*u-s-(p(a+1,b)-s)*u)*v};
const gec=(g,y0,y1,...r)=>{const l=g.createLinearGradient(0,y0,0,y1);r.forEach((c,i)=>l.addColorStop(i/(r.length-1),c));g.fillStyle=l;g.fillRect(0,y0,W,y1-y0)};
/** Yüzeyin kabartısını sol üstten gelen ışıkla aydınlatır. */
function kabart(g,k,y0,y1,yuk,guc){const w=Math.round(W*k),t=Math.round(y0*k),h=Math.round((y1-y0)*k),d=g.getImageData(0,t,w,h),p=d.data;let ust=new Float32Array(w+1),r=rast(99);
  for(let x=0;x<=w;x++)ust[x]=yuk(x/k,y0-1/k);
  for(let y=0;y<h;y++){const Y=y0+y/k;let sol=yuk(-1/k,Y);for(let x=0;x<w;x++){const z=yuk(x/k,Y),i=(y*w+x)*4,v=((z-sol)+(z-ust[x]))*guc*k+(r()-.5)*4;p[i]+=v;p[i+1]+=v;p[i+2]+=v*.94;ust[x]=z;sol=z}}
  g.putImageData(d,0,t)}
const RENK={adacayi:"#B2CDBA",koyu:"#93B59F",deniz:"#A3CAC6",fistik:"#C3D0A2",gok:"#AECBDA"};
const CITA={ince:[534,[[3,"#FFFDF6","#FFF6E2"],[8,"#FBF1DC","#F2E4C8"],[3,"#DCC79F","#EBDCBD"]]],
 oymali:[524,[[3,"#FFFEF8","#FFF8E8"],[5,"#F3E5C9","#E3D0AB"],[10,"#FFFBEF","#F4E7CD"],[2,"#CDB68C","#DDC9A3"],[6,"#FFF9EA","#F1E2C4"],[3,"#D9C49C","#E6D5B3"]]],
 askili:[524,[[3,"#FFFEF8","#FFF8E8"],[23,"#FDF5E3","#F3E6CB"],[3,"#DCC79F","#E8D8B7"]]]};
function duvar(A,k=2){
  const c=document.createElement("canvas");c.width=W*k;c.height=H*k;const g=c.getContext("2d",{willReadFrequently:true}),R=RENK[A.renk],[Y,kat]=CITA[A.cita],D=Y+kat.reduce((t,x)=>t+x[0],0);g.scale(k,k);
  // üst: boyalı duvar
  gec(g,0,Y,ton(R,.14),R,ton(R,-.045));
  for(let y=0;y<Y;y+=6)for(let x=0;x<W;x+=6){const v=puruz(x/95+3,y/80)*.62+puruz(x/34,y/40+9)*.38-.5;g.fillStyle=v>0?`rgba(255,253,240,${v*.34})`:`rgba(45,60,40,${-v*.16})`;g.fillRect(x,y,6.02,6.02)}
  kabart(g,k,0,Y,(x,y)=>puruz(x/2.3,y/2.3)*.5+puruz(x/7,y/7)*1.500+puruz((x+y*.35)/26,(y-x*.3)/7)*1.300,7);
  // alt: ahşap
  const T="#F8EDD6",on=kar(T,R,.06);gec(g,D,H,kar("#FFFAEE",R,.05),on,kar("#F1E3C7",R,.07));
  const damar=(x,y)=>puruz(x/1.300,y/70)*.9+puruz(x/4,y/110+7)*1.1;
  if(A.alt==="tahta"){for(let i=-3;i<=3;i++){const a=201-35+i*70,l=g.createLinearGradient(a,0,a+70,0);l.addColorStop(0,"rgba(255,255,255,.75)");l.addColorStop(.09,"rgba(255,255,255,.2)");l.addColorStop(.5,"rgba(255,255,255,0)");l.addColorStop(.88,"rgba(140,105,60,.05)");l.addColorStop(1,"rgba(120,85,45,.26)");g.fillStyle=l;g.fillRect(a,D,70,H);g.fillStyle="rgba(110,78,42,.36)";g.fillRect(a-.6,D,1.2,H)}}
  if(A.alt==="pano"){const cer=(x,y,w,h)=>{[[0,"#8a683d66"],[1,"#fffdf6"],[3.500,"#e4d2ae"],[6,"#fff8e8"],[8.500,"#8a683d4d"]].forEach(([d,r])=>{g.strokeStyle=r;g.lineWidth=d&&d!==8.500?2.6:1;g.strokeRect(x+d,y+d,w-2*d,h)});g.fillStyle="#fffaf0b8";g.fillRect(x+9,y+9,w-18,h);const l=g.createLinearGradient(0,y+9,0,y+24);l.addColorStop(0,"#7a583024");l.addColorStop(1,"#7a583000");g.fillStyle=l;g.fillRect(x+9,y+9,w-18,15)};cer(25,D+9,352,400);cer(-330,D+9,343,400);cer(389,D+9,343,400)}
  kabart(g,k,D,H,damar,A.alt==="duz"?2:3.2);
  // çıta
  let y=Y;for(const[h,a,b]of kat){gec(g,y,y+h,a,b);y+=h}kabart(g,k,Y,D,(x,y)=>puruz(x/60,y/1.200)*.8,2.4);
  g.fillStyle=ton(R,-.62);g.fillRect(0,Y-.9,W,1.1);g.fillStyle="#6E5030";g.fillRect(0,D-.3,W,1.1);
  gec(g,D+.8,D+26,"rgba(74,50,24,.30)","rgba(74,50,24,.09)","rgba(74,50,24,0)");
  if(A.cita==="askili")[24,378].forEach(x=>{const m=Y+14;g.fillStyle="rgba(74,50,24,.28)";g.beginPath();g.ellipse(x+3,m+7,8,8,0,0,7);g.fill();const l=g.createRadialGradient(x-3,m-3,1,x,m,9);l.addColorStop(0,"#FFF2CF");l.addColorStop(.45,"#E8BE6B");l.addColorStop(1,"#B07F2E");g.fillStyle=l;g.strokeStyle="#4a2f16";g.lineWidth=1.1;g.beginPath();g.arc(x,m,7.500,0,7);g.fill();g.stroke()});
  // oda ışığı
  let l=g.createRadialGradient(90,60,0,90,60,560);l.addColorStop(0,"rgba(255,248,226,.42)");l.addColorStop(1,"rgba(255,248,226,0)");g.fillStyle=l;g.fillRect(0,0,W,H);
  l=g.createRadialGradient(180,360,310,200,410,640);l.addColorStop(0,"rgba(60,42,24,0)");l.addColorStop(1,"rgba(60,42,24,.13)");g.fillStyle=l;g.fillRect(0,0,W,H);
  return c}
/** Sözlük'teki dalın duvara düşen gölgesi; k yoğunluğunda ayrı bir kat. */
function dal(){const k=1,c=document.createElement("canvas"),EN=460,BO=560;c.width=EN*k;c.height=BO*k;const g=c.getContext("2d");g.scale(k,k);g.fillStyle=g.strokeStyle="#24402F";g.lineCap="round";const r=rast(15);
  const yaprak=(x,y,a,b)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(b*.45,-b*.32,b,0);g.quadraticCurveTo(b*.45,b*.32,0,0);g.fill();g.restore()};
  const kol=(x,y,a,b,egri,kal)=>{let n=Math.round(b/13);for(let i=0;i<=n;i++){const X=x+Math.cos(a)*13,Y=y+Math.sin(a)*13;g.lineWidth=kal*(1-i/n*.7);g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();if(i>0&&i%2===0)yaprak(X,Y,a+(i%4?-1:1)*(.75+r()*.3),30+r()*13);if(i===n)yaprak(X,Y,a,38);x=X;y=Y;a+=egri}};
  kol(480,8,2.72,300,.02,5);kol(396,46,2.35,110,-.05,3);kol(300,70,3.5,240,-.035,4);kol(190,60,2.6,130,.05,3);kol(470,170,2.2,330,-.045,4);kol(12,250,1.75,230,.03,3.5);return c}
return{duvar,dal,RENK,W,H}})();

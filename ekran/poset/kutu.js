window.KUTU=(()=>{/* Kutunun ortak motoru: parmak, silinen yer, kendiliğinden tamamlama, parçacıklar, ses. */
const D=Math.max(2,devicePixelRatio||1),R=Math.random,PI2=Math.PI*2;
const arasi=(a,b)=>a+R()*(b-a),sinir=(x,a,b)=>Math.max(a,Math.min(b,x));
const AZ=matchMedia('(prefers-reduced-motion:reduce)').matches;
const KAGIT='#FFFEFC';

/* renk: uygulamadaki BookletTint */
const say=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const kar=(a,b,n)=>{a=say(a);b=say(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*n).toString(16).padStart(2,'0')).join('')};
const TUR=[['Fiil','#FFE02E','#FFE45C','#9B1B3A'],['Fiil öbeği','#FF9438','#FFC48A','#8F2F0B'],['İsim','#FF7DB0','#FFB3D1','#8E0F4C'],
 ['Sıfat','#B690FF','#D9C6FF','#55259B'],['Zarf','#5CC4FF','#A8DFFF','#0E4583'],['Bağlaç','#6BDD8E','#A5EDBB','#0A5550']]
 .map(([ad,fill,marker,pen])=>({ad,fill,marker,pen,soft:kar(fill,KAGIT,.45),pale:kar(fill,KAGIT,.7),koyu:kar(fill,'#5a3200',.22)}));

/* kâğıdın pütürü, istenen renkte desen */
const doku=(g,renk,esik=.36)=>{const n=256,c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d'),im=q.createImageData(n,n),a=Float32Array.from({length:n*n},R),[r,y,m]=say(renk);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){let s=0;for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)s+=a[((j+v+n)%n)*n+(i+u+n)%n];const k=(j*n+i)*4;im.data.set([r,y,m,sinir((s/9*.75+a[j*n+i]*.25-esik)*3.2,0,1)*255],k)}
 q.putImageData(im,0,0);const p=g.createPattern(c,'repeat');p.setTransform(new DOMMatrix().scale(1/D));return p};
const leke=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#000');r.addColorStop(.6,'#000');r.addColorStop(1,'#0000');g.fillStyle=r;g.fillRect(0,0,128,128);return c})();
const boyunca=(a,b,adim,f)=>{const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/adim));for(let i=1;i<=n;i++)f(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)};
const oy=(g,f)=>{g.save();g.globalCompositeOperation='destination-out';f();g.restore()};
const sil=(g,a,b,cap)=>oy(g,()=>boyunca(a,b,4,(x,y)=>g.drawImage(leke,x-cap/2,y-cap/2,cap,cap)));

/* k.tuval(pay,altta): kutudan her yana `pay` kadar taşan tuval */
function tuval(k,pay=0,altta=false){const c=document.createElement('canvas'),W=k.w+2*pay,H=k.h+2*pay;c.width=W*D;c.height=H*D;c.style.cssText=`left:${-pay}px;top:${-pay}px;width:${W}px;height:${H}px`;
 const g=c.getContext('2d');g.scale(D,D);g.translate(pay,pay);g.lineCap=g.lineJoin='round';altta?k.kutu.prepend(c):k.kutu.append(c);k.tuvaller.push(c);g.temiz=()=>g.clearRect(-pay,-pay,W,H);return g}

/* kutudaki yazının bulanık resmi: camın ve naylonun arkasından seçilen */
function bulanik(k,g,guc=5,koyu=.055){g.save();g.font='18.5px Kalam';g.fillStyle='#3A3436';const as=g.measureText('A').fontBoundingBoxAscent;
 for(const s of k.kelimeler)for(let i=0;i<34;i++){const a=R()*PI2,r=Math.sqrt(R())*guc;g.globalAlpha=koyu;g.fillText(s.yazi,s.x+Math.cos(a)*r,s.y+as+Math.sin(a)*r)}g.restore()}

/* düşen parçacıklar */
const sac=(k,p)=>{if(!AZ&&k.par.length<900)k.par.push({vx:arasi(-40,40),vy:arasi(-60,0),a:R()*PI2,va:arasi(-6,6),t:0,omur:.9,g:700,...p})};
function yagdir(k,g,dt,ciz){k.par=k.par.filter(p=>p.t<p.omur);for(const p of k.par){p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;g.save();g.globalAlpha=sinir((p.omur-p.t)*3,0,1);g.translate(p.x,p.y);g.rotate(p.a);ciz(g,p);g.restore()}return k.par.length>0}

/* ses: sürtme bir hışırtı, patlama kısa bir tık */
const Ses={acik:true,kur(){if(this.c||!this.acik)return;const c=this.c=new AudioContext,b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
  const s=c.createBufferSource();s.buffer=b;s.loop=true;this.f=c.createBiquadFilter();this.f.type='bandpass';this.v=c.createGain();this.v.gain.value=0;s.connect(this.f).connect(this.v).connect(c.destination);s.start()},
 surt(o,hiz){if(!this.c||!this.acik||!o)return;const t=this.c.currentTime,g=this.v.gain;this.f.frequency.setTargetAtTime(o.f*(1+Math.min(hiz,30)/90),t,.02);this.f.Q.value=o.q||.8;g.cancelScheduledValues(t);g.setTargetAtTime(Math.min(1,hiz/14)*o.g,t,.02);g.setTargetAtTime(0,t+.05,.05)},
 pat(f=620){if(!this.c||!this.acik)return;const c=this.c,t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f*arasi(.85,1.2),t);o.frequency.exponentialRampToValueAtTime(130,t+.05);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g).connect(c.destination);o.start();o.stop(t+.08)}};

const FIKIR=[];
const TR='Hafızayı zayıflatan ya da <b>silen</b> ilaçlar, sporlarını yaparken korkutucu düşüşler ya da kazalar yaşamış kayakçılarda ve diğer sporcularda kaygıyı önleyebilir.';

function kutuKur(F,kutu,renk){
 kutu.onpointerdown=kutu.onpointermove=kutu.onpointerup=kutu.onpointercancel=kutu.onkeydown=null;
 kutu.className='kutu '+(F.sinif||'');
 kutu.innerHTML='<p>'+TR.replace(/(<b>)?([^\s<]+)(<\/b>)?([.,]?)/g,(_,a='',s,c='',n)=>`<span class="s">${a}${s}${c}${n}</span>`)+'</p>';
 const p=kutu.firstChild,o=kutu.getBoundingClientRect(),k={F,kutu,p,renk,w:kutu.clientWidth,h:kutu.clientHeight,tuvaller:[],par:[],satirlar:[]};
 k.tuval=(a,b)=>tuval(k,a,b);
 k.kelimeler=[...p.querySelectorAll('.s')].map(el=>{const r=el.getBoundingClientRect();return{el,yazi:el.textContent,vurgu:!!el.querySelector('b'),x:r.left-o.left,y:r.top-o.top,w:r.width,h:r.height}});
 for(const s of k.kelimeler){let l=k.satirlar.at(-1);if(!l||Math.abs(l.y-s.y-s.h/2)>9)k.satirlar.push(l={y:s.y+s.h/2,x0:s.x,x1:0});l.x1=s.x+s.w}
 k.satir=y=>k.satirlar.reduce((a,b)=>Math.abs(b.y-y)<Math.abs(a.y-y)?b:a);
 let son=null,id=null,yol=0,uz=0,bitti=false,calisiyor=false,onceki;const K=12,dolu=new Set;
 const yasiyor=()=>kutu.contains(p);
 const don=z=>{if(!yasiyor())return;const dt=Math.min(.04,(z-(onceki??z))/1000);onceki=z;if(F.kare(k,dt)||id!=null)requestAnimationFrame(don);else{calisiyor=false;onceki=undefined}};
 k.uyan=()=>{if(F.kare&&!calisiyor){calisiyor=true;requestAnimationFrame(don)}};
 const surt=(a,b,sayilir=true)=>{const u=Math.hypot(b[0]-a[0],b[1]-a[1]);k.parmak=b;F.surt(k,a,b,u);k.uyan();if(!sayilir)return;Ses.surt(F.ses,u);
  boyunca(a,b,6,(x,y)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const X=Math.floor(x/K)+i,Y=Math.floor(y/K)+j;if(X>=0&&Y>=0&&X<k.w/K&&Y<k.h/K)dolu.add(X+','+Y)}})};
 const yeter=()=>F.yeter?F.yeter(k):dolu.size/(Math.ceil(k.w/K)*Math.ceil(k.h/K))>.34&&uz>k.w*2;
 /* yeterince sürtülünce kalanı aynı araç satır satır kendisi tamamlar */
 const tamamla=()=>{if(bitti)return;bitti=true;id=null;kutu.classList.add('bitti');kutu.removeAttribute('role');kutu.removeAttribute('tabindex');kutu.removeAttribute('aria-label');p.removeAttribute('aria-hidden');
  const n=k.satirlar.length,sure=AZ?1:F.sure||1050,nokta=t=>{const s=Math.min(n-1e-6,t*n),i=Math.floor(s),f=s-i,e=f*f*(3-2*f),y=k.satirlar[i].y,y2=k.satirlar[i+1]?.y??y;return[i%2?k.w+4-(k.w+8)*e:-4+(k.w+8)*e,f>.88?y+(y2-y)*(f-.88)/.12:y]};
  let t0,q=0,a=nokta(0);const adim=z=>{if(!yasiyor())return;t0??=z;const t=Math.min(1,(z-t0)/sure);while(q<t){q=Math.min(t,q+.006);const b=nokta(q);surt(a,b);a=b}
   if(t<1)return requestAnimationFrame(adim);k.parmak=null;k.bitti=true;k.uyan();setTimeout(()=>{if(!yasiyor())return;p.querySelectorAll('.s').forEach(s=>s.classList.add('acik'));F.kapat?F.kapat(k):k.tuvaller.forEach(c=>c.style.opacity=0)},F.bekle??350)};requestAnimationFrame(adim)};
 F.kur(k);
 /* ucu baştan biraz açık durur: "sil" yazısı yerine davet */
 const s0=k.satirlar[0];if(F.davet)F.davet(k);else{const d=[s0.x0+2,s0.y];surt(d,[s0.x0+34,s0.y+1],false);k.par=[];k.parmak=null}
 const P=e=>{const r=kutu.getBoundingClientRect();return[(e.clientX-r.left)/OL,(e.clientY-r.top)/OL]};
 p.setAttribute('aria-hidden','true');kutu.setAttribute('role','button');kutu.tabIndex=0;kutu.setAttribute('aria-label','Türkçesini aç');
 kutu.onpointerdown=e=>{if(bitti||id!=null||e.button)return;Ses.kur();id=e.pointerId;try{kutu.setPointerCapture(id)}catch{}son=P(e);yol=0};
 kutu.onpointermove=e=>{if(e.pointerId!==id)return;for(const v of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const b=P(v),u=Math.hypot(b[0]-son[0],b[1]-son[1]);yol+=u;if(yol<8)continue;uz+=u;surt(son,b);son=b}if(yeter())tamamla()};
 kutu.onpointerup=e=>{if(e.pointerId!==id)return;id=null;k.parmak=null;k.uyan();if(yol<8)tamamla()};
 kutu.onpointercancel=()=>{id=null;k.parmak=null;k.uyan()};
 kutu.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();Ses.kur();tamamla()}};
 return{surt,tamamla};
}

/* Kuru boyanın, silgilerin ve kırıntıların çizimi. */
const zar=t=>()=>{t=t+0x6D2B79F5|0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296};

/* Boyanın kalem yolları; aynı tohum aynı şekli verir, silik iz de bundan çizilir. */
const YOL={
 satir(k,z){return k.satirlar.map((l,i)=>{const a=(p,q)=>p+z()*(q-p),x0=l.x0-a(3,9),x1=Math.min(k.w+5,l.x1+a(3,15)),e=a(-.008,.008),n=[];let j=0;
  for(let x=x0;x<x1;x+=a(3.3,4.5),j++){const uc=Math.min(1,.55+Math.min(x-x0,x1-x)/16),y=l.y+e*(x-k.w/2)+(j%2?-1:1)*a(9.4,12.2)*uc;n.push([x+(j%2?6:0),y])}return n})},
 tek(k,z){const a=(p,q)=>p+z()*(q-p),ust=k.satirlar[0].y-15,alt=k.satirlar.at(-1).y+15,n=[];let j=0;
  for(let c=-4-(alt-ust)*.55;c<k.w+6;c+=a(3.6,4.8),j++){const u=ust+a(-5,5),d=alt+a(-5,5),X=y=>c+(alt-y)*.55,sol=-5+a(-3,5),sag=k.w+3+a(-5,4);
   let p=[X(u),u],q=[X(d),d];if(p[0]<sol||q[0]>sag)continue;if(p[0]>sag)p=[sag,alt-(sag-c)/.55];if(q[0]<sol)q=[sol,alt-(sol-c)/.55];n.push(...(j%2?[p,q]:[q,p]))}return[n]},
 kelime(k,z){const a=(p,q)=>p+z()*(q-p);return k.kelimeler.map(s=>{const n=[],m=s.y+s.h/2,e=a(-.05,.05);let j=0;for(let x=s.x-2;x<s.x+s.w-2;x+=a(3.2,4.3),j++)n.push([x+(j%2?4:0),m+e*(x-s.x-s.w/2)+(j%2?-1:1)*a(8.6,11.5)]);return n})}};
YOL.capraz=YOL.tek;
const cizgi=(g,yollar,renk,kalin,kay=0)=>{g.strokeStyle=renk;g.lineWidth=kalin;for(const n of yollar){g.beginPath();n.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]+(kay?arasi(-kay,kay):0),p[1]+(kay?arasi(-kay,kay):0)));g.stroke()}};

const Doku=new Map,dokusu=(g,renk,e)=>{const a=renk+e;if(!Doku.has(a))Doku.set(a,doku(g,renk,e));return Doku.get(a)};
function boyaCiz(g,k,tip){const c=k.renk,y=YOL[tip](k,zar(k.tohum));
 cizgi(g,y,kar(c.fill,KAGIT,.4),8.5);g.globalAlpha=.92;cizgi(g,y,dokusu(g,c.fill,.33),6,.8);g.globalAlpha=.55;cizgi(g,y,dokusu(g,c.koyu,.45),3,1.6);
 if(tip==='capraz'){const ters=y.map(n=>n.map(([x,q])=>[k.w-x,q]));g.globalAlpha=.75;cizgi(g,ters.map(n=>n.filter((_,i)=>i%6<2)),dokusu(g,'#ffffff',.36),3.4,1);g.globalAlpha=.6;cizgi(g,ters.map(n=>n.filter((_,i)=>i%6>3)),dokusu(g,c.koyu,.4),3.2,1)}
 g.globalAlpha=1}
/* silindikten sonra kâğıtta kalan soluk leke */
function izCiz(g,k,tip){const c=k.renk,y=YOL[tip](k,zar(k.tohum));cizgi(g,y,kar(c.fill,KAGIT,.86),9);g.globalAlpha=.17;cizgi(g,y,dokusu(g,c.fill,.42),4,1);g.globalAlpha=1}
/* kuru boyayla çekilmiş tek çizgi */
function boyaCizgi(g,k,n,kalin){const c=k.renk;cizgi(g,[n],kar(c.fill,KAGIT,.35),kalin);g.globalAlpha=.9;cizgi(g,[n],dokusu(g,c.fill,.33),kalin-.8,.5);g.globalAlpha=.5;cizgi(g,[n],dokusu(g,c.koyu,.45),kalin*.5,.8);g.globalAlpha=1}
const cerceve=(k)=>{const n=[],a=k.satirlar[0].y-19,b=k.satirlar.at(-1).y+20,x0=-1,x1=k.w+1,r=12,koy=(x,y)=>n.push([x+arasi(-.7,.7),y+arasi(-.7,.7)]);
 for(let x=x0+r;x<x1-r;x+=9)koy(x,a);for(let t=-90;t<0;t+=22)koy(x1-r+Math.cos(t*Math.PI/180)*r,a+r+Math.sin(t*Math.PI/180)*r);for(let y=a+r;y<b-r;y+=9)koy(x1,y);for(let t=0;t<90;t+=22)koy(x1-r+Math.cos(t*Math.PI/180)*r,b-r+Math.sin(t*Math.PI/180)*r);
 for(let x=x1-r;x>x0+r;x-=9)koy(x,b);for(let t=90;t<180;t+=22)koy(x0+r+Math.cos(t*Math.PI/180)*r,b-r+Math.sin(t*Math.PI/180)*r);for(let y=b-r;y>a+r;y-=9)koy(x0,y);for(let t=180;t<275;t+=22)koy(x0+r+Math.cos(t*Math.PI/180)*r,a+r+Math.sin(t*Math.PI/180)*r);koy(x0+r+14,a+1.5);return n};

/* Silgi: (0,0) kâğıda değen uç, gövde sağ yukarı uzanır; silinen yazı solda açık kalır. */
const SILGI={
 kilifli(g,c){const q=g.createLinearGradient(0,-15,0,15);q.addColorStop(0,'#ffc6d4');q.addColorStop(.45,'#f799b1');q.addColorStop(1,'#e67f9b');
  g.fillStyle=q;g.beginPath();g.roundRect(-7,-14,60,28,[9,6,6,12]);g.fill();golgesiz(g);
  g.fillStyle='#ffffff66';g.beginPath();g.roundRect(-2,-11,18,4,2);g.fill();
  const w=g.createLinearGradient(0,-15,0,15);w.addColorStop(0,'#ffffff');w.addColorStop(1,'#e9e2d8');g.fillStyle=w;g.beginPath();g.roundRect(17,-15.2,40,30.4,2.5);g.fill();g.fillStyle=c.fill;g.fillRect(23,-15.2,28,30.4);g.fillStyle='#ffffff4d';g.fillRect(17,-13,40,5);
  g.fillStyle=c.pen;g.font='bold 10px Arial';g.textAlign='center';g.fillText('YDS',37,4)},
 kalem(g,c){const y=8.5,b=(x,w,r)=>{const q=g.createLinearGradient(0,-y,0,y);r.forEach((k,i)=>q.addColorStop(i/(r.length-1),k));g.fillStyle=q;g.fillRect(x,-y,w,y*2)};
  g.fillStyle='#f28fa9';g.beginPath();g.roundRect(-6,-y+.5,26,y*2-1,[9,0,0,9]);g.fill();golgesiz(g);g.fillStyle='#ffffff70';g.beginPath();g.roundRect(0,-5.5,12,3,1.5);g.fill();
  b(17,17,['#fff4d8','#d9b35c','#fbe7b0','#a9813a']);g.fillStyle='#8a662b66';for(const x of[20,24,28,31.5])g.fillRect(x,-y,1.2,y*2);
  b(34,74,[kar(c.fill,'#ffffff',.45),c.fill,c.fill,c.koyu]);g.fillStyle='#ffffff55';g.fillRect(34,-3.2,74,2)},
 ikiRenk(g,c){g.beginPath();g.moveTo(-7,10);g.lineTo(-1,-13);g.lineTo(56,-13);g.lineTo(50,13);g.lineTo(-4,13);g.closePath();g.fillStyle='#f58ea8';g.fill();golgesiz(g);
  g.save();g.clip();g.fillStyle=c.fill;g.beginPath();g.moveTo(31,-14);g.lineTo(60,-14);g.lineTo(60,14);g.lineTo(25,14);g.fill();g.fillStyle='#ffffff59';g.fillRect(-10,-13,70,6);g.fillStyle='#00000014';g.fillRect(-10,7,70,7);g.restore()},
 yok(){}};
const golgesiz=g=>{g.shadowColor='transparent'};
function silgiKoy(g,tip,[x,y],c,egik=0,saydam=1){if(tip==='yok')return;g.save();g.globalAlpha=saydam;g.translate(x,y);g.rotate((tip==='kalem'?-.86:-.52)+egik);g.shadowColor='#3a201a45';g.shadowBlur=9*D;g.shadowOffsetX=2*D;g.shadowOffsetY=5*D;SILGI[tip](g,c);g.restore()}

/* Kırıntılar: ne kadar sık ve neye benzer */
const KIRINTI={
 pul:{sik:15,yap:c=>({r:arasi(1.9,3.4),c:[c.fill,c.fill,c.soft,'#f4a3b8',c.koyu][R()*5|0]}),ciz(g,p){g.scale(1,Math.abs(Math.cos(p.a*1.3))*.65+.35);g.fillStyle=p.c;g.beginPath();g.arc(0,0,p.r,0,PI2);g.fill()}},
 kivrik:{sik:11,yap:c=>({r:arasi(2.6,5),c:R()<.65?c.fill:'#ef9db2'}),ciz(g,p){g.strokeStyle=p.c;g.lineWidth=2.5;g.beginPath();g.arc(0,0,p.r,0,1.7);g.stroke()}},
 toz:{sik:2.2,yap:c=>({r:arasi(.5,1.25),c:R()<.7?c.fill:c.koyu,g:300,omur:.6}),ciz(g,p){g.fillStyle=p.c;g.fillRect(-p.r,-p.r,p.r*2,p.r*2)}},
 yok:{sik:1e9,yap:()=>({}),ciz(){}}};

/* Silinen kutu. S: altı kararın seçimi. */
const CUMLE={
 orta:{en:['Drugs that tone down or ','erase',' memory might prevent anxiety in skiers and other athletes who have had frightening falls or crashes while practicing their sport.'],an:'(belleği) silen',tr:TR},
 kisa:{en:['Cooking time for vegetables should be kept to a minimum to ','preserve',' nutrients and retain flavor.'],an:'korumak',tr:'Besinleri <b>korumak</b> ve lezzeti muhafaza etmek için sebzelerin pişirme süresi en aza indirilmelidir.'},
 uzun:{en:["Attachment is an emotional bond, usually between child and parent, characterised by the child's tendency to seek and ",'maintain',' proximity to the parent, especially under stressful conditions.'],an:'koruma',tr:'Bağlanma, genellikle çocuk ile ebeveyn arasında kurulan duygusal bir bağdır ve çocuğun, özellikle stresli koşullarda ebeveyninin yakınlığını arama ve bu yakınlığı <b>koruma</b> eğilimiyle karakterize edilir.'}};

function boyaliKutu(kutu,S,renk,cumle,{acik=false,canli=false}={}){
 kutu.className='kutu fos-'+S.kelime;
 kutu.innerHTML='<p>'+cumle.tr.replace(/(<b>)?([^\s<]+)(<\/b>)?([.,;]?)/g,(_,a='',s,c='',n)=>`<span class="s">${a}${s}${c}${n}</span>`)+'</p>';
 const p=kutu.firstChild,o=kutu.getBoundingClientRect(),k={kutu,renk,w:kutu.clientWidth,h:kutu.clientHeight,tuvaller:[],par:[],satirlar:[],tohum:cumle.tr.length*7};
 const OL=o.width/kutu.clientWidth,yer=el=>{const r=el.getBoundingClientRect();return{x:(r.left-o.left)/OL,y:(r.top-o.top)/OL,w:r.width/OL,h:r.height/OL}};
 k.kelimeler=[...p.querySelectorAll('.s')].map(yer);
 for(const s of k.kelimeler){let l=k.satirlar.at(-1);if(!l||Math.abs(l.y-s.y-s.h/2)>9)k.satirlar.push(l={y:s.y+s.h/2,x0:s.x,x1:0});l.x1=s.x+s.w}
 const yasiyor=()=>kutu.contains(p),anahtar=()=>kutu.classList.contains('bitti');

 /* 5. karar: kâğıtta kalan */
 if(S.kalan==='iz')izCiz(tuval(k,16,true),k,S.boya);
 if(S.kalan==='cerceve'||S.kalan==='cizgi'){const g=tuval(k,16,true);g.canvas.classList.add('sonra');if(S.kalan==='cerceve')boyaCizgi(g,k,cerceve(k),3.6);else{const n=[],a=k.satirlar[0].y-13,b=k.satirlar.at(-1).y+13;for(let y=a;y<=b;y+=7)n.push([-3+arasi(-.7,.7),y]);boyaCizgi(g,k,n,6)}}
 /* 6. karar: karşılığın kuru boyası */
 const b=yer(p.querySelector('b')||p),kb=S.kelime==='boyali'?tuval(k,16,true):null,kn=[];for(let x=b.x-1,j=0;x<b.x+b.w-3;x+=3.6,j++)kn.push([x+(j%2?4:0),b.y+b.h/2+(j%2?-1:1)*arasi(8,10.5)]);
 const kelimeBoya=()=>{if(!kb)return;let i=1,t0;const c=z=>{if(!yasiyor())return;t0??=z;const n=AZ?kn.length:Math.min(kn.length,2+Math.floor((z-t0)/420*kn.length));if(n>i){const d=kn.slice(Math.max(0,i-1),n);cizgi(kb,[d],kar(renk.fill,KAGIT,.35),6);cizgi(kb,[d],dokusu(kb,renk.fill,.34),4.5,.5);i=n}if(i<kn.length)requestAnimationFrame(c)};requestAnimationFrame(c)};
 const acildi=()=>{kutu.classList.add('acildi');setTimeout(kelimeBoya,250)};
 kutu.onpointerdown=kutu.onpointermove=kutu.onpointerup=kutu.onpointercancel=kutu.onkeydown=null;
 if(acik){kutu.classList.add('bitti');acildi();return{tamamla(){}}}

 const g=tuval(k,14),u=tuval(k,170);boyaCiz(g,k,S.boya);
 const K=KIRINTI[S.kirinti],s0=k.satirlar[0];
 let silgi=[s0.x0+52,s0.y+4],hedef=null,egik=0,saydam=1,cekil=false,artik=0,salla=canli&&!AZ?1.1:0,calisiyor=false,onceki,dokulen=[];
 const kare=z=>{if(!yasiyor())return;const dt=Math.min(.04,(z-(onceki??z))/1000);onceki=z;u.temiz();let v=false;
  dokulen=dokulen.filter(d=>{if((d.bek-=dt)>0)return true;oy(g,()=>{g.beginPath();g.arc(d.x,d.y,6.4,0,PI2);g.fill()});if(d.p)k.par.push({vx:arasi(-30,30),vy:arasi(-70,-10),a:R()*PI2,va:arasi(-7,7),t:0,omur:.8,g:820,...KIRINTI.pul.yap(renk),r:arasi(2.2,4),pul:1,x:d.x,y:d.y});return false});if(dokulen.length)v=true;
  if(yagdir(k,u,dt,(g,p)=>(p.pul?KIRINTI.pul:K).ciz(g,p)))v=true;
  let[x,y]=silgi;if(hedef){const e=Math.min(1,dt*32),dx=hedef[0]-x;silgi=[x+dx*e,y+(hedef[1]-y)*e];egik+=(sinir(dx*.02,-.16,.16)-egik)*Math.min(1,dt*14);v=true}
  if(salla>0&&!hedef){salla-=dt;const t=1.1-salla;x+=Math.sin(t*17)*7*Math.sin(Math.min(1,t/1.1)*Math.PI);v=true}
  if(cekil){saydam-=dt*3.2;silgi=[silgi[0]+dt*150,silgi[1]-dt*70];v=v||saydam>0}
  if(saydam>0)silgiKoy(u,S.silgi,[hedef||cekil?silgi[0]:x,silgi[1]],renk,egik,sinir(saydam,0,1));
  if(v)requestAnimationFrame(kare);else{calisiyor=false;onceki=undefined}};
 const uyan=()=>{if(!calisiyor){calisiyor=true;requestAnimationFrame(kare)}};
 const dolu=new Set,H=12;let uz=0,son=null,id=null,yol=0;
 const surt=(a,b,ses=true)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);sil(g,a,b,42);if(!ses)return;hedef=b;salla=0;Ses.surt({f:1500,g:.2},d);artik+=d;while(artik>K.sik){artik-=K.sik*arasi(.6,1.4);sac(k,{x:b[0]+arasi(-13,13),y:b[1]+arasi(4,15),vy:arasi(-50,10),...K.yap(renk)})}uyan();
  boyunca(a,b,6,(x,y)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const X=Math.floor(x/H)+i,Y=Math.floor(y/H)+j;if(X>=0&&Y>=0&&X<k.w/H&&Y<k.h/H)dolu.add(X+','+Y)}})};
 const kapan=()=>{hedef=null;cekil=true;g.canvas.style.transition='opacity .45s';g.canvas.style.opacity=0;uyan();acildi()};
 /* 4. karar: yeterince silinince kalan boya nasıl gider */
 const tamamla=()=>{if(anahtar())return;id=null;kutu.classList.add('bitti');for(const a of['role','tabindex','aria-label'])kutu.removeAttribute(a);p.removeAttribute('aria-hidden');salla=0;
  if(AZ||S.bitis==='solma')return kapan();
  if(S.bitis==='dokulme'){hedef=null;cekil=true;const W=k.w+28,Y=k.h+28,d=g.getImageData(0,0,W*D,Y*D).data;for(let y=3;y<Y;y+=7)for(let x=3+(y%2)*3;x<W;x+=7){const q=((Math.round(y*D)*Math.round(W*D)+Math.round(x*D))*4)+3;if(d[q]>50)dokulen.push({x:x-14,y:y-14,bek:(x/W)*.42+(1-y/Y)*.12+R()*.16,p:R()<.72})}
   uyan();return setTimeout(()=>yasiyor()&&kapan(),820)}
  const n=k.satirlar.length,sure=230*n,nokta=t=>{const s=Math.min(n-1e-6,t*n),i=Math.floor(s),f=s-i,e=f*f*(3-2*f),y=k.satirlar[i].y,y2=k.satirlar[i+1]?.y??y;return[i%2?k.w+4-(k.w+8)*e:-4+(k.w+8)*e,f>.88?y+(y2-y)*(f-.88)/.12:y]};
  let t0,q=0,a=nokta(0);const adim=z=>{if(!yasiyor())return;t0??=z;const t=Math.min(1,(z-t0)/sure);while(q<t){q=Math.min(t,q+.006);const b=nokta(q);surt(a,b);a=b}t<1?requestAnimationFrame(adim):kapan()};requestAnimationFrame(adim)};
 /* biri silmeye başlamış da silgiyi bırakmış gibi: davet budur */
 surt([s0.x0+2,s0.y],[s0.x0+42,s0.y+1],false);uyan();
 const P=e=>{const r=kutu.getBoundingClientRect();return[(e.clientX-r.left)/OL,(e.clientY-r.top)/OL]};
 p.setAttribute('aria-hidden','true');kutu.setAttribute('role','button');kutu.tabIndex=0;kutu.setAttribute('aria-label','Türkçesini aç');
 kutu.onpointerdown=e=>{if(anahtar()||id!=null||e.button)return;Ses.kur();id=e.pointerId;try{kutu.setPointerCapture(id)}catch{}son=P(e);yol=0};
 kutu.onpointermove=e=>{if(e.pointerId!==id)return;for(const v of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const b=P(v),d=Math.hypot(b[0]-son[0],b[1]-son[1]);yol+=d;if(yol<8)continue;uz+=d;surt(son,b);son=b}if(dolu.size/(Math.ceil(k.w/H)*Math.ceil(k.h/H))>.4&&uz>k.w*2)tamamla()};
 kutu.onpointerup=e=>{if(e.pointerId!==id)return;id=null;hedef=null;egik=0;if(yol<8)tamamla()};
 kutu.onpointercancel=()=>{id=null;hedef=null};
 kutu.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();Ses.kur();tamamla()}};
 return{surt,tamamla};
}

return{boyaliKutu,TUR,Ses}})();
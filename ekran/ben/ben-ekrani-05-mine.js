// Mineli rozet: ayın çizimi, gün sayısı kadar eşit bölmeye ayrılır (her bölme bir gün, aşağıdan yukarı).
const mineBellek={};
function bolmeler(a,N){
  const anahtar=a+"-"+N;if(mineBellek[anahtar])return mineBellek[anahtar];
  const x=document.createElement("canvas").getContext("2d"),yol=new Path2D(CIZ[a].d),ic=[],r=rastgele(a*31+N);
  for(let i=.4;i<64;i+=.8)for(let j=.4;j<64;j+=.8)if(x.isPointInPath(yol,i,j))ic.push([i,j]);
  let M=[];for(let i=0;i<N;i++)M.push([...ic[Math.floor((i+r()*.9)/N*ic.length)]]);
  for(let t=0;t<45;t++){const T=M.map(()=>[0,0,0]);for(const p of ic){let b=0,u=1e9;for(let i=0;i<N;i++){const d=(p[0]-M[i][0])**2+(p[1]-M[i][1])**2;if(d<u){u=d;b=i}}T[b][0]+=p[0];T[b][1]+=p[1];T[b][2]++}M=T.map((q,i)=>q[2]?[q[0]/q[2],q[1]/q[2]]:ic[Math.floor(r()*ic.length)])}
  M.sort((p,q)=>q[1]-p[1]);const sira=[];for(let i=0;i<N;){let j=i;while(j<N&&M[i][1]-M[j][1]<6)j++;const s=M.slice(i,j).sort((p,q)=>p[0]-q[0]);sira.push(...s);i=j}
  // Her noktanın bölgesi: kutu, öteki noktaların orta çizgileriyle kesilir.
  return mineBellek[anahtar]=sira.map((s,i)=>{let P=[[-4,-4],[68,-4],[68,68],[-4,68]];sira.forEach((o,j)=>{if(i===j)return;const mx=(s[0]+o[0])/2,my=(s[1]+o[1])/2,nx=o[0]-s[0],ny=o[1]-s[1],f=p=>(p[0]-mx)*nx+(p[1]-my)*ny,Q=[];
    P.forEach((p,k)=>{const q=P[(k+1)%P.length],a=f(p),b=f(q);if(a<=0)Q.push(p);if(a*b<0){const t=a/(a-b);Q.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});P=Q});
    return{x:s[0],y:s[1],d:"M"+P.map(p=>p[0].toFixed(2)+" "+p[1].toFixed(2)).join("L")+"z"}});
}
const karis=(a,b,t)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,"0")).join("");
function mine(m,b){
  const c=CIZ[m.a],B=bolmeler(m.a,m.G.length),id="m"+Math.random().toString(36).slice(2,8),ton=[0,.12,.42,.72,1].map(t=>karis(c.r2,c.r,t));
  return`<svg class="mine" width="${b}" height="${b}" viewBox="-3 -3 70 70" style="${ton.map((t,i)=>`--t${i}:${t}`).join(";")};--acik:${karis("#F6EDDF",c.r2,.32)}"><defs><clipPath id="${id}"><path d="${c.d}"/></clipPath></defs>
<path d="${c.d}" fill="#EFE3D0" stroke="url(#galtin)" stroke-width="4.6" stroke-linejoin="round"/><g clip-path="url(#${id})">${m.G.map((g,j)=>`<path class="bolme gun ${sinif(g)}" d="${B[j].d}" data-d="${g.d}" style="--s:${j}"${oku(g.oku)}/>`).join("")}
<g class="tel-altin">${B.map(q=>`<path d="${q.d}"/>`).join("")}</g><path class="cam" d="M-4-4h72v26Q34 40-4 24z"/></g><path d="${c.d}" fill="none" stroke="#7d5418" stroke-width=".5" opacity=".5"/></svg>`}

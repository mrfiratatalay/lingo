// Örnek kullanıcı 1 Ekim 2026'da başladı, bugün 30 Aralık 2026. Sınavlar ExamCalendar.swift'ten.
const AY=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
const gunNo=(y,a,g)=>Date.UTC(y,a,g)/864e5,BAS=gunNo(2026,9,1),ILK=gunNo(2026,8,28);
const SINAVLAR=[["e-YDS 2027/1",gunNo(2027,0,16)],["e-YDS 2027/2",gunNo(2027,1,6)],["YDS 2027/1",gunNo(2027,2,28)],["e-YDS 2027/4",gunNo(2027,3,24)],["YDS 2027/2",gunNo(2027,10,21)]];
const S={zaman:"bugun",uye:false,isim:"Ayşe Yılmaz",foto:null,sinav:2,hiz:"10",ses:"Kadın",sesler:true};
const tarih=n=>{const d=new Date(n*864e5);return{g:d.getUTCDate(),a:d.getUTCMonth(),y:d.getUTCFullYear()}};
const yaz=n=>{const t=tarih(n);return t.g+" "+AY[t.a]};
const rastgele=t=>()=>{t=(t*1664525+1013904223)>>>0;return t/4294967296};
let V;
function kur(){
  const [sinavAd,sinav]=SINAVLAR[S.sinav],bugun={ilk:BAS,bugun:gunNo(2026,11,30),son:sinav-1}[S.zaman]??S.zaman,W=Math.ceil((sinav-ILK+1)/7),r=rastgele(41),H=[];
  for(let i=0;i<W*7;i++){
    const n=ILK+i,a=r(),b=r(),yakin=n>gunNo(2026,11,17)&&n<gunNo(2027,0,1)||n===BAS||n>sinav-20;
    const k=n>=BAS&&n<=bugun&&n<sinav&&!(S.bekle&&(S.bekle==="hep"||S.zaman==="bugun")&&n===bugun)&&(a<.8||yakin)?[5,10,10,15,20][Math.floor(b*5)]:0;
    const hal=n<BAS||n>sinav?"yok":n===sinav?"sinav":n===bugun?"bugun":n<bugun?"gecti":"gelecek";
    const oku=hal==="yok"?"":hal==="sinav"?`${yaz(n)}: sınav günün`:hal==="gelecek"?`${yaz(n)}: sınava ${sinav-n} gün kala`:`${yaz(n)}: ${k?k+" kelime çalıştın":"dinlendin"}`;
    H.push({n,k,hedef:n<sinav?[5,10,10,15,20][Math.floor(b*5)]:0,d:Math.ceil(k/5),hal,oku,...tarih(n)});
  }
  const yol=H.filter(g=>g.hal!=="yok"),gun=yol.filter(g=>g.k).length;
  const hepsi=[...new Set(yol.map(g=>g.y*12+g.a))].map(q=>{const g=yol.filter(x=>x.y*12+x.a===q),is=g.filter(x=>x.k);
    return{a:q%12,ad:AY[q%12],G:g,gun:is.length,kelime:is.reduce((t,x)=>t+x.k,0),oran:g.filter(x=>x.n<=bugun).length/g.length,basladi:g[0].n<=bugun,bitti:g[g.length-1].n<=bugun||(S.zaman==="son"&&g[0].n<=bugun)}});
  // Sınav uzaksa kart bugünün çevresindeki altı ayı, kareler yarım yılı gösterir.
  const c=hepsi.reduce((t,m,i)=>m.basladi?i:t,0),b=Math.max(0,Math.min(c-3,hepsi.length-6));
  const hf=Math.floor((bugun-ILK)/7),w=Math.min(26,W),hb=Math.max(0,Math.min(hf-13,W-26));
  V={tum:H,W,sinavAd,sinav,yol,gun,bugun,w,G:H.slice(hb*7,(hb+w)*7),aylar:hepsi.slice(b,b+6),kazanilan:hepsi.filter(m=>m.bitti).length,kalan:sinav-bugun,ilerleme:(bugun-BAS)/(sinav-BAS),kelime:Math.max(6,Math.round(yol.reduce((t,x)=>t+x.k,0)*.62)),
    haftalar:Array.from({length:W},(_,i)=>H.slice(i*7,i*7+7).reduce((t,x)=>t+x.k,0)),buHafta:H.slice(hf*7,hf*7+7)};
  V.ozet=`${V.gun} gün çalıştın, ${V.kelime.toLocaleString("tr")} kelime öğrendin`;
}
kur();

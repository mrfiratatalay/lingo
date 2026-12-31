// Dokuz yol: her konuya üç. Bir yol ön yüzü, arkayı ve kartın altını kendi çizer.
const hap=(k,v,P)=>`<span class="hap">${v.map(x=>`<button data-e="koy:${k}:${x}" aria-pressed="${P[k]==x}">${x}</button>`).join("")}</span>`;
const buyuk=(k,v,P)=>`<div class="buyuk">${v.map(x=>`<button data-e="koy:${k}:${x}" aria-pressed="${P[k]==x}">${x}</button>`).join("")}</div>`;
const DIP=`<div class="dip"><button>Geri yükle</button><button>Gizlilik</button><button>Şartlar</button><button class="sil">Baştan başla</button></div>`;
const bugunkuArka=P=>`<div class="bugunku"><button class="satir"><span><b>ydslingo Pro</b><small>Yıllıkta ilk 7 gün ücretsiz</small></span><i class="dene">Dene</i></button>
<div class="satir">Günlük yeni kelime${hap("hiz",[5,10,15,20],P)}</div><div class="satir">Okuyan ses${hap("ses",["Kadın","Erkek"],P)}</div>
<div class="satir">Sesler<button class="anah" data-e="sesler" aria-label="Sesler" aria-pressed="${P.sesler}"></button></div>
<button class="satir" data-e="duzenle">Sınavın, adın, fotoğrafın<span class="ok">›</span></button><div style="border-top:1px solid #2a1a1f1c;padding-top:4px">${DIP}</div></div>`;
// Kartın üstünde düzenleme (1. konu, birinci yol; 2. konuda da buraya gidilir)
const onDuzen=P=>`<div class="kf">${resim(P)}</div><label class="fotob">${KAMERA}${fotoGir}</label><div class="bilgiler">${adGir(P,266,40)}${sayilar(P,true)}</div>${sira(P)}`;
const altSinav=P=>`<h3 class="sinav-bas">Hangi sınava giriyorsun?</h3>${sinavlar(P)}`;
const ustundeOn=P=>P.duzen?onDuzen(P):onYuz(P),ustundeAlt=P=>P.duzen&&P.sinavAcik?altSinav(P):altHal(P);
const kimlik=P=>`<div class="kimlik"><label class="vesika">${resim(P)}${fotoGir}</label><label>Adın soyadın${adGir(P,170,P.yol==="yenikart"?29:25)}</label></div><h3 class="sinav-bas">Sınavın</h3>${sinavlar(P)}`;

const HOPARLOR=a=>`<svg viewBox="0 0 48 48" fill="none" stroke="#7d5418" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18h8l11-9v30l-11-9H7z" fill="#E8B04B"/>${a?`<path d="M33 18q5 6 0 12M39 12q10 12 0 24"/>`:`<path d="M34 19l9 10M43 19l-9 10"/>`}</svg>`;
const YUZCUK=k=>`<svg viewBox="0 0 48 48" aria-hidden="true">${k?`<path d="M8 42C5 20 10 6 24 6s19 14 16 36z" fill="#7A1F3D"/>`:""}<path d="M9 48c1-10 8-13 15-13s14 3 15 13z" fill="${k?"#C9607D":"#2F6B57"}"/><ellipse cx="24" cy="23" rx="10.500" ry="12.500" fill="#FBD9CF"/>${k?`<path d="M12 24C12 11 22 9 28 10c6 1 9 7 8 14-4-3-7-6-8-10-3 5-9 9-16 10z" fill="#571430"/>`:`<path d="M12.500 20C11 8 22 5 28 7c7 0 9 7 7.500 13-3-5-6-6-9-6-6 1-11 1-14 6z" fill="#4A2A1C"/>`}<path d="M18 23q2 2 4 0M26 23q2 2 4 0M20 29q4 3.500 8 0" fill="none" stroke="#5A1530" stroke-width="1.700" stroke-linecap="round"/></svg>`;
const sadeArka=P=>{const s=(k,ad,deger,ic)=>`<div class="kat ${P.acik===k?"acik":""}"><button class="bs" data-e="ac:${k}">${ad}<b>${deger}</b></button><div class="ac"><div>${ic}</div></div></div>`;
return`<div class="sade">${s("hiz","Günlük yeni kelime",P.hiz,buyuk("hiz",[5,10,15,20],P))}${s("ses","Okuyan ses",P.ses,buyuk("ses",["Kadın","Erkek"],P))}<div class="kat"><button class="bs" data-e="sesler">Sesler<b>${P.sesler?"Açık":"Kapalı"}</b></button></div></div><div class="secenek"><button class="serit">ydslingo Pro<small>7 gün ücretsiz dene</small></button></div><div class="dipte">${DIP}</div>`};
const karoArka=P=>`<div class="karo"><button class="pr"><b>ydslingo Pro</b>7 gün ücretsiz dene</button>
<div class="k-gun">Günlük yeni kelime<strong>${P.hiz}</strong><button class="eks" data-e="adim:-5" aria-label="Azalt">−</button><button class="eks" data-e="adim:5" aria-label="Artır">+</button></div>
<button class="k-ses" data-e="koy:ses:${P.ses==="Kadın"?"Erkek":"Kadın"}">Okuyan ses<strong>${P.ses}</strong>${YUZCUK(P.ses==="Kadın")}</button>
<button class="k-duy ${P.sesler?"":"kapali"}" data-e="sesler">Sesler<strong>${P.sesler?"Açık":"Kapalı"}</strong>${HOPARLOR(P.sesler)}</button>
<button class="k-kart" data-e="duzenle">Adın, fotoğrafın,<br>sınavın<div class="kc">${resim(P)}</div></button></div><div class="dipte">${DIP}</div>`;
const cumleArka=P=>{const s=(k,x)=>`<button class="s" data-e="${k}"${k.startsWith("ac:")?` aria-pressed="${P.acik===k.slice(3)}"`:""}>${x}</button>`;
return`<div class="cumle"><p>Ben ${s("duzenle",temiz(P.ad.split(" ")[0]||"?"))}.</p><p>${s("duzenleSinav",sinavli(P))} hazırlanıyorum.</p><p>Her gün ${s("ac:hiz",P.hiz+" yeni kelime")} öğreniyorum.</p><p>Kelimeleri bana ${s("ac:ses",P.ses==="Kadın"?"bir kadın":"bir erkek")} okuyor.</p><p>Sesler ${s("sesler",P.sesler?"açık":"kapalı")}.</p></div>
<div class="secenek">${P.acik==="hiz"?buyuk("hiz",[5,10,15,20],P):P.acik==="ses"?buyuk("ses",["Kadın","Erkek"],P):`<button class="serit">ydslingo Pro<small>7 gün ücretsiz dene</small></button>`}</div><div class="dipte">${DIP}</div>`};

const hediyeOn=P=>onYuz(P)+`<div class="hediye ${P.an?"":"yeni"}">${FILIZ}4 Ocak</div>`;
const buyuyenOn=P=>{const A=aylar(P.an).filter(m=>m.bitti);if(A.length)return onYuz(P).replace(/<div class="sira">[\s\S]*$/,`<div class="sira" style="justify-content:flex-start;gap:9px">${A.map(m=>`<span>${mine(m,46)}</span>`).join("")}</div>`);
return`<div class="buyuyen"><div class="kf">${resim(P)}</div><div class="bilgiler"><h3 class="ad" style="font-size:${adBoy(P,266,52)}px">${temiz(P.ad)}</h3>${sayilar(P)}</div></div>`};
const buyuyenAlt=P=>{if(P.an===2)return altHal(P);const m=simdikiAy(P),c=CIZ[m.a],b=ANLAR[P.an],pzt=b-((new Date(b*864e5).getUTCDay()+6)%7);
return`<div class="buyuyen-alt">${mine(m,104)}<b>${P.an?"İkinci haftan":"İlk haftan"}</b><div class="hafta">${["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"].map((x,i)=>{const n=pzt+i,k=calisilan(n,P.an);return`<span><u class="${k?"dolu":""} ${n===b?"bugun":""}" style="${k?`background:${c.r}`:""}">${tarih(n).g}</u>${x}</span>`}).join("")}</div></div>`};

const ORNEK={ad:"Ayşe Yılmaz",portreli:true,sinav:4,an:2,hiz:10,ses:"Kadın",sesler:true},YENI={...ORNEK,ad:"Musa",portreli:false,an:0};
const KONU={
1:{soru:"Adını, fotoğrafını, sınavını nerede değiştirsin? Üçünde de pencere açılmaz. Kartın arkasındaki son satıra dokun ya da düğmeyle izle.",yollar:[
 {yol:"ustunde",ad:"Kartın üstünde",oneri:1,ne:"Kart önüne döner, değişebilen yerlerin altı altın çizgi olur. Neyi değiştireceksen ona dokunursun. Sınavlar kartın altında, takvimin yerinde açılır.",on:ustundeOn,arka:bugunkuArka,alt:ustundeAlt,P:{...ORNEK,arka:true}},
 {yol:"arkada",ad:"Kartın arkasında",ne:"Kart dönmez, arkasında ikinci sayfa kayarak gelir. En kısa yol, ama sonucu görmek için kartı çevirmen gerekir.",on:onYuz,arka:P=>`<div class="birinci">${bugunkuArka(P)}</div><div class="ikinci"><button class="geri" data-e="bitti">‹ Ayarlar</button>${kimlik(P)}</div>`,alt:altHal,P:{...ORNEK,arka:true}},
 {yol:"yenikart",ad:"Yeni kart basılır",ne:"Eski kartın yukarı çekilir, boş bir kart iner. Kalemle doldurursun, kartın basılıp parlayarak gelir. En havalısı, ama küçük bir düzeltme için uzun.",on:P=>P.form?`<div class="form">${kimlik(P)}<button class="basla" data-e="bitti">Kartımı bas</button></div>`:onYuz(P),arka:bugunkuArka,alt:altHal,P:{...ORNEK,arka:true}}]},
2:{soru:"Kartın arkası nasıl dursun? Üçünde de aynı ayarlar var, hepsine dokunabilirsin.",yollar:[
 {yol:"sade",ad:"Sade",ne:"Yalnız ayarın adı ve şu anki hâli yazar. Seçenekler dokununca açılır. En sakini, ama hâlâ bir ayar listesi. Ad ve sınav ön yüzden değişir.",on:ustundeOn,arka:sadeArka,alt:ustundeAlt,P:{...ORNEK,arka:true}},
 {yol:"karo",ad:"Renkli kutular",ne:"Her ayar kendi renginde büyük bir kutu. Dokunması en kolayı, en neşelisi. Kartın ön yüzünden biraz daha kalabalık.",on:ustundeOn,arka:karoArka,alt:ustundeAlt,P:{...ORNEK,arka:true}},
 {yol:"cumle",ad:"Kendi cümlen",oneri:1,ne:"Ayarlar liste değil, seni anlatan birkaç cümle. Altı çizili söze dokununca değişir. Ada ya da sınava dokununca kart önüne döner.",on:ustundeOn,arka:cumleArka,alt:ustundeAlt,P:{...ORNEK,arka:true}}]},
3:{soru:"Uygulamayı yeni indiren ne görsün? Aynı kişinin üç zamanına bak. Rozete dokununca takvim açılır.",yollar:[
 {yol:"uyku",ad:"Arkadaşlar uyuyor",oneri:1,ne:"Gri gölge yok. Bütün arkadaşlar ilk günden kartta, kendi renginin açığında uyuyor. Ayı gelen uyanır, ayı biten parlak rozet olur.",on:onYuz,arka:bugunkuArka,alt:altHal,P:{...YENI}},
 {yol:"hediye",ad:"İlk gün rozeti",ne:"İndirdiği gün bir filiz rozeti hediye gelir, üstünde başladığı tarih. Gelecek aylar altın çivi olarak bekler. Hangi hayvanın geleceği sürpriz kalır.",on:hediyeOn,arka:bugunkuArka,alt:altHal,P:{...YENI}},
 {yol:"buyuyen",ad:"Kart seninle büyür",ne:"Boş yer hiç gösterilmez. İlk ay kart yalnız sensin, altında yalnız bu hafta durur. Rozetler kazandıkça karta gelir.",on:buyuyenOn,arka:bugunkuArka,alt:buyuyenAlt,P:{...YENI}}]}};

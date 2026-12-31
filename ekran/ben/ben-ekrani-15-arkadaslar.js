// Her ayın çalışma arkadaşı. d: günlere bölünen gövde; e: arkasındaki parçalar; y: yüzü; bas: kepin yeri [x, y, ölçek, eğim].
const goz=(x,y,r=3.2)=>`<circle cx="${x}" cy="${y}" r="${r*1.45}" fill="#FFFDF7"/><circle cx="${x}" cy="${y}" r="${r}" fill="#2A1A1F"/><circle cx="${x+r*.35}" cy="${y-r*.4}" r="${r*.36}" fill="#fff"/>`;
const cizgi=(d,w=1.8,c="#2A1A1F")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dolu=(d,c)=>`<path d="${d}" fill="${c}"/>`,yanak=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="2" fill="#F0808A" opacity=".75"/>`;
const ek=(d,c)=>`<path d="${d}" fill="${c}" stroke="url(#galtin)" stroke-width="4" stroke-linejoin="round"/><path d="${d}" fill="${c}"/>`;
const diken=()=>{let d="M9 54";for(let i=0;i<=16;i++){const a=Math.PI*(1+i/16),r=i%2?29:22;d+=`L${(36+r*Math.cos(a)).toFixed(1)} ${(47+r*1.25*Math.sin(a)).toFixed(1)}`}return d+"L62 54Q36 60 9 54z"};
const ARKADAS={
0:{ad:"Penguen",neden:"En soğuk ayda bile yerini bırakmaz.",r:"#1D4672",r2:"#93BCE0",d:"M32 3c13 0 20 10 20 23 3 4 7 10 7 16-3 1-5 0-7-2-1 10-7 19-20 19S13 50 12 40c-2 2-4 3-7 2 0-6 4-12 7-16C12 13 19 3 32 3z",e:ek("M15 60q8-9 15 0zM34 60q8-9 15 0z","#EFA03A"),
 y:goz(24,19)+goz(40,19)+dolu("M27 24h10l-5 6z","#EFA03A")+yanak(19,26)+yanak(45,26)+dolu("M13 31q19 9 38 0l.6 5q-19 9-39 0zM41 37l7-2 2 12-7 1z","#C9364C"),bas:[32,8,.85,0]},
1:{ad:"Baykuş",neden:"Uzun şubat gecelerinde seninle uyanık.",r:"#54408C",r2:"#B9A9E4",d:"M10 4c5 5 11 7 22 7s17-2 22-7c3 7 4 14 4 23 0 21-10 33-26 33S6 48 6 27C6 18 7 11 10 4z",e:"",
 y:`<circle cx="21" cy="25" r="10" fill="#FFF6E2"/><circle cx="43" cy="25" r="10" fill="#FFF6E2"/>`+goz(22,25,5.4)+goz(42,25,5.4)+dolu("M28 31h8l-4 8z","#EFA03A")+cizgi("M22 44l3 3 3-3M36 44l3 3 3-3M29 50l3 3 3-3",1.6,"#FFE9B8"),bas:[32,5,.95,0]},
2:{ad:"Kedi",neden:"Mart kedisi. Kitabının üstüne ilk o oturur.",r:"#4E5573",r2:"#C2C7DE",d:"M13 3l11 8c5-2 11-2 16 0l11-8c2 7 3 14 2 20-1 5-4 8-7 10 4 5 6 11 7 17 5 0 6-5 3-9 4-2 8 2 7 8-1 7-6 11-13 11H17c-4 0-7-3-6-8 1-8 3-14 7-19-3-2-6-5-7-10-1-6 0-13 2-20z",e:"",
 y:goz(23,21)+goz(41,21)+dolu("M29.500 26h5l-2.500 3z","#E77A8C")+cizgi("M32 29q-1 4-5 3M32 29q1 4 5 3M17 27l-9-1M17 30l-8 3M47 27l9-1M47 30l8 3",1.4),bas:[32,10,.95,0]},
3:{ad:"Tavşan",neden:"Bahar geldi, kelimeler hoplaya zıplaya.",r:"#C4557D",r2:"#F9C6D6",d:"M21 30C13 18 13 3 20 2c7 0 9 11 9 22h6c0-11 2-22 9-22 7 1 7 16-1 28 7 3 10 8 10 14 0 11-8 17-21 17s-21-6-21-17c0-6 3-11 10-14z",e:"",
 y:goz(23,41,3.6)+goz(41,41,3.6)+dolu("M29 46h6l-3 3.500z","#8E2F52")+cizgi("M32 49q-1 4-5 3M32 49q1 4 5 3",1.5)+yanak(17,49)+yanak(47,49),bas:[32,26,.9,0]},
4:{ad:"Arı",neden:"Çiçekten çiçeğe, kelimeden kelimeye.",r:"#D48A10",r2:"#FFE394",d:"M5 40c0-12 11-18 25-18 15 0 26 7 27 17l5 2-5 3c-2 10-13 15-27 15C16 59 5 52 5 40z",e:ek("M30 25C18 22 14 7 22 4c8-2 13 9 12 20zM36 25c-1-11 7-21 15-17 7 5 0 16-11 18z","#DCEFF5")+cizgi("M14 25q-1-8-7-9M20 22q0-7-4-11",2),
 y:dolu("M29 22c4 0 5 .2 7 .6 3 12 3 24 0 36-3 .4-5 .4-7 .4 4-12 4-25 0-37zM43 25l6 3c2 8 2 18 0 25l-6 3c3-10 3-21 0-31z","#4A2A1C")+goz(16,37,3.6)+cizgi("M11 46q5 5 10 1",1.8)+yanak(24,44),bas:[17,25,.85,-12]},
5:{ad:"Uğur böceği",neden:"Sınava girenin cebinde biraz şans.",r:"#B51F2E",r2:"#F6958A",d:"M32 15c16 0 27 10 27 24S48 62 32 62 5 53 5 39s11-24 27-24z",e:cizgi("M25 8Q22 1 16 1M39 8q3-7 9-7",2.2)+ek("M16 21C16 10 23 5 32 5s16 5 16 16z","#3B1C24"),
 y:goz(25,13,2.8)+goz(39,13,2.8)+cizgi("M32 20v41",2.2,"#3B1C24")+[[18,32,4.4],[46,32,4.4],[21,48,4],[43,48,4]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="#3B1C24"/>`).join(""),bas:[32,6,.85,0]},
6:{ad:"Balina",neden:"Derine dalar, nefesi uzundur.",r:"#1C69A3",r2:"#95D4F0",d:"M2 38c0-13 11-21 25-21 11 0 18 6 21 15 4-1 5-4 5-8-5-1-8-5-8-10 4-1 8 1 10 4 1-4 4-6 8-6 1 5-1 10-5 12 4 18-6 34-29 34C13 58 2 51 2 38z",e:cizgi("M24 14C24 5 13 3 12 9M24 14C24 5 35 3 36 9",3,"#5FB4DC"),
 y:goz(14,37,3.4)+cizgi("M6 45q8 5 15 0",1.8)+yanak(21,41)+cizgi("M18 54q10-1 16-6M27 56q9-2 14-7",1.5,"#E9F7FC"),bas:[20,18,.9,-8]},
7:{ad:"Kaplumbağa",neden:"Yavaş gider ama her zaman varır.",r:"#1F7A50",r2:"#A6DBA4",d:"M2 47C2 25 12 12 25 12s23 13 23 35c0 3-2 4-4 4H6c-2 0-4-1-4-4z",e:ek("M7 48h11v9q-5 4-11 0zM32 48h11v9q-5 4-11 0zM42 44c1-5 3-7 5-10-1-8 3-13 9-13 5 0 8 4 8 10 0 7-4 9-8 11-2 6-6 8-14 8z","#DDC27A"),
 y:goz(56,30,2.8)+cizgi("M56 37q4 1 6-2",1.6)+cizgi("M4 45h42",1.8,"#FFE9B8"),bas:[56,22,.72,8]},
8:{ad:"Papağan",neden:"Duyduğu kelimeyi tekrar ede ede öğrenir.",r:"#4C8F1E",r2:"#D2EA8E",d:"M30 3c11 0 18 8 18 18 0 5 2 9 1 15-1 10-7 15-13 17l-5 9-10-1 2-10C13 46 9 36 11 23 11 11 19 3 30 3z",e:ek("M44 12c10-1 14 6 10 17-3-5-6-6-11-6z","#EFA03A")+cizgi("M3 55h58",4.5,"#8A5A33"),
 y:`<ellipse cx="38" cy="17" rx="8" ry="7.500" fill="#FFF6E2"/>`+goz(39,17,3.4)+cizgi("M15 26c0 12 5 19 14 21 4-7 3-16-3-22M19 34q5 3 9 0M21 40q4 2 8 0",1.8,"#FFF2C4")+cizgi("M27 53v4M34 52v5",2.4,"#5B3A22"),bas:[29,5,.95,-6]},
9:{ad:"Sincap",neden:"Palamut biriktirir gibi kelime biriktirir.",r:"#B8481A",r2:"#F7B27E",d:"M22 61c-9 0-12-5-11-12 1-6 4-9 7-13C10 36 4 32 4 26c0-6 5-10 11-11l2-9 7 8c6 2 8 7 8 12 0 3 0 5 1 7 3-2 3-5 1-9C31 13 37 3 47 3c10 0 15 8 12 17-2 5-4 8-3 14 2 14-6 27-21 27z",e:"",
 y:goz(16,24,3.2)+cizgi("M5 28q3 3 6 1",1.6)+yanak(19,31)+cizgi("M46 12c-6 5-3 11-1 17 3 9 0 18-8 23",1.8,"#FFE3C0")+dolu("M5 43q6-5 12 0-1 8-6 10-5-2-6-10z","#D9A03C")+dolu("M4 44q0-6 7-6t7 6z","#5B3A22"),bas:[17,14,.8,-8]},
10:{ad:"Kirpi",neden:"Yağmurlu kasımda yaprakların arasında çalışır.",r:"#6B3F35",r2:"#D9AF98",d:diken(),e:ek("M24 32C13 33 5 41 1 49c4 7 13 9 26 8z","#F6DFBE")+ek("M20 55h9v5h-9zM42 55h9v5h-9z","#E3BE93"),
 y:goz(14,43,3)+`<circle cx="2.500" cy="48.500" r="3" fill="#2A1A1F"/>`+cizgi("M7 53q4 2 7-1",1.6)+yanak(19,50)+dolu("M36 14q9-9 17-3-2 11-15 9z","#E0852B")+cizgi("M36 19q7-2 13-6",1.3,"#8A4A16"),bas:[20,30,.8,-18]},
11:{ad:"Geyik",neden:"Yılı burnu kızarana kadar çalışarak kapatır.",r:"#8A5226",r2:"#EAC293",d:"M32 18c9 0 13 4 15 9 4-3 9-3 14-1-1 7-6 10-12 10 0 5-1 8-3 11-1 9-6 15-14 15s-13-6-14-15c-2-3-3-6-3-11-6 0-11-3-12-10 5-2 10-2 14 1 2-5 6-9 15-9z",e:cizgi("M26 21C20 17 15 12 15 2M18 12L8 8M38 21c6-4 11-9 11-19M46 12l10-4",6.4,"#C99335")+cizgi("M26 21C20 17 15 12 15 2M18 12L8 8M38 21c6-4 11-9 11-19M46 12l10-4",3.6,"#7A4A24"),
 y:goz(24,36,3.4)+goz(40,36,3.4)+`<ellipse cx="32" cy="48" rx="5.500" ry="4.500" fill="#D22F3F"/><circle cx="30" cy="46.500" r="1.300" fill="#fff"/>`+cizgi("M27 55q5 4 10 0",1.7)+yanak(20,44)+yanak(44,44),bas:[32,19,.85,0]}};
// Bir yılı dolduran arkadaş mezun olur: ikinci yılında kep, üçüncü yılında taç takar.
const kep=`<path d="M-9-2v7q9 5 18 0v-7z" fill="#5A1329"/><path d="M0-12 18-4 0 4-18-4z" fill="#7A1F3D" stroke="#E8B04B" stroke-width="1.400" stroke-linejoin="round"/><path d="M0-4 15-3v7" fill="none" stroke="#E8B04B" stroke-width="1.800" stroke-linecap="round"/><circle cx="15" cy="5" r="2.400" fill="#E8B04B"/>`;
const tac=`<path d="M-12 4-14-9l8 5 6-9 6 9 8-5-2 13z" fill="#F2C14E" stroke="#A8731F" stroke-width="1.200" stroke-linejoin="round"/><circle cy="-1" r="2" fill="#C9364C"/><circle cx="-7" cy="0" r="1.400" fill="#1C69A3"/><circle cx="7" cy="0" r="1.400" fill="#1C69A3"/>`;
const basi=(a,yil)=>{const[x,y,o,e]=CIZ[a].bas;return yil>1?`<g transform="translate(${x} ${y}) rotate(${e}) scale(${o})">${yil>2?tac:kep}</g>`:""};
Object.entries(ARKADAS).forEach(([a,x])=>{CIZ[a]={...x,i:""}});
const mineDuz=mine,rozetDuz=rozet;
mine=(m,b)=>mineDuz(m,b).replace("</defs>",()=>"</defs>"+CIZ[m.a].e).replace(/<\/svg>$/,()=>`<g class="yuzu15">${CIZ[m.a].y}${basi(m.a,m.yil)}</g></svg>`);
// Kazanılmamış arkadaş soluk durur ama boynuzu, kanadı, başı eksik olmaz.
rozet=(m,b)=>{const s=rozetDuz(m,b);return m.basladi?s:s.replace(/(<svg[^>]*>)/,(_,q)=>`${q}<g class="ek15">${CIZ[m.a].e}</g>`)};

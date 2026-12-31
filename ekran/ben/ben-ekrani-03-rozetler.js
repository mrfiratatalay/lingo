// Yılın kalan ayları; Ekim'den Mart'a olanlar 02-cizim.js'te.
const gunes=()=>{let d="";for(let i=0;i<24;i++){const a=i*Math.PI/12,r=i%2?21:29;d+=(i?"L":"M")+(32+r*Math.cos(a)).toFixed(1)+" "+(32+r*Math.sin(a)).toFixed(1)}return d+"z"};
Object.assign(CIZ,{
3:{r:"#C93A5B",r2:"#F39BB0",d:"M32 4c4 7 6 8 9 6 3-2 5-3 8-4 2 15-2 26-14 28v11c5-7 12-9 19-8-2 10-9 15-19 15v8h-6v-8c-10 0-17-5-19-15 7-1 14 1 19 8V34C17 32 13 21 15 6c3 1 5 2 8 4 3 2 5 1 9-6z",i:"M23 10q1 14 9 20M41 10q-1 14-9 20"},
4:{r:"#B3202F",r2:"#EE7A72",d:"M48 5c-9 2-16 9-19 20a13 13 0 1 0 6 2c2-7 5-11 8-14 1 7 2 13 3 18a13 13 0 1 0 6 0c-2-9-3-17-4-26z",i:"M17 37q3-4 7-3M42 41q3-4 7-3"},
5:{r:"#E39A1F",r2:"#FFE08A",d:gunes(),i:"M32 19a13 13 0 1 0 .1 0zM26 33q6 6 12 0"},
6:{r:"#D8405A",r2:"#F68B8B",d:"M4 19h56c0 21-12 36-28 36S4 40 4 19z",i:"M10 26c2 14 11 23 22 23s20-9 22-23M24 28v4M32 34v4M40 28v4"},
7:{r:"#2272A6",r2:"#8CCDEB",d:"M31 4v38h28L49 59H15L5 42h20l-14-3z",i:"M31 4v38M5 42h54M13 50h38"},
8:{r:"#D98A1E",r2:"#FFD778",d:"M46 4l14 14-34 34-20 7 7-20z",i:"M39 11l14 14M13 39l13 13M20 32l19-19"}});
const pinler=()=>`<div class="rozetler">${V.aylar.map(m=>`<span${m.basladi?' class="var"':""}${oku(m.bitti?`${m.ad} rozeti: ${m.gun} gün çalıştın`:m.basladi?`${m.ad} rozetin doluyor`:`${m.ad} rozeti seni bekliyor`)}>${rozet(m)}</span>`).join("")}</div>`;

// Eller: üç duruş, dört çizim biçimi, üç kol. Hepsi elde çizildi; ucu yukarı bakar.
// uc: karta değen nokta (parmağın yastığı).
const DURUS = {
  isaret: {
    en: 330, boy: 860, uc: [122, 44], kolY: 446, kolX: [116, 250],
    dis: 'M97 52C95 8 147 6 148 52C149 84 145 108 149 132C153 156 153 178 156 204C160 174 201 168 207 206C214 184 250 188 253 226C262 210 291 218 291 256C293 312 286 352 268 392C254 424 250 450 250 500V860H116V500C116 462 106 440 90 416C66 380 47 344 35 300C27 264 63 250 76 280C84 304 90 318 98 326C101 290 95 236 95 190C94 164 99 150 99 130C100 104 98 80 97 52Z',
    tirnak: 'M106 42C106 20 139 20 139 42C140 56 139 64 137 70C130 76 115 76 108 70C106 64 105 56 106 42Z',
    kivrim: ['M106 126Q123 119 142 127', 'M104 134Q123 128 144 135', 'M108 141Q124 137 140 142', 'M106 204Q124 197 145 206', 'M108 212Q126 207 142 213'],
    ayrim: ['M156 204C158 226 157 242 151 262', 'M207 206C210 232 209 250 203 270', 'M253 226C255 248 253 264 247 280', 'M98 326C104 340 114 350 128 356', 'M170 192Q182 186 194 193', 'M219 209Q231 203 242 210', 'M263 234Q273 229 282 236', 'M44 284Q53 278 64 283'],
    golge: ['M156 210C160 250 176 290 172 340', 'M207 214C210 260 218 300 212 340', 'M250 236C254 280 256 310 250 340', 'M100 330C120 370 124 420 122 480', 'M284 270C282 340 262 390 246 440'],
    isik: ['M112 84C110 130 112 180 112 300', 'M172 204C174 230 178 250 180 262', 'M224 220C226 240 228 252 228 264', 'M56 290C66 330 90 370 112 400', 'M150 300C152 350 158 400 160 450'],
  },
  bas: {
    en: 330, boy: 860, uc: [150, 62], kolY: 620, kolX: [44, 330],
    dis: 'M103 74C99 4 200 2 199 74C199 106 194 128 195 152C196 176 204 196 204 226C204 286 212 336 246 398C280 460 318 530 330 640V860H40V690C44 570 66 450 86 360C96 312 98 270 97 228C96 200 106 178 107 152C108 128 104 104 103 74Z',
    tirnak: 'M117 58C117 20 185 20 185 58C187 80 185 98 181 106C168 116 134 116 121 106C117 98 115 80 117 58Z',
    kivrim: ['M114 166Q150 154 188 166', 'M110 177Q150 165 192 177', 'M110 189Q150 179 194 189', 'M116 201Q150 193 188 201'],
    ayrim: ['M206 330C214 372 232 408 262 452', 'M92 356C100 372 104 384 104 400'],
    golge: ['M192 90C188 130 196 200 196 260C196 330 220 390 262 470', 'M120 200Q150 214 184 200', 'M300 540C280 480 250 440 236 410'],
    isik: ['M124 122C124 142 124 150 122 160', 'M120 216C118 290 112 350 98 420', 'M150 230C152 300 160 370 180 440'],
  },
  // İki parmakla tutuşta kartın arkasında kalan parmaklar.
  arka: {
    en: 330, boy: 860, uc: [150, 62], kolY: 620, kolX: [44, 330],
    dis: 'M60 60C60 10 128 10 130 58C134 14 200 16 202 66C208 30 262 34 264 84C268 160 270 230 268 300C274 400 300 520 320 640V860H40V690C44 560 60 420 62 300C62 220 60 140 60 60Z',
    tirnak: 'M0 0Z', kivrim: ['M70 190Q96 182 124 190', 'M140 192Q168 184 196 193', 'M212 204Q236 198 258 206', 'M70 200Q96 193 124 200', 'M140 202Q168 195 196 203'],
    ayrim: ['M130 58C133 140 134 220 130 330', 'M202 66C206 150 206 230 200 330'],
    golge: ['M126 60C128 160 128 240 126 330', 'M198 70C201 160 200 240 196 330', 'M262 90C264 200 262 300 270 400'],
    isik: ['M84 80C84 180 84 260 90 340', 'M158 80C158 180 158 260 160 340', 'M226 100C228 200 226 280 226 340'],
  },
};
const KOL = {
  kazak: { govde: '#7A1F3D', koyu: '#531127', bant: '#8E2B4B' },
  gomlek: { govde: '#8FB3D9', koyu: '#5E86B3', bant: '#F4F8FC' },
  ciplak: null,
};
let elNo = 0;
function elSvg(durus, cizim = 'gercek', kol = 'kazak') {
  const d = DURUS[durus], id = 'e' + ++elNo, yol = (l, ek) => l.map(p => `<path d="${p}" ${ek}/>`).join('');
  const bas = `<svg class="bel c-${cizim}" viewBox="0 0 ${d.en} ${d.boy}" width="${d.en}" height="${d.boy}" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  if (cizim === 'golge') return bas + `<g filter="url(#yumusak)" opacity=".42"><path class="dis" d="${d.dis}" fill="#2A1A1F"/></g></svg>`;
  const kirp = `<clipPath id="${id}"><path d="${d.dis}"/></clipPath>`;
  const ten = {
    gercek: `<path d="${d.dis}" fill="url(#ten)"/><g clip-path="url(#${id})">
      <path d="${d.dis}" stroke="#9C4F30" stroke-width="26" opacity=".5" filter="url(#b10)" transform="translate(-5 2)"/>
      <g stroke="#A85B3A" stroke-width="15" opacity=".42" filter="url(#b8)">${yol(d.golge, '')}</g>
      <g stroke="#FFE7D1" stroke-width="17" opacity=".62" filter="url(#b8)">${yol(d.isik, '')}</g>
      <ellipse cx="${d.uc[0]}" cy="${d.uc[1] - 16}" rx="44" ry="42" fill="#E8785F" opacity=".34" filter="url(#b10)"/>
      <g stroke="#9A5233" stroke-width="1.5" opacity=".5" filter="url(#b05)">${yol(d.kivrim, '')}</g>
      <g stroke="#8E4629" stroke-width="2.6" opacity=".6" filter="url(#b1)">${yol(d.ayrim, '')}</g></g>
      <path d="${d.tirnak}" fill="url(#tirnak)" stroke="#B5694F" stroke-opacity=".55" stroke-width="1.3"/>
      <path class="beyaz" d="${d.tirnak}" fill="#FFF6EF" opacity="0"/>
      <path d="${d.tirnak}" transform="translate(${d.uc[0] * .62} ${d.uc[1] * .3}) scale(.3 .62)" fill="#fff" opacity=".42" filter="url(#b1)"/>
      <path class="dis" d="${d.dis}" stroke="#7E3F27" stroke-opacity=".62" stroke-width="1.6"/>`,
    murekkep: `<path d="${d.dis}" fill="#F6CFAF"/><g clip-path="url(#${id})"><g stroke="#E3A67F" stroke-width="13">${yol(d.golge.slice(-2), '')}</g></g>
      <g stroke="#2A1A1F" stroke-width="3.4">${yol(d.ayrim, '')}</g><g stroke="#2A1A1F" stroke-width="2" opacity=".55">${yol(d.kivrim.slice(0, 2), '')}</g>
      <path d="${d.tirnak}" fill="#FFEDE2" stroke="#2A1A1F" stroke-width="2.6"/><path class="dis" d="${d.dis}" stroke="#2A1A1F" stroke-width="4.6"/>`,
    kalem: `<path d="${d.dis}" fill="#FFFDF7"/><g clip-path="url(#${id})"><g stroke="url(#tara)" stroke-width="30" opacity=".75">${yol(d.golge, '')}</g></g>
      <g filter="url(#titrek)" stroke="#3A3436"><g stroke-width="2.4">${yol(d.ayrim, '')}</g><g stroke-width="1.4" opacity=".7">${yol(d.kivrim, '')}</g>
      <path d="${d.tirnak}" stroke-width="1.8"/><path class="dis" d="${d.dis}" stroke-width="3"/><path d="${d.dis}" stroke-width="1.1" opacity=".55" transform="translate(2.5 -2)"/></g>`,
  }[cizim];
  return bas + `<defs>${kirp}</defs>${ten}${kolSvg(d, KOL[kol], cizim)}</svg>`;
}
function kolSvg(d, k, cizim) {
  if (!k) return '';
  const [a, b] = d.kolX, y = d.kolY, o = (a + b) / 2, kalem = cizim === 'kalem', gercek = cizim === 'gercek';
  const cizgi = kalem ? 'stroke="#3A3436" stroke-width="2.6"' : gercek ? `stroke="${k.koyu}" stroke-width="1.5"` : 'stroke="#2A1A1F" stroke-width="4.6"';
  const govde = `M${a - 14} ${y + 50}C${a - 30} ${y + 130} ${a - 36} ${y + 220} ${a - 40} 870H${b + 40}C${b + 36} ${y + 220} ${b + 30} ${y + 130} ${b + 14} ${y + 50}Z`;
  const bant = `M${a - 10} ${y + 4}Q${o} ${y - 18} ${b + 10} ${y + 4}Q${b + 20} ${y + 30} ${b + 16} ${y + 60}Q${o} ${y + 38} ${a - 16} ${y + 60}Q${a - 20} ${y + 30} ${a - 10} ${y + 4}Z`;
  let fitil = '';
  if (k === KOL.kazak) for (let x = a + 2; x < b; x += 13) fitil += `M${x} ${y + 2 - 6 * (1 - Math.abs(x - o) / (o - a))}l${(x - o) / 26} 40`;
  else fitil = `M${a + 6} ${y + 42}Q${o} ${y + 24} ${b - 6} ${y + 42}`;
  const no = ++elNo;
  const dolgu = r => kalem ? '#FFFDF7' : r;
  return `<clipPath id="k${no}"><path d="${govde}"/></clipPath><path d="${govde}" fill="${dolgu(k.govde)}" ${cizgi}/>${gercek ? `<path clip-path="url(#k${no})" d="M${b + 14} ${y + 70}C${b + 20} ${y + 160} ${b + 24} ${y + 220} ${b + 20} 860" stroke="${k.koyu}" stroke-width="34" opacity=".55" filter="url(#b10)"/>` : ''}
    <path d="${bant}" fill="${dolgu(k.bant)}" ${cizgi}/><path d="${fitil}" stroke="${kalem ? '#3A3436' : k.koyu}" stroke-width="${gercek ? 2.4 : 2}" opacity=".6"/>`;
}
// Bütün ellerin ortak boyaları, sayfaya bir kez konur.
const BOYALAR = `<svg width="0" height="0" style="position:absolute"><defs>
<linearGradient id="ten" x1="0" y1="0" x2="1" y2=".25"><stop stop-color="#F8D3B4"/><stop offset=".55" stop-color="#EDB991"/><stop offset="1" stop-color="#D4966D"/></linearGradient>
<linearGradient id="tirnak" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFF1E6"/><stop offset=".14" stop-color="#F6C3B0"/><stop offset=".75" stop-color="#EFAE99"/><stop offset="1" stop-color="#FBDCCD"/></linearGradient>
<pattern id="tara" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 1H6" stroke="#3A3436" stroke-width="1.3"/></pattern>
${[['b05', .5], ['b1', 1], ['b8', 7], ['b10', 9], ['yumusak', 7]].map(([a, s]) => `<filter id="${a}" x="-60" y="-60" width="460" height="1000" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="${s}"/></filter>`).join('')}
<filter id="titrek" x="-20" y="-20" width="380" height="900" filterUnits="userSpaceOnUse"><feTurbulence baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></defs></svg>`;

// Suluboya: tek WebGL tuvali boyayı çizer, sonucu her telefonun kendi tuvaline kopyalar.
// Aynı hesap uygulamada Metal gölgelendiricisine çevrilebilir.
const EN = 345, BOY = 587, KAT = 2;
const PARCA = `precision highp float;
uniform float uG,uT,uK,uYon,uNer,uKiv,uKar;uniform vec2 uO;uniform vec4 uKel,uAda;uniform float uGolge;uniform vec3 uA,uB;uniform sampler2D uM;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}
void main(){
  vec2 p=vec2(gl_FragCoord.x,${BOY * KAT}.-gl_FragCoord.y)/${KAT}.;
  float d,son;
  if(uNer<.5){
    float c=uYon>1.5?p.x/345.:p.y/587.;
    d=(uYon<.5?p.x:uYon<1.5?345.-p.x:587.-p.y)+70.*pow(abs(c*2.-1.),2.);son=uYon>1.5?770.:520.;
  }else{d=length(p-uO);son=uYon>1.5?600.:660.;}
  float buyuk=fbm(p/95.+uYon*7.3+uT*.012),ince=fbm(p/19.+4.),tane=n(p*1.15)*.6+n(p*.55)*.4;
  float on=mix(-78.,son,pow(uG,.98));
  float s=on-d+(buyuk-.5)*150.+(ince-.5)*30.;
  // Parça kartın içinde yürür: uKel = sağa, aşağı, boy, kelime satırının ortası.
  vec2 q=vec2(22.+(p.x-22.-uKel.x)/uKel.z,uKel.w+(p.y-uKel.w-uKel.y)/uKel.z);
  float gec=smoothstep(0.,3.,s),ada=0.;
  float ic=fbm(p/120.+11.+uYon),goz=fbm(p/48.+vec2(buyuk*2.,3.));
  if(uAda.z>0.){ // boya kelimenin etrafından dolanır
    vec2 b=abs(q-uAda.xy)-uAda.zw+22.;float k=length(max(b,0.))+min(max(b.x,b.y),0.)-22.;
    ada=smoothstep(15.,-13.,k*uKel.z+(fbm(p/44.+9.)-.5)*26.);
  }
  float yog,kap,oz=-1.;
  if(uKiv<.5){ // sulu: ince su halkası + kuruyan koyu kenar
    float su=smoothstep(-34.,-31.,s+(goz-.5)*30.);
    kap=smoothstep(0.,3.,s);
    yog=su*.17+kap*(.42+.62*ic+.28*(goz-.5)+.55*exp(-max(s,0.)/6.));
    yog+=kap*.06*smoothstep(.06,.0,abs(goz-.52))*smoothstep(10.,60.,s);
    oz=kap;kap=max(kap,su*.35);
  }else if(uKiv<1.5){ // ıslak kâğıt: kenar dağılır
    kap=smoothstep(-52.,50.,s+(goz-.5)*46.);
    yog=kap*(.5+.6*ic+.35*(goz-.5));
  }else{ // kıvamlı: fırça telleri
    vec2 y=uYon>1.5?p.yx:p;
    float tel=n(vec2(y.x/60.,y.y/2.6))*.6+n(vec2(y.x/110.,y.y/7.))*.4;
    kap=smoothstep(-3.,2.,s-max(0.,(tel-.38))*95.);
    yog=kap*(1.02+.3*(tel-.5)+.2*(ic-.5)+.2*exp(-max(s,0.)/5.));
  }
  if(oz<0.)oz=kap; // yazı yalnız boyanın değdiği yerde belirir
  yog*=.86+.28*tane;
  float pir=0.;
  if(uK>0.){
    float so=1.-uK;
    if(uKar<.5)yog+=kap*(.5*exp(-pow((d-uK*760.)/42.,2.))-.32*exp(-pow((d-uK*760.+80.)/55.,2.)))*(.35+.65*so);
    else if(uKar<1.5)yog*=1.+.38*(1.-so*so*so);
    else pir=exp(-pow((p.x+p.y*.45-uK*860.+90.)/38.,2.))*.5+exp(-pow((p.x+p.y*.45-uK*860.+185.)/14.,2.))*.35;
  }
  vec2 z=vec2(465.,587.),kq=q+vec2(60.,0.);vec3 m=texture2D(uM,kq/z).rgb;
  if(uGolge>0.){float g=0.;for(int i=0;i<4;i++)g+=texture2D(uM,(kq-vec2(float(i)-1.5,3.+float(i)*1.6))/z).r;yog+=g*.13*(1.-m.r);}
  vec3 pig=mix(uA,uB,smoothstep(.42,.72,fbm(p/135.+vec2(21.+uYon*5.,2.)))*.75);
  vec3 T=pow(pig,vec3(max(yog,0.)));
  T=mix(T,vec3(1.),pir*kap);
  T=mix(T,vec3(1.,.995,.975),ada*.97*gec); // ıslak bezle açılmış gibi yumuşak
  m*=gec;T=mix(T,vec3(1.,.995,.975),m.r);T=mix(T,vec3(.478,.122,.239),m.g);T=mix(T,uA*.8,m.b);
  float a=max(.995*max(kap,gec),1.-min(T.r,min(T.g,T.b)));
  gl_FragColor=vec4(max(T-(1.-a),0.),a);
}`;

// Kelimeyi kart gibi satırlara böler; en geniş satırın eni de gerekir.
const olcer = document.createElement('canvas').getContext('2d');
function satirla(kelime, boy) {
  olcer.font = `${boy}px Fr`;
  const satir = [''], en = t => olcer.measureText(t).width;
  for (const s of kelime.split(' ')) { const son = satir.at(-1), yeni = son ? son + ' ' + s : s; en(yeni) > 297 && son ? satir.push(s) : satir[satir.length - 1] = yeni; }
  return { satir, en: Math.max(...satir.map(en)) };
}

const Boya = (() => {
  const tuval = document.createElement('canvas'); tuval.width = EN * KAT; tuval.height = BOY * KAT;
  const gl = tuval.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const pr = gl.createProgram();
  for (const [tur, kod] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [gl.FRAGMENT_SHADER, PARCA]]) {
    const s = gl.createShader(tur); gl.shaderSource(s, kod); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(pr, s);
  }
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const yer = {}, u = ad => yer[ad] ??= gl.getUniformLocation(pr, ad), dokular = new Map();

  // Cevabın ve kelimenin "mum boya" kalıbı: kırmızı kanal cevap, yeşil kanal kelime.
  function kalip(k) {
    const ad = JSON.stringify(k); if (dokular.has(ad)) return dokular.get(ad);
    const c = document.createElement('canvas'); c.width = 465 * 3; c.height = BOY * 3; // büyüyünce de keskin kalsın
    const x = c.getContext('2d'); x.scale(3, 3); x.translate(60, 0); x.fillStyle = '#000'; x.fillRect(-60, 0, 465, BOY);
    kompozisyon(k.duzen, k).ciz(x);
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    for (const [n, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, n, v);
    dokular.set(ad, t); return t;
  }
  const renk = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
  return {
    unut: () => dokular.clear(),
    ciz(hedef, o) {
      gl.bindTexture(gl.TEXTURE_2D, kalip(o.kalip));
      for (const [ad, v] of Object.entries({ uG: o.g, uT: o.t, uK: o.k, uYon: { sag: 0, sol: 1, yukari: 2 }[o.yon], uNer: o.nereden, uKiv: o.kivam, uKar: o.karar, uGolge: o.golge })) gl.uniform1f(u(ad), v);
      gl.uniform2f(u('uO'), ...o.merkez); gl.uniform4f(u('uKel'), ...o.kayma); gl.uniform4f(u('uAda'), ...o.ada); gl.uniform3f(u('uA'), ...renk(o.renk[0])); gl.uniform3f(u('uB'), ...renk(o.renk[1]));
      gl.viewport(0, 0, tuval.width, tuval.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
      const x = hedef.getContext('2d'); x.clearRect(0, 0, hedef.width, hedef.height); x.drawImage(tuval, 0, 0, hedef.width, hedef.height);
    },
  };
})();

// Boyayı karta bağlayan form: parmağı bir an geriden, su gibi izler.
const canlilar = new Set();
let aninda = false;
function suluboya(ayarOku, kat = 2) {
  const d = { yon: null, g: 0, hedef: 0, k: 0, t0: performance.now(), dokunus: [172, 400] };
  const form = {
    ust: () => `<canvas class="boyatuval" width="${EN * kat}" height="${BOY * kat}"></canvas>`,
    dokun: (x, y) => { d.dokunus = [x, y]; },
    her(kart, yon, g, kelime, x) {
      d.x = Math.abs(x);
      if (yon !== d.yon) { d.yon = yon; d.g = 0; d.k = 0; }
      d.hedef = g; d.kelime = kelime; d.tuval = kart.querySelector('.boyatuval'); d.soz = kart.querySelector('.soz');
      if (aninda) { d.g = g; d.k = g >= 1 ? 1 : 0; }
      if (yon) canlilar.add(form); else { canlilar.delete(form); d.soz.firstElementChild.style.transform = ''; }
    },
    kare(t, dt) {
      if (!d.tuval?.isConnected) return canlilar.delete(form);
      d.g += (d.hedef - d.g) * (1 - Math.exp(-dt / (d.hedef < d.g ? 45 : 95)));
      d.k = d.hedef >= 1 ? Math.min(1, d.k + dt / 850) : 0;
      // Küçük telefonlar oturunca durur; dokuzu birden sürekli çizilmesin.
      if (kat < 2 && Math.abs(d.hedef - d.g) < .002 && (d.hedef < 1 || d.k >= 1)) canlilar.delete(form);
      const a = ayarOku(), s = d.soz, boy = parseFloat(getComputedStyle(s).fontSize), ust = s.offsetTop + 2 + s.offsetHeight / 2;
      const kel = s.firstElementChild, k = { yon: d.yon, duzen: a.duzen, kelime: s.textContent, boy, ust }, D = kompozisyon(a.duzen, k);
      // Kart ekrandan çıktıkça parçaya kalan yer daralır; orta nokta hep görünen kısmın ortası.
      const yumusak = (a, b, v) => { v = Math.min(Math.max((v - a) / (b - a), 0), 1); return v * v * (3 - 2 * v); };
      const yan = d.yon !== 'yukari', yer = yan ? 172 - 1.35 * Math.max(0, d.x - 100) : 300, g = d.hedef;
      const son = Math.min(D.buyu, Math.max(yer, 84) / D.en, 196 / (D.dip - D.tepe)), h = yumusak(0, 1, g), oran = 1 + (son - 1) * h;
      const orta = d.yon === 'sag' ? 15 + yer / 2 : d.yon === 'sol' ? 330 - yer / 2 : 172;
      const sag = (orta - 22 - (D.c - 22) * son) * (d.yon === 'sol' ? h : yumusak(yan ? .3 : .6, 1, g));
      const asagi = (160 - ust - ((D.tepe + D.dip) / 2 - ust) * son) * yumusak(yan ? .45 : .7, 1, g); // önce boya gelir, sonra iner
      kel.style.transform = `translate(${sag}px,${asagi}px) scale(${oran})`;
      Boya.ciz(d.tuval, { kayma: [sag, asagi, oran, ust], ada: D.ada ?? [0, 0, 0, 0], golge: D.golge ?? 0,
        g: d.g, t: (t - d.t0) / 1000, k: d.k, yon: d.yon, renk: a.renkler[d.yon],
        nereden: a.nereden === 'kenar' ? 0 : 1, merkez: a.nereden === 'kelime' ? [22 + s.firstElementChild.offsetWidth / 2, ust] : d.dokunus,
        kivam: ['sulu', 'islak', 'kivamli'].indexOf(a.kivam),
        karar: ['dalga', 'oturur', 'parilti'].indexOf(a.karar),
        kalip: k,
      });
    },
  };
  return form;
}
let onceki = performance.now();
(function dongu(t) { const dt = Math.min(Math.max(t - onceki, 0), 50); onceki = t; for (const f of [...canlilar]) f.kare(t, dt); requestAnimationFrame(dongu); })(onceki);

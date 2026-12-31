// On form. ust(): kartın üstüne, alt(): kartın altına konan parça. Hareketi CSS, --g (0..1) ile yapar.
const YON = {
  sag: { x: 1, y: 0, soz: 'Biliyorum' },
  sol: { x: -1, y: 0, soz: 'Tekrar' },
  yukari: { x: 0, y: -1, soz: 'Çıkmış' },
};
const CIZGI = {
  sag: 'M5.2 17.2C7.6 18.6 10 21.3 12.4 24.8 15.8 17.3 20.4 11 27 6',
  sol: 'M3.6 22.4C9 22.6 13.2 19.4 15 15 16.8 10.2 15 6.2 12 6.6 9 7.2 9.2 11.6 12.2 14.2 15.6 17 21 18.2 27.6 16.4M23 12.4 27.8 16.3 23.1 20.2',
  yukari: 'M8 4.5H19.5L25 10V27.5H8ZM19.5 4.5V10H25M11 14H21.5M10.8 19.4C14 18.5 17.8 18.9 22 18.4',
};
// Çizgiler sırayla çizilir: her parçanın başlangıcı (--a) ve payı (--b) var.
const PAY = { sag: [1], sol: [.76, .24], yukari: [.5, .12, .13, .25] };
function ikon(yon) {
  let a = 0;
  const parca = CIZGI[yon].split(/(?=M)/).map((d, i) => { const s = `--a:${a};--b:${PAY[yon][i]}`; a += PAY[yon][i]; return `<path class="iz" pathLength="1" style="${s}" d="${d}"/>`; });
  return `<svg class="ikon" viewBox="0 0 32 32">${parca.join('')}</svg>`;
}
const yerler = k => k.yer ? `${k.yer} yerde` : '';

const FORMLAR = [
  { ad: 'Bugünkü hâli', ne: 'Uygulamada şu an olan. Karşılaştırmak için burada.',
    arti: 'Anlaşılıyor: renk ve kelime ne olacağını söylüyor.',
    eksi: 'Bütün kart aynı anda soluk bir renge bürünüyor, yazı bulanıyor. Etiket ekrana ait duruyor, kâğıda değil.',
    ust: yon => `<div class="tul"></div><b class="v">${YON[yon].soz.toLocaleUpperCase('tr')}</b>` },
  { ad: 'Suluboya', ne: 'Renk, kartın geride kalan kenarından boya gibi yayılır. Çektikçe büyür, bırakınca geri çekilir.',
    arti: 'Renk canlı: nereden geldiği belli, parmağını izliyor.',
    eksi: 'Kenarları düzensiz; telefonda akıcı olması için özen ister.',
    ust: yon => `<div class="kirp"><svg class="leke" viewBox="0 0 345 587"><g filter="url(#sulu)"><circle class="dis" r="100"/><circle class="icte" r="100"/></g></svg></div><b class="v">${YON[yon].soz}</b>` },
  { ad: 'Fosforlu kalem', ne: 'Kalem kartı üç kalın darbeyle boyar, üstüne el yazısıyla cevabın yazılır.',
    arti: 'Öğren masasındaki fosforlu kalemlerin aynısı. Neşeli ve bizden.',
    eksi: 'Renkler parlak; her kartta görmek bir süre sonra yorabilir.',
    ust: yon => `<svg class="fos" viewBox="0 0 345 210"><path pathLength="1" d="M10 45 L330 30 L18 108 L335 92 L14 172 L300 160"/></svg><b class="v">${YON[yon].soz.toLocaleLowerCase('tr')}</b>` },
  { ad: 'Lastik mühür', ne: 'Mühür kartın üstünde alçalır; yeterince çekince “küt” diye basılır ve mürekkebi kâğıtta kalır.',
    arti: 'Karar anı çok net. Titreşimle birlikte en tok his bu olur.',
    eksi: 'Asıl güzelliği basıldığı anda; hafif çekişte yalnız gölgesi görünür.',
    ust: yon => `<div class="golge"></div><div class="v"><svg viewBox="0 0 240 240"><circle cx="120" cy="120" r="112" stroke-width="6"/><circle cx="120" cy="120" r="99" stroke-width="2"/><path class="im" transform="translate(${yon === 'yukari' ? 80 : 78} 20) scale(2.6)" d="${CIZGI[yon]}"/><path class="bant" d="M2 108H238V162H2Z"/><text x="120" y="147">${YON[yon].soz.toLocaleUpperCase('tr')}</text><path stroke-width="3" d="M75 184H165M90 197H150"/></svg></div>` },
  { ad: 'Kalem izi', ne: 'Alttaki düğmedeki çizim, kartın üstünde büyük büyük kalemle çizilir. Parmağın nereye kadar çekerse kalem oraya kadar gider.',
    arti: 'Düğmeyle kart aynı dili konuşur. Çizgiyi sen çizmiş gibi olursun.',
    eksi: 'Renk az; “kart boyandı” duygusu vermez.',
    ust: yon => `${ikon(yon)}<b class="v">${YON[yon].soz.toLocaleLowerCase('tr')}</b>` },
  { ad: 'Köşe kıvrılır', ne: 'Kartın köşesi kalkar, renkli arka yüzü görünür. Cevap o kıvrımın üstünde yazar, altından sıradaki kart bakar.',
    arti: 'Gerçek kâğıt hissi en güçlü form. Kartın yazısı bozulmaz.',
    eksi: 'Çıkmış sorularda da köşe çekiliyor; iki hareket birbirine benzeyebilir.',
    ust: yon => `<div class="kivrim"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M100 0L0 100L88 98Q100 100 98 88Z"/></svg></div><b class="v">${YON[yon].soz}</b>` },
  { ad: 'Renkli jelatin', ne: 'Hani cevabı kapatmak için kitabın üstüne koyulan renkli şeffaf jelatin var ya, o kartın üstüne kayar.',
    arti: 'Renk kartı gerçekten kaplar ama altındaki yazı hâlâ okunur. Ders çalışan herkesin bildiği eşya.',
    eksi: 'Jelatini hiç kullanmamış biri yalnız renkli bir yüzey görür.',
    ust: yon => `<div class="kirp"><div class="film"><i></i></div></div><b class="v">${YON[yon].soz}</b>` },
  { ad: 'Ayraç', ne: 'Karta hiçbir şey olmaz. Açılan boşlukta, kartın arkasından renkli bir ayraç çıkar.',
    arti: 'En temizi: kelime hep okunur, kirlilik sıfır.',
    eksi: 'Kartın kendisi boyanmadığı için daha sakin bir tat.',
    alt: yon => `<div class="ayrac">${ikon(yon)}<b class="v">${YON[yon].soz}</b></div>` },
  { ad: 'Kart boyanır', ne: 'Renk bir daire olarak açılır ve kartı baştan sona boyar. Yalnız kelime ve cevabın kalır.',
    arti: 'En gösterişlisi. Kelime ve kararın baş başa kalır, gerisi susar.',
    eksi: 'Çok güçlü; günde yüz kartta ağır gelebilir.',
    ust: yon => `<div class="boya"><span class="kel"></span><div class="v">${ikon(yon)}<b>${YON[yon].soz}</b></div></div>` },
  { ad: 'Renkli çerçeve', ne: 'Kartın kenarı içe doğru kalınlaşıp renklenir, cevap çerçevenin köşesine oturur.',
    arti: 'Sade ve düzgün. Kartın içine dokunmaz.',
    eksi: 'Kâğıttan çok ekran gibi; “tatlı” tarafı zayıf.',
    ust: yon => `<div class="cer"></div><b class="v">${YON[yon].soz}</b>` },
  { ad: 'Her yönün eşyası', ne: 'Üç yön üç ayrı eşya: bildiğine yıldız çıkartma, tekrarına yapışkan not, Çıkmış’ta kartın altından uzanan sınav kâğıdı.',
    arti: 'Yönler rengiyle değil, eşyasıyla ayrılır. Yukarı çekince soruların orada beklediğini hissettirir.',
    eksi: 'Üç ayrı çizim demek; üçünün de aynı kalitede olması gerekir.',
    ust: yon => yon === 'sag' ? '<div class="yildiz v"><svg viewBox="-60 -60 120 120"><path class="kenar" d="M0-46 13-17 45-14 21 7 29 39 0 22-29 39-21 7-45-14-13-17Z"/><path class="oz" d="M0-46 13-17 45-14 21 7 29 39 0 22-29 39-21 7-45-14-13-17Z"/><path class="par" d="M-7-24-15-8"/></svg><b>biliyorum</b></div>'
      : yon === 'sol' ? '<div class="post v"><b>tekrar</b></div>' : '',
    alt: (yon, k) => yon === 'yukari' ? `<div class="kagit"><b class="v">Çıkmış</b><em>${yerler(k)}</em><p></p><p></p><p></p></div>` : '' },
];

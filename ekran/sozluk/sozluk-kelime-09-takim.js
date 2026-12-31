// Üç renk takımı. Broş çok renkli, düğme rengini broştan alır, bordo yalnız kelimede.
const temel = { ...ortak, hareket: tomurcuk, boy: 622 };
const sirayla = (...r) => i => r[i % r.length];
const TAKIMLAR = [
  { ...temel, ad: 'Gelincik tarlası', ne: 'İlk beğendiğin gelinciklerin renkleri: bir yaprak açık gelincik, bir yaprak adaçayı yeşili. Düğme de gelinciğin açık tonunda. Altın bölme doğru cevap.',
    renkler: sirayla(['#FBD0BD', '#EC7F63'], ['#DDE3C3', '#A3B580']), kenar: '#5a2415', ekran: { '--dz': '#F2A088', '--dy': '#2A1A1F', '--z1': '#FBF1E4', '--z2': '#F3DDC9' } },
  { ...temel, ad: 'Şeftali, gül ve hardal', ne: 'Yıllar şeftaliden güle akıyor, gün batımı gibi. Düğme hardal: broşun altın kenarıyla aynı aile, biri tepede biri dipte. Doğru cevap olan bölme bordo, kelimenin rengi.',
    renkler: karis2(['#FCE3C6', '#F6BE86'], ['#F3BDC0', '#D9707E']), cevap: '#7A1F3D', kenar: '#7a3a3a', ekran: { '--dz': '#EBB750', '--dy': '#2A1A1F', '--z1': '#FBF3E4', '--z2': '#F4E2C2' } },
  { ...temel, ad: 'Lokum tabağı', ne: 'Her yıl başka bir lokum: güllü, fıstıklı, şeftalili, narlı. Düğme gül pembesi, Sözlük sekmesiyle kardeş. Doğru cevap olan bölme bordo, kelimenin rengi.',
    renkler: sirayla(['#F9D3D6', '#EE9FA9'], ['#DDE8C4', '#AFC987'], ['#FCDCC0', '#F5B584'], ['#F7C1BA', '#E5786F']), cevap: '#7A1F3D', kenar: '#7a4a3a', ekran: { '--dz': '#F3BCC2', '--dy': '#2A1A1F', '--z1': '#FDF4EE', '--z2': '#F8E3DC' } },
];

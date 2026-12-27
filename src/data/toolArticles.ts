export interface ToolArticle {
  title: string;
  intro: string[];
  sections: { heading: string; body: string[]; list?: string[] }[];
  faq: { question: string; answer: string }[];
}

/** Araç sayfasının üst metni: doğrudan cevap ve karar için gereken bir karşılaştırma. */
export const toolArticles: Record<string, ToolArticle> = {
  'freze-devir-ilerleme-hesaplama': {
    title: 'Kesme hızı ile tabla ilerlemesini ayrı hesaplayın',
    intro: ['Kesme hızı Vc, takımın kesen kenarının hızıdır. İş mili devri n bu hızdan ve takım çapından çıkar. Tabla ilerlemesi Vf ise takımın parçaya göre ilerlemesidir ve devrin yanında diş sayısına da bağlıdır.'],
    sections: [{ heading: 'Formül ve birimler', body: ['D milimetre, Vc metre/dakika ise n = 1000 × Vc / (π × D) olur. Diş başına ilerleme fz ve kesen diş sayısı z ile Vf = n × z × fz bulunur.'] }],
    faq: [
      { question: 'Diş sayısı neden tam sayı olmalı?', answer: 'z, kesmeye katılan diş adedidir. Kesirli diş olmaz.' },
      { question: 'Bu araç malzemeye göre hız önerir mi?', answer: 'Hayır. Vc ve fz değerini takım üreticisinin tablosundan siz girersiniz.' },
    ],
  },
  'burc-yuzey-basinci-pv-hesaplama': {
    title: 'Kaymalı burçta yüzey basıncı ve PV nasıl hesaplanır?',
    intro: ['Radyal yüzey basıncı p = F / (d × L) ile bulunur. F tek burca gelen kuvvet, d kayma çapı, L yatağın etkili boyudur. N ve mm girerseniz sonuç MPa çıkar.'],
    sections: [
      { heading: 'Dönme ve salınımda kayma hızı', body: ['Dönmede v = π × (d / 1000) × rpm / 60. Salınımda uçtan uca tek yön açı θ girilir; gidiş-dönüş yolu π × (d / 1000) × 2θ / 360 olur. Bu yolu çevrim süresine bölünce ortalama kayma hızı, basınçla çarpınca PV çıkar.'] },
      { heading: 'Yük ve hareket aynı anda en yüksekse', body: ['Mil çoğu zaman duruyor ve kısa sürede hızlı dönüyorsa ortalama hız iyimser kalır. PV’yi yalnız hareket süresine göre bir daha hesaplayın. Mil eğilirse yük burcun kenarına toplanır; ortalama basınç düşük görünse bile kenar aşınır.'] },
    ],
    faq: [
      { question: '5 ton-kuvvet kaç kN eder?', answer: '5 tf yaklaşık 49,03 kN eder. Ø20 mm iç çap ve 20 mm etkili boyda yüzey basıncı 122,6 MPa olur.' },
      { question: 'Salınım açısı nasıl girilir?', answer: 'Milin bir uçtan öteki uca tek yönlü açısını girin. −22,5° ile +22,5° arasında çalışan mil için bu değer 45°’dir.' },
    ],
  },
  'burc-mil-boslugu-hesaplama': {
    title: 'Montaj sonrası burç–mil çap boşluğu nasıl bulunur?',
    intro: ['En küçük boşluk, takılı burcun en küçük iç çapından milin en büyük çapı çıkarılarak bulunur. En büyük boşluk için burcun en büyük iç çapından milin en küçük çapı çıkarılır.'],
    sections: [
      { heading: 'Neden takılı iç çap?', body: ['Sarma burç yuvaya çakılınca kapanır ve iç çapı küçülür. Elde duran burcu ölçerseniz gerçekte olmayan bir boşluk görürsünüz. Katalogdaki montaj sonrası ölçüyü ya da takılı burçta mastarla aldığınız ölçüyü girin.'] },
      { heading: 'Çap boşluğu ile tek taraf boşluğu', body: ['Araç çap farkını mikrometre olarak verir. Mil tam ortadaysa her yanda bunun yarısı kalır. Sonuç eksi çıkarsa boşluk yok, sıkılık vardır.'] },
    ],
    faq: [
      { question: 'Örnek ölçüler ne sonuç verir?', answer: 'Takılı iç çap 20,020–20,050 mm ve mil 19,980–20,000 mm ise boşluk 20–70 µm arasındadır.' },
      { question: 'Çakmadan önceki iç çap kullanılabilir mi?', answer: 'Çalışma boşluğu için hayır. Yuva deliği burcu ne kadar sıkarsa iç çap o kadar küçülür.' },
    ],
  },
  'sac-bukum-kesim-hesaplayici': {
    title: 'V kalıp, büküm tonajı ve giyotin kesme hesabı',
    intro: ['Abkantta tek bir V açıklığı seçimi üç şeyi birden değiştirir: gereken kuvveti, iç radiusu ve bükebileceğiniz en kısa kenarı. Araç bu üç sonucu yan yana gösterir; yanına açınımı ve giyotin kuvvetini ekler.'],
    sections: [
      {
        heading: 'Aynı 3 mm sac, üç ayrı V kalıp',
        body: ['Havada 90° bükümde 1 m boyundaki 3 mm S235 sac için değerler şöyle değişir. Dar kalıp makineyi zorlar, geniş kalıp kısa kenarı düşürür.'],
        list: ['V18: yaklaşık 277 kN, iç radius 2,9 mm, en kısa kenar 12,6 mm.', 'V24: yaklaşık 208 kN, iç radius 3,8 mm, en kısa kenar 16,8 mm.', 'V36: yaklaşık 139 kN, iç radius 5,8 mm, en kısa kenar 25,2 mm.'],
      },
      { heading: 'Giyotinde bıçak açısı ne kazandırır?', body: ['Bıçak eğimli olduğunda sac boydan boya aynı anda kesilmez. 2° eğimde 3 mm sacın o anda kesilen boyu yaklaşık 86 mm’dir. Kuvvet bu yüzden düşer; karşılığında dar şeritler burulur.'] },
      { heading: 'Araç kalıbın gövdesini tasarlamaz', body: ['Uç radiusu ve omuz radiusu için başlangıç değeri verilir. Kalıbın yüksekliği, taban genişliği ve çeliği, metreye düşen yüke ve bağlama sistemine göre üreticinin katalogundan seçilir.'] },
    ],
    faq: [
      { question: '3 mm sac için kaç mm V kalıp kullanılır?', answer: 'Başlangıç değeri 8 × t, yani 24 mm’dir. Kenar 17 mm’den kısaysa daha dar kalıba, tonaj yetmiyorsa daha geniş kalıba geçilir.' },
      { question: 'Hesap tabana vurmalı büküm için geçerli mi?', answer: 'Hayır. Bağıntı havada büküm içindir. Tabana vurma ve ezme birkaç kat daha fazla kuvvet ister.' },
      { question: 'Bıçak boşluğu olarak çıkan değer kesin mi?', answer: 'Başlangıç değeridir. Makinenin ayar tablosunu esas alın ve kesik yüzeyde çapağa bakarak düzeltin.' },
    ],
  },
  'iso-gecme-tolerans-hesaplama': {
    title: 'Mil ve delik toleransı: hangi geçme nerede kullanılır?',
    intro: ['H7/g6 gibi bir yazı iki parçanın ne kadar boşlukla ya da sıkılıkla birleşeceğini söyler. Büyük harf deliği, küçük harf mili, sayı ise toleransın genişliğini anlatır. Araç bu kodu milimetreye çevirir.'],
    sections: [
      {
        heading: 'Ø30 için sık kullanılan geçmeler',
        body: ['Delik H7’de kalır, yalnız milin harfi değişir. Böylece aynı raybayla altı ayrı montaj elde edilir. Aşağıdaki sayılar Ø30 içindir; çap değişince değerler de değişir.'],
        list: ['H7/g6: 7–41 µm boşluk. Elle kayan, merkezleyen parçalar.', 'H7/h6: 0–34 µm boşluk. Elle takılıp sökülen parçalar.', 'H7/k6: 19 µm boşluktan 15 µm sıkılığa. Hafif çakılan kasnak ve göbekler.', 'H7/n6: 6 µm boşluktan 28 µm sıkılığa. Seyrek sökülen parçalar.', 'H7/p6: 1–35 µm sıkılık. Presle takılan burçlar.', 'H7/s6: 14–48 µm sıkılık. Isıtılarak veya presle takılan kalıcı parçalar.'],
      },
      { heading: 'Toleransı daraltmadan önce', body: ['h7 yerine h6 yazmak Ø30 milde payı 21 µm’den 13 µm’ye indirir. Bu, tornada biten parçayı taşlamaya gönderebilir. Merkezleme gerçekten gerekmiyorsa geniş toleransı bırakın.'] },
    ],
    faq: [
      { question: 'H7/h6 geçmede boşluk sıfır olabilir mi?', answer: 'Evet. h6 milin üst sınırı ile H7 deliğin alt sınırı aynı anma ölçüsüdür. Ø30 için boşluk 0 ile 34 µm arasında değişir.' },
      { question: 'H7/p6 ile H7/s6 arasındaki fark nedir?', answer: 'İkisi de sıkı geçmedir, s6 daha sıkıdır. Ø30 için p6 en çok 35 µm, s6 en çok 48 µm sıkılık verir.' },
      { question: 'H7/k6 sıkı mı, boşluklu mu?', answer: 'İkisi de olabilir; adı bu yüzden geçiş geçmesidir. Ø30’da sonuç 19 µm boşluk ile 15 µm sıkılık arasında kalır.' },
    ],
  },
  'kama-kanali-hesaplama': {
    title: 'Mil çapına göre kama ve kanal ölçüsü',
    intro: ['Kamanın genişliğini ve yüksekliğini mil çapı belirler; DIN 6885-1 her çap aralığına bir kesit verir. Kamanın boyu ise çaptan değil, taşınan torktan çıkar. Araç önce kesiti ve kanal derinliklerini bulur.'],
    sections: [
      {
        heading: 'En sık kullanılan çap aralıkları',
        body: ['t1 milin üst noktasından kanal tabanına, t2 göbek deliğinin kenarından göbek kanalının tabanına ölçülür.'],
        list: ['22 üstü – 30 mm: kama 8 × 7, t1 = 4,0, t2 = 3,3 mm.', '30 üstü – 38 mm: kama 10 × 8, t1 = 5,0, t2 = 3,3 mm.', '38 üstü – 44 mm: kama 12 × 8, t1 = 5,0, t2 = 3,3 mm.', '44 üstü – 50 mm: kama 14 × 9, t1 = 5,5, t2 = 3,8 mm.'],
      },
      { heading: 'Kanal genişliğine hangi tolerans yazılır?', body: ['Sökülebilen bağlantıda mil kanalı N9, göbek kanalı JS9 yazılır. Yük yön değiştiriyorsa ikisi de P9 yapılır; kama kanalda oynamaz ama montaj zorlaşır.'] },
    ],
    faq: [
      { question: 'Ø30 mil için kama ölçüsü nedir?', answer: 'Kama 8 × 7 mm’dir. Mil kanalı 4,0 mm, göbek kanalı 3,3 mm derindir.' },
      { question: 'Kama boyunu mil çapı belirler mi?', answer: 'Hayır. Boy; tork, göbek boyu ve göbek malzemesinin taşıdığı yüzey basıncıyla seçilir.' },
      { question: 'Kama kanalı mili zayıflatır mı?', answer: 'Evet. Kesit küçülür ve kanalın köşesinde gerilme toplanır. Dönen millerde çatlak çoğu zaman bu köşeden başlar.' },
    ],
  },
  'kilavuz-matkap-hesaplama': {
    title: 'Metrik diş için kılavuz matkap çapı',
    intro: ['Kaba bir hesapla matkap çapı, vida çapından hatve çıkarılarak bulunur: M10 × 1,5 için 10 − 1,5 = 8,5 mm. Aynı M10’un ince dişi 1,25 hatvelidir ve 8,8 mm matkap ister. Bu yüzden yalnız “M10” yazan bir resimde kaba diş anlaşılır; ince dişte hatve de yazılır.'],
    sections: [
      { heading: 'Delik neden d − P’den biraz büyük delinir?', body: ['M10 × 1,5 dişin iç çapı teoride 8,376 mm’dir. 8,5 mm delik bundan 0,12 mm büyüktür. Diş az da olsa kısalır, ama kılavuz rahat döner ve kırılma ihtimali düşer. Dişin dayanımı bu küçük farktan pek etkilenmez.'] },
      { heading: 'M36 kılavuz matkap çapı kaç mm?', body: ['Kaba dişte (M36 × 4) 32 mm, M36 × 3’te 33 mm, M36 × 2’de 34 mm. Bu çapta kılavuz torku yüksektir; matkap tezgâhında ağır devir ve bol yağ, mümkünse diş frezesi kullanılır.'] },
      { heading: 'Tablodaki D1, d2 ve d3 ne işe yarar?', body: ['D1 somun dişinin iç çapı, d2 adım çapı, d3 vidanın diş dibi çapıdır. Bağıntıları sırasıyla d − 1,0825 P, d − 0,6495 P ve d − 1,2269 P’dir. Vida dayanımı d3 ile d2’den, mastar kontrolü ise 6H ve 6g sınırlarından yapılır.'] },
    ],
    faq: [
      { question: 'M6 kılavuz matkap çapı kaç mm?', answer: 'M6 × 1,0 için 5,0 mm. M6 × 0,75 ince dişte yaklaşık 5,2 mm.' },
      { question: 'M8 kılavuz matkap çapı kaç mm?', answer: 'M8 × 1,25 için 6,8 mm. M8 × 1,0 ince dişte 7,0 mm.' },
      { question: 'M10 kılavuz matkap çapı kaç mm?', answer: 'M10 × 1,5 için 8,5 mm. M10 × 1,25 ince dişte 8,8 mm.' },
      { question: 'M12 kılavuz matkap çapı kaç mm?', answer: 'M12 × 1,75 için 10,2 mm. M12 × 1,5 için 10,5 mm, M12 × 1,25 için 10,8 mm.' },
      { question: 'M16 kılavuz matkap çapı kaç mm?', answer: 'M16 × 2,0 için 14,0 mm. M16 × 1,5 ince dişte 14,5 mm.' },
      { question: 'M20 kılavuz matkap çapı kaç mm?', answer: 'M20 × 2,5 için 17,5 mm. M20 × 2,0 için 18,0 mm, M20 × 1,5 için 18,5 mm.' },
      { question: 'M30 hatvesi ve matkap çapı nedir?', answer: 'Kaba hatve 3,5 mm, matkap 26,5 mm’dir. M30 × 2 ince dişte 28,0 mm kullanılır.' },
      { question: 'Ovalama kılavuzunda aynı matkap kullanılır mı?', answer: 'Hayır. Ovalama kılavuzu talaş kaldırmaz, malzemeyi iter; daha büyük delik ister. M10 × 1,5 için çoğu üretici 9,3 mm dolayında bir çap verir.' },
    ],
  },
  'konik-hesaplama': {
    title: 'Konik ve torna derece hesabı',
    intro: ['Tornada kızağa verilecek açı koninin tam açısı değil, yarısıdır. Yarım açı tan α = (D − d) / (2L) ile bulunur. D büyük çap, d küçük çap, L ikisi arasında eksen boyunca ölçülen mesafedir.'],
    sections: [
      {
        heading: 'Hazır koniklerin kızak açısı',
        body: ['1:N koniklikte her N milimetre boyda çap 1 mm değişir. Yarım açı arctan(1 / 2N) olur.'],
        list: ['1:10 → yarım açı 2,8624°, tam açı 5,7248°.', '1:20 → yarım açı 1,4321°.', '1:50 konik pim → yarım açı 0,5729°.', '7:24 takım tutucu (BT, SK) → yarım açı 8,2971°.'],
      },
      { heading: 'Açıdaki küçük hata çapta ne yapar?', body: ['100 mm boyda 0,1° hata, uçta çapı 0,35 mm kaydırır. Bölüntülü kızakta bu fark gözle seçilmez. Birbirine oturan koniklerde son ayar, parçaya boya sürüp mastarla temas izine bakılarak yapılır.'] },
      { heading: 'Resimde nasıl ölçülendirilir?', body: ['Koniyi üç değer tanımlar: bir çap, boy ve koniklik. İki çap, boy ve açı birlikte toleranslı yazılırsa ölçüler çelişir. Fazla olan değeri parantez içinde yardımcı ölçü olarak verin.'] },
    ],
    faq: [
      { question: '1:10 koniklik kaç derecedir?', answer: 'Yarım açı 2,8624°, tam açı 5,7248°’dir.' },
      { question: 'Tornada tam açı mı, yarım açı mı verilir?', answer: 'Üst kızağa yarım açı verilir. CNC’de açı yerine iki uç noktanın çapını yazmak yeterlidir.' },
      { question: 'Konik boy eğik yüzeyin uzunluğu mudur?', answer: 'Hayır. L eksen boyunca ölçülür; eğik yüzey biraz daha uzundur.' },
    ],
  },
  'levha-agirlik-hesaplama': {
    title: 'Sac ve levha ağırlığı nasıl hesaplanır?',
    intro: ['Ağırlık; en, boy, kalınlık ve yoğunluğun çarpımıdır. Akılda tutması kolay yol, metrekareyi 1 mm kalınlık için bilmektir: çelikte 7,85 kg. Kalınlık ve alanla çarpınca sonuç çıkar.'],
    sections: [
      {
        heading: '1 m², 1 mm kalınlık kaç kg?',
        body: ['Malzeme değişince aynı ölçüdeki levhanın ağırlığı üç katından fazla değişebilir.'],
        list: ['Karbon çeliği: 7,85 kg.', '304 paslanmaz: yaklaşık 7,9 kg.', 'Alüminyum: 2,7 kg.', 'Pirinç: yaklaşık 8,5 kg.', 'Bakır: yaklaşık 8,9 kg.'],
      },
      { heading: 'Galvaniz kaplama ne ekler?', body: ['Z275 kaplama, iki yüzde toplam 275 g/m² çinko demektir. Bu, 1 mm sacda ağırlığın yaklaşık %3,5’i, 3 mm sacda %1,2’sidir. Galvanizli sacın anma kalınlığı çoğunlukla kaplamayı da içerir; o durumda çinkoyu ikinci kez eklemeyin.'] },
    ],
    faq: [
      { question: '1 m² 1 mm çelik sac kaç kg gelir?', answer: '7,85 kg gelir. 2 mm’de 15,7 kg, 5 mm’de 39,25 kg olur.' },
      { question: 'Baklavalı sac düz sac gibi hesaplanır mı?', answer: 'Düz sacın üstüne desen payı eklenir. Bunun için baklavalı sac aracını kullanın.' },
      { question: 'Kesilmiş parçanın ağırlığı teklif için yeterli mi?', answer: 'Çoğu zaman hayır. Kesimden artan sac da satın alınır; teklifi parçanın içinden çıktığı dikdörtgen levhayla hesaplayın.' },
    ],
  },
  'baklavali-sac-agirlik-hesaplama': {
    title: 'Baklavalı sac ağırlığı ve desen payı',
    intro: ['Baklavalı sac, düz tabanın üstüne haddelenmiş kabartmadır. Önce düz sacın ağırlığı bulunur, sonra kabartma için bir pay eklenir. Araçtaki katsayı bu payı temsil eder.'],
    sections: [
      { heading: 'Pay ince sacda neden daha büyük?', body: ['Kabartmanın yüksekliği kalınlıkla birlikte artmaz. Metrekareye 2 kg ekleyen bir desen, 3 mm sacda %8,5, 6 mm sacda yalnız %4,2 eder. Tek bir yüzdeyi bütün kalınlıklarda kullanmak bu yüzden yanıltır.'] },
      { heading: 'Katsayıyı kendi levhanızdan çıkarın', body: ['Katalogdaki kg/m² değerini düz sacın değerine bölün. 3 mm çelikte düz sac 23,55 kg/m²’dir; katalog 25,5 yazıyorsa katsayı 1,083 olur. Katalog yoksa bir levhayı tartıp alanına bölmek aynı işi görür.'] },
    ],
    faq: [
      { question: 'Baklavalı sac neden düz sacdan ağırdır?', answer: 'Anma kalınlığı düz tabanın kalınlığıdır. Kabartma bunun üstüne eklenen fazladan çeliktir.' },
      { question: 'Desen katsayısı kaç alınmalı?', answer: 'Elinizde katalog yoksa araçtaki 1,08 başlangıç için kullanılabilir. Siparişte üreticinin kg/m² değerini girin.' },
    ],
  },
  'demir-agirligi-hesaplama': {
    title: 'İnşaat demiri ağırlık tablosu ve tonaj hesabı',
    intro: ['Nervürlü donatının metre ağırlığı çapın karesinin 162’ye bölünmesiyle bulunur. Ø12 için 144 / 162 = 0,89 kg/m. Toplam metreyle çarpınca kilogram, 1000’e bölünce ton çıkar.'],
    sections: [
      {
        heading: '12 metrelik bir çubuk kaç kg?',
        body: ['Tabloyu kamyondan inen bağı saymak için de kullanabilirsiniz: bağın kantar ağırlığını bir çubuğun ağırlığına bölün.'],
        list: ['Ø8: 4,74 kg.', 'Ø10: 7,40 kg.', 'Ø12: 10,66 kg.', 'Ø14: 14,50 kg.', 'Ø16: 18,94 kg.'],
      },
      { heading: 'Projedeki metraj neden siparişe yetmez?', body: ['Metraj çubuğun projedeki boyunu verir. Bindirmeler, kancalar ve kesimden artan parçalar buna eklenir. 12 m çubuktan 5 m’lik iki parça keserseniz 2 m kalır; o boy başka yerde kullanılmazsa fire %17’dir. Siparişten önce kesim planı yapın.'] },
    ],
    faq: [
      { question: 'Ø12 demirin 1 metresi kaç kg?', answer: '0,888 kg. 12 metrelik çubuk 10,66 kg gelir.' },
      { question: 'Ø16 demirin 12 metresi kaç kg?', answer: 'Metresi 1,578 kg’dır, çubuk 18,94 kg gelir.' },
      { question: '1 ton Ø8 demir kaç metredir?', answer: 'Yaklaşık 2.532 metre, yani 12 metrelik 211 çubuk.' },
    ],
  },
  'civata-sikma-torku-hesaplama': {
    title: 'Cıvata sıkma torku ile ön yük arasındaki bağ',
    intro: ['Bağlantıyı tutan şey tork değil, cıvatanın gerilmesiyle oluşan ön yüktür. Tork yalnız o yüke ulaşmak için çevirdiğiniz miktardır ve T = K × F × d ile hesaplanır. K, dişteki ve kafa altındaki sürtünmeyi temsil eder.'],
    sections: [
      {
        heading: '8.8 cıvatada başlangıç torkları',
        body: ['Aşağıdaki değerler K = 0,20 ve akmanın %75’i kadar ön yük içindir. K’si 0,15’e inen yağlı montajda hepsi dörtte bir azalır.'],
        list: ['M6: 11,6 Nm.', 'M8: 28,1 Nm.', 'M10: 55,7 Nm.', 'M12: 97,1 Nm.'],
      },
      { heading: 'Çok cıvatalı flanşta sıra', body: ['İlk cıvatayı tam torka çıkarırsanız karşısındaki sıkılırken ilki gevşer. Bu yüzden cıvatalar karşılıklı sırayla ve en az üç turda sıkılır: önce torkun %30’u, sonra %60’ı, sonra tamamı. Son turda aynı torkla çevreyi bir kez daha dolaşın.'] },
    ],
    faq: [
      { question: 'M10 8.8 cıvata kaç Nm sıkılır?', answer: 'K = 0,20 için 55,7 Nm, yağlı montajda K = 0,15 için 41,8 Nm. Makinenin kılavuzunda bir değer varsa o geçerlidir.' },
      { question: 'Yağlı cıvatada tork neden düşürülür?', answer: 'Yağ sürtünmeyi azaltır; aynı tork cıvatayı daha çok gerer. Kuru değeri yağlı cıvatada kullanmak onu akmaya yaklaştırır.' },
      { question: 'Cıvatadaki 8.8 ne demek?', answer: 'İlk 8, çekme dayanımının 800 MPa olduğunu söyler. İkinci 8, akmanın bunun %80’i, yani 640 MPa olduğunu gösterir.' },
    ],
  },
  'sac-bukum-acinim-hesaplama': {
    title: 'Sac açınımı, büküm payı ve K faktörü',
    intro: ['Sac bükülürken dışı uzar, içi kısalır. Arada boyu değişmeyen bir çizgi kalır; K faktörü bu çizginin iç yüzeyden ne kadar içeride olduğunu söyler. Açınım, düz kenarlarla bu çizginin yay boyunun toplamıdır.'],
    sections: [
      { heading: 'K’yi kendi tezgâhınızda bulun', body: ['2 mm sacdan 100 mm boyunda bir parça kesip ortadan 90° bükün. İki dış kenarı ölçün; toplam 103,5 mm ve iç radius 2 mm çıktıysa büküm düşümü 3,5 mm’dir.', 'Büküm payı 2 × (2 + 2) − 3,5 = 4,5 mm olur. Buradan K = (4,5 / 1,571 − 2) / 2 = 0,43 bulunur. Bu değeri aynı sac ve aynı V kalıp için kullanın; kalıp değişince ölçümü tekrarlayın.'] },
      { heading: 'İç radius takımın ucundan gelmez', body: ['Havada bükümde iç radiusu üst bıçağın ucu değil, V kalıbın açıklığı belirler; yumuşak çelikte açıklığın yaklaşık %16’sıdır. Programa bıçağın radiusunu girmek açınımın en sık görülen hata kaynaklarından biridir.'] },
    ],
    faq: [
      { question: 'K faktörü kaç alınır?', answer: 'Havada bükümde 0,33–0,50 arasında değişir. Ölçüm yoksa 0,40–0,42 ile başlayıp ilk parçadan sonra düzeltin.' },
      { question: 'Büküm payı ile büküm düşümü aynı şey mi?', answer: 'Hayır. Pay, yayın boyudur ve düz kenarlara eklenir. Düşüm, dış ölçülerin toplamından çıkarılır.' },
      { question: '2 mm sacda 90° bükümün payı ne kadardır?', answer: 'İç radius 2 mm ve K = 0,42 için yaklaşık 4,46 mm.' },
    ],
  },
  'mil-mukavemet-hesaplama': {
    title: 'Torka göre mil çapı hesabı',
    intro: ['Araç, burulan dolu bir mil için gereken en küçük çapı bulur. Aynı motor gücü yavaş dönen milde çok daha büyük tork demektir; redüktörün çıkış mili bu yüzden giriş milinden kalındır.'],
    sections: [
      { heading: 'Aynı 5,5 kW, iki ayrı mil', body: ['1.450 dev/dak’da 5,5 kW yaklaşık 36 Nm eder. S235 çelik ve 2 güvenlikle 14 mm mil yeter. Aynı güç 100 dev/dak’da 525 Nm olur ve 34 mm mil ister. Tork 14,5 katına çıkmış, çap 2,4 katına çıkmıştır.'] },
      { heading: 'Bulunan çaptan sonra ne yapılır?', body: ['Kasnak, dişli ve zincir mili yana da çeker. Yatakla kasnak arasındaki mesafe uzadıkça bu eğilme burulmayı geçebilir. Eğilmeyi ayrı hesaplayın, sonra kama kanalı ve kademe köşelerini kontrol edin. En son rulman iç çapına uyan üst ölçüye yuvarlayın.'] },
    ],
    faq: [
      { question: 'Bu araç eğilmeyi hesaba katıyor mu?', answer: 'Hayır, yalnız burulmayı hesaplar. Kasnak, dişli veya zincir takılı milde eğilmeyi ayrıca hesaplayın.' },
      { question: 'Tork iki katına çıkarsa çap da iki katına çıkar mı?', answer: 'Hayır. Çap torkun küp köküyle büyür; iki kat tork için çap yaklaşık %26 artar.' },
      { question: 'Kama kanalı olan milde sonuç kullanılabilir mi?', answer: 'Yalnız başlangıç için. Kanal kesiti küçültür ve köşesinde gerilme toplar; çapa pay eklenir ya da yorulma hesabı yapılır.' },
    ],
  },
  'disli-carki-hesaplama': {
    title: 'Dişli modülü, diş sayısı ve eksen mesafesi',
    intro: ['Düz dişlide her ölçü modülden çıkar. Taksimat çapı modül × diş sayısı, dış çap modül × (diş sayısı + 2), diş yüksekliği 2,25 × modüldür. Eş çalışan iki dişlinin modülü aynı olmalıdır.'],
    sections: [
      { heading: 'Eldeki dişlinin modülünü bulmak', body: ['Dişleri sayın, dış çapı ölçün ve çapı diş sayısı + 2’ye bölün. 20 dişli, 44 mm dış çaplı dişlide 44 / 22 = 2 çıkar. Sonuç 2,12 gibi ara bir değerse dişli inç ölçülü olabilir: 12 DP dişlinin modülü 2,117’dir ve modül 2 ile çalışmaz.'] },
      { heading: '17 dişin altında ne olur?', body: ['20° kavrama açılı düz dişlide 17’den az diş açılırsa takım dişin dibini oyar. Diş incelir, kavrama kısalır. Küçük dişli gerekiyorsa profil kaydırma uygulanır; o zaman eksen mesafesi de değişebilir.'] },
    ],
    faq: [
      { question: 'Dişli dış çapı nasıl bulunur?', answer: 'da = m × (z + 2). Modül 2 ve 20 dişte 44 mm.' },
      { question: 'Eksen mesafesi nasıl hesaplanır?', answer: 'a = m × (z1 + z2) / 2. Modül 2, 20 ve 40 dişte 60 mm.' },
      { question: 'Farklı modüldeki dişliler birlikte çalışır mı?', answer: 'Hayır. Modül ve kavrama açısı iki dişlide de aynı olmalıdır.' },
    ],
  },
  'rulman-omru-hesaplama': {
    title: 'Rulman ömrü: L10 hesabı ve rulman seçimi',
    intro: ['Rulman ömrü, katalogdaki dinamik yük sayısı C ile rulmana gelen yük P arasındaki orandan çıkar. Bilyalı rulmanda oranın küpü alınır, sonuç milyon devirdir. Yük %20 artarsa ömür yaklaşık %42 kısalır.'],
    sections: [
      { heading: 'İstenen ömürden rulmana gitmek', body: ['5 kN yük altında, 1.450 dev/dak’da 20.000 saat isteniyor. Bu 1.740 milyon devirdir. Küp kökü 12,03’tür; bilyalı rulmanın C değeri en az 5 × 12,03 = 60 kN olmalıdır. Katalogda mil çapınıza uyan rulmanlardan bu değeri geçeni seçin.'] },
      { heading: 'Eksenel yük varsa', body: ['P, rulmana yandan ve eksen boyunca gelen yüklerin tek sayıya indirilmiş halidir: P = X × Fr + Y × Fa. X ve Y rulmana göre değişir ve katalogda yazar. Helis dişli ve dik milde eksenel yükü sıfır girmek ömrü olduğundan uzun gösterir.'] },
    ],
    faq: [
      { question: 'L10 ömrü ne demektir?', answer: 'Aynı koşullarda çalışan 100 rulmandan 90’ının ulaşması beklenen ömürdür. Tek bir rulman için garanti değildir.' },
      { question: 'Yük iki katına çıkarsa ömür ne olur?', answer: 'Bilyalı rulmanda sekizde bire, makaralı rulmanda yaklaşık onda bire iner.' },
      { question: 'Rulman neden hesaptan önce bozulur?', answer: 'Çoğu zaman yorulmadan değil; kir, yetersiz gres, eksen kaçıklığı veya çekiçle montaj yüzünden. Hesap bunları içermez.' },
    ],
  },
  'boru-eti-hesaplama': {
    title: 'Basınçlı boruda et kalınlığı hesabı',
    intro: ['İnce cidarlı boruda basınç, boruyu boyuna yarmaya çalışır. Gereken et; basınç ve dış çapla artar, malzemenin izin verilen gerilmesiyle azalır. Barlow bağıntısı bunu t = P × D / (2 × S) olarak verir.'],
    sections: [
      { heading: 'Hesaptan siparişe', body: ['DN100 boruda 10 bar için 1,65 mm bulduğunuzu düşünün. 1 mm korozyon payı ekleyince 2,65 mm olur. Boru anma etinden %12,5 ince gelebileceği için 0,875’e bölün: 3,03 mm. Bir üst standart et olan 3,2 mm sipariş edilir.'] },
      { heading: 'Sıcak hatta aynı gerilmeyi kullanmayın', body: ['Çeliğin izin verilen gerilmesi sıcaklıkla düşer. Buhar ve kızgın yağ hatlarında oda sıcaklığındaki değeri değil, borulama standardının tasarım sıcaklığı için verdiği değeri girin.'] },
    ],
    faq: [
      { question: 'DN ölçüsü borunun dış çapı mı?', answer: 'Hayır, anma ölçüsüdür. DN50 çelik borunun dış çapı 60,3 mm, DN100’ün 114,3 mm’dir. Hesaba dış çap girilir.' },
      { question: 'Çıkan et kalınlığı doğrudan sipariş edilir mi?', answer: 'Hayır. Korozyon payı, imalat toleransı ve varsa diş derinliği eklenir, sonra bir üst standart et seçilir.' },
      { question: 'Basınç iki katına çıkarsa et nasıl değişir?', answer: 'Çap ve malzeme aynıysa et de iki katına çıkar.' },
    ],
  },
  'o-ring-kanali-hesaplama': {
    title: 'O-ring kanalı: derinlik, genişlik ve doluluk',
    intro: ['O-ring, kanalda ezildiği için sızdırmaz. Kanalın derinliği ne kadar ezileceğini, genişliği ise ezilen kauçuğun nereye yayılacağını belirler. Araç kesit çapı ve kullanım şeklinden iki ölçüyü birlikte çıkarır.'],
    sections: [
      { heading: 'Hareketli yüzeyde neden daha az ezilir?', body: ['Pistonda fazla ezilen conta sürter, ısınır ve kısa sürede aşınır. Duran flanşta böyle bir sorun yoktur, bu yüzden daha çok ezilebilir. Araçta statik ve dinamik seçeneği bu farkı getirir.'] },
      { heading: 'Conta montajda kesiliyorsa', body: ['Kanal ölçüsü doğru olduğu hâlde ilk çalıştırmada kaçak varsa giriş kenarına bakın. Milin ya da deliğin ağzına 15–20° pah verin, kenarı yuvarlatın ve o-ring’i yağlayarak takın. Contanın geçtiği yerde keskin kanal veya delik kalmasın.'] },
    ],
    faq: [
      { question: 'O-ring kanalı neden tam dolmamalı?', answer: 'Kauçuğun hacmi sıkışmaz. Isınıp şişen conta boş yer bulamazsa kanalı zorlar veya yırtılır. Doluluk bu yüzden %75 dolayında bırakılır.' },
      { question: 'Destek halkası ne zaman gerekir?', answer: 'Basınç yüksek, boşluk büyük veya kauçuk yumuşaksa conta aralığa akar. Sınırı üreticinin basınç–boşluk grafiği verir.' },
      { question: 'Kesit çapı nasıl ölçülür?', answer: 'Kumpasla bastırmadan ve iki ayrı yerden. Eski conta ezilip yassılaştığı için ölçüsü yanıltır; standart listedeki en yakın kesiti arayın.' },
    ],
  },
  'kablo-kesiti-hesaplama': {
    title: 'Gerilim düşümüne göre kablo kesiti',
    intro: ['Uzun kabloda gerilimin bir kısmı yolda kaybolur. Araç, bu kaybı istediğiniz yüzdenin altında tutan kesiti bulur. Kısa kabloda ise sınırı çoğunlukla ısınma koyar; o kontrol ayrıdır.'],
    sections: [
      {
        heading: '16 A yükte hangi kesit kaç metreye gider?',
        body: ['Tek faz 230 V, bakır iletken ve %3 düşüm için en uzun tek yön mesafe aşağıdadır. Daha uzun hatta bir üst kesite geçilir.'],
        list: ['1,5 mm²: 18 m.', '2,5 mm²: 30 m.', '4 mm²: 48 m.'],
      },
      { heading: 'İkinci kontrol: ısınma', body: ['Boru içinde, yan yana veya sıcak ortamda döşenen kablo ısısını atamaz ve daha az akım taşır. Bulduğunuz kesiti üreticinin akım tablosunda döşeme şekline göre kontrol edin. Sigorta, kablonun taşıyabildiği akımdan büyük seçilemez.'] },
    ],
    faq: [
      { question: '16 A ve 25 metre için kaç mm² kablo gerekir?', answer: 'Tek faz, bakır ve %3 düşümde hesap 2,07 mm² verir; 2,5 mm² seçilir.' },
      { question: 'Uzunluk gidiş-dönüş mü girilir?', answer: 'Hayır, tek yön girilir. Dönüş iletkenini formüldeki 2 katsayısı hesaba katar.' },
      { question: 'Araç akım taşıma kapasitesini de kontrol eder mi?', answer: 'Hayır, sonuç yalnız gerilim düşümü içindir.' },
    ],
  },
  'voltaj-dusumu-hesaplama': {
    title: 'Kabloda gerilim düşümü kaç volt, yüzde kaç?',
    intro: ['Gerilim düşümü akım ve kablo boyuyla artar, kesitle azalır. Volt cinsinden kayıp tek başına bir şey söylemez; besleme gerilimine oranı söyler.'],
    sections: [
      { heading: 'Aynı kablo 230 V’ta iyi, 12 V’ta kötü', body: ['10 A çeken bir yükü 10 m uzağa 2,5 mm² bakırla bağlayın. Kayıp iki durumda da 1,4 V’tur. 230 V’ta bu %0,6’dır ve fark edilmez. 12 V’ta %11,7’dir; lamba kısık yanar, pompa yavaş döner. Karavan, tekne ve güneş paneli hatlarında kablonun kalın olması bundandır.'] },
      { heading: 'Düşüm fazla çıktıysa', body: ['En ucuz çözüm çoğu zaman yükü panoya yaklaştırmaktır. Olmuyorsa kesiti büyütün: kesit iki katına çıkınca kayıp yarıya iner. Motorlu yükte hesabı bir de kalkış akımıyla yapın.'] },
    ],
    faq: [
      { question: 'Yüzde nasıl bulunur?', answer: 'Kaybolan gerilim besleme gerilimine bölünür ve 100 ile çarpılır. 230 V’ta 6,9 V kayıp %3 eder.' },
      { question: 'Kablo iki katı uzunsa ne olur?', answer: 'Kayıp da iki katına çıkar. Aynı düşümde kalmak için kesiti iki katına çıkarmak gerekir.' },
      { question: 'Üç fazda neden 2 yerine √3 kullanılır?', answer: 'Dengeli yükte nötrden akım dönmez ve gerilim iki faz arasında ölçülür. Bu yüzden katsayı 1,732 olur.' },
    ],
  },
  'kaynak-dikisi-hesaplama': {
    title: 'Köşe kaynağı kaç kN taşır?',
    intro: ['Köşe kaynağının taşıdığı yük, boğaz kalınlığı ile dikiş boyunun çarpımına bağlıdır. Boğaz a, kökten yüzeye en kısa mesafedir. Kumpasla ölçülen dik kenar z bundan büyüktür: z ≈ 1,41 × a.'],
    sections: [
      { heading: 'Dikişi kalınlaştırmak mı, uzatmak mı?', body: ['Boğazı 3 mm’den 6 mm’ye çıkarırsanız kapasite iki katına çıkar, harcanan kaynak metali dört katına. Dikişi iki kat uzatmak aynı kapasiteyi iki kat metalle verir. Yer varsa ince ve uzun dikiş hem ucuzdur hem parçayı daha az çarpıtır.'] },
      { heading: 'Yük dikişin ortasından geçmiyorsa', body: ['Konsol gibi bağlantılarda kuvvet dikişi aynı zamanda döndürür. Yükü toplam boya bölmek bu durumda uçtaki gerilmeyi gizler. Araç merkezi yük içindir; momentli bağlantıda dikiş grubunu ayrıca hesaplayın.'] },
    ],
    faq: [
      { question: 'Boğaz kalınlığı ile dik kenar aynı şey mi?', answer: 'Hayır. Eşit kenarlı dikişte boğaz, kenarın yaklaşık 0,7 katıdır. 5 mm kenar 3,5 mm boğaz verir.' },
      { question: 'Resme a mı, z mi yazılır?', answer: 'İkisi de yazılabilir ama harfi mutlaka koyun. Yalnız “5” yazan resimde kaynakçı ile tasarımcı %40 farklı ölçü anlayabilir.' },
      { question: 'Sonuç titreşimli yükte geçerli mi?', answer: 'Hayır, hesap durağan yük içindir. Tekrarlanan yükte kaynak detayına göre yorulma kontrolü gerekir.' },
    ],
  },
  'yuzey-puruzlulugu-rehberi': {
    title: 'Resme hangi Ra değeri yazılır?',
    intro: ['Ra, yüzeydeki tepe ve çukurların ortalama yüksekliğidir. Küçük değer daha düzgün yüzey, aynı zamanda daha uzun işleme demektir. Değeri yüzeyin görevi belirler.'],
    sections: [
      {
        heading: 'Yüzeyin görevine göre başlangıç değerleri',
        body: ['Bunlar atölyede yaygın başlangıç değerleridir. Rulman, keçe veya conta üreticisi bir değer veriyorsa onu yazın.'],
        list: ['Boşta kalan işlenmiş yüzey: Ra 6,3.', 'Birbirine oturan sabit yüzey: Ra 3,2.', 'Sabit o-ring kanalı: Ra 1,6.', 'Rulman oturma yeri: Ra 0,8.', 'Dönen keçenin çalıştığı mil: Ra 0,2–0,8, taşlanmış.'],
      },
      { heading: 'Tornada ilerleme ile Ra arasındaki bağ', body: ['Takımın bıraktığı izin yüksekliği yaklaşık f² / (8 × r) olur. 0,8 mm uç radiusu ve 0,2 mm/dev ilerlemede bu 6,3 µm’dir. İlerlemeyi 0,1’e indirince 1,6 µm’ye düşer. Yani ilerlemeyi yarıya indirmek izi dörtte bire indirir. Bu değer tepe yüksekliğidir; Ra bundan daha küçük ölçülür.'] },
    ],
    faq: [
      { question: 'Ra 3,2 hangi N sınıfıdır?', answer: 'N8. Ra 1,6 N7, Ra 6,3 N9’dur.' },
      { question: 'Ra değeri Rz’ye çevrilebilir mi?', answer: 'Yalnız yaklaşık olarak. Aynı Ra’ya sahip taşlanmış ve tornalanmış yüzeyin Rz’si farklı çıkar; resimde hangisi yazıyorsa o ölçülür.' },
      { question: 'Daha düşük Ra her zaman daha mı iyi?', answer: 'Hayır. Maliyeti artırır; çok parlak yüzeyde yağ da tutunamaz.' },
    ],
  },
  'basincli-kap-cidar-kalinligi': {
    title: 'Basınçlı kapta silindirik gövde kalınlığı',
    intro: ['Gövde kalınlığını basınç, iç çap, çeliğin izin verilen gerilmesi ve kaynağın verimi belirler. Korozyon payı bulunan değere sonradan eklenir. Araç yalnız düz silindirik gövdeyi hesaplar.'],
    sections: [
      { heading: 'Kaynak verimi kalınlığı nasıl değiştirir?', body: ['Ø1000 mm kap, 10 bar ve 160 MPa gerilme için: kaynak tam kontrol edildiyse (E = 1) 3,14 mm yeter. Kısmi kontrolde (E = 0,85) 3,69 mm, kontrolsüz kaynakta (E = 0,70) 4,49 mm gerekir. Filme harcanan para sacdan geri kazanılabilir.'] },
      { heading: 'Bu hesap neyi kapsamaz?', body: ['Bombeler, boru ağızları, ayaklar, kaldırma kulakları ve vakumda burkulma ayrı hesap ister. Kapta en çok zorlanan yer çoğu zaman düz gövde değil, ağız çevresidir.'] },
    ],
    faq: [
      { question: 'Çıkan değer sipariş edilecek sac kalınlığı mı?', answer: 'Hayır. Korozyon payını ve sacın eksi toleransını ekleyip bir üst standart kalınlığı seçin.' },
      { question: 'Bu hesap CE belgesi için yeterli mi?', answer: 'Hayır. Kap, basınçlı ekipman yönetmeliğine ve bir tasarım standardına göre yetkili kişilerce hesaplanır ve muayene edilir.' },
      { question: 'Hangi basınç girilir?', answer: 'Çalışma basıncı değil, tasarım basıncı. Emniyet ventilinin açma basıncı tasarım basıncını aşamaz.' },
    ],
  },
  'kayis-kasnak-hesaplama': {
    title: 'Kayış-kasnakta devir ve kasnak çapı',
    intro: ['Devir, kasnak çaplarıyla ters orantılıdır. Motorda 100 mm, makinede 250 mm kasnak varsa makine 2,5 kat yavaş döner ve 2,5 kat fazla tork alır.'],
    sections: [
      { heading: 'İstenen devre en yakın kasnağı seçmek', body: ['Motor 1.450 dev/dak dönüyor, makineye 500 gerekiyor. Oran 2,9 olduğu için 100 mm motor kasnağına 290 mm karşı kasnak gerekir. Katalogda 280 ve 300 varsa ilki 518, ikincisi 483 dev/dak verir. Makine hızdan zarar görüyorsa 300’ü alın.'] },
      { heading: 'Kayış cıyaklıyorsa', body: ['Ses, kayışın küçük kasnakta kaydığını gösterir. Önce gerginliğe, sonra sarım açısına bakın. Eksenler yakınsa ve oran büyükse kayış küçük kasnağı az sarar; eksen mesafesini artırmak ya da gergi kasnağı koymak işe yarar. Kayışı fazla germek rulmanın ömrünü kısaltır.'] },
    ],
    faq: [
      { question: 'Çap oranı devir oranına eşit midir?', answer: 'Kayma yoksa evet, ters yönde. V-kayışta %1–2 kayma normaldir; dişli kayışta kayma olmaz.' },
      { question: 'Araç kayış tipini de seçer mi?', answer: 'Hayır. Devir, boy ve sarım açısını verir. Kayış profili ve sayısı üreticinin güç tablosundan seçilir.' },
    ],
  },
  'pompa-guc-hesaplama': {
    title: 'Dalgıç pompada basma yüksekliği ve motor gücü',
    intro: ['Pompayı kuyunun derinliği değil, suyu çıkaracağı toplam yükseklik yorar. Bu yüksekliğe borudaki kayıp ve çıkışta istenen basınç da eklenir. Araç toplamı bulur, sonra debiyle birlikte motor gücünü verir.'],
    sections: [
      {
        heading: 'Bir kuyu için adım adım',
        body: ['Bahçeye 10 m³/h su ve çıkışta 3 bar isteniyor. Kuyu 90 m derin, pompa çalışırken su 60 m’de duruyor.', 'Hidrolik güç 10 × 101,6 / 367 = 2,8 kW olur. Pompa verimi %60 ise mil gücü 4,6 kW, %15 payla 5,3 kW’tır. Bir üst motor 5,5 kW’tır.'],
        list: ['Su seviyesinden kuyu ağzına: 60 m.', 'Kuyu ağzından depoya: 5 m.', 'Boru, dirsek ve vana kaybı: 6 m.', '3 bar çıkış basıncı: 30,6 m.', 'Toplam: 101,6 m.'],
      },
      { heading: 'Aynı kW, farklı pompa', body: ['5,5 kW motorlu iki pompadan biri 10 m³/h’i 100 m’ye, öteki 30 m³/h’i 35 m’ye basabilir. Siparişte yalnız kW söylemek yetmez; debi ve yüksekliği birlikte verin. Üreticinin eğrisinde bu nokta, eğrinin ucuna değil orta bölgesine düşmelidir.'] },
    ],
    faq: [
      { question: 'Pompa kuyu derinliğine göre seçilir mi?', answer: 'Hayır. Pompa çalışırken suyun durduğu seviye esas alınır. Derinlik, pompanın nereye asılacağını ve kablo boyunu belirler.' },
      { question: '1 bar kaç metre su eder?', answer: 'Yaklaşık 10,2 metre.' },
      { question: 'Motoru büyük seçmek zararlı mı?', answer: 'Biraz pay iyidir. Fazlası ilk yatırımı ve kalkış akımını büyütür; kablo ve pano da büyür.' },
    ],
  },
  'termal-iletim-hesaplama': {
    title: 'Duvardan ve borudan geçen ısı',
    intro: ['Bir duvardan geçen ısı; alan ve sıcaklık farkıyla artar, kalınlıkla azalır. Malzemenin payını ısı iletkenliği k belirler. Düz duvarda Q = k × A × ΔT / L kullanılır, boruda yarıçapların logaritması girer.'],
    sections: [
      { heading: 'Isıyı çelik değil, yalıtım tutar', body: ['1 m² duvarda 50 mm taş yünü (k ≈ 0,04) ve 60 °C fark varsa 48 W geçer. Yünün direnci 1,25 K/W, arkasındaki 10 mm çeliğin direnci 0,0002 K/W’tır. Çeliği iki kat kalınlaştırmak kaybı değiştirmez, yalıtıma 10 mm eklemek altıda bir oranında azaltır.'] },
      { heading: 'Ölçülen kayıp neden daha büyük çıkar?', body: ['Yalıtımı delen askı, flanş ve vanalar ısıya kısa yol açar. Islanan yün de yalıtımını kaybeder. Hattı termal kamerayla gezerseniz kayıp çoğunlukla düz boruda değil, bu noktalarda görünür.'] },
    ],
    faq: [
      { question: 'K/W birimi neyi gösterir?', answer: '1 W ısı geçerken iki yüzey arasında kaç derece fark oluştuğunu. Değer büyüdükçe malzeme ısıyı daha iyi tutar.' },
      { question: 'Araç yalıtım kalınlığı seçer mi?', answer: 'Hayır, girdiğiniz kalınlık için kaybı verir. Birkaç kalınlığı deneyip azalan kaybı yakıt fiyatıyla karşılaştırın.' },
    ],
  },
  'oee-uretim-verimliligi-hesaplama': {
    title: 'OEE: kayıp dakikalar nereye gidiyor?',
    intro: ['OEE, planlanan sürenin ne kadarında sağlam parça üretildiğini gösterir. Üç oranın çarpımıdır: çalışma süresi, hız ve sağlam parça. Tek başına yüzde bir iş yaptırmaz; dakikaya çevrilince nereden başlayacağınız görünür.'],
    sections: [
      {
        heading: '%80,2 OEE’nin içindeki 95 dakika',
        body: ['480 dakikalık vardiyada 45 dakika duruş, 35 saniye ideal çevrim, 690 parça ve 660 sağlam parça olsun. Kayıp şöyle dağılır:'],
        list: ['Duruş: 45 dakika.', 'Yavaşlık ve küçük takılmalar: 32,5 dakika.', 'Hurda: 30 parça, 17,5 dakika.'],
      },
      { heading: 'Hangisinden başlanır?', body: ['Bu vardiyada hurdayı sıfırlamak 17,5 dakika, duruşu yarıya indirmek 22,5 dakika kazandırır. Kimsenin yazmadığı küçük takılmalar ise ikisinden de büyüktür. Birkaç saat makinenin başında kronometreyle durmak bu kaybı görünür yapar.'] },
    ],
    faq: [
      { question: 'Yüksek OEE kâr demek mi?', answer: 'Her zaman değil. Satılmayan parçayı verimli üretmek stoku büyütür.' },
      { question: 'Planlı bakım hesaba girer mi?', answer: 'Çoğu işletme planlı bakımı süreden baştan düşer. Hangi kuralı seçerseniz seçin, aylar arasında değiştirmeyin.' },
    ],
  },
  'yuzde-hesaplama': {
    title: 'Yüzde hesabında asıl soru: neyin yüzdesi?',
    intro: ['Bir sayının yüzdesini bulmak için sayıyı oranla çarpıp 100’e bölersiniz. Hata çoğunlukla çarpmada değil, yüzdenin hangi sayıya uygulandığında çıkar.'],
    sections: [{ heading: '%20 zam, sonra %20 indirim', body: ['100 TL’lik ürüne %20 zam gelince fiyat 120 TL olur. Ardından %20 indirim yapılırsa 24 TL düşer ve fiyat 96 TL kalır. İkinci yüzde artık 120’nin yüzdesidir; bu yüzden başa dönülmez.'] }],
    faq: [
      { question: 'Yüzde değişim nasıl bulunur?', answer: 'Yeni değerden eskisini çıkarın, eski değere bölün. 80’den 100’e çıkış %25, 100’den 80’e iniş %20’dir.' },
      { question: 'Yüzde ile yüzde puan farklı mı?', answer: 'Evet. Oran %10’dan %12’ye çıkarsa 2 yüzde puan, ama %20 oranında artmıştır.' },
    ],
  },
  'alan-hesaplama': {
    title: 'Alan hesabı: şekli seçin, birimi karıştırmayın',
    intro: ['Dikdörtgende en × boy, üçgende taban × yükseklik / 2, dairede π × çap² / 4 kullanılır. Karışık bir şekli bu parçalara bölüp toplayın.'],
    sections: [{ heading: 'Birim çevirirken kare alınır', body: ['1 metre 1.000 mm’dir, ama 1 m² 1.000.000 mm² eder. Dairede de kare etkisi vardır: çap iki katına çıkınca alan dört katına çıkar. Ø32 mm hortum bu yüzden Ø16 mm hortumun iki değil, dört katı kesite sahiptir.'] }],
    faq: [
      { question: 'Üçgende yükseklik eğik kenar mı?', answer: 'Hayır. Tabana dik ölçülen mesafedir. Eğik kenarı girerseniz alan büyük çıkar.' },
      { question: 'Boya için duvar alanı nasıl bulunur?', answer: 'Çevreyi tavan yüksekliğiyle çarpın, kapı ve pencereleri düşün, sonra kat sayısıyla çarpın.' },
    ],
  },
  'hacim-hesaplama': {
    title: 'Hacim hesabı ve litreye çevirme',
    intro: ['Dik kenarlı cisimlerde taban alanını yükseklikle çarparsınız. Koni ve piramitte aynı çarpımın üçte biri alınır. Ölçüleri metre girerseniz sonuç m³ çıkar; 1 m³ 1.000 litredir.'],
    sections: [{ heading: 'Yuvarlak depo kaç litre alır?', body: ['İç çapı 1 m, su yüksekliği 1,2 m olan dik silindir depoda hacim π × 1² / 4 × 1,2 = 0,942 m³, yani 942 litredir. Dış çapı ölçerseniz cidar da hesaba girer. Taşma borusunun üstünde kalan boşluğu da yüksekliğe katmayın.'] }],
    faq: [
      { question: 'Yatık silindirde yarı yükseklik yarı hacim mi?', answer: 'Yalnız tam ortada evet. Çeyrek yükseklikte depo %25 değil, yaklaşık %20 doludur.' },
      { question: 'Santimetreyle hesaplarsam?', answer: 'Sonuç cm³ çıkar. 1.000 cm³ 1 litredir.' },
    ],
  },
  'pisagor-teoremi': {
    title: 'Pisagor: iki kenardan üçüncüsü',
    intro: ['Dik üçgende iki kısa kenarın kareleri toplamı, uzun kenarın karesine eşittir: a² + b² = c². Yalnız açılardan biri 90° ise geçerlidir.'],
    sections: [{ heading: 'Şantiyede gönye yerine metre', body: ['Bir köşeden bir duvarda 3 m, öteki duvarda 4 m işaretleyin. İki işaretin arası tam 5 m ise köşe diktir. 5,05 m çıkıyorsa köşe 90°’den açıktır, 4,95 m çıkıyorsa kapalıdır.'] }],
    faq: [
      { question: 'Kısa kenar nasıl bulunur?', answer: 'Uzun kenarın karesinden bilinen kısa kenarın karesini çıkarıp karekök alın. 13 ve 5 için 12 çıkar.' },
      { question: 'Uzun kenar hangisidir?', answer: 'Dik açının karşısındaki kenardır ve her zaman en uzun olandır.' },
    ],
  },
  'pazaryeri-fiyat-hesaplama': {
    title: 'Pazaryerinde satış fiyatını tersten bulun',
    intro: ['Komisyon maliyetten değil, satış fiyatından kesilir. Bu yüzden maliyetin üstüne komisyon yüzdesini eklemek zarar yazdırabilir. Fiyat, giderler ile istenen kârın toplamının (1 − komisyon oranı)’na bölünmesiyle bulunur.'],
    sections: [{ heading: 'Sayılarla', body: ['Ürün 300 TL, kargo 60 TL, istenen kâr 100 TL, komisyon %20 olsun. Doğru fiyat 460 / 0,80 = 575 TL’dir; 115 TL komisyon düşünce 460 TL kalır. 460’a %20 ekleyip 552 TL yazarsanız kâr 81,60 TL’ye iner. Örnekte KDV ve iade gideri yoktur.'] }],
    faq: [
      { question: 'İadeler fiyata nasıl yansıtılır?', answer: 'Son aylardaki iade giderinizi satılan adede bölüp ürün başına gider olarak ekleyin.' },
      { question: 'Komisyon oranını nereden alırım?', answer: 'Satıcı panelindeki kategori listesinden. Oran kategoriye ve kampanyaya göre değişir.' },
    ],
  },
  'kdv-hesaplama': {
    title: 'KDV ekleme ve KDV’yi içinden ayırma',
    intro: ['KDV eklemek için tutar (1 + oran) ile çarpılır. KDV dahil tutardan KDV’yi ayırmak için ise aynı sayıya bölünür. İkinci işlemde dahil tutarın yüzdesini almak yanlış sonuç verir.'],
    sections: [{ heading: '1.200 TL’nin içindeki %20 KDV', body: ['1.200 / 1,20 = 1.000 TL matrah, 200 TL KDV. 1.200’ün %20’sini alırsanız 240 TL bulursunuz; 40 TL fazla vergi ayırmış olursunuz.'] }],
    faq: [
      { question: 'Hangi oran uygulanır?', answer: 'Oran mal veya hizmete göre değişir. Gelir İdaresi Başkanlığı’nın yürürlükteki listesine ya da mali müşavirinize bakın.' },
      { question: 'İskonto KDV’den önce mi düşülür?', answer: 'Faturada gösterilen iskonto önce matrahtan düşülür, KDV kalan tutara uygulanır.' },
    ],
  },
  'bmi-hesaplama': {
    title: 'Vücut kitle indeksi nasıl hesaplanır?',
    intro: ['İndeks, kilonun metre cinsinden boyun karesine bölünmesidir. 75 kg ve 1,78 m için 75 / 3,168 = 23,7 çıkar. Dünya Sağlık Örgütü yetişkinlerde 18,5–24,9 aralığını normal kabul eder.'],
    sections: [{ heading: 'Sayının söylemediği şey', body: ['İndeks kas ile yağı ayırmaz. Kaslı bir sporcu fazla kilolu görünebilir, kası azalmış yaşlı biri normal çıkabilir. Çocuklarda yaşa göre ayrı eğriler kullanılır, gebelikte bu sınırlar geçerli değildir. Sonuç bir teşhis değildir; endişeniz varsa hekiminize danışın.'] }],
    faq: [
      { question: 'Boy santimetreyle mi girilir?', answer: 'Formülde metre kullanılır. 178 cm, 1,78 olarak hesaba girer.' },
      { question: '25 üstü ne anlama gelir?', answer: 'Yetişkinlerde 25–29,9 fazla kilolu, 30 ve üstü obezite aralığıdır.' },
    ],
  },
  'kira-artis-hesaplama': {
    title: 'Kira artışı nasıl hesaplanır?',
    intro: ['Yeni kira, bugünkü kiranın (1 + artış oranı) ile çarpılmasıdır. Kira yenilenirken yasal üst sınır, TÜİK’in açıkladığı on iki aylık ortalamalara göre TÜFE değişimidir. Sözleşmede daha düşük bir oran varsa o uygulanır.'],
    sections: [{ heading: 'Yıllık enflasyon ile karıştırmayın', body: ['Haberlerde öne çıkan oran, bir önceki yılın aynı ayına göre değişimdir. Kirada kullanılan ise son on iki ayın ortalamasıdır ve farklı bir sayıdır. TÜİK bülteninde iki değer de ayrı satırda yazar; yenileme ayından önce açıklanan son bülteni kullanın.'] }],
    faq: [
      { question: '20.000 TL kira %30 artarsa ne olur?', answer: '26.000 TL olur. %30 yalnız örnektir, güncel oran değildir.' },
      { question: 'Beş yılı dolan kirada ne olur?', answer: 'Taraflar anlaşamazsa yeni bedeli mahkeme emsallere bakarak belirleyebilir. Bu durumda hukuki destek alın.' },
    ],
  },
  'kredi-hesaplama': {
    title: 'Kredi taksiti ve toplam geri ödeme',
    intro: ['Eşit taksitli kredide ilk aylarda taksitin çoğu faize, son aylarda çoğu anaparaya gider. Taksit aylık faiz oranı ve vade sayısıyla bulunur. İki teklifi yalnız taksitiyle değil, toplam geri ödemesiyle karşılaştırın.'],
    sections: [{ heading: 'Vade uzayınca', body: ['100.000 TL, aylık %3 faizle 12 ayda 10.046 TL taksit ve 120.555 TL toplam eder. Vade 24 aya çıkınca taksit 5.905 TL’ye iner, toplam 141.714 TL olur. Taksit %41 azalır, faiz iki katından fazla artar. Oran örnektir; vergi ve masraf dahil değildir.'] }],
    faq: [
      { question: 'Banka neden daha yüksek taksit söylüyor?', answer: 'Tüketici kredilerinde faizin üstüne vergi ve fon, ayrıca tahsis ücreti ve sigorta eklenebilir. Sözleşme öncesi formdaki yıllık maliyet oranına bakın.' },
      { question: 'Erken ödeme faizi azaltır mı?', answer: 'Kalan anapara azaldığı için evet. Kesintiyi ve varsa tazminatı bankadan yazılı isteyin.' },
    ],
  },
};

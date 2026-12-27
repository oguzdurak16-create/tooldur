import type { BlogPost } from './blogPosts';

export type BlogText = Pick<BlogPost, 'description' | 'intro' | 'sections' | 'faq'>;

export const BLOG_TEXTS_UPDATED = '2026-12-27';

/** Türkçe blog yazılarının metni. Her yazı sorunun cevabıyla başlar ve kendi sayısal örneğini taşır. */
export const blogTexts: Record<string, BlogText> = {
  'mil-delik-toleransi-h7-h8-h6-js9-nedir': {
    description: 'H7, H8, h6 ve JS9 kodları Ø25 milde kaç mikron eder? Hangisi delikte, hangisi milde ve kama kanalında kullanılır?',
    intro: ['Resimde “Ø25 H7” yazıyorsa delik 25,000 ile 25,021 mm arasında olmalıdır. Harf, payın anma ölçüsünün neresinde durduğunu; sayı, payın ne kadar geniş olduğunu söyler. Büyük harf deliğe, küçük harf mile aittir.'],
    sections: [
      { heading: 'Ø25 için dört kodun karşılığı', body: ['Aynı çapta kodlar yan yana gelince fark görünür. Çap büyüdükçe mikronlar da büyür; bu listeyi başka çapta kullanmayın.'], list: ['Delik H7: 0 / +21 µm. Rulman ve burç yuvaları, merkezleyen delikler.', 'Delik H8: 0 / +33 µm. Kasnak ve kapak gibi daha rahat parçalar.', 'Mil h6: −13 / 0 µm. Taşlanmış miller.', 'Mil h8: −33 / 0 µm. Tornada biten miller ve çekme çubuklar.'] },
      { heading: 'JS9 neden kama kanalında çıkar?', body: ['JS9 payı iki yana eşit böler. 8 mm genişliğindeki göbek kanalında bu ±18 µm’dir. Kama h9 toleransla satıldığı için kanala elle ya da hafif çekiçle girer. Mil kanalında N9 yazılır: 0 / −36 µm. Kama milde biraz sıkı durur, göbek üstünden kayar.'] },
      { heading: 'Kodu seçmeden önce tek soru', body: ['Parça sökülecek mi, dönecek mi, yoksa hiç kımıldamayacak mı? Kayacaksa milde g6, elle takılıp merkezleyecekse h6, preslenecekse p6 ile başlayın. Delik üç durumda da H7 kalır; böylece tek rayba ve tek mastar yeter.'] },
    ],
    faq: [
      { question: 'H7 her delik için doğru mu?', answer: 'Hayır. Cıvata boşluk deliğine H7 yazmak parçayı boşuna pahalılaştırır; orada genel tolerans yeter.' },
      { question: 'H8, H7’den kötü mü?', answer: 'Hayır, yalnız payı daha geniştir. Matkap ve torna ile daha kolay tutar.' },
    ],
  },
  'kama-kanali-hesaplama-mil-capina-gore-kama-olcusu': {
    description: 'Mil çapına göre kama kanalı genişliği, yüksekliği, tolerans çağrısı ve teknik resim notu nasıl belirlenir? Makine tasarımı için pratik kama kanalı rehberi.',
    intro: ['Kama kesiti mil çapından, kama boyu torktan seçilir. Ø25 mil 22–30 mm aralığına düşer ve 8 × 7 mm kama alır. Bu kadarı tablodan okunur; boy için küçük bir hesap gerekir.'],
    sections: [
      { heading: 'Ø25 mil, 150 Nm: kama kaç mm uzun olmalı?', body: ['Kamaya gelen kuvvet 2 × 150 / 0,025 = 12.000 N’dur. Göbek tarafında kamanın 3 mm’si çalışır. Çelik göbekte 100 MPa yüzey basıncı kabul edilirse çalışan boy 12.000 / (3 × 100) = 40 mm olur.', 'Uçları yuvarlak A tipi kamada yuvarlak kısımlar yük almaz. Genişlik kadar ekleyin: 48 mm. Bir üst standart boy 50 mm’dir. Göbek 50 mm’den kısaysa mil çapını büyütmek ya da iki kama kullanmak gerekir.'] },
      { heading: 'Resme ne yazılır?', body: ['“Kama kanalı açılacak” notu tezgâhtaki kişiye hiçbir ölçü vermez. Mil için genişlik 8 N9, derinlik 4,0 +0,2; göbek için genişlik 8 JS9, derinlik 3,3 +0,2 yazın. Derinliği kanal tabanından karşı yüzeye verirseniz kumpasla kolay ölçülür: milde 25 − 4 = 21 mm.'] },
      { heading: 'Kama eziliyorsa', body: ['Dur-kalk ve ters dönüşte kama her seferinde bir yanağa çarpar. Boşluk büyüdükçe darbe de büyür. Bu durumda kanalları P9 yapın veya sıkma bileziğine geçin. Daha sert kama tek başına çözüm değildir; o zaman göbek ezilir.'] },
    ],
    faq: [
      { question: 'Kama yalnız mil çapına göre seçilir mi?', answer: 'Kesiti evet, boyu hayır. Boy torktan ve göbek malzemesinden çıkar.' },
      { question: 'Tolerans yazılmazsa ne olur?', answer: 'Kanal genel toleransla açılır. 8 mm’lik ölçüde bu ±0,2 mm’ye kadar oynayabilir; kama ya girmez ya da sallanır.' },
    ],
  },
  'kilavuz-matkap-capi-nasil-hesaplanir-metrik-dis-tablosu': {
    description: 'Metrik vida için kılavuz matkap çapı, hatve, ön delik ve diş toleransı nasıl seçilir? M6, M8, M10, M12 gibi ölçüler için pratik açıklama.',
    intro: ['Matkap çapı = vida çapı − hatve. M8 × 1,25 için 8 − 1,25 = 6,75 mm; piyasada bulunan 6,8 mm matkap kullanılır. Kural bütün metrik dişlerde aynıdır, değişen yalnız hatvedir.'],
    sections: [
      { heading: 'Aynı M10, üç ayrı matkap', body: ['Hatve küçüldükçe diş sığlaşır ve delik büyür. Matkabı “M10” yazısına bakıp almak bu yüzden yanıltır.'], list: ['M10 × 1,5: 8,5 mm.', 'M10 × 1,25: 8,8 mm.', 'M10 × 1,0: 9,0 mm.'] },
      { heading: 'Kör delikte iki derinlik vardır', body: ['Resimde diş derinliği ile matkap derinliği ayrı yazılır. M10’da 20 mm tam diş istiyorsanız delik en az 27 mm olmalıdır; kılavuzun ucundaki konik ağız tam diş açmaz. Matkabın sivri ucu bunun da altına iner.'] },
      { heading: 'Kılavuz neden kırılır?', body: ['Çoğu kırılma tek bir nedenden değil, ikisinin birleşmesinden olur. Şunlara sırayla bakın:'], list: ['Delik dar: matkap körelmiş veya yanlış alınmış olabilir.', 'Talaş çıkamıyor: kör delikte helis kanallı, açık delikte uçtan iten kılavuz kullanın.', 'Kılavuz dibe vuruyor: delik derinliğini ölçün.', 'Eksen kaçık: kılavuzu elle değil, delikle aynı bağlamada çekin.'] },
    ],
    faq: [
      { question: 'D − P hesabı ince dişte de geçerli mi?', answer: 'Evet. M12 × 1,25 için 12 − 1,25 = 10,75 mm; 10,8 mm matkap kullanılır.' },
      { question: 'Resimde yalnız M10 yazıyorsa hatve kaçtır?', answer: 'Kaba diştir, yani 1,5 mm. İnce diş isteniyorsa hatvenin yazılması gerekir.' },
    ],
  },
  'teknik-resimde-yuzey-puruzlulugu-ra-rz-nedir': {
    description: 'Ra ve Rz neyi ölçer, aynı Ra değerindeki iki yüzey neden farklı davranır, resimde hangi yüzeye ne yazılır?',
    intro: ['Ra, yüzeydeki iniş çıkışların ortalamasıdır. Rz ise en yüksek tepeler ile en derin çukurlar arasındaki mesafeye bakar. Tek bir derin çizik Ra’yı neredeyse değiştirmez ama Rz’yi büyütür.'],
    sections: [
      { heading: 'Aynı Ra, farklı sonuç', body: ['Taşlanmış bir yüzeyle ince tornalanmış bir yüzey Ra 0,8 olarak ölçülebilir. Tornalananda düzenli bir vida izi vardır; dönen keçenin altında yağı dışarı taşıyabilir. Sızdırmaz yüzeylerde bu yüzden yalnız Ra yazmak yetmez. Rz sınırı ve izin yönü de yazılır.'] },
      { heading: 'Her yüzeye değil, çalışan yüzeye', body: ['Bir flanşta conta yüzeyi, merkezleme çapı ve cıvata oturma yeri çalışır. Kalan yüzeylere antetin yanında tek bir genel değer verin. Her yüzeye Ra 1,6 yazmak, dışarıdan bakılan kenarı bile ikinci pasoya sokar.'] },
      { heading: 'Üç küçük kontrol', body: ['Resmi göndermeden önce şunlara bakın:'], list: ['Toleransı 20 µm olan yüzeye Ra 6,3 yazılmış mı? Pürüz toleransın yarısını yer.', 'Kaplanacak yüzeyde değer kaplamadan önce mi, sonra mı geçerli?', 'Döküm veya sac yüzeyde işleme istenmiyorsa “talaş kaldırılmaz” işareti konmuş mu?'] },
    ],
    faq: [
      { question: 'Ra küçükse yüzey daha mı iyi?', answer: 'Daha düzgündür, daha iyi olması görevine bağlıdır. Kaymalı yatakta çok parlak yüzey yağı tutamaz.' },
      { question: 'Rz, Ra’nın kaç katıdır?', answer: 'Çoğu işlenmiş yüzeyde 4–7 katı arasındadır. Kesin bir çevirme katsayısı yoktur.' },
    ],
  },
  'm8-kilavuz-matkap-capi-kac-mm': {
    description: 'M8 kılavuz çekmeden önce hangi matkap çapı seçilir, kör delikte nelere dikkat edilir ve teknik resimde nasıl belirtilir?',
    intro: ['M8 kaba diş için 6,8 mm matkap kullanılır. Hatvesi 1,25 mm’dir. İnce diş M8 × 1,0 için 7,0 mm matkap gerekir. Cıvatanın içinden rahat geçeceği boşluk deliği ise 9 mm’dir; bu üçünü karıştırmayın.'],
    sections: [{ heading: 'Delik derinliği', body: ['Çelikte 8–10 mm tam diş M8 için yeterlidir. Alüminyumda 16 mm dolayında tutun. Kör delikte buna yaklaşık 6 mm ekleyerek delin; kılavuzun ağzı ve talaş bu boşluğa ihtiyaç duyar.'] }],
    faq: [
      { question: '6,8 mm matkap yoksa 7,0 mm olur mu?', answer: '7,0 mm, 6H üst sınırı olan 6,912 mm’yi aşar. Diş açılır ama sığ kalır. 6,7 mm daha güvenlidir; kılavuzu yağlayıp yavaş çekin.' },
      { question: 'M8 diş adımı kaç mm?', answer: 'Kaba dişte 1,25 mm, yaygın ince dişte 1,0 mm’dir.' },
    ],
  },
  'm10-kilavuz-matkap-capi-kac-mm': {
    description: 'M10 kılavuz için matkap çapı nasıl seçilir, kaba ve ince diş farkı nedir, teknik çizimde hangi notlar verilmelidir?',
    intro: ['M10 kaba diş için 8,5 mm matkap kullanılır; hatve 1,5 mm’dir. Otomobil parçalarında sık görülen M10 × 1,25 ince dişte matkap 8,8 mm, M10 × 1,0’da 9,0 mm’dir. Boşluk deliği 11 mm’dir.'],
    sections: [{ heading: 'Hatveyi nasıl anlarsınız?', body: ['Elinizdeki cıvatanın on dişini kumpasla ölçüp ona bölün. 15 mm çıkıyorsa hatve 1,5, 12,5 mm çıkıyorsa 1,25’tir. Tek dişi ölçmeye çalışmak 0,25 mm farkı kaçırtır.'] }],
    faq: [
      { question: 'M10 ince diş için 8,5 mm kullanılır mı?', answer: 'Hayır. Delik dar kalır ve kılavuz zorlanır. M10 × 1,25 için 8,8 mm kullanın.' },
      { question: 'M10 cıvatanın boşluk deliği kaç mm?', answer: 'Orta sınıfta 11 mm’dir. Hassas merkezleme isteniyorsa 10,5 mm yapılır.' },
    ],
  },
  'h7-tolerans-tablosu-nasil-okunur': {
    description: 'H7 tablosunda satır nasıl seçilir? 30 mm hangi aralıkta sayılır, 40 mm deliğin sınırları kaçtır, delik nasıl ölçülür?',
    intro: ['H7’de alt sınır her zaman anma ölçüsüdür. Üst sınıra eklenecek mikronu tablo verir ve bu sayı çapa göre değişir: Ø10’da 15, Ø25’te 21, Ø40’ta 25, Ø100’de 35 µm.'],
    sections: [{ heading: 'Tabloyu üç adımda okuyun', body: ['En sık hata satır seçimindedir. Aralıkların üst ucu satıra dahildir, alt ucu değildir.'], list: ['Çapın düştüğü aralığı bulun.', 'H7 sütunundaki üst sapmayı okuyun; alt sapma sıfırdır.', 'Mikronu 1000’e bölüp anma ölçüsüne ekleyin.'] }],
    faq: [
      { question: 'H7’deki 7 neyi gösterir?', answer: 'Payın genişliğini. H6 daha dar, H8 daha geniştir; üçü de sıfırdan başlar.' },
      { question: 'H7 matkapla tutar mı?', answer: 'Hayır. Matkaptan sonra raybalama, hassas delik işleme veya taşlama gerekir.' },
    ],
  },
  'rulman-yatagi-toleransi-nasil-secilir': {
    description: 'Dönen bilezik sıkı, duran bilezik rahat takılır. 6206 rulman için mil ve yuva toleransı sayılarla.',
    intro: ['Kural tek cümledir: yüke göre dönen bilezik sıkı, duran bilezik rahat takılır. Elektrik motorunda mil döner; iç bilezik sıkı, dış bilezik kayar geçirilir. Araba tekeri göbeğinde ise dönen dış bileziktir ve düzen tersine döner.'],
    sections: [{ heading: 'Rahat takılan dönen bilezik neden bozulur?', body: ['Boşluk kaldığında iç bilezik mil üstünde her turda biraz geri kalır. Bu yürüme, yüzeyi parlatır ve kahverengi toz bırakır. Rulman sağlam olsa bile mil aşınır. Sökülen milde böyle bir iz varsa yeni rulman takmadan önce mil ölçüsünü düzeltin.'] }],
    faq: [
      { question: 'Yuvaya H7 yazmak yeterli mi?', answer: 'Duran dış bilezikte çoğu zaman evet. Yuvanın ovalliğini, omuz dikliğini ve yüzeyini de resimde sınırlayın.' },
      { question: 'Rulman çekiçle takılır mı?', answer: 'Sıkı takılan bileziğe borudan yapılmış bir takozla veya presle basın. Kuvvet bilyalardan geçerse bilezikte iz kalır.' },
    ],
  },
  'civata-sikma-torku-nasil-hesaplanir': {
    description: 'T = K × F × d formülü adım adım: ön yük nasıl bulunur, K nereden gelir, tork neden yağla değişir?',
    intro: ['Sıkma torku üç sayının çarpımıdır: T = K × F × d. F cıvatada istediğiniz ön yük, d cıvata çapı, K ise sürtünmenin payıdır. Çap ve ön yük bellidir; hesabı oynatan K’dir.'],
    sections: [
      { heading: 'M12 8.8 cıvata için adım adım', body: ['M12’nin gerilme alanı 84,3 mm²’dir. 8.8 sınıfında akma 640 MPa’dır ve %75’i hedeflenir: F = 0,75 × 640 × 84,3 = 40.464 N, yani yaklaşık 4 ton.', 'Kuru, kaplamasız çelikte K = 0,20 alınırsa T = 0,20 × 40.464 × 0,012 = 97 Nm çıkar.'] },
      { heading: 'Tork anahtarı doğruyken bağlantı neden gevşer?', body: ['Anahtar yalnız dönmeye karşı direnci ölçer. Paslı diş, bozuk rondela veya boyalı yüzey direnci artırır; anahtar “tamam” der ama cıvata yeterince gerilmemiştir. Boyayı oturma yüzeyinden kazıyın, dişleri temizleyin ve ilk çalışmadan sonra torku yeniden kontrol edin.'] },
    ],
    faq: [
      { question: 'K değeri nereden alınır?', answer: 'Kuru çelikte 0,20, yağlı veya yağlayıcı kaplamalıda 0,12–0,16 başlangıçtır. Kesin değer deneyle bulunur.' },
      { question: 'Alüminyum gövdede aynı tork kullanılır mı?', answer: 'Çoğu zaman hayır. Zayıf olan cıvata değil, alüminyumdaki diştir. Diş boyunu uzatın veya çelik burç dişi kullanın.' },
    ],
  },
  'ra-3-2-yuzey-puruzlulugu-ne-demek': {
    description: 'Teknik resimde Ra 3.2, Ra 1.6 ve Ra 6.3 değerlerinin anlamı, kullanım yerleri ve imalat etkileri.',
    intro: ['Ra 3,2, yüzey profilinin ortalama çizgiden ortalama 3,2 µm saptığını söyler. İyi bir tornalama veya frezeleme ile tek ince pasoda çıkar. Tırnakla bakınca iz hissedilir, ama yüzey pürüzlü görünmez.'],
    sections: [
      { heading: '6,3 – 3,2 – 1,6: bir basamak ne değiştirir?', body: ['Her basamak bir öncekinin yarısıdır.'], list: ['Ra 6,3: kaba paso izi görünür. Boşta kalan yüzey, cıvata oturma yeri.', 'Ra 3,2: ince paso. Kapak, flanş, kama kanalı yanağı.', 'Ra 1,6: düşük ilerleme veya temiz kesici ağız ister. Statik conta yüzeyi, kayan yüzey.'] },
      { heading: 'Atölyede nasıl kontrol edilir?', body: ['Yüzey numuneleriyle tırnak karşılaştırması 6,3 ile 3,2’yi ayırmaya yeter. 1,6 ve altında cihaz kullanın. Cihazı işleme izine dik gezdirin; iz boyunca ölçerseniz sonuç olduğundan iyi görünür.'] },
    ],
    faq: [
      { question: 'Ra 3,2 taşlama ister mi?', answer: 'Hayır. Torna ve freze yeterlidir. Taşlama genellikle Ra 0,8 ve altı için gerekir.' },
      { question: 'Resimdeki yalnız “3,2” ne demek?', answer: 'Eski resimlerde çoğunlukla Ra’dır. Güncel gösterimde parametrenin adı da yazılır: Ra 3,2.' },
    ],
  },
  'sac-bukum-k-faktoru-nedir': {
    description: 'K faktörü, bükülen sacda boyu değişmeyen çizginin yeridir. Yanlış K her bükümde kaç mm hata yapar?',
    intro: ['Sac bükülünce dış yüz uzar, iç yüz kısalır. Aradaki bir çizginin boyu değişmez. K faktörü bu çizginin iç yüzeye uzaklığının sac kalınlığına oranıdır. 2 mm sacda K = 0,42 ise çizgi iç yüzeyden 0,84 mm içeridedir.'],
    sections: [
      { heading: 'Yanlış K ne kadar hata yapar?', body: ['2 mm sac, 2 mm iç radius ve 90° için K 0,42’den 0,33’e inerse büküm payı 4,46’dan 4,18 mm’ye düşer. Tek bükümde 0,28 mm fark önemsiz görünür. Altı bükümlü bir kutuda 1,7 mm olur ve kapak oturmaz.'] },
      { heading: 'CAD’deki değer neden tutmaz?', body: ['Programların hazır değeri belirli bir kalıp içindir. Siz daha geniş V kalıpta bükerseniz iç radius büyür, K de değişir. Her malzeme ve kalınlık için bir deneme parçası büküp tabloyu kendi kalıplarınıza göre doldurun.'] },
    ],
    faq: [
      { question: 'K 0,5’ten büyük olabilir mi?', answer: 'Havada bükümde pratikte 0,5’i geçmez. 0,5, çizginin tam ortada kaldığı çok geniş radius durumudur.' },
      { question: 'K ile Y faktörü aynı şey mi?', answer: 'Hayır. Bazı CAD programları Y kullanır; Y = K × π / 2’dir. Birini ötekinin kutusuna yazmak açınımı bozar.' },
    ],
  },
  'teknik-resimde-genel-tolerans-nasil-yazilir': {
    description: 'Genel tolerans notu hangi ölçüleri kapsar, ISO 2768-m kaç mm eder ve zincir ölçüde hata nasıl toplanır?',
    intro: ['Antetteki “ISO 2768-m” notu, yanında tolerans yazmayan her uzunluk ve açı ölçüsüne sınır getirir. 25 mm için bu ±0,2, 100 mm için ±0,3 mm’dir. Yanında tolerans yazan ölçüde o değer geçerlidir.'],
    sections: [{ heading: 'Genel tolerans neye yetmez?', body: ['Delikler arası mesafe, rulman yuvası ve birbirine oturan yüzeyler özel tolerans ister. Kontrol etmenin kolay yolu şudur: ölçü ±0,3 mm oynarsa parça yine çalışır mı? Cevap hayırsa toleransı ölçünün yanına yazın.'] }],
    faq: [
      { question: 'f, m, c ve v harfleri ne demek?', answer: 'Sırasıyla ince, orta, kaba ve çok kaba sınıflardır. Talaşlı parçalarda m, kaynaklı ve sac işlerinde c yaygındır.' },
      { question: 'Kaynaklı parçada ISO 2768 kullanılır mı?', answer: 'Kaynaklı konstrüksiyonun kendi standardı vardır: ISO 13920.' },
    ],
  },
  'segman-kanali-olcusu-nasil-belirlenir': {
    description: 'İç ve dış segman kanalı tasarımında kanal genişliği, kanal çapı, boşluk ve teknik resim kontrol notları.',
    intro: ['Segman kanalı hesaplanmaz, segmanın standardından okunur. Dış segman için DIN 471, iç segman için DIN 472 her çapa kanal çapını, genişliğini ve toleransını verir. Hesap, omzun yükü taşıyıp taşımadığını görmek için yapılır.'],
    sections: [{ heading: 'Kanal neden segmandan geniştir?', body: ['1,5 mm’lik segmana 1,6 mm kanal açılır. Aradaki pay montaj içindir. Parçanın eksende hiç oynamaması gerekiyorsa kanalı daraltmayın; araya ayar pulu koyun.'] }],
    faq: [
      { question: 'Segman ters takılabilir mi?', answer: 'Pres kesilen segmanın bir yüzü keskin, öteki hafif yuvarlaktır. Yük, keskin kenarın kanal yanağına dayandığı yönden gelmelidir.' },
      { question: 'Segman yeniden kullanılır mı?', answer: 'Açılırken fazla gerilen segman eski çapına dönmez. Kanalda dönüyorsa yenisini takın.' },
    ],
  },
  'kaynak-sembolu-ve-kaynak-notu-nasil-yazilir': {
    description: 'Kaynak sembolündeki a ve z, kesikli dikiş yazımı ve çoğu resimde unutulan bilgiler.',
    intro: ['Kaynak sembolü üç soruyu cevaplar: dikiş nerede, ne kadar kalın, ne kadar uzun. Okun ucu birleşimi gösterir. Köşe kaynağında sayının önündeki a boğazı, z dik kenarı anlatır.'],
    sections: [{ heading: 'Sembole sığmayanlar', body: ['Sembol dikişin sırasını ve temizliğini söylemez. Gerekiyorsa şunları nota yazın:'], list: ['İşlenecek yüzeyler kaynaktan önce mi, sonra mı işlenecek?', 'Hangi ölçü kaynak sonrası kontrol edilecek?', 'Sıçrantı ve cüruf temizlenecek mi, dikiş taşlanacak mı?', 'Kabul seviyesi nedir (örneğin ISO 5817-C)?'] }],
    faq: [
      { question: 'Yalnız “kaynatılacak” yazmak yeterli mi?', answer: 'Hayır. Kalınlığı ve boyu kaynakçı seçmek zorunda kalır; dikiş ya zayıf ya da gereksiz büyük olur.' },
      { question: 'Ok çizgisindeki küçük daire ne demek?', answer: 'Dikişin parçanın çevresini tamamen dolaştığını gösterir.' },
    ],
  },
  'm6-kilavuz-matkap-capi-kac-mm': {
    description: 'M6 × 1,0 için 5,0 mm, M6 × 0,75 için 5,2 mm matkap. İnce sacda M6 dişin neden sıyrıldığı.',
    intro: ['M6 kaba diş için 5,0 mm matkap kullanılır; hatve 1,0 mm’dir. M6 × 0,75 ince dişte 5,2 mm’lik matkap alınır. Cıvatanın geçeceği boşluk deliği 6,6 mm’dir.'],
    sections: [{ heading: 'Küçük kılavuzu kırmamak', body: ['M6 kılavuz elde kolay kırılır. Yarım tur ilerletip çeyrek tur geri alın; talaş kopar. Kılavuz kolunu iki elle dengeli tutun. Tek elle yana basmak, torktan önce kılavuzu eğerek kırar.'] }],
    faq: [
      { question: 'M6 diş adımı kaç mm?', answer: 'Kaba dişte 1,0 mm. Yaygın ince diş 0,75 mm’dir.' },
      { question: 'Sert çelikte 5,0 yerine 5,1 mm olur mu?', answer: 'Evet, 6H üst sınırı 5,153 mm’dir. 5,1 mm kılavuzun yükünü belirgin azaltır.' },
    ],
  },
  'm12-kilavuz-matkap-capi-kac-mm': {
    description: 'M12 × 1,75 kaba diş ve M12 ince dişlerde hatveye göre kılavuz matkap çaplarını karşılaştırın.',
    intro: ['M12 kaba diş için 10,2 mm matkap kullanılır; hatve 1,75 mm’dir. M12 × 1,5 için 10,5 mm, M12 × 1,25 için 10,8 mm gerekir. Boşluk deliği 13,5 mm’dir.'],
    sections: [{ heading: 'Hangi hatve nerede çıkar?', body: ['Çelik konstrüksiyon ve genel makinede 1,75 beklenir. Bijon, fren ve hidrolik bağlantılarında 1,5 ve 1,25 yaygındır. Sökülen cıvatanın yerine yenisini alırken hatve tarağı kullanın; yanlış hatve ilk iki turda elle girer.'] }],
    faq: [
      { question: 'M12 × 1,5 için 10,2 mm kullanılır mı?', answer: 'Delik dar kalır, kılavuz zorlanır ve kırılabilir. 10,5 mm kullanın.' },
      { question: 'M12 diş adımı kaç mm?', answer: 'Kaba dişte 1,75 mm’dir.' },
    ],
  },
  'm16-kilavuz-matkap-capi-kac-mm': {
    description: 'M16 kaba ve ince dişlerde kılavuz matkap çapı, diş adımı ve bağlantı boşluk deliği değerlerini görün.',
    intro: ['M16 kaba diş için 14,0 mm matkap kullanılır; hatve 2,0 mm’dir. M16 × 1,5 ince dişte 14,5 mm gerekir. Boşluk deliği 17,5 mm’dir.'],
    sections: [{ heading: 'Önce küçük delik gerekir mi?', body: ['El breyzi ve küçük sütunlu matkapta 14 mm’yi doğrudan delmek zorlar. Matkabın ortası kesmez, malzemeyi ezer. 5–6 mm kılavuz delik bu direnci azaltır. Deliği bundan büyük açmayın; matkap ağızları takılır ve çapı bozar.'] }],
    faq: [
      { question: 'M16 diş adımı kaç?', answer: 'Kaba dişte 2,0 mm, yaygın ince dişte 1,5 mm’dir.' },
      { question: 'M16 cıvata için delik 17 mm olur mu?', answer: 'Hassas sınıfta evet. Birden çok delik karşılaşacaksa 17,5 mm montajı kolaylaştırır.' },
    ],
  },
  'm20-kilavuz-matkap-capi-kac-mm': {
    description: 'M20 × 2,5 için 17,5 mm, × 2,0 için 18,0 mm, × 1,5 için 18,5 mm matkap ve gereken diş derinliği.',
    intro: ['M20 kaba diş için 17,5 mm matkap kullanılır; hatve 2,5 mm’dir. M20 × 2,0 için 18,0 mm, M20 × 1,5 için 18,5 mm gerekir. Boşluk deliği 22 mm’dir.'],
    sections: [{ heading: 'Elle mi, tezgâhta mı?', body: ['M20 kılavuz çelikte kabaca 100 Nm’nin üstünde tork isteyebilir. Üçlü takımla elle açılır ama ağırdır. Tezgâhta diş frezesi daha rahattır: takım kırılsa bile delikte sıkışmaz, parça kurtulur.'] }],
    faq: [
      { question: 'M20 diş adımı kaç mm?', answer: 'Kaba dişte 2,5 mm’dir.' },
      { question: '17,5 mm yerine 18 mm delinirse?', answer: 'M20 × 2,5’te 6H üst sınırı 17,744 mm’dir. 18 mm bunu aşar; diş sığ kalır ve yük altında sıyrılabilir.' },
    ],
  },
  'm30-hatve-kilavuz-matkap-capi': {
    description: 'M30 kaba diş hatvesi, M30 × 3,5 kılavuz matkap çapı ve M30 × 2 ince diş ön delik değerlerini görün.',
    intro: ['M30 kaba dişin hatvesi 3,5 mm’dir ve 26,5 mm matkap ister. M30 × 2 ince dişte matkap 28,0 mm’dir. Boşluk deliği 33 mm’dir.'],
    sections: [{ heading: 'Kaba mı, ince mi?', body: ['İnce diş aynı çapta daha kalın bir vida gövdesi bırakır ve daha hassas ayarlanır; mil somunlarında bu yüzden seçilir. Kaba diş kir ve ezilmeye daha dayanıklıdır ve hızlı takılır. Şantiyede sökülüp takılan ankraj ve bağlantılarda kaba diş kullanın.'] }],
    faq: [
      { question: 'M30 hatve kaç mm?', answer: 'Kaba dişte 3,5 mm’dir. İnce dişlerde 2,0 mm yaygındır.' },
      { question: 'M30 somunun anahtar ağzı kaç?', answer: 'ISO ölçüsünde 46 mm’dir.' },
    ],
  },
  'h7-g6-gecme-nedir-nerede-kullanilir': {
    description: 'H7/g6 kayan ama sallanmayan bir geçmedir. Ø25, Ø50 ve Ø80 için en az ve en çok boşluk değerleri.',
    intro: ['H7/g6’da mil deliğe elle girer, kayar ve fark edilir biçimde sallanmaz. Mil her zaman delikten küçüktür; en sıkı durumda bile birkaç mikron yağ boşluğu kalır.'],
    sections: [
      { heading: 'Çapa göre boşluk', body: ['İlk sayı en küçük, ikincisi en büyük boşluktur.'], list: ['Ø25: 7–41 µm.', 'Ø50: 9–50 µm.', 'Ø80: 10–59 µm.'] },
      { heading: 'Nerede iyi, nerede kötü?', body: ['Delme aparatındaki değişken burçlarda, kaydırılan dişlilerde ve elle takılan merkezleme pimlerinde iyi çalışır. Sürekli hızlı dönen kaymalı yatakta boşluk azdır; mil ısınınca sarabilir. Orada H8/f7 gibi daha geniş bir geçme seçilir.'] },
      { heading: 'Mil neden yine de sıkışır?', body: ['Boşluk yalnız çapı anlatır. 100 mm uzunluktaki delik 20 µm eğriyse 7 µm boşluk işe yaramaz. Uzun yataklamalarda silindiriklik yazın veya deliğin ortasını boşaltıp iki uçta kısa yüzey bırakın.'] },
    ],
    faq: [
      { question: 'H7/g6 her zaman boşluklu mudur?', answer: 'Evet. g harfinde milin üst sınırı anma ölçüsünün altındadır.' },
      { question: 'Rulman miline g6 yazılır mı?', answer: 'İç bilezik dönmüyorsa yazılabilir. Dönen iç bilezikte k5 veya k6 gibi sıkı bir geçme gerekir.' },
    ],
  },
  'h7-h6-gecme-nedir-bosluk-ve-montaj': {
    description: 'H7/h6 geçmenin sınır ölçüleri, sıfıra yaklaşan minimum boşluk, montaj davranışı ve makine tasarımındaki kullanım alanları.',
    intro: ['H7/h6, sallanmadan merkezleyen ve yine de sökülebilen parçalar içindir. Ø25’te boşluk 0 ile 34 µm, Ø50’de 0 ile 41 µm arasındadır. Alt uç sıfır olduğu için temiz ve hafif yağlı yüzey ister.'],
    sections: [
      { heading: 'Çinko kaplama geçmeyi değiştirir', body: ['Mile 8 µm çinko kaplanırsa çap 16 µm büyür, çünkü kaplama iki yandan gelir. Boşluk −16 ile +18 µm arasına kayar. Yani parçaların bir kısmı artık çakılarak girer. Resme “ölçüler kaplama sonrasıdır” yazın ya da mili kaplama payı bırakarak işleyin.'] },
      { heading: 'h6 mı, g6 mı?', body: ['Parça bir kez takılıp yerinde duracaksa h6 daha iyi merkezler. Çalışırken eksende kayacaksa g6 seçin. h6’da bazı miller hiç boşluksuz çıkar ve kuru kayarken sarar.'] },
    ],
    faq: [
      { question: 'H7/h6 pres geçme midir?', answer: 'Hayır. Sınır durumda bile sıkılık yoktur, yalnız boşluk sıfıra iner.' },
      { question: 'Parça dar deliğe girmiyorsa ne yapılır?', answer: 'Zorlamayın. Çapak ve yüzey kirini temizleyin, parçaları aynı sıcaklığa getirin, sonra çapı ölçün.' },
    ],
  },
  '90-derece-sac-bukum-acinimi-nasil-hesaplanir': {
    description: '80 × 50 mm, 2 mm sac L parçanın açınımı iki ayrı yolla: büküm payı ve büküm düşümü aynı 126,46 mm’yi verir.',
    intro: ['Dış ölçüleri 80 ve 50 mm olan, 2 mm sacdan bir L parça düşünün. Kesim boyu 130 mm değildir. Köşe iki kez sayılır ve bükülen bölge kısalır; doğru boy 126,46 mm’dir.'],
    sections: [
      { heading: 'Birinci yol: düz kenarlar + yay', body: ['İç radius 2 mm ve K = 0,42 olsun. Köşenin her yanından R + t = 4 mm düşülür: düz kenarlar 76 ve 46 mm kalır. Yayın boyu π / 2 × (2 + 0,42 × 2) = 4,46 mm’dir. Toplam 76 + 46 + 4,46 = 126,46 mm.'] },
      { heading: 'İkinci yol: dış ölçüler − büküm düşümü', body: ['Düşüm 2 × 4 − 4,46 = 3,54 mm’dir. 80 + 50 − 3,54 yine 126,46 mm verir. Büküm tabloları bu ikinci sayıyı yazar. İki yol farklı sonuç veriyorsa ölçülerden biri içten, öteki dıştan alınmıştır.'] },
      { heading: 'Parça yine de tutmuyorsa', body: ['Bükülmüş parçada iç radiusu radius mastarıyla ölçün. 2 yerine 3 mm çıktıysa kalıbınız daha geniştir. Hesabı gerçek radiusla yenileyin; K’yi rastgele değiştirmek bir sonraki parçada başka hata yaratır.'] },
    ],
    faq: [
      { question: '90° dışındaki açılarda ne değişir?', answer: 'Yay boyu açıyla orantılıdır. 45° bükümde aynı değerlerle 2,23 mm olur; kenarlardan düşülen miktar da küçülür.' },
      { question: 'Sıfır radius girilebilir mi?', answer: 'Havada bükümde sıfır radius oluşmaz. V kalıbın verdiği gerçek radiusu girin.' },
    ],
  },
  'sac-kalinligina-gore-v-kalip-nasil-secilir': {
    description: 'Abkant bükümde V kalıp açıklığı, iç radius, minimum flanş, tonaj ve malzeme dayanımı arasındaki ilişkiyi pratik olarak öğrenin.',
    intro: ['İnce sacda V açıklığı için ilk tahmin kalınlığın 8 katıdır: 2 mm sacda V16. Sonra parçanın en kısa kenarına bakılır. Kenar kalıbın içine düşüyorsa daha dar kalıp gerekir.'],
    sections: [
      { heading: 'V12 ile V16 yan yana', body: ['2 mm S235 sac, 1 m büküm boyu için:'], list: ['V16: 139 kN, iç radius 2,6 mm, en kısa kenar 11,2 mm.', 'V12: 185 kN, iç radius 1,9 mm, en kısa kenar 8,4 mm.'] },
      { heading: 'Paslanmaza geçince', body: ['Paslanmazın çekme dayanımı 600 MPa dolayındadır. Aynı V16 kalıpta kuvvet 139’dan 231 kN’a çıkar ve sac daha çok geri yaylanır. 8 × t yerine 10 × t ile başlamak hem tonajı hem kalıp izini azaltır.'] },
      { heading: 'Kalıbın kendi sınırı', body: ['Kalıbın üstünde ton/metre değeri yazar. 200 mm’lik kısa bir parçada toplam kuvvet küçüktür ama metreye düşen yük aynıdır. Makine göstergesi rahatken kalıp çatlayabilir.'] },
    ],
    faq: [
      { question: '8 × t kuralı kalın sacda da geçerli mi?', answer: 'Yaklaşık 10 mm’den sonra 10–12 × t kullanılır; dar kalıp sacın dışını çatlatabilir.' },
      { question: 'Kenar çok kısaysa ne yapılır?', answer: 'Dar kalıp yetmiyorsa kenarı uzun bırakıp bükümden sonra kesin ya da önce büküp sonra lazerde kısaltın.' },
    ],
  },
  'm6-m8-m10-m12-civata-torku-nasil-belirlenir': {
    description: 'M6, M8, M10 ve M12 için 8.8 ve 10.9 sınıfı sıkma torkları. Değerlerin hangi kabulle geçerli olduğu.',
    intro: ['Tork için önce cıvatanın kafasındaki sayıya bakın. Aynı M10’da 8.8 sınıfı yaklaşık 56 Nm, 10.9 sınıfı 78 Nm ister. Üzerinde sayı yoksa cıvatayı 8.8 saymayın.'],
    sections: [
      { heading: 'Başlangıç değerleri', body: ['Kuru montaj (K = 0,20) ve anma akmasının %75’i kadar ön yük için, 8.8 / 10.9 sırasıyla:'], list: ['M6: 11,6 / 16,3 Nm.', 'M8: 28,1 / 39,5 Nm.', 'M10: 55,7 / 78,3 Nm.', 'M12: 97,1 / 136,6 Nm.'] },
      { heading: 'Tabloyu ne zaman kullanmayın?', body: ['Plastik, conta veya alüminyum sıkıştırılıyorsa bağlantıyı cıvata değil bu malzeme sınırlar. Fiberli somun da kendi direncini ekler: somunu boşta çevirirken okuduğunuz torku hedefe ekleyin. Makine kılavuzunda değer varsa tablo değil kılavuz geçerlidir.'] },
    ],
    faq: [
      { question: '10.9 cıvatayı 8.8 torkuyla sıkmak zararlı mı?', answer: 'Cıvataya zarar vermez ama ön yük düşük kalır ve bağlantı gevşeyebilir.' },
      { question: 'Yağlı cıvatada ne yapılır?', answer: 'K = 0,15 kabulüyle değerleri dörtte bir azaltın.' },
    ],
  },
  'rulman-l10-omru-nasil-hesaplanir': {
    description: 'C = 14 kN rulman, 2 kN yük, 1.500 dev/dak: L10 ömrü bilyalıda 3.811, makaralıda 7.290 saat. Adım adım.',
    intro: ['L10 ömrü iki adımda bulunur. Önce C / P oranının kuvveti alınır ve milyon devir çıkar. Sonra devir sayısı saate çevrilir. C katalogdan, P sizin yükünüzden gelir.'],
    sections: [
      { heading: 'Sayılarla', body: ['C = 14 kN, P = 2 kN olsun. Oran 7’dir. Bilyalı rulmanda 7³ = 343 milyon devir. 1.500 dev/dak’da 343.000.000 / (60 × 1.500) = 3.811 saat eder; tek vardiyada iki yıla yakındır.', 'Aynı oranla makaralı rulmanda üs 10/3’tür: 656 milyon devir ve 7.290 saat.'] },
      { heading: 'Yük değişkense', body: ['Rulman günün çoğunda hafif, bir kısmında ağır çalışıyorsa ortalama yükü almak ömrü uzun gösterir. Yükün küpü alındığı için kısa süren ağır yük bile sonuca hâkim olur. Her yük basamağını devir payıyla ayrı hesaplayıp birleştirin.'] },
      { heading: 'Rulman hesaptan önce bozulduysa', body: ['Söktüğünüz rulmanın yoluna bakın. Mat gri yüzey yağ eksikliğini, tek kenarda iz eksen kaçıklığını, eşit aralıklı çukurlar dururken titreşimi veya hatalı montajı gösterir. Daha büyük rulman takmak bunların hiçbirini çözmez.'] },
    ],
    faq: [
      { question: 'L10 garanti edilen ömür müdür?', answer: 'Hayır. Rulmanların %10’unun bu süreden önce yorulması beklenir.' },
      { question: 'C ile C0 arasındaki fark nedir?', answer: 'C dönen rulmanın ömür hesabında, C0 dururken taşınan yükün kontrolünde kullanılır.' },
    ],
  },
  'barlow-formulu-ile-boru-et-kalinligi-hesabi': {
    description: 'DN50 boru, 40 bar örneğiyle Barlow hesabı: 0,88 mm’den siparişteki 2,3 mm’ye nasıl gelinir?',
    intro: ['Barlow formülü t = P × D / (2 × S), basınçlı borunun boyuna yarılmaması için gereken eti verir. Çıkan sayı çoğu zaman şaşırtıcı biçimde küçüktür. Siparişteki kalınlığı asıl büyüten, sonradan eklenen paylardır.'],
    sections: [
      { heading: 'DN50 ve 40 bar', body: ['Dış çap 60,3 mm, basınç 4 MPa, izin verilen gerilme örnek olarak 137 MPa. t = 4 × 60,3 / (2 × 137) = 0,88 mm.', '1 mm korozyon payıyla 1,88 mm olur. Boru anma etinden %12,5 ince gelebilir; 1,88 / 0,875 = 2,15 mm. Bir üst standart et 2,3 mm’dir.'] },
      { heading: 'Formülün görmediği yükler', body: ['Boru iki askı arasında kendi ağırlığıyla sarkar. Üzerine basılır, vana ağırlığı biner, ısınınca uzar. İnce hesapta basınca yeten boru bu yüzden elde ezilir. Dişli bağlantı yapılacaksa diş derinliğini de ete ekleyin.'] },
    ],
    faq: [
      { question: 'İç çap mı, dış çap mı girilir?', answer: 'Bu biçimde dış çap girilir. Dış çap standarttır; iç çap ete göre değişir.' },
      { question: 'Kalın cidarda formül geçerli mi?', answer: 'Et, dış çapın onda birini geçince gerilme cidar boyunca eşit dağılmaz. Kalın cidar bağıntısı gerekir.' },
    ],
  },
  'torktan-mil-capi-nasil-hesaplanir': {
    description: '100 Nm için 25 mm mil yeter mi? Kasnağın eğilmesi eklenince çap 30 mm’ye çıkıyor. İki hesap yan yana.',
    intro: ['Yalnız burulan milde çap d = ∛(16 × T / (π × τ)) ile bulunur. Ama çoğu mil bir kasnak veya dişli taşır ve aynı anda eğilir. Aşağıdaki örnekte bu ikinci yük çapı bir boy büyütür.'],
    sections: [
      { heading: 'Önce yalnız tork', body: ['T = 100 Nm ve izin verilen kayma gerilmesi 40 MPa olsun. d = ∛(16 × 100.000 / (π × 40)) = 23,3 mm. Bir üst rulman çapı 25 mm’dir.'] },
      { heading: 'Sonra kasnağın çekmesi', body: ['Kayış mili yana 150 Nm momentle eğiyorsa iki etki birleştirilir: √(150² + 100²) = 180 Nm. Aynı formülle d = 28,4 mm çıkar ve 30 mm seçilir. Kasnağı yatağa yaklaştırmak momenti azaltır; çoğu zaman mili kalınlaştırmaktan ucuzdur.'] },
      { heading: 'Kırılan milde ne aranır?', body: ['Kırık yüzeyde midye kabuğuna benzeyen halkalar varsa mil bir anda değil, yorularak kırılmıştır. Halkaların başladığı köşe genellikle kademe veya kama kanalıdır. Köşe radiusunu büyütmek çapı büyütmekten daha çok işe yarayabilir.'] },
    ],
    faq: [
      { question: 'Bulunan çap doğrudan kullanılır mı?', answer: 'Hayır. Kama kanalı, kademe köşesi ve sehim kontrol edilir, sonra standart çapa yuvarlanır.' },
      { question: 'Tork motor gücünden nasıl bulunur?', answer: 'T (Nm) = 9550 × P (kW) / n (dev/dak). 4 kW ve 1.450 devirde 26,3 Nm eder.' },
    ],
  },
  'disli-modul-dis-sayisi-ve-merkez-mesafesi-hesabi': {
    description: 'Modül 3, 18 ve 54 dişli çift için taksimat çapı, dış çap ve 108 mm eksen mesafesi. Diş boşluğu neden bırakılır?',
    intro: ['İki dişlinin arasındaki mesafeyi diş sayıları ve modül belirler: a = m × (z1 + z2) / 2. Modül 3, 18 ve 54 dişte 108 mm çıkar. Gövdedeki yatak delikleri bu ölçüye göre açılır.'],
    sections: [
      { heading: 'Çiftin bütün ölçüleri', body: ['m = 3, z1 = 18, z2 = 54:'], list: ['Taksimat çapları: 54 ve 162 mm.', 'Dış çaplar: 60 ve 168 mm.', 'Diş yüksekliği: 6,75 mm.', 'Oran: 3. Büyük dişli üç kat yavaş döner.'] },
      { heading: 'Eksen mesafesi 0,1 mm değişirse', body: ['Dişler dönmeye devam eder; evolvent profil küçük mesafe farkını oranı bozmadan karşılar. Değişen, dişler arasındaki boşluktur. Mesafe küçülürse dişler sıkışır ve ısınır. Bu yüzden eksen toleransı artı yönde verilir.'] },
      { heading: 'Geometri tamam, dayanım değil', body: ['108 mm’lik çift plastikten de çelikten de yapılabilir; hesap ikisini ayırt etmez. Diş genişliğini, malzemeyi ve sertliği taşınan torka göre ayrıca seçin.'] },
    ],
    faq: [
      { question: 'Eksen mesafesi belliyse modül nasıl seçilir?', answer: 'm = 2a / (z1 + z2). Sonuç standart modüle denk gelmiyorsa diş sayılarını değiştirin.' },
      { question: 'Diş sayılarının ortak böleni olmasın mı?', answer: 'Olmaması iyidir. 18/54’te aynı dişler hep karşılaşır; 18/53’te aşınma bütün dişlere yayılır.' },
    ],
  },
  'o-ring-kanal-olcusu-ve-sikistirma-orani-nasil-secilir': {
    description: 'Statik ve dinamik O-ring uygulamalarında kanal derinliği, genişliği, sıkıştırma, doluluk, boşluk ve yüzey kalitesi seçimi.',
    intro: ['Durağan bir contada %20 sıkışma iyi bir hedeftir. 2,62 mm kesitli o-ring için kanal derinliği 2,62 × 0,80 = 2,10 mm olur. Ama atölyeden çıkan parçada sıkışma tam %20 olmaz; toleranslar onu iki yana iter.'],
    sections: [
      { heading: 'Toleransla birlikte sıkışma', body: ['Kesit ±0,08 mm, kanal derinliği ±0,05 mm oynasın. İnce conta derin kanala denk gelirse sıkışma %15,5’e iner. Kalın conta sığ kanala gelirse %24’e çıkar. İki uç da çalışır. Kanal toleransını ±0,15 yaparsanız alt uç %11,6’ya düşer ve soğukta kaçak başlar.'] },
      { heading: 'Genişlik', body: ['O-ring kesit alanı 5,39 mm²’dir. Kanalın %75’i dolsun isterseniz genişlik 5,39 / (2,10 × 0,75) = 3,4 mm olur. Kanal köşelerini 0,2–0,4 mm yuvarlatın; keskin köşe contayı keser.'] },
      { heading: 'Sökülen conta ne anlatır?', body: ['Yassılaşmış conta fazla ısınmış veya uzun süre ezilmiştir. Kenarı lokma lokma kopmuşsa basınç onu aralığa itmiştir; destek halkası veya daha dar boşluk gerekir. Tek yerinde kesik varsa montajda bir kenara takılmıştır.'] },
    ],
    faq: [
      { question: 'Hareketli milde %20 kullanılır mı?', answer: 'Genellikle hayır. Sürtünme ve ısınma için daha düşük sıkışma seçilir; değeri conta üreticisinin tablosundan alın.' },
      { question: 'Conta kanalda ne kadar gerilebilir?', answer: 'İç çapta %5’i geçmeyin. Fazla gerilen contanın kesiti incelir ve sıkışma azalır.' },
    ],
  },
  'kablo-kesiti-ve-gerilim-dusumu-birlikte-nasil-hesaplanir': {
    description: '7,5 kW motor, 60 m kablo: 2,5 mm² ile 4 mm² karşılaştırması. Çalışırken yeten kesit kalkışta neden yetmez?',
    intro: ['60 m uzaktaki 7,5 kW’lık bir motor düşünün. 2,5 mm² kablo akımı taşır ve gerilim düşümü %3’ün altında kalır. Yine de motor kalkarken lambalar kısılabilir. Kesiti iki ayrı anda kontrol etmek gerekir.'],
    sections: [
      { heading: 'Çalışırken', body: ['400 V, güç katsayısı 0,85 ve verim 0,88 için akım 7.500 / (√3 × 400 × 0,85 × 0,88) = 14,5 A’dir.'], list: ['2,5 mm² bakır: 10,8 V, %2,7.', '4 mm² bakır: 6,7 V, %1,7.'] },
      { heading: 'Kalkarken', body: ['Doğrudan kalkışta akım altı katına çıkabilir. Düşüm 2,5 mm²’de %16’ya, 4 mm²’de %10’a yükselir. Gerilim düşünce motorun torku karesiyle azalır; yüklü bir kompresör hiç kalkamayabilir. Çözüm bir üst kesit veya yumuşak yol vericidir.'] },
      { heading: 'Son kontrol', body: ['Seçilen kesitin döşeme şekline göre akım taşıma değeri, sigortanın anma akımından büyük olmalıdır. Projeyi ve bağlantıyı yetkili elektrikçiye yaptırın.'] },
    ],
    faq: [
      { question: 'Alüminyum kabloda kesit ne kadar büyür?', answer: 'Aynı düşüm için yaklaşık 1,6 kat. 2,5 mm² bakırın yerine 4 mm² alüminyum gerekir; klemensler de alüminyuma uygun olmalıdır.' },
      { question: 'Yalnız akım tablosu yeterli mi?', answer: 'Kısa hatta çoğunlukla evet. Uzun hatta düşüm, motorlu yükte kalkış da kontrol edilir.' },
    ],
  },
  'voltaj-dusumu-yuzde-hesabi-ve-kablo-uzunlugu': {
    description: 'Kablo uzunluğu, akım, kesit, iletken malzemesi ve faz tipinin voltaj düşümü ile yüzde kayıp üzerindeki etkisi.',
    intro: ['Kablonun kaybettiği volt, besleme gerilimine bölünüp 100 ile çarpılınca yüzde bulunur. Aynı 2 voltluk kayıp evdeki prizde fark edilmez, 12 V’luk bahçe lambasında ışığı yarı yarıya düşürür.'],
    sections: [
      { heading: '20 m uzaktaki 60 W lamba', body: ['12 V’ta akım 5 A’dir. 1,5 mm² bakır kabloda kayıp 2 × 0,0175 × 20 × 5 / 1,5 = 2,33 V, yani %19’dur.', 'Aynı lamba 24 V’la beslenirse akım 2,5 A’ye, kayıp 1,17 V’a iner. Oran %4,9 olur. Gerilimi iki katına çıkarmak yüzde kaybı dörtte bire indirir; bunun için kabloyu kalınlaştırsanız 6 mm² gerekirdi.'] },
      { heading: 'Ölçüm hesaptan kötü çıkarsa', body: ['Lamba yanarken panoda ve lambada gerilimi ölçün. Fark hesaptan büyükse kabloya değil eklere bakın. Gevşek klemens ve oksitlenmiş ek, metrelerce kablodan fazla gerilim düşürür ve ısınır. Elinizle değil, enerji kesikken kontrol edin.'] },
    ],
    faq: [
      { question: 'Kablo iki katı uzarsa kayıp ne olur?', answer: 'İki katına çıkar.' },
      { question: 'İzin verilen düşüm kaçtır?', answer: 'Tesisin türüne ve yürürlükteki yönetmeliğe göre değişir. İç tesisatta aydınlatma için motorlara göre daha dar sınır uygulanır.' },
    ],
  },
  'kose-kaynagi-bogaz-kalinligi-nasil-hesaplanir': {
    description: 'Köşe kaynaklarında a ölçüsü, kaynak boyu, dikiş sayısı, yük yönü, izin verilen gerilme ve etkin kaynak alanı ilişkisi.',
    intro: ['Boğaz, köşe kaynağının en ince yeridir ve dikiş oradan kopar. Eşit kenarlı dikişte a = 0,707 × z. Kumpasla 6 mm dik kenar ölçüyorsanız boğaz 4,2 mm’dir.'],
    sections: [
      { heading: '100 kN için iki dikiş', body: ['S235 çelikte hesap gerilmesi 207,8 MPa alınsın. İki yanda 120 mm’lik iki dikiş toplam 240 mm eder. Gereken boğaz 100.000 / (207,8 × 240) = 2,0 mm’dir.', 'Yine de 2 mm yazılmaz. 3 mm’den ince köşe kaynağında kök iyi erimeyebilir. a3 seçilir ve dikişin %50 payı kalır.'] },
      { heading: 'Dikişin iki ucunu saymayın', body: ['Dikişin başında tam erime yoktur, sonunda çukur kalır. Hesaba giren boy, her uçtan boğaz kadar kısaltılır: a3 için 120 mm dikişin 114 mm’si çalışır. Köşeyi dönerek biten dikişte bu kayıp oluşmaz.'] },
      { heading: 'İçbükey dikiş yanıltır', body: ['Yüzeyi içe çökük dikişte kenarlar 6 mm olsa bile boğaz 4,2’den azdır. Böyle dikişte kenarı değil, kaynak mastarıyla doğrudan boğazı ölçün.'] },
    ],
    faq: [
      { question: 'Boğazı dik kenardan nasıl bulurum?', answer: 'Dik kenarı 0,7 ile çarpın. 7 mm kenar yaklaşık 5 mm boğaz verir.' },
      { question: 'Kalın dikiş her zaman daha mı güvenli?', answer: 'Hayır. İnce sacı deler, parçayı çeker ve çarpıtır. Gerekiyorsa dikişi uzatın.' },
    ],
  },
  'basincli-kap-cidar-kalinligi-on-hesabi': {
    description: 'Ø600 mm, 8 bar hava tankı için gövde kalınlığı: 2,07 mm hesaptan 4 mm saca giden yol ve hesabın sınırı.',
    intro: ['İç çapı 600 mm olan bir hava tankı 8 bar için tasarlanıyor. Basıncın istediği kalınlık yalnız 2 mm dolayındadır. Siparişe yazılan sac ise 4 mm’dir. Aradaki farkın her parçasının bir nedeni vardır.'],
    sections: [
      { heading: 'Adım adım', body: ['İzin verilen gerilme 137 MPa, kaynak verimi 0,85 alınsın. t = 0,8 × 600 / (2 × 137 × 0,85 − 1,2 × 0,8) = 2,07 mm.'], list: ['Hava nem taşır; 1 mm korozyon payı ekleyin: 3,07 mm.', 'Sac anma kalınlığından 0,3 mm kadar ince gelebilir: 3,37 mm.', 'Bir üst standart sac: 4 mm.'] },
      { heading: 'Tankın zayıf yeri', body: ['Düz gövde nadiren patlar. Çatlak boru ağzında, ayak kaynağında veya altta biriken suyun paslandırdığı yerde başlar. Boşaltma vanasını en alçak noktaya koyun ve düzenli açın.'] },
      { heading: 'Bu yazı imalat izni değildir', body: ['Basınçlı kap; tasarım standardı, belgeli kaynakçı, muayene ve basınç testi ister. Eski bir kabın dayanımını da bu formülle değil, ölçüm ve yetkili muayeneyle değerlendirin.'] },
    ],
    faq: [
      { question: 'Hesaba çalışma basıncı mı girilir?', answer: 'Hayır, tasarım basıncı girilir. Emniyet ventilinin ayarı da bunu aşamaz.' },
      { question: 'Test neden suyla yapılır?', answer: 'Su sıkışmaz; kap yarılırsa basınç hemen düşer. Hava ile yapılan testte depolanan enerji patlamaya yol açar.' },
    ],
  },
  'pompa-gucu-debi-ve-basma-yuksekliginden-nasil-hesaplanir': {
    description: '20 m³/h ve 25 m için pompa gücü: 367 kuralı, verim ve motor payı. Vana kısınca güç neden aynı oranda düşmez?',
    intro: ['Su için kısa formül P = Q × H / 367’dir. Q m³/h, H metre girilir, sonuç kW çıkar. 20 m³/h suyu 25 m’ye basmak 1,36 kW ister. Bu suya geçen güçtür; motorun vermesi gereken daha fazladır.'],
    sections: [
      { heading: 'Suya geçen güçten motora', body: ['Pompa verimi %65 ise milde 1,36 / 0,65 = 2,10 kW gerekir. %15 payla 2,41 kW olur. 2,2 kW motor sınırda kalır; bir üst boy 3 kW’tır.'] },
      { heading: 'Vanayı kısınca ne olur?', body: ['Debi azalır ama basma yüksekliği artar ve verim düşer. Güç bu yüzden debi kadar azalmaz; aradaki enerji vanada ısıya döner. Debi sürekli düşük gerekiyorsa devri düşüren sürücü kullanın. Devir %20 azalınca, sürtünmenin ağır bastığı hatta güç yaklaşık yarıya iner.'] },
      { heading: 'Sudan ağır sıvılar', body: ['Yoğunluğu 1.200 kg/m³ olan bir sıvıda güç %20 artar. Pompa aynı metreye basar ama motor aşırı yüklenir. Yalnız suya göre seçilmiş motoru başka sıvıda kullanmadan önce bunu hesaplayın.'] },
    ],
    faq: [
      { question: '367 nereden geliyor?', answer: '3.600 saniye ile 1.000 watt, suyun yoğunluğu ve yerçekimine bölünür: 3.600.000 / 9.810 = 367.' },
      { question: 'Bara çevirmek için ne yapılır?', answer: 'Metreyi 10,2’ye bölün. 25 m yaklaşık 2,45 bar eder.' },
    ],
  },
  'oee-nasil-hesaplanir-kullanilabilirlik-performans-kalite': {
    description: '420 dakikalık vardiyada 931 sağlam parça: OEE %73,9. Üç oran, kısa yol ve veri toplarken yapılan hata.',
    intro: ['OEE üç oranın çarpımıdır: makine ne kadar çalıştı, çalışırken ne kadar hızlıydı, çıkan parçanın ne kadarı sağlamdı. Üçü de %90 olsa sonuç %73’tür. Tek tek iyi görünen kayıplar birbirini böyle büyütür.'],
    sections: [
      { heading: 'Bir vardiya', body: ['Molalar düşülünce planlı süre 420 dakika. 60 dakika duruş var. İdeal çevrim 20 saniye, üretilen 950, sağlam 931 parça.'], list: ['Kullanılabilirlik: 360 / 420 = %85,7.', 'Performans: 950 × 20 / (360 × 60) = %88,0.', 'Kalite: 931 / 950 = %98,0.', 'OEE: %73,9.'] },
      { heading: 'Tek satırda kontrol', body: ['Sağlam parça × ideal çevrim / planlı süre: 931 × 20 / 25.200 = %73,9. İki yol tutmuyorsa duruş süresi veya parça sayısı farklı vardiyadan alınmıştır.'] },
      { heading: 'Performans %100’ü geçiyorsa', body: ['Makine hızlanmamıştır; ideal çevrim yanlış yazılmıştır. Katalog hızını değil, sağlam parçada görülen en kısa kararlı çevrimi kullanın. Yoksa hız kaybı hesaptan silinir.'] },
    ],
    faq: [
      { question: 'İyi OEE yüzde kaçtır?', answer: '%85 sık anılan bir hedeftir ama seri üretim içindir. Sık kalıp değişen atölyede önceki ayla karşılaştırmak daha anlamlıdır.' },
      { question: 'Kalıp değişimi duruş sayılır mı?', answer: 'Evet, sayılması iyidir. Sayılmazsa değişim süresini kısaltmanın kazancı görünmez.' },
    ],
  },
  'giyotin-bicak-boslugu-nasil-ayarlanir': {
    description: 'Giyotinde bıçak boşluğu kesik yüzeyden okunur: çapak, çift parlak bant ve doğru ayar. 3 mm sac için örnek.',
    intro: ['Bıçak boşluğu, üst ve alt bıçak arasındaki yatay aralıktır. Yumuşak çelikte kalınlığın %5–10’u arasında başlanır. 3 mm sac ve %6 için aralık 0,18 mm’dir. Doğru olup olmadığını sacın kesik kenarı söyler.'],
    sections: [
      { heading: 'Kesik kenarı okumak', body: ['Sağlam bir kesimde üstte parlak dar bir bant, altında mat kırılma yüzeyi görünür.'], list: ['Altta büyük çapak ve ezilmiş üst kenar: boşluk fazla.', 'İki ayrı parlak bant: boşluk az, çatlaklar karşılaşmamış.', 'Boşluk doğruyken çapak varsa: bıçak körelmiş.'] },
      { heading: 'Malzeme değişince', body: ['Paslanmaz ve sert sac daha geniş, alüminyum daha dar boşluk ister. 1 mm için ayarlı makinede 5 mm kesmek bıçağın ağzını döker. Kalınlık değişince boşluk da değişmelidir; makinedeki tablo bu iş içindir.'] },
      { heading: 'Ayar güvenliği', body: ['Boşluk, makinenin enerjisi kesilip kilitlendikten sonra ölçülür. Sentili iki uçta ve ortada deneyin. Değerler farklıysa bıçak paralel değildir; tek noktadan ayar yapmayın.'] },
    ],
    faq: [
      { question: '2 mm sac için boşluk kaç olmalı?', answer: 'Yumuşak çelikte %6 ile 0,12 mm’den başlayıp kesik kenara bakın.' },
      { question: 'Dar şerit neden burulur?', answer: 'Eğimli bıçak şeridi kestiği yerden aşağı iter. Bıçak açısını küçültmek burulmayı azaltır, kuvveti artırır.' },
    ],
  },
  'metrik-dis-tablosu-m3-m36-kilavuz-matkap-caplari': {
    description: 'M3–M36 metrik kaba ve ince dişlerde standart hatve, kılavuz matkap çapı ve cıvata boşluk deliği ölçülerini karşılaştırın.',
    intro: ['Aşağıdaki liste metrik kaba diş içindir. İlk sayı hatve, ikincisi kesme kılavuzu için matkap çapıdır. İnce dişte aynı çap kullanılmaz; vida çapından kendi hatvesini çıkarın.'],
    sections: [
      { heading: 'Kaba diş: hatve ve matkap', body: ['Ölçüler mm’dir.'], list: ['M3: 0,5 – 2,5', 'M4: 0,7 – 3,3', 'M5: 0,8 – 4,2', 'M6: 1,0 – 5,0', 'M8: 1,25 – 6,8', 'M10: 1,5 – 8,5', 'M12: 1,75 – 10,2', 'M14: 2,0 – 12,0', 'M16: 2,0 – 14,0', 'M18: 2,5 – 15,5', 'M20: 2,5 – 17,5', 'M22: 2,5 – 19,5', 'M24: 3,0 – 21,0', 'M27: 3,0 – 24,0', 'M30: 3,5 – 26,5', 'M33: 3,5 – 29,5', 'M36: 4,0 – 32,0'] },
      { heading: 'Yaygın ince dişler', body: ['Sıra aynıdır: hatve ve matkap çapı.'], list: ['M8: 1,0 – 7,0', 'M10: 1,25 – 8,8', 'M12: 1,5 – 10,5', 'M16: 1,5 – 14,5', 'M20: 1,5 – 18,5', 'M24: 2,0 – 22,0', 'M30: 2,0 – 28,0'] },
      { heading: 'Cıvatanın geçeceği delik', body: ['Diş açılmayan parçada delik cıvatadan büyük olur. Orta sınıf (ISO 273) çapları şöyledir.'], list: ['M6: 6,6', 'M8: 9', 'M10: 11', 'M12: 13,5', 'M16: 17,5', 'M20: 22', 'M24: 26', 'M30: 33', 'M36: 39'] },
      { heading: 'Tablonun geçmediği yer', body: ['Ovalama kılavuzu talaş çıkarmadan diş basar ve daha büyük delik ister. Kutusunda matkap çapı yazar; onu kullanın. Helicoil gibi tel burçların da kendi kılavuzu ve matkabı vardır.'] },
      { heading: 'M14, M18, M22 neden zor bulunur?', body: ['Bunlar ikinci tercih ölçülerdir. Cıvatası, somunu ve kılavuzu daha pahalıdır. Yeni tasarımda bir yanındaki yaygın ölçüyü, M12, M16, M20 veya M24’ü seçin.'] },
    ],
    faq: [
      { question: 'M24 kılavuz matkap çapı kaç mm?', answer: 'Kaba dişte 21,0 mm. M24 × 2 ince dişte 22,0 mm.' },
      { question: 'M5 için 4,2 mm mi, 4,0 mm mi?', answer: '4,2 mm. 4,0 mm delik kılavuzu zorlar ve kırar.' },
    ],
  },
  'dalgic-pompa-hesaplama-debi-basma-yuksekligi-motor-gucu': {
    description: '80 m’lik kuyudan 6 m³/h su için dalgıç pompa seçimi: 79 m basma, 3 kW motor. Pompa kaç metreye asılır?',
    intro: ['Kuyu 80 m derin diye 80 m’lik pompa alınmaz. Pompa suyu dibinden değil, çalışırken suyun durduğu seviyeden kaldırır. Bu seviyeyi kuyuyu açan firmanın pompaj raporunda bulursunuz.'],
    sections: [
      { heading: 'Örnek kuyu', body: ['İhtiyaç 6 m³/h. Pompa çalışırken su 45 m’ye iniyor. Depo kuyu ağzından 8 m yukarıda, boru kaybı 6 m, depoda 2 bar isteniyor.', 'Toplam 45 + 8 + 6 + 20,4 = 79,4 m. Suya geçen güç 6 × 79,4 / 367 = 1,30 kW. Pompa verimi %55 ve %15 payla 2,71 kW çıkar; 3 kW motor seçilir.'] },
      { heading: 'Pompa nereye asılır?', body: ['Çalışma seviyesinin en az birkaç metre altına, ama dibe değil. Dipteki kum pompayı aşındırır. Bu kuyuda 52–60 m arası uygundur. Kabloyu ve askı halatını bu boya göre alın.'] },
      { heading: 'Pompa sık duruyorsa', body: ['Debi kuyunun verdiğinden fazlaysa su pompanın altına iner ve motor soğuyamaz. Daha büyük pompa bu durumu kötüleştirir. Debiyi düşürün, seviye elektrodu takın ve suyu depoda biriktirin.'] },
    ],
    faq: [
      { question: 'Statik ve dinamik seviye nedir?', answer: 'Statik seviye pompa dururken, dinamik seviye pompa çalışırken suyun bulunduğu derinliktir. Hesaba dinamik seviye girer.' },
      { question: 'Boru kaybı nereden bulunur?', answer: 'Üreticinin kayıp tablosundan. Aynı debide boru çapı küçüldükçe kayıp hızla büyür.' },
    ],
  },
  'konik-hesaplama-buyuk-cap-kucuk-cap-boy-aci': {
    description: 'Torna derece hesabında büyük çap, küçük çap ve boydan konik açı ile üst kızak yarım açısı nasıl bulunur? 1:N koniklik formülleriyle birlikte.',
    intro: ['Çapı 60 mm boyda 32’den 20 mm’ye inen bir parça işlenecek. Çap farkı 12 mm’dir, koniklik 12 / 60 = 1:5 olur. Kızağa verilecek açı arctan(6 / 60) = 5,71°’dir.'],
    sections: [
      { heading: 'Neden 12 değil 6?', body: ['Kalem parçanın tek yanında çalışır. 60 mm ilerlerken eksene 6 mm yaklaşır, çap ise 12 mm azalır. Hesaba 12 yazılırsa 11,31° çıkar; bu koninin tam açısıdır. Kızak buna ayarlanırsa parça iki kat dik olur.'] },
      { heading: 'Komparatörle ayar', body: ['Aynaya düzgün bir mil bağlayın ve komparatörü kızağa takın. Kızağı 50 mm ilerletin. 1:5 için gösterge 4,98 mm sapmalıdır (50 × sin 5,71°). Bölüntüdeki yarım derece yerine göstergedeki yüzde bir milimetreye bakmış olursunuz.'] },
      { heading: 'Oturan koni nasıl denenir?', body: ['Parçaya boydan boya ince bir çizgi boya çekin, karşı koniye oturtup yarım tur çevirin. Boya yalnız kalın uçta silindiyse açı küçüktür, yalnız ince uçta silindiyse büyüktür.'] },
    ],
    faq: [
      { question: '1:5 koniklik kaç derecedir?', answer: 'Yarım açı 5,71°, tam açı 11,42°’dir.' },
      { question: 'CNC tornada açı girilir mi?', answer: 'Gerekmez. Başlangıç ve bitiş çapı ile boy yazılır; takım ucu radiusu için telafi açılır.' },
    ],
  },
  'baklavali-sac-agirlik-tablosu-ve-hesaplama': {
    description: 'Baklavalı sacın m² ve plaka ağırlığı nasıl hesaplanır? Desen katsayısı, nominal kalınlık ve üretici kg/m² değerleri.',
    intro: ['Baklavalı sacın kalınlığı desenin tepesinden değil, düz tabandan söylenir. “4 mm baklavalı” sacın tepesi kumpasta 5 mm’yi geçebilir. Ağırlık hesabında 4 mm girilir, desen ayrıca eklenir.'],
    sections: [
      { heading: 'Düz tabanın ağırlığı', body: ['Çelikte her 1 mm kalınlık metrekareye 7,85 kg ekler. Desenin payı bu sayılara dahil değildir.'], list: ['3 mm: 23,55 kg/m².', '4 mm: 31,40 kg/m².', '5 mm: 39,25 kg/m².', '6 mm: 47,10 kg/m².'] },
      { heading: '1,5 × 3 m, 4 mm plaka', body: ['Alan 4,5 m²’dir. Düz sac 141,3 kg gelir. Üretici desenli sac için 33,5 kg/m² veriyorsa plaka 150,8 kg olur. Aradaki 9,5 kg tek plakada küçüktür; 40 plakalık siparişte 380 kg’dır ve vinç ile kamyon hesabına girer.'] },
      { heading: 'Merdiven ve platformda', body: ['Desen yaya kaymasın diye vardır; taşımayı düz taban yapar. Dayanım hesabında desenin yüksekliğini kalınlığa eklemeyin. Yağlı ortamda baklavalı sac da kayar; orada ızgara tercih edilir.'] },
    ],
    faq: [
      { question: 'Gözyaşı desen ile baklava desen aynı ağırlıkta mı?', answer: 'Hayır. Desenin alanı ve yüksekliği farklıdır. Üreticinin kendi tablosuna bakın.' },
      { question: 'Alüminyum baklavalı kaç kg gelir?', answer: 'Düz tabanı mm başına 2,7 kg/m²’dir; 3 mm’de desen hariç 8,1 kg/m² olur.' },
    ],
  },
  'endustriyel-isi-termal-iletim-hesaplama': {
    description: 'DN50 sıcak borunun 10 metresi 40 mm yalıtımla 253 W kaybediyor. Yalıtım iki kat olunca neden yarıya inmiyor?',
    intro: ['Yüzeyi 120 °C olan 10 m DN50 boruya 40 mm taş yünü sarılmış. Yalıtımın dışı 35 °C ölçülüyor. Boru yaklaşık 253 W kaybeder; metresi 25 W eder. Çıplak boruda kayıp bunun yaklaşık on katıdır.'],
    sections: [
      { heading: 'Hesap', body: ['Boruda ısı dışa doğru genişleyen bir halkadan geçer, bu yüzden logaritma kullanılır. R = ln(70,15 / 30,15) / (2π × 0,04 × 10) = 0,336 K/W. Q = (120 − 35) / 0,336 = 253 W.'] },
      { heading: 'Yalıtımı 80 mm yapınca', body: ['Kayıp 127 değil 165 W olur. Dış katman daha büyük bir çevreye sarıldığı için her yeni santimetre bir öncekinden az işe yarar. Kalınlığı artırmadan önce yalıtılmamış vana ve flanşları sarın; bir çıplak vana birkaç metre boru kadar ısı kaybedebilir.'] },
      { heading: 'Hesabın kabulü', body: ['Yalıtımın dış yüzünün 35 °C kaldığı varsayıldı. Rüzgârda yüzey soğur, kapalı kanalda ısınır. Yalıtım henüz takılmadıysa dış yüzey sıcaklığını bilemezsiniz; o zaman hava filminin direncini de eklemek gerekir.'] },
    ],
    faq: [
      { question: 'K/W ile W/mK aynı şey mi?', answer: 'Hayır. W/mK malzemenin özelliğidir. K/W ise belirli kalınlık ve alandaki parçanın direncidir.' },
      { question: 'Yıllık kayıp nasıl bulunur?', answer: 'Watt değerini çalışma saatiyle çarpıp 1.000’e bölün. 253 W ve 6.000 saat 1.518 kWh eder.' },
    ],
  },
};

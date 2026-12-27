import type { ToolGuide } from './types';

export const constructionGuides: Record<string, ToolGuide> = {
  'beton-miktari-hesaplama': {
    tr: {
      title: 'Kaç metreküp beton sipariş edilmeli?',
      intro: ['Dikdörtgen bir dökümün net hacmi uzunluk × genişlik × kalınlıktır. Kalıp açması, zemindeki çukurlar ve dökülen artık için üstüne fire eklenir. Seçilen sınıfa göre verilen çimento, su, kum ve çakıl miktarları santral reçetesi değil, malzeme ön tahminidir.'],
      example: {
        title: '6 × 4 m, 15 cm saha betonu',
        given: ['6 m × 4 m × 0,15 m', 'C25, fire %10'],
        steps: ['Net hacim: 6 × 4 × 0,15 = 3,60 m³', 'Fireli hacim: 3,60 × 1,10 = 3,96 m³'],
        result: 'Yaklaşık 4 m³ beton; aracın kabulüne göre 1.386 kg çimento içerir.',
      },
      check: 'Betonun ağırlığını düşünün: 3,96 m³ × 2.400 kg/m³ ≈ 9,5 ton. Kalıp, iskele ve zeminin bu yükü taşıyıp taşımadığını da görmüş olursunuz.',
      limits: 'Kiriş, kolon başlığı ve kademeli temeller ayrı prizmalara bölünüp toplanır. Donatının kapladığı hacim genelde küçüktür ve düşülmez. Beton sınıfını statik proje belirler, bu araç belirlemez.',
      mistake: 'Kalınlığı cm olarak girmek. 15 yerine 0,15 yazılmalıdır; aksi hâlde sonuç yüz kat büyür.',
      faq: [
        { question: 'Zemin düzgün değilse fire ne olmalı?', answer: 'Birkaç noktadan kalınlık ölçüp ortalamasını kullanın. 15 cm döşemede 1 cm ortalama fark tek başına %6,7 ek beton demektir.' },
        { question: 'Kamyon sayısını nasıl bulurum?', answer: 'Fireli hacmi santralin bildirdiği mikser kapasitesine bölün. 3,96 m³ tek seferde gelir; büyük dökümde aralıksız sevkiyat planlanır.' },
      ],
    },
    en: {
      title: 'How much concrete should you order?',
      intro: ['The net volume of a rectangular pour is length × width × thickness. A waste allowance then covers formwork movement, uneven ground and spillage. Cement, water, sand and gravel quantities are first estimates, not a plant mix design.'],
      example: {
        title: '6 × 4 m slab, 15 cm thick',
        given: ['6 m × 4 m × 0.15 m', 'C25, 10% waste'],
        steps: ['Net volume: 6 × 4 × 0.15 = 3.60 m³', 'With waste: 3.60 × 1.10 = 3.96 m³'],
        result: 'About 4 m³ of concrete, containing 1,386 kg of cement on the tool’s assumption.',
      },
      check: 'Check the weight: 3.96 m³ × 2,400 kg/m³ ≈ 9.5 t. This also shows the load that formwork and ground must carry.',
      limits: 'Split beams, column heads and stepped footings into separate prisms and add them. Reinforcement volume is small and is not deducted. The structural design sets the concrete class.',
      mistake: 'Entering thickness in centimeters. Use 0.15, not 15.',
      faq: [
        { question: 'What if the ground is uneven?', answer: 'Measure the depth at several points and use the average. An extra 1 cm on a 15 cm slab already adds 6.7%.' },
        { question: 'How many trucks do I need?', answer: 'Divide the volume with waste by the truck capacity given by the plant. Large pours need a continuous delivery plan.' },
      ],
    },
    sources: [{ label: 'EN 206, concrete specification and production' }],
  },
  'demir-agirligi-hesaplama': {
    tr: {
      example: {
        title: '10 boy Ø12 donatı',
        given: ['Ø12, 0,888 kg/m', '10 adet × 12 m = 120 m'],
        steps: ['Ağırlık = 0,888 × 120 = 106,56 kg', '1 ton için gereken boy: 1.000 / 0,888 ≈ 1.126 m, yani yaklaşık 94 çubuk'],
        result: '106,6 kg.',
      },
      check: 'Kısa yol d² / 162 formülüdür: 12² / 162 = 0,889 kg/m. Tabloyla aradaki fark binde birdir.',
      limits: 'Değerler teorik ağırlıktır. Haddeleme toleransı nedeniyle kantar sonucu birkaç yüzde farklı çıkabilir. Bindirme, kanca ve kesim firesi ayrıca eklenir.',
      mistake: 'Ø12’den Ø14’e geçince ağırlığın 14/12 oranında artacağını sanmak. Ağırlık çapın karesiyle büyür; gerçek artış %36’dır.',
    },
    en: {
      title: 'Rebar weight from diameter and length',
      intro: ['A bar is a steel cylinder with a density of 7,850 kg/m³. Its weight per meter is the section area times density, which reduces to d² / 162 with d in millimeters. The tool uses the standard unit weights and multiplies them by total length.'],
      example: {
        title: 'Ten 12 m bars of Ø12',
        given: ['Ø12, 0.888 kg/m', '10 × 12 m = 120 m'],
        steps: ['Weight = 0.888 × 120 = 106.56 kg', 'Length per tonne: 1,000 / 0.888 ≈ 1,126 m, or about 94 bars'],
        result: '106.6 kg.',
      },
      check: 'The shortcut gives 12² / 162 = 0.889 kg/m, within 0.1% of the table value.',
      limits: 'These are theoretical weights. Rolling tolerances can move the weighbridge result by a few percent. Add laps, hooks and cutting waste separately.',
      mistake: 'Expecting weight to grow in proportion to diameter. From Ø12 to Ø14 it rises 36%, because weight follows the square.',
      faq: [
        { question: 'Does the rib pattern change the weight?', answer: 'The nominal diameter is defined so that the unit weight already includes the ribs.' },
        { question: 'How do I combine several diameters?', answer: 'Calculate each diameter separately and add the weights. Averaging diameters gives a wrong result.' },
      ],
    },
    sources: [{ label: 'TS 708 / EN 10080, steel for the reinforcement of concrete' }],
  },
  'celik-profil-agirligi': {
    tr: {
      title: 'Profil adından tonaja',
      intro: ['Standart profilin metre ağırlığı kesit alanından gelir. Araç IPE, HEA, HEB, UNP ve eşit köşebent için tablo değerini uzunluk ve adetle çarpar. Böylece teklif veya sevkiyat tonajını tek tek katalog açmadan görürsünüz.'],
      example: {
        title: '4 adet 6 m IPE 200',
        given: ['IPE 200: 22,4 kg/m', '6 m × 4 adet = 24 m'],
        steps: ['Tek parça: 22,4 × 6 = 134,4 kg', 'Toplam: 134,4 × 4 = 537,6 kg'],
        result: '537,6 kg, yaklaşık 0,54 ton.',
      },
      check: 'IPE 200 kesit alanı 28,5 cm²’dir. 0,00285 m² × 7.850 kg/m³ = 22,4 kg/m bulunur.',
      limits: 'Kaynak, levha, cıvata, boya ve galvaniz ağırlığı dâhil değildir. Metraj aşamasında bağlantılar için proje ekibinin belirlediği yüzde ayrıca eklenir.',
      mistake: 'IPE ve HEA’yı aynı sayıyla eşit sanmak. HEA 200 42,3 kg/m’dir; IPE 200’ün neredeyse iki katıdır ve gerçek yüksekliği 190 mm’dir.',
      faq: [
        { question: 'Ağır profil daha mı dayanıklıdır?', answer: 'Eğilmede kesitin biçimi de belirleyicidir. Aynı ağırlıkta yüksek ve dar bir IPE, güçlü eksende alçak bir HEA’dan daha rijit olabilir.' },
        { question: 'Kaldırma için bu ağırlığı kullanabilir miyim?', answer: 'Ön plan için evet. Sapan ve vinç seçerken bağlantı parçalarını, kanca payını ve üretici toleransını ekleyin.' },
      ],
    },
    en: {
      title: 'From section name to tonnage',
      intro: ['The weight per meter of a rolled section follows from its area. The tool multiplies the table value for IPE, HEA, HEB, UNP and equal angles by length and quantity.'],
      example: {
        title: 'Four 6 m pieces of IPE 200',
        given: ['IPE 200: 22.4 kg/m', '6 m × 4 = 24 m'],
        steps: ['One piece: 22.4 × 6 = 134.4 kg', 'Total: 134.4 × 4 = 537.6 kg'],
        result: '537.6 kg, about 0.54 t.',
      },
      check: 'IPE 200 has an area of 28.5 cm². 0.00285 m² × 7,850 kg/m³ = 22.4 kg/m.',
      limits: 'Welds, plates, bolts, paint and galvanizing are not included. Add the connection allowance used by your project team.',
      mistake: 'Treating IPE and HEA of the same number as equal. HEA 200 weighs 42.3 kg/m, almost twice as much, and is 190 mm high.',
      faq: [
        { question: 'Is a heavier section always stronger?', answer: 'Not in bending. A tall, narrow IPE can be stiffer about its strong axis than a lower HEA of equal weight.' },
        { question: 'Can I use the weight for lifting?', answer: 'For early planning. For slings and cranes add connection parts, rigging and mill tolerance.' },
      ],
    },
    sources: [{ label: 'EN 10365, hot rolled steel channels, I and H sections: dimensions and masses' }],
  },
  'tugla-hesaplama': {
    tr: {
      title: 'Bir metrekare duvara kaç tuğla gider?',
      intro: ['Tuğlanın duvarda kapladığı alan, kendi yüzeyi ile derz payının toplamıdır. Araç duvar alanından kapı ve pencereyi düşer, tuğla tipinin metrekare adediyle çarpar ve fireyi ekler.'],
      example: {
        title: '5 × 2,7 m duvar, bir kapı',
        given: ['Brüt alan 13,5 m²', 'Kapı 0,90 × 2,10 = 1,89 m²', 'Standart tuğla (19 × 9 × 5 cm), fire %5'],
        steps: ['Net alan: 13,5 − 1,89 = 11,61 m²', '1 cm derzle bir tuğla (19 + 1) × (5 + 1) = 120 cm² kaplar; 10.000 / 120 ≈ 83 adet/m²', '11,61 × 83 × 1,05 ≈ 1.012'],
        result: '1.012 tuğla.',
      },
      check: 'Duvarı sıra sıra sayın: 270 cm / 6 cm = 45 sıra, 500 cm / 20 cm = 25 tuğla. 45 × 25 = 1.125 adet brüt duvar içindir; 13,5 × 83 = 1.121 ile uyumludur.',
      limits: 'Hesap yarım tuğla kalınlığında tek sıra duvar içindir. Çift sıra duvarda adet ikiyle çarpılır. Hatıl, lento ve kolon yüzeyleri de boşluk gibi düşülmelidir.',
      mistake: 'Derzi unutmak. Yalnız 19 × 5 cm yüzeyle bölerseniz 105 adet/m² çıkar ve dörtte bir fazla malzeme alırsınız.',
      faq: [
        { question: 'Fire oranı ne olmalı?', answer: 'Düz bir duvarda %5 yaygın bir başlangıçtır. Köşe, kemer ve çok sayıda kesim varsa daha yüksek tutulur.' },
        { question: 'Harç miktarı neden yaklaşık?', answer: 'Derz kalınlığı, tuğla deliklerine dolan harç ve işçilik miktarı değiştirir. Değer sipariş için ilk tahmindir.' },
      ],
    },
    en: {
      title: 'How many bricks per square meter?',
      intro: ['Each brick covers its own face plus the mortar joint. The tool subtracts openings from the wall area, multiplies by the count per m² of the brick type and adds waste.'],
      example: {
        title: '5 × 2.7 m wall with one door',
        given: ['Gross area 13.5 m²', 'Door 0.90 × 2.10 = 1.89 m²', 'Standard brick (19 × 9 × 5 cm), 5% waste'],
        steps: ['Net area: 11.61 m²', 'With a 1 cm joint one brick covers 20 × 6 = 120 cm², so 10,000 / 120 ≈ 83 per m²', '11.61 × 83 × 1.05 ≈ 1,012'],
        result: '1,012 bricks.',
      },
      check: 'Count courses: 270 / 6 = 45 courses and 500 / 20 = 25 bricks, or 1,125 for the gross wall. 13.5 × 83 = 1,121 agrees.',
      limits: 'The count is for a single-leaf wall. Double it for two leaves. Subtract lintels, bond beams and columns as you would openings.',
      mistake: 'Forgetting the joint. Dividing by the bare 19 × 5 cm face gives 105 per m², about a quarter too many.',
      faq: [
        { question: 'What waste rate should I use?', answer: '5% is a common start for a plain wall. Corners, arches and many cuts need more.' },
        { question: 'Why is the mortar only approximate?', answer: 'Joint thickness, mortar entering the perforations and workmanship all change it.' },
      ],
    },
    sources: [{ label: 'EN 771-1, clay masonry units' }],
  },
  'merdiven-hesaplama': {
    tr: {
      title: 'Rahat bir merdivenin ölçüsü nasıl bulunur?',
      intro: ['Rahat adım, iki rıht ile bir basamak genişliğinin toplamına bağlıdır. Blondel bağıntısı 2h + g değerini 60–66 cm arasında ister. Araç kat yüksekliğini eşit rıhtlara böler ve basamağı bu değere göre seçer.'],
      example: {
        title: '280 cm kat yüksekliği',
        given: ['Döşemeden döşemeye 280 cm', 'Yatay boy serbest'],
        steps: ['280 / 17 ≈ 16 rıht; h = 280 / 16 = 17,5 cm', 'g = 63 − 2 × 17,5 = 28 cm', '16 rıhtta 15 basamak vardır: 15 × 28 = 420 cm', 'Eğim: arctan(17,5 / 28) = 32,0°'],
        result: '16 rıht, 28 cm basamak, 420 cm yatay boy.',
      },
      check: '16 × 17,5 = 280 cm ve 2 × 17,5 + 28 = 63 cm olmalıdır. İki eşitlik de tutuyorsa ölçü kendi içinde tutarlıdır.',
      limits: 'Baş kurtarma yüksekliği, sahanlık, kol genişliği ve korkuluk hesaplanmaz. Bu ölçüler yönetmelik ve kullanım amacına göre değişir; ruhsat projesinde geçerli yönetmeliği esas alın.',
      mistake: 'Yatay boyu rıht sayısıyla çarpmak. Son rıht üst döşemeye çıkar, bu yüzden basamak sayısı rıhttan bir eksiktir.',
      faq: [
        { question: 'Kaplama kalınlığı hesaba girer mi?', answer: 'Evet. Bitmiş döşemeden bitmiş döşemeye ölçün. İlk ve son rıht kaplama yüzünden farklı kalırsa merdivende takılma riski doğar.' },
        { question: 'Yatay yer 420 cm’den kısaysa ne olur?', answer: 'Mevcut boyu girin. Basamak 25 cm’nin altına iniyorsa ara sahanlıklı veya dönüşlü merdiven düşünün.' },
      ],
    },
    en: {
      title: 'Finding comfortable stair dimensions',
      intro: ['Comfort depends on two risers plus one tread. The Blondel rule asks for 2h + g between 60 and 66 cm. The tool divides the floor height into equal risers and selects the tread from that rule.'],
      example: {
        title: '280 cm floor height',
        given: ['280 cm from finished floor to finished floor', 'Free horizontal length'],
        steps: ['280 / 17 ≈ 16 risers; h = 17.5 cm', 'g = 63 − 2 × 17.5 = 28 cm', '16 risers have 15 treads: 15 × 28 = 420 cm', 'Pitch: arctan(17.5 / 28) = 32.0°'],
        result: '16 risers, 28 cm treads, 420 cm run.',
      },
      check: '16 × 17.5 must return 280 cm, and 2 × 17.5 + 28 must return 63 cm.',
      limits: 'Headroom, landings, width and guards are not calculated. They depend on the local code; US workplace stairs, for example, follow OSHA 1910.25.',
      mistake: 'Multiplying the tread by the number of risers. The last riser lands on the upper floor, so there is one tread fewer.',
      faq: [
        { question: 'Does the floor finish matter?', answer: 'Yes. Measure between finished floors. A first or last riser that differs from the rest is a trip hazard.' },
        { question: 'What if I have less than 420 cm?', answer: 'Enter the available length. If the tread falls below 25 cm, consider a landing or a turning stair.' },
      ],
    },
    sources: [
      { label: 'Planlı Alanlar İmar Yönetmeliği (merdiven ölçüleri için güncel metni kontrol edin)', href: 'https://www.mevzuat.gov.tr/' },
      { label: 'OSHA 1910.25, Stairways', href: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.25' },
    ],
  },
  'baklavali-sac-agirlik-hesaplama': {
    tr: {
      example: {
        title: '1 × 2 m, 3 mm çelik baklavalı sac',
        given: ['1.000 × 2.000 × 3 mm', 'Yoğunluk 7.850 kg/m³', 'Desen katsayısı 1,08'],
        steps: ['Düz sac: 1 × 2 × 0,003 × 7.850 = 47,1 kg', 'Desenli: 47,1 × 1,08 = 50,87 kg'],
        result: 'Bir plaka 50,9 kg; metrekaresi 25,4 kg.',
      },
      check: 'Çelikte 1 mm kalınlık 7,85 kg/m² eder. 3 mm için 23,55 kg/m²; %8 desen payıyla 25,43 kg/m² bulunur.',
      limits: 'Desen payı sabit bir yüzde değildir. Kabartma yüksekliği aynı kaldığı için ince sacta oranı büyür, kalın sacta küçülür. Büyük siparişte üreticinin kg/m² değerini girin.',
      mistake: 'Kalınlığı desenin tepesinden ölçmek. Anma kalınlığı kabartmanın altındaki düz tabandan alınır.',
    },
    en: {
      title: 'Weight of checkered plate',
      intro: ['Raised patterns add material to a plain plate. The tool finds the plain plate weight and multiplies it by a pattern factor, 1.08 by default, which you can replace with the mill’s own value.'],
      example: {
        title: '1 × 2 m steel plate, 3 mm',
        given: ['1,000 × 2,000 × 3 mm', 'Density 7,850 kg/m³', 'Pattern factor 1.08'],
        steps: ['Plain plate: 1 × 2 × 0.003 × 7,850 = 47.1 kg', 'With pattern: 47.1 × 1.08 = 50.87 kg'],
        result: '50.9 kg per plate, 25.4 kg per m².',
      },
      check: 'Steel weighs 7.85 kg/m² per millimeter. 3 mm gives 23.55 kg/m², and 8% more is 25.43 kg/m².',
      limits: 'The pattern allowance is not a fixed percentage. The raised height stays similar, so the share is larger on thin plate and smaller on thick plate.',
      mistake: 'Measuring thickness over the pattern. Nominal thickness is taken at the flat base.',
      faq: [
        { question: 'Which factor should I use for a large order?', answer: 'Use the kg/m² printed in the mill catalog and divide it by the plain plate weight to get the factor.' },
        { question: 'Can the pattern be counted for strength?', answer: 'Normally the flat base thickness is used, since the raised pattern is for grip.' },
      ],
    },
    sources: [{ label: 'EN 10363, continuously hot-rolled patterned steel strip and sheet' }],
  },
};

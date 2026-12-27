import type { ToolGuide } from './types';

export const operationsGuides: Record<string, ToolGuide> = {
  'oee-uretim-verimliligi-hesaplama': {
    tr: {
      example: {
        title: '8 saatlik bir vardiya',
        given: ['Planlı 480 dk, duruş 45 dk', 'İdeal çevrim 35 sn', '690 parça, 660’ı sağlam'],
        steps: ['Kullanılabilirlik: 435 / 480 = %90,6', 'Performans: 690 × 35 / (435 × 60) = %92,5', 'Kalite: 660 / 690 = %95,7'],
        result: 'OEE = 0,906 × 0,925 × 0,957 = %80,2.',
      },
      check: 'Kısa yol: sağlam adet × ideal çevrim / planlı süre = 660 × 35 / 28.800 = %80,2.',
      limits: 'OEE makineler arası yarış için değil, aynı makinenin kayıplarını izlemek içindir. İdeal çevrimi yüksek yazarsanız performans yapay olarak iyi görünür.',
      mistake: 'Planlı bakımı ve molayı duruş saymak ya da haftadan haftaya kuralı değiştirmek. Tanım sabit kalmazsa eğilim okunamaz.',
    },
    en: {
      title: 'Where did the shift go?',
      intro: ['OEE splits losses into three groups. Availability shows stops, performance shows slow running and small stops, and quality shows rejects. Their product tells how much of the planned time made good parts at the ideal rate.'],
      example: {
        title: 'One 8-hour shift',
        given: ['480 min planned, 45 min stopped', 'Ideal cycle 35 s', '690 parts, 660 good'],
        steps: ['Availability: 435 / 480 = 90.6%', 'Performance: 690 × 35 / (435 × 60) = 92.5%', 'Quality: 660 / 690 = 95.7%'],
        result: 'OEE = 0.906 × 0.925 × 0.957 = 80.2%.',
      },
      check: 'Shortcut: good parts × ideal cycle / planned time = 660 × 35 / 28,800 = 80.2%.',
      limits: 'OEE tracks losses on one machine; it is a poor league table between machines. An ideal cycle set too slow makes performance look better than it is.',
      mistake: 'Changing what counts as downtime from week to week. Without a fixed definition the trend means nothing.',
      faq: [
        { question: 'Which loss should I attack first?', answer: 'In this shift stops cost 9.4%, slow running 7.5% and rejects 4.3%, so start with the stops.' },
        { question: 'What if performance exceeds 100%?', answer: 'The ideal cycle or the part count is wrong. The tool then withholds the OEE result.' },
      ],
    },
    sources: [{ label: 'Vorne, OEE calculation', href: 'https://www.oee.com/calculating-oee/' }, { label: 'ISO 22400-2, KPIs for manufacturing operations' }],
  },
  'takt-suresi-kapasite-hesaplama': {
    tr: {
      title: 'Hat müşterinin hızına yetişiyor mu?',
      intro: ['Takt süresi, talebi karşılamak için bir parçanın en geç kaç saniyede bir bitmesi gerektiğini söyler. Net çalışma süresinin talebe bölünmesidir. Çevrim süresi ise hattın gerçekte ne kadar sürede parça çıkardığıdır; ikisi karşılaştırılınca açık görünür.'],
      example: {
        title: 'Vardiyada 1.200 parça',
        given: ['8 saat, 60 dk mola → net 420 dk', 'Gerçek çevrim 18 sn, verim %85'],
        steps: ['Takt: 420 × 60 / 1.200 = 21 sn', 'Verim payıyla hedef çevrim: 21 × 0,85 = 17,85 sn', 'Kapasite: 25.200 × 0,85 / 18 = 1.190 adet'],
        result: '10 parça açık var; 18 sn çevrim ilk bakışta yeterli görünse de yetmiyor.',
      },
      check: '1.190 parça × 18 sn = 21.420 sn. Net sürenin %85’i de 25.200 × 0,85 = 21.420 sn’dir.',
      limits: 'Hesap tek ürün ve sabit çevrim içindir. Ürün değişimi, bant dengesi ve ara stok burada görünmez.',
      mistake: 'Taktı kısaltmaya çalışmak. Taktı müşteri belirler; sizin değiştirebileceğiniz şey çevrim, duruş ve hat sayısıdır.',
      faq: [
        { question: 'Hedef çevrim takta eşit olabilir mi?', answer: 'Olabilir, ama her duruş doğrudan teslim gecikmesi olur. Bu yüzden verim payı bırakılır.' },
        { question: 'Paralel iki hatta takt değişir mi?', answer: 'Müşteri taktı 21 sn kalır. Her hat talebin yarısını yaptığı için hat başına izin verilen çevrim 42 sn olur.' },
      ],
    },
    en: {
      title: 'Can the line keep up with demand?',
      intro: ['Takt time is how often a part must be finished to meet demand: net working time divided by demand. Cycle time is how long the line really takes. Comparing the two shows the gap.'],
      example: {
        title: '1,200 parts per shift',
        given: ['8 h minus 60 min of breaks = 420 min', 'Actual cycle 18 s, efficiency 85%'],
        steps: ['Takt: 420 × 60 / 1,200 = 21 s', 'Target cycle with losses: 21 × 0.85 = 17.85 s', 'Capacity: 25,200 × 0.85 / 18 = 1,190 parts'],
        result: 'Ten parts short, although an 18 s cycle looks fast enough at first.',
      },
      check: '1,190 × 18 s = 21,420 s, and 85% of 25,200 s is also 21,420 s.',
      limits: 'One product and a constant cycle are assumed. Changeovers, line balance and buffers are not visible here.',
      mistake: 'Trying to shorten takt. The customer sets it; you can change cycle time, stops and the number of lines.',
      faq: [
        { question: 'Can the target cycle equal takt?', answer: 'Yes, but every stop then becomes a late delivery. That is why an efficiency margin is used.' },
        { question: 'Does takt change with two parallel lines?', answer: 'Customer takt stays at 21 s. Each line makes half the parts, so its allowed cycle is 42 s.' },
      ],
    },
    sources: [{ label: 'ISO 22400-2, KPIs for manufacturing operations management' }],
  },
  'molarite-seyreltme-hesaplama': {
    tr: {
      title: 'Stoktan ne kadar, sudan ne kadar?',
      intro: ['Seyreltmede madde miktarı değişmez, yalnız hacim artar. C₁ × V₁ = C₂ × V₂ bu korunumu anlatır. Araç gereken stok hacmini ve son hacme tamamlamak için eklenecek çözücüyü verir.'],
      example: {
        title: '1 M stoktan 500 mL 0,1 M çözelti',
        given: ['C₁ = 1 M, C₂ = 0,1 M', 'V₂ = 500 mL'],
        steps: ['V₁ = 0,1 × 500 / 1 = 50 mL', 'Çözücü: 500 − 50 = 450 mL'],
        result: '50 mL stok, 500 mL çizgisine tamamlanır.',
      },
      check: 'Mol sayısı eşit olmalıdır: 0,050 L × 1 M = 0,050 mol ve 0,500 L × 0,1 M = 0,050 mol.',
      limits: 'Hacimlerin tam toplandığı varsayılır. Derişik asit ve alkolde hacim küçülür. Bu nedenle balon jojede stok konup çizgiye kadar çözücü eklenir, 450 mL ayrıca ölçülmez.',
      mistake: 'Derişik asidin üzerine su dökmek. Isı bir anda açığa çıkar ve asit sıçrar; asit suya yavaşça eklenir.',
      faq: [
        { question: 'Yüzde derişimle kullanılabilir mi?', answer: 'Aynı tür yüzde (örneğin kütle/hacim) iki tarafta da kullanılırsa oran geçerlidir. Farklı tanımları karıştırmayın.' },
        { question: '1:10 seyreltme ne demek?', answer: 'Burada toplam 10 birimde 1 birim stok demektir, yani 1 + 9. Bazı protokoller 1 + 10 anlamında yazar; yöntemi okuyun.' },
      ],
    },
    en: {
      title: 'How much stock and how much solvent?',
      intro: ['Dilution keeps the amount of substance and only increases the volume. C₁ × V₁ = C₂ × V₂ expresses this. The tool gives the stock volume and the solvent needed to reach the final volume.'],
      example: {
        title: '500 mL of 0.1 M from a 1 M stock',
        given: ['C₁ = 1 M, C₂ = 0.1 M', 'V₂ = 500 mL'],
        steps: ['V₁ = 0.1 × 500 / 1 = 50 mL', 'Solvent: 500 − 50 = 450 mL'],
        result: '50 mL of stock, made up to the 500 mL mark.',
      },
      check: 'Moles must match: 0.050 L × 1 M and 0.500 L × 0.1 M are both 0.050 mol.',
      limits: 'Volumes are assumed to add up exactly. Concentrated acids and alcohol contract when mixed, so fill a volumetric flask to the mark instead of measuring 450 mL.',
      mistake: 'Pouring water into concentrated acid. The heat makes it splash. Add acid slowly to water.',
      faq: [
        { question: 'Can I use percentages?', answer: 'Yes, if both sides use the same type of percentage, for example mass per volume.' },
        { question: 'What does 1:10 mean?', answer: 'Here it means 1 part in 10 total, or 1 + 9. Some protocols mean 1 + 10, so read the method.' },
      ],
    },
    sources: [{ label: 'OpenStax Chemistry 2e, section 3.3 Molarity', href: 'https://openstax.org/books/chemistry-2e/pages/3-3-molarity' }],
  },
  'karbon-emisyonu-hesaplama': {
    tr: {
      title: 'Faturadan karbon ayak izine',
      intro: ['Emisyon, tüketimin emisyon faktörüyle çarpımıdır. Elektrikte faktör ülkenin üretim karışımına bağlıdır; yakıtta ise büyük ölçüde yakıtın karbon içeriğine. Araç dört kalemi ayrı gösterir, böylece hangisinin baskın olduğunu görürsünüz.'],
      example: {
        title: 'Küçük bir atölyenin aylık tüketimi',
        given: ['1.200 kWh elektrik (0,42 kg/kWh)', '250 m³ doğal gaz (1,9 kg/m³)', '80 L dizel (2,68), 40 L benzin (2,31)'],
        steps: ['Elektrik 504 kg, doğal gaz 475 kg', 'Dizel 214,4 kg, benzin 92,4 kg'],
        result: 'Toplam 1.285,8 kg CO₂e.',
      },
      check: 'Payları karşılaştırın: elektrik %39, gaz %37, sıvı yakıt %24. Yalnız aracı değiştirmek toplamın dörtte birinden azını etkiler.',
      limits: 'Faktörler aracın sabit kabulleridir ve resmî raporlama değeri değildir. Yakıtın çıkarılması ve taşınması, satın alınan ürünler ve atıklar dâhil edilmez.',
      mistake: 'Elektrik faktörünü yıllarca aynı bırakmak. Şebekedeki yenilenebilir pay değiştikçe faktör de değişir; rapor yılına ait resmî değeri kullanın.',
      faq: [
        { question: 'CO₂ ile CO₂e farkı nedir?', answer: 'CO₂e, metan ve azot oksit gibi gazları aynı ısınma etkisine göre CO₂’ye çevirip ekler.' },
        { question: 'Ağaç sayısı ne kadar güvenilir?', answer: 'Yalnız büyüklüğü anlatır. Araç ağaç başına yılda 21 kg kabul eder; gerçek değer tür ve yaşla çok değişir.' },
      ],
    },
    en: {
      title: 'From utility bills to a carbon figure',
      intro: ['Emissions are consumption multiplied by an emission factor. The electricity factor depends on the national generation mix, fuel factors mostly on carbon content. The tool shows each source separately so you can see which one dominates.'],
      example: {
        title: 'Monthly use of a small workshop',
        given: ['1,200 kWh electricity (0.42 kg/kWh)', '250 m³ natural gas (1.9 kg/m³)', '80 L diesel (2.68), 40 L gasoline (2.31)'],
        steps: ['Electricity 504 kg, gas 475 kg', 'Diesel 214.4 kg, gasoline 92.4 kg'],
        result: 'Total 1,285.8 kg CO₂e.',
      },
      check: 'Compare the shares: electricity 39%, gas 37%, liquid fuel 24%. Replacing only the vehicle would touch less than a quarter.',
      limits: 'The factors are fixed assumptions of the tool, not official reporting values. Fuel production, purchased goods and waste are not included.',
      mistake: 'Keeping the same electricity factor for years. It changes with the grid; use the official value for the reporting year.',
      faq: [
        { question: 'What is the difference between CO₂ and CO₂e?', answer: 'CO₂e adds gases such as methane and nitrous oxide, converted by their warming effect.' },
        { question: 'How reliable is the tree figure?', answer: 'It only illustrates scale. The tool assumes 21 kg per tree per year, while real uptake varies widely.' },
      ],
    },
    sources: [{ label: 'US EPA, GHG Emission Factors Hub', href: 'https://www.epa.gov/climateleadership/ghg-emission-factors-hub' }],
  },
  'gunes-paneli-enerji-hesaplama': {
    tr: {
      title: 'Etiketteki watt neden çatıda çıkmaz?',
      intro: ['Panel gücü laboratuvarda, 1.000 W/m² ışınım ve 25 °C hücre sıcaklığında ölçülür. Araç bu gücü eşdeğer güneşlenme saatiyle çarpar, sonra sıcaklık, kablo, inverter ve kir kayıplarını tek bir yüzdeyle düşer.'],
      example: {
        title: '12 adet 550 W panel',
        given: ['12 × 550 W = 6,6 kWp', '4,8 eşdeğer saat/gün, kayıp %18'],
        steps: ['Kayıpsız: 6,6 × 4,8 = 31,68 kWh', 'Kayıpla: 31,68 × 0,82 = 25,98 kWh/gün', 'Yıl: 25,98 × 365 ≈ 9.480 kWh'],
        result: 'Günde yaklaşık 26 kWh.',
      },
      check: 'Yıllık üretimi kurulu güce bölün: 9.480 / 6,6 ≈ 1.437 kWh/kWp. Bulunduğunuz yer için PVWatts veya PVGIS değeriyle karşılaştırın.',
      limits: '4,8 saat yıllık ortalama bir varsayımdır. Kışın üretim yazdakinin yarısının altına inebilir. Tek bir baca gölgesi bütün diziyi etkileyebilir.',
      mistake: 'Gündüz süresini güneşlenme saati saymak. 14 saatlik yaz gününde eşdeğer değer 6–7 saat dolayındadır.',
      faq: [
        { question: 'Bu üretim evime yeter mi?', answer: 'Aylık 780 kWh üretim, aynı ay 350 kWh tüketen bir evi miktar olarak karşılar. Gece tüketimi için şebeke veya batarya gerekir.' },
        { question: 'Sıcak hava üretimi artırır mı?', answer: 'Hayır. Işınım aynıysa ısınan panel daha az üretir; kayıp hücre tipine göre derece başına yaklaşık %0,3–0,4’tür.' },
      ],
    },
    en: {
      title: 'Why the nameplate watts do not appear on the roof',
      intro: ['Panels are rated in a laboratory at 1,000 W/m² and 25 °C cell temperature. The tool multiplies this power by peak sun hours and then deducts heat, wiring, inverter and soiling losses as one percentage.'],
      example: {
        title: 'Twelve 550 W panels',
        given: ['12 × 550 W = 6.6 kWp', '4.8 peak sun hours, 18% losses'],
        steps: ['Without losses: 31.68 kWh', 'With losses: 31.68 × 0.82 = 25.98 kWh/day', 'Year: 25.98 × 365 ≈ 9,480 kWh'],
        result: 'About 26 kWh per day.',
      },
      check: 'Divide yearly output by installed power: 9,480 / 6.6 ≈ 1,437 kWh/kWp. Compare it with PVWatts or PVGIS for your location.',
      limits: '4.8 hours is an assumed yearly average. Winter output can fall below half of summer output, and one chimney shadow can affect a whole string.',
      mistake: 'Taking day length as peak sun hours. A 14-hour summer day gives about 6 to 7.',
      faq: [
        { question: 'Is this enough for a house?', answer: 'About 780 kWh a month covers a home that uses 350 kWh by quantity. Night use still needs the grid or a battery.' },
        { question: 'Does hot weather help?', answer: 'No. At the same irradiance a hot panel produces less, about 0.3–0.4% per degree depending on the cell type.' },
      ],
    },
    sources: [{ label: 'NREL PVWatts Calculator', href: 'https://pvwatts.nlr.gov/' }],
  },
  'api-sla-uptime-hesaplama': {
    tr: {
      title: '%99,9 kaç dakikaya izin verir?',
      intro: ['Yüzde olarak bakınca küçük görünen fark, dakikaya çevrilince anlam kazanır. Araç hedefin izin verdiği kesintiyi bulur, yaşanan kesintileri çıkarır ve dönem sonuna kalan bütçeyi gösterir.'],
      example: {
        title: '30 günlük ayda üç olay',
        given: ['Hedef %99,9', '3 olay × 12 dk'],
        steps: ['Dönem: 30 × 1.440 = 43.200 dk', 'İzin: 43.200 × 0,001 = 43,2 dk', 'Yaşanan: 36 dk; uptime %99,9167'],
        result: 'Hedef tutuyor, 7,2 dk bütçe kalıyor.',
      },
      check: 'Google SRE tablosu da %99,9 için 30 günde 43,2 dakika verir.',
      limits: 'Hesap tam kesintiyi sayar. Yavaş yanıt, bir bölgede kısmi hata veya artan hata oranı burada görünmez. Sözleşmede planlı bakımın sayılıp sayılmadığı ayrıca yazılmalıdır.',
      mistake: 'Bağımlı servislerin hedefini kendi hedefi sanmak. Art arda çalışan iki %99,9 servis birlikte yaklaşık %99,8 verir.',
      faq: [
        { question: '%99,99’a çıkmak ne demek?', answer: 'Ayda 4,3 dakika demektir. Çoğu ekipte bir insanın uyanıp müdahale etmesi bu süreye sığmaz; otomatik geri dönüş gerekir.' },
        { question: 'Kalan bütçe ne işe yarar?', answer: 'Riskli yayın kararını sayıya bağlar. Bütçe bitince yeni özellik yerine kararlılık işlerine öncelik verilebilir.' },
      ],
    },
    en: {
      title: 'How many minutes does 99.9% allow?',
      intro: ['Small differences in percent become clear in minutes. The tool finds the downtime your target allows, subtracts the incidents you had and shows what is left for the period.'],
      example: {
        title: 'Three incidents in a 30-day month',
        given: ['Target 99.9%', '3 incidents × 12 min'],
        steps: ['Period: 30 × 1,440 = 43,200 min', 'Allowed: 43,200 × 0.001 = 43.2 min', 'Actual: 36 min, uptime 99.9167%'],
        result: 'The target is met with 7.2 min left.',
      },
      check: 'The Google SRE availability table also gives 43.2 minutes per 30 days for 99.9%.',
      limits: 'Only full outages are counted. Slow responses, partial regional failures and raised error rates are not visible. The contract must state how planned maintenance is treated.',
      mistake: 'Assuming the target of a dependency is your own. Two services at 99.9% in series give about 99.8%.',
      faq: [
        { question: 'What does 99.99% require?', answer: 'Only 4.3 minutes a month. A person rarely wakes up and responds in that time, so recovery has to be automatic.' },
        { question: 'What is the remaining budget for?', answer: 'It ties release decisions to a number. When it runs out, stability work can take priority over new features.' },
      ],
    },
    sources: [{ label: 'Google SRE Book, availability table', href: 'https://sre.google/sre-book/availability-table/' }],
  },
};

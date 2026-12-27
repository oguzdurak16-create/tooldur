import type { ToolGuide } from './types';

export const electricalGuides: Record<string, ToolGuide> = {
  'kablo-kesiti-hesaplama': {
    tr: {
      example: {
        title: '35 m uzaktaki 25 A yük için bakır kablo',
        given: ['Tek faz 230 V, akım 25 A', 'Tek yön uzunluk 35 m, bakır iletken', 'İzin verilen gerilim düşümü %3 (6,9 V)'],
        steps: ['Akım gidiş ve dönüş iletkeninden geçer; devre boyu 2 × 35 = 70 m olur.', 'S = 2 × ρ × L × I / ΔV = 2 × 0,0179 × 35 × 25 / 6,9 ≈ 4,53 mm²', 'Bir üst standart kesit 6 mm² seçilir.'],
        result: '6 mm² kabloda gerilim düşümü %2,26 olur.',
      },
      check: 'Sonucu direnç üzerinden deneyin: 70 m, 6 mm² bakırın direnci yaklaşık 0,208 Ω. 25 A ile çarpınca 5,2 V, yani 230 V’un %2,26’sı çıkar. Bu araç bakır için iletkenliği 56 m/(Ω·mm²) alır (ρ = 0,0179). Gerilim düşümü aracı ρ = 0,0175 kullandığı için aynı hatta yaklaşık %2 daha düşük değer verir.',
      limits: 'Hesap yalnız gerilim düşümüne bakar. Kısa hatlarda kesiti çoğunlukla akım taşıma kapasitesi belirler; boru içi döşeme, yan yana kablolar ve yüksek ortam sıcaklığı bu kapasiteyi düşürür. Sigorta akımı kablonun taşıdığı akımdan büyük olamaz.',
      mistake: 'Tek fazda yalnız gidiş boyunu almak düşümü yarı yarıya küçük gösterir. Üç fazda ise 2 yerine √3 kullanılır.',
    },
    en: {
      title: 'Sizing a cable by voltage drop',
      intro: ['The tool finds the smallest conductor that keeps the voltage drop within your limit: S = 2 × ρ × L × I / ΔV for single phase and √3 in place of 2 for three phase. L is the one-way length. The result is then rounded up to the next standard size.'],
      example: {
        title: 'Copper cable for a 25 A load 35 m away',
        given: ['Single phase 230 V, 25 A', 'One-way length 35 m, copper', 'Allowed drop 3% (6.9 V)'],
        steps: ['Current flows out and back, so the loop length is 70 m.', 'S = 2 × 0.0179 × 35 × 25 / 6.9 ≈ 4.53 mm²', 'The next standard size is 6 mm².'],
        result: 'With 6 mm² the voltage drop is 2.26%.',
      },
      check: 'Check it through resistance: 70 m of 6 mm² copper is about 0.208 Ω. Multiplied by 25 A this gives 5.2 V, which is 2.26% of 230 V. This tool takes copper conductivity as 56 m/(Ω·mm²), so ρ = 0.0179. The voltage drop tool uses ρ = 0.0175 and reads about 2% lower for the same line.',
      limits: 'Only voltage drop is considered. On short runs the current-carrying capacity usually governs, and conduit, grouped cables and high ambient temperature reduce it. Coordinate the size with the protective device.',
      mistake: 'Using only the outgoing length in a single-phase circuit halves the calculated drop.',
      faq: [
        { question: 'Is the voltage-drop size always enough?', answer: 'No. Compare it with the size required for current-carrying capacity and short-circuit protection, then use the largest one.' },
        { question: 'Why does aluminum need a larger size?', answer: 'Its resistivity is roughly 1.6 times that of copper, so the same drop needs about 1.6 times the cross-section.' },
      ],
    },
    sources: [{ label: 'IEC 60364-5-52, selection and erection of wiring systems', href: 'https://webstore.iec.ch/en/publication/1878' }],
  },
  'voltaj-dusumu-hesaplama': {
    tr: {
      example: {
        title: '40 m uzaktaki 32 A üç fazlı makine',
        given: ['Üç faz 400 V, 32 A', '40 m, 6 mm² bakır'],
        steps: ['ΔV = √3 × ρ × L × I / S', 'ΔV = 1,732 × 0,0175 × 40 × 32 / 6 = 6,47 V', '6,47 / 400 = %1,62'],
        result: 'Makine ucunda yaklaşık 393,5 V kalır.',
      },
      check: 'Kesiti 10 mm² yaparsanız düşüm 6/10 oranında azalıp 3,88 V olmalıdır. Aracın karşılaştırma tablosu aynı oranı verir.',
      limits: 'Özdirenç 20 °C için alınmıştır. Bakırın direnci her 10 °C’de yaklaşık %4 artar; 70 °C’deki dolu yüklü kabloda düşüm hesaptan %20 kadar büyük olabilir. Reaktans ve güç katsayısı da hesaba katılmaz; büyük kesitlerde bu etki önem kazanır.',
      mistake: 'Motorun kalkış akımını unutmak. Kalkışta akım anma değerinin 5–7 katına çıkabilir ve düşüm aynı oranda büyür.',
    },
    en: {
      title: 'How far does the voltage fall along the cable?',
      intro: ['The drop depends on current, length and conductor size. For three phase the tool uses ΔV = √3 × ρ × L × I / S; for single phase the factor is 2 because the current also returns through the neutral.'],
      example: {
        title: 'Three-phase 32 A machine at 40 m',
        given: ['Three phase 400 V, 32 A', '40 m of 6 mm² copper'],
        steps: ['ΔV = 1.732 × 0.0175 × 40 × 32 / 6 = 6.47 V', '6.47 / 400 = 1.62%'],
        result: 'About 393.5 V remains at the machine.',
      },
      check: 'Changing to 10 mm² must scale the drop by 6/10, giving 3.88 V. The comparison table in the tool shows the same value.',
      limits: 'Resistivity is taken at 20 °C. Copper resistance rises about 4% per 10 °C, so a fully loaded cable at 70 °C can drop roughly 20% more. Reactance and power factor are ignored, which matters for large sizes.',
      mistake: 'Ignoring motor starting current. It can reach 5 to 7 times the rated value, and the drop grows in the same proportion.',
      faq: [
        { question: 'Which voltage is the percentage based on?', answer: 'The supply voltage you enter: line-to-line for three phase, line-to-neutral for single phase.' },
        { question: 'How do I reduce the drop?', answer: 'Shorten the route, increase the cross-section or supply the load at a higher voltage. Doubling the cross-section halves the drop.' },
      ],
    },
    sources: [{ label: 'IEC 60364-5-52, clause 525 on voltage drop', href: 'https://webstore.iec.ch/en/publication/1878' }],
  },
  'elektrik-fatura-hesaplama': {
    tr: {
      title: 'Faturayı kalemlerine ayırarak kontrol edin',
      intro: ['Fatura tek bir birim fiyattan oluşmaz. Araç tüketimi önce enerji bedeliyle, sonra dağıtım bedeliyle çarpar, ikisini toplar ve KDV ekler. Birim fiyatları kendi faturanızdan yazdığınız için eski bir tarifeye bağlı kalmazsınız.'],
      example: {
        title: '350 kWh tüketim (birim fiyatlar örnek amaçlıdır)',
        given: ['Tüketim 350 kWh', 'Enerji 3,00 ₺/kWh, dağıtım 1,50 ₺/kWh', 'KDV %20'],
        steps: ['Enerji: 350 × 3,00 = 1.050 ₺', 'Dağıtım: 350 × 1,50 = 525 ₺', 'KDV: 1.575 × 0,20 = 315 ₺'],
        result: 'Toplam 1.890 ₺.',
      },
      check: 'Toplamı tüketime bölün: 1.890 / 350 = 5,40 ₺/kWh. Bu değer (3,00 + 1,50) × 1,20 ile aynı olmalıdır.',
      limits: 'Elektrik tüketim vergisi, kademeli tarife, reaktif bedel ve gecikme kalemleri hesaba dâhil değildir. KDV oranı abone grubuna göre değişebilir; faturanızda yazan oranı seçin.',
      mistake: 'KDV dâhil bir birim fiyatı girip üstüne tekrar KDV eklemek. Faturadaki kalem fiyatları çoğunlukla vergisizdir, yine de kontrol edin.',
      faq: [
        { question: 'Bir cihazın aylık tüketimini nasıl bulurum?', answer: 'Gücü kW olarak çalışma saatiyle çarpın. 2 kW ısıtıcı günde 3 saat, ayda 30 gün çalışırsa 2 × 3 × 30 = 180 kWh harcar.' },
        { question: 'Endeks farkı nereden okunur?', answer: 'Son endeksten ilk endeksi çıkarın. Akım trafolu sayaçlarda farkı faturadaki çarpanla da çarpmak gerekir.' },
      ],
    },
    en: {
      title: 'Check a bill line by line',
      intro: ['A bill is not one price per kWh. The tool multiplies consumption by the energy price and the distribution price, adds them and applies VAT. You enter the prices from your own bill, so the result does not depend on an outdated tariff. Amounts are in Turkish lira.'],
      example: {
        title: '350 kWh (unit prices are for illustration)',
        given: ['Consumption 350 kWh', 'Energy 3.00 ₺/kWh, distribution 1.50 ₺/kWh', 'VAT 20%'],
        steps: ['Energy: 350 × 3.00 = 1,050 ₺', 'Distribution: 350 × 1.50 = 525 ₺', 'VAT: 1,575 × 0.20 = 315 ₺'],
        result: 'Total 1,890 ₺.',
      },
      check: 'Divide the total by consumption: 1,890 / 350 = 5.40 ₺/kWh. It must equal (3.00 + 1.50) × 1.20.',
      limits: 'Consumption tax, tiered tariffs, reactive energy and late fees are not included. The VAT rate can differ between subscriber groups, so select the one printed on your bill.',
      mistake: 'Entering a price that already includes VAT and then adding VAT again.',
      faq: [
        { question: 'How do I estimate one appliance?', answer: 'Multiply power in kW by hours of use. A 2 kW heater running 3 hours a day for 30 days uses 180 kWh.' },
        { question: 'What if my meter uses current transformers?', answer: 'Multiply the difference between readings by the factor printed on the bill.' },
      ],
    },
    sources: [{ label: 'EPDK, fatura esas tarife tabloları (electricity tariff tables)', href: 'https://www.epdk.gov.tr/Detay/Icerik/3-1327/elektrik-faturalarina-esas-tarife-tablolari' }],
  },
  'guc-faktoru-duzeltme': {
    tr: {
      title: 'Kaç kVAr kondansatör gerekir?',
      intro: ['Motor ve trafolar şebekeden iş yapmayan reaktif güç de çeker. Kondansatör bu gücü yerinde verir. Gereken değer Qc = P × (tan φ₁ − tan φ₂) bağıntısıyla bulunur; P aktif güç, φ₁ mevcut, φ₂ hedef açıdır.'],
      example: {
        title: '100 kW yükü 0,75’ten 0,95’e çıkarmak',
        given: ['P = 100 kW', 'cos φ 0,75 → 0,95', '400 V, 50 Hz, üçgen bağlantı'],
        steps: ['tan φ₁ = 0,882 ve tan φ₂ = 0,329', 'Qc = 100 × (0,882 − 0,329) = 55,3 kVAr', 'C = Qc / (3 × 2πf × V²) ≈ 367 µF (her kol)'],
        result: 'Görünür güç 133,3 kVA’dan 105,3 kVA’ya iner.',
      },
      check: 'Düzeltmeden sonra Q = 88,2 − 55,3 = 32,9 kVAr kalır. √(100² + 32,9²) = 105,3 kVA ve 100 / 105,3 = 0,95 olmalıdır.',
      limits: 'Sabit yük varsayılır. Yük gün içinde değişiyorsa kademeli pano gerekir. Sürücü ve doğrultucu bulunan tesislerde harmonik akımlar kondansatörü aşırı yükleyebilir; rezonans ölçümle kontrol edilmelidir.',
      mistake: 'kW azalacağını beklemek. Kompanzasyon hattın taşıdığı akımı azaltır; makinenin tükettiği aktif enerji aynı kalır, yalnız kablo kayıpları biraz düşer.',
      faq: [
        { question: 'Yıldız ve üçgen bağlantıda µF neden farklı?', answer: 'Üçgende her kondansatör √3 kat gerilim görür ve reaktif güç gerilimin karesiyle artar. Aynı kVAr için yıldızda üç kat kapasite gerekir.' },
        { question: 'Hedefi 1,00 yapmalı mıyım?', answer: 'Genellikle hayır. Yük düştüğünde sistem kapasitif tarafa geçebilir ve bu da istenmeyen bir durumdur.' },
      ],
    },
    en: {
      title: 'How many kvar of capacitors do you need?',
      intro: ['Motors and transformers draw reactive power that does no work. A capacitor supplies it locally. The rating is Qc = P × (tan φ₁ − tan φ₂), where P is active power and the angles belong to the existing and target power factors.'],
      example: {
        title: 'Raising a 100 kW load from 0.75 to 0.95',
        given: ['P = 100 kW', 'cos φ 0.75 → 0.95', '400 V, 50 Hz, delta connection'],
        steps: ['tan φ₁ = 0.882 and tan φ₂ = 0.329', 'Qc = 100 × (0.882 − 0.329) = 55.3 kvar', 'C = Qc / (3 × 2πf × V²) ≈ 367 µF per leg'],
        result: 'Apparent power falls from 133.3 kVA to 105.3 kVA.',
      },
      check: 'After correction Q = 88.2 − 55.3 = 32.9 kvar. √(100² + 32.9²) = 105.3 kVA, and 100 / 105.3 = 0.95.',
      limits: 'A constant load is assumed. Varying loads need a stepped bank. Harmonic currents from drives and rectifiers can overload capacitors, so check resonance by measurement.',
      mistake: 'Expecting kW to fall. Correction reduces line current; the active energy used by the machine stays the same apart from slightly lower cable losses.',
      faq: [
        { question: 'Why do star and delta give different µF?', answer: 'In delta each capacitor sees √3 times the voltage, and kvar grows with voltage squared. Star therefore needs three times the capacitance for the same kvar.' },
        { question: 'Should the target be 1.00?', answer: 'Usually not. When the load drops the system can become capacitive.' },
      ],
    },
    sources: [{ label: 'OpenStax University Physics Vol. 2 (AC power relations)', href: 'https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit' }],
  },
  'led-direnc-hesaplama': {
    tr: {
      title: 'LED’e seri direnç neden gerekir?',
      intro: ['LED’in gerilimi akım arttıkça çok az yükselir. Kaynağa doğrudan bağlanırsa akım kontrolsüz büyür. Direnç, kaynak ile LED gerilimi arasındaki farkı üzerine alıp akımı sınırlar: R = (Vs − n × Vf) / I.'],
      example: {
        title: '12 V kaynakta tek kırmızı LED',
        given: ['Vs = 12 V', 'Kırmızı LED Vf ≈ 2 V', 'I = 20 mA'],
        steps: ['R = (12 − 2) / 0,020 = 500 Ω', 'E24 serisinde bir üst değer 510 Ω', 'P = I² × R = 0,020² × 510 = 0,204 W'],
        result: '510 Ω ve en az 1/4 W direnç; gerçek akım 19,6 mA.',
      },
      check: 'Direnç üzerindeki gerilim 0,0196 × 510 = 10 V olmalı. LED’in 2 V’u eklenince kaynağın 12 V’una ulaşılır.',
      limits: 'Vf renge, üreticiye ve sıcaklığa göre değişir; kesin değer LED’in veri sayfasındadır. 1/4 W direnç 0,204 W’ta sıcak çalışır, kapalı kutuda 1/2 W seçmek daha güvenlidir. Güç LED’lerinde direnç yerine sabit akım sürücüsü kullanılır.',
      mistake: 'LED’leri tek dirençle paralel bağlamak. Vf değeri düşük olan LED akımın çoğunu çeker ve önce o bozulur.',
      faq: [
        { question: '12 V ile kaç LED seri bağlanır?', answer: 'Vf toplamı kaynaktan belirgin küçük kalmalı. 3,2 V’luk beyaz LED’den 3 adet 9,6 V eder ve dirence 2,4 V kalır; 4 adet bağlanamaz.' },
        { question: 'Neden bir üst direnç değeri seçiliyor?', answer: 'Büyük direnç akımı hedefin biraz altında tutar. Küçük direnç LED akımını sınırın üstüne çıkarabilir.' },
      ],
    },
    en: {
      title: 'Why does an LED need a series resistor?',
      intro: ['LED voltage rises very little as current grows, so a direct connection lets the current run away. The resistor takes the difference between supply and LED voltage and sets the current: R = (Vs − n × Vf) / I.'],
      example: {
        title: 'One red LED on 12 V',
        given: ['Vs = 12 V', 'Red LED Vf ≈ 2 V', 'I = 20 mA'],
        steps: ['R = (12 − 2) / 0.020 = 500 Ω', 'Next E24 value: 510 Ω', 'P = 0.020² × 510 = 0.204 W'],
        result: '510 Ω rated at least 1/4 W; actual current 19.6 mA.',
      },
      check: 'The resistor should drop 0.0196 × 510 = 10 V. Adding the 2 V of the LED returns the 12 V supply.',
      limits: 'Vf varies with color, manufacturer and temperature; use the datasheet. A 1/4 W resistor runs hot at 0.204 W, so choose 1/2 W in an enclosure. Power LEDs need a constant-current driver.',
      mistake: 'Connecting LEDs in parallel through one resistor. The LED with the lowest Vf takes most of the current and fails first.',
      faq: [
        { question: 'How many LEDs can I put in series on 12 V?', answer: 'Their total Vf must stay clearly below the supply. Three white LEDs at 3.2 V use 9.6 V and leave 2.4 V for the resistor; four do not fit.' },
        { question: 'Why round the resistor up?', answer: 'A larger value keeps the current slightly below the target. A smaller one could exceed the LED limit.' },
      ],
    },
    sources: [{ label: 'OpenStax College Physics 2e, Ohm’s law and simple circuits', href: 'https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits' }],
  },
  'ohm-kanunu-hesaplama': {
    tr: {
      title: 'Üç büyüklükten ikisini bilmek yeter',
      intro: ['Direnci sabit bir devrede V = I × R geçerlidir. Bilinen iki değeri girin, üçüncüsünü alın. Araç harcanan gücü de P = V × I ile verir; direnç seçerken asıl zorlayan çoğunlukla bu değerdir.'],
      example: {
        title: '24 Ω ısıtıcıdan 0,5 A geçiyor',
        given: ['I = 0,5 A', 'R = 24 Ω'],
        steps: ['V = 0,5 × 24 = 12 V', 'P = 12 × 0,5 = 6 W'],
        result: 'Uçlarda 12 V, ısıya dönüşen güç 6 W.',
      },
      check: 'Gücü ikinci yoldan bulun: I² × R = 0,25 × 24 = 6 W. İki sonuç farklıysa birimlerden biri yanlıştır.',
      limits: 'Bağıntı sabit dirençli doğru akım devresi içindir. Akkor lamba gibi ısındıkça direnci artan elemanlarda soğuk ölçüm çalışma akımını vermez. Alternatif akımda bobin ve kondansatör varsa direnç yerine empedans kullanılır.',
      mistake: 'mA ve kΩ değerlerini çevirmeden çarpmak. 5 mA × 2 kΩ = 10 V eder; 5 × 2.000 yazarsanız 10.000 V görürsünüz.',
      faq: [
        { question: 'Direnç iki katına çıkarsa akım ne olur?', answer: 'Gerilim aynı kalırsa akım yarıya iner; güç de yarıya iner, çünkü P = V² / R.' },
        { question: 'Multimetreyle direnci devrede ölçebilir miyim?', answer: 'Enerjiyi kesin ve elemanın bir ucunu ayırın. Yoksa paralel yollar da ölçüme girer ve değer düşük çıkar.' },
      ],
    },
    en: {
      title: 'Two known values give the third',
      intro: ['With a constant resistance, V = I × R. Enter any two values to get the third. The tool also shows power, P = V × I, which is often the limit that matters when choosing a resistor.'],
      example: {
        title: '0.5 A through a 24 Ω heater',
        given: ['I = 0.5 A', 'R = 24 Ω'],
        steps: ['V = 0.5 × 24 = 12 V', 'P = 12 × 0.5 = 6 W'],
        result: '12 V across the heater and 6 W of heat.',
      },
      check: 'Find the power another way: I² × R = 0.25 × 24 = 6 W. If the two differ, a unit is wrong.',
      limits: 'The relation applies to DC circuits with constant resistance. A filament lamp has much lower resistance when cold. In AC circuits with coils or capacitors use impedance instead.',
      mistake: 'Multiplying mA by kΩ without converting. 5 mA × 2 kΩ is 10 V; entering 5 × 2,000 shows 10,000 V.',
      faq: [
        { question: 'What happens if resistance doubles?', answer: 'At the same voltage the current halves, and so does the power, because P = V² / R.' },
        { question: 'Can I measure resistance in the circuit?', answer: 'Switch off the supply and lift one end of the part. Otherwise parallel paths make the reading too low.' },
      ],
    },
    sources: [{ label: 'OpenStax College Physics 2e, section 20.2', href: 'https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits' }],
  },
};

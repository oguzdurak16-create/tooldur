import type { ToolGuide } from './types';

export const systemsGuides: Record<string, ToolGuide> = {
  'guc-verim-hesaplama': {
    tr: {
      title: 'Motor gücünün ne kadarı makineye ulaşır?',
      intro: ['Kayış, dişli ve rulmanların her biri gücün bir kısmını ısıya çevirir. Seri bağlı elemanlarda toplam verim, tek tek verimlerin çarpımıdır. Araç seçtiğiniz elemanları çarpar ve çıkış gücü ile kaybı gösterir.'],
      example: {
        title: '5,5 kW motor, kayış, dişli ve rulman',
        given: ['V-kayış 0,96; düz dişli 0,98; rulman çifti 0,99', 'Giriş 5,5 kW'],
        steps: ['η = 0,96 × 0,98 × 0,99 = 0,931', 'Çıkış: 5,5 × 0,931 = 5,12 kW'],
        result: 'Kayıp 0,38 kW.',
      },
      check: 'Kayıpları toplayarak yaklaşık kontrol yapın: %4 + %2 + %1 = %7. Çarpımın verdiği %6,9 ile uyumludur.',
      limits: 'Verimler örnek değerlerdir ve tam yüke yakın çalışma içindir. Çok düşük yükte sabit sürtünme payı büyür ve verim düşer. Dişli kutusu için üreticinin değerini kullanın.',
      mistake: 'Verimleri toplayıp ortalama almak. Seri zincirde ortalama değil çarpım geçerlidir.',
      faq: [
        { question: 'Gereken motor gücünü nasıl bulurum?', answer: 'Makinenin istediği gücü toplam verime bölün. 5 kW gerekiyorsa 5 / 0,931 = 5,37 kW; bir üst motor 5,5 kW’tır.' },
        { question: '0,38 kW kayıp ne anlama gelir?', answer: 'Küçük bir elektrikli ısıtıcı kadar ısı demektir. Kapalı muhafazada bu ısının nasıl atılacağı düşünülmelidir.' },
      ],
    },
    en: {
      title: 'How much motor power reaches the machine?',
      intro: ['Belts, gears and bearings each turn part of the power into heat. For elements in series the overall efficiency is the product of the individual values. The tool multiplies your selection and shows output power and loss.'],
      example: {
        title: '5.5 kW motor with belt, gear and bearings',
        given: ['V-belt 0.96, spur gear 0.98, bearing pair 0.99', 'Input 5.5 kW'],
        steps: ['η = 0.96 × 0.98 × 0.99 = 0.931', 'Output: 5.5 × 0.931 = 5.12 kW'],
        result: 'Loss 0.38 kW.',
      },
      check: 'Adding the small losses gives nearly the same: 4% + 2% + 1% = 7%, against 6.9% from the product.',
      limits: 'The efficiencies are examples for operation near full load. At very low load constant friction takes a larger share. Use the manufacturer’s value for a gearbox.',
      mistake: 'Averaging the efficiencies. Elements in series multiply.',
      faq: [
        { question: 'How do I find the motor size?', answer: 'Divide the power the machine needs by the overall efficiency. 5 / 0.931 = 5.37 kW, so the next motor is 5.5 kW.' },
        { question: 'What does a loss of 0.38 kW mean?', answer: 'It is heat, about as much as a small electric heater. Plan how a closed guard will get rid of it.' },
      ],
    },
    sources: [{ label: 'RoyMech, drive components index', href: 'https://roymech.org/Useful_Tables/Drive/Drive_Index.html' }],
  },
  'termal-iletim-hesaplama': {
    tr: {
      example: {
        title: '10 mm çelik plakadan geçen ısı',
        given: ['k = 50 W/mK, kalınlık 10 mm', 'Alan 0,01 m² (10 × 10 cm), ΔT = 80 °C'],
        steps: ['R = 0,010 / (50 × 0,01) = 0,02 K/W', 'Q = 80 / 0,02 = 4.000 W'],
        result: '4 kW ısı akışı.',
      },
      check: 'Kalınlığı iki katına çıkarın: direnç 0,04 K/W, ısı 2.000 W olmalıdır.',
      limits: 'Hesap yüzey sıcaklıklarının bilindiğini varsayar. Hava temaslı yüzeyde asıl direnç çoğu zaman metalde değil hava filmindedir. Bu örnekte bir yüzey havayla soğuyorsa 4 kW gerçekçi değildir; taşınım direnci de eklenmelidir.',
      mistake: 'Ortam sıcaklıklarını yüzey sıcaklığı gibi girmek. Sonuç gerçeğin onlarca katı çıkabilir.',
    },
    en: {
      title: 'Heat flow through a wall or tube',
      intro: ['For a flat plate Q = k × A × ΔT / L. For a tube wall the area grows with radius, so the resistance uses ln(r₂ / r₁). The tool handles both and shows thermal resistance, which makes it easy to add layers.'],
      example: {
        title: 'Heat through a 10 mm steel plate',
        given: ['k = 50 W/mK, thickness 10 mm', 'Area 0.01 m² (10 × 10 cm), ΔT = 80 °C'],
        steps: ['R = 0.010 / (50 × 0.01) = 0.02 K/W', 'Q = 80 / 0.02 = 4,000 W'],
        result: 'Heat flow of 4 kW.',
      },
      check: 'Double the thickness: resistance becomes 0.04 K/W and heat flow 2,000 W.',
      limits: 'Surface temperatures must be known. Where a surface meets air, most of the resistance is usually in the air film, not in the metal. If one face here is cooled by air, 4 kW is not realistic; add the convection resistance.',
      mistake: 'Entering room temperatures as surface temperatures. The result can be tens of times too high.',
      faq: [
        { question: 'How do I calculate several layers?', answer: 'Find L / (k × A) for each layer, add the resistances and divide the total temperature difference by the sum.' },
        { question: 'Which k value should I use?', answer: 'The value at the mean operating temperature. For stainless steel use about 16 W/mK, not the carbon steel value.' },
      ],
    },
    sources: [{ label: 'OpenStax University Physics Vol. 2, mechanisms of heat transfer', href: 'https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer' }],
  },
  'devir-frekans-donusumu': {
    tr: {
      title: 'Devirden frekansa ve çevre hızına',
      intro: ['Dakikadaki devri 60’a bölünce saniyedeki tur, yani dönme frekansı bulunur. Çap da girilirse çevre hızı çıkar. Motor bölümü ise şebeke frekansı ve kutup sayısından senkron devri verir: n = 120 × f / p.'],
      example: {
        title: '1.450 dev/dak motor, Ø150 kasnak',
        given: ['n = 1.450 dev/dak, d = 150 mm', '50 Hz, 4 kutup'],
        steps: ['f = 1.450 / 60 = 24,17 Hz', 'v = π × 0,150 × 24,17 = 11,39 m/s', 'Senkron devir: 120 × 50 / 4 = 1.500 dev/dak'],
        result: 'Çevre hızı 11,4 m/s; kayma %3,3.',
      },
      check: 'Kaymayı hesaplayın: (1.500 − 1.450) / 1.500 = %3,3. Asenkron motorda tam yükte birkaç yüzde beklenir; sıfır veya eksi çıkarsa kutup sayısı yanlıştır.',
      limits: 'Sürücüyle beslenen motorda senkron devir, şebekenin değil sürücünün frekansından bulunur.',
      mistake: 'Titreşim ölçümünde şebekenin 50 Hz’ini dönme frekansı sanmak. Bu motorda balanssızlık 24,2 Hz’te görünür.',
      faq: [
        { question: '60 Hz şebekede aynı motor ne yapar?', answer: 'Senkron devir 1.800 olur, yani %20 hızlanır. Pompa veya fanda güç ihtiyacı yaklaşık %73 artar; motor üreticisine danışın.' },
        { question: 'Kutup sayısı etikette yoksa?', answer: 'Etiket devrinin hemen üstündeki senkron değeri bulun. 960 dev/dak için bu 1.000, yani 6 kutuptur.' },
      ],
    },
    en: {
      title: 'From rpm to frequency and surface speed',
      intro: ['Dividing rpm by 60 gives revolutions per second, the rotational frequency. With a diameter you also get surface speed. The motor part finds synchronous speed from supply frequency and poles: n = 120 × f / p.'],
      example: {
        title: '1,450 rpm motor with a 150 mm pulley',
        given: ['n = 1,450 rpm, d = 150 mm', '50 Hz, 4 poles'],
        steps: ['f = 1,450 / 60 = 24.17 Hz', 'v = π × 0.150 × 24.17 = 11.39 m/s', 'Synchronous speed: 120 × 50 / 4 = 1,500 rpm'],
        result: 'Surface speed 11.4 m/s, slip 3.3%.',
      },
      check: 'Slip is (1,500 − 1,450) / 1,500 = 3.3%. A few percent is normal for an induction motor at full load; zero or a negative value means the pole count is wrong.',
      limits: 'For a motor on a drive, use the drive frequency instead of the supply frequency.',
      mistake: 'Taking the 50 Hz supply as the rotational frequency in a vibration reading. Imbalance of this motor appears at 24.2 Hz.',
      faq: [
        { question: 'What happens on a 60 Hz supply?', answer: 'Synchronous speed becomes 1,800 rpm, 20% faster. A pump or fan would need about 73% more power, so ask the motor maker.' },
        { question: 'What if the pole count is not on the nameplate?', answer: 'Take the synchronous speed just above the rated speed. For 960 rpm it is 1,000 rpm, a 6-pole motor.' },
      ],
    },
    sources: [{ label: 'IEC 60034-1, rotating electrical machines: rating and performance' }],
  },
  'boru-eti-hesaplama': {
    tr: {
      example: {
        title: 'DN100 boru, 10 bar',
        given: ['Dış çap 114,3 mm', 'Hesap gerilmesi 34,3 MPa (güvenlik 4 dâhil)', 'Kaynak verimi 1, korozyon payı 0'],
        steps: ['P = 10 bar = 1 MPa', 't = 1 × 114,3 / (2 × 34,3 + 0,8 × 1) = 1,65 mm', '2 mm et için izin verilen basınç ≈ 12,2 bar'],
        result: 'Basınç için en az 1,65 mm.',
      },
      check: 'Basit P × D / (2 × S) = 1,67 mm verir. İnce cidarda iki bağıntı birbirine çok yakın olmalıdır.',
      limits: 'Basınca yeten et, montaja yetmeyebilir. Diş açma, bükme, askı aralığı ve dış darbe çoğu zaman daha kalın boru ister. Üretim toleransı nedeniyle anma etinin %12,5 kadar altı gelebilir.',
      mistake: 'DN değerini milimetre dış çap olarak girmek. DN100 borunun dış çapı 100 değil 114,3 mm’dir.',
    },
    en: {
      title: 'Pipe wall thickness for internal pressure',
      intro: ['Pressure tries to split the pipe along its length. The required wall grows with pressure and outside diameter and falls with allowable stress. The tool can also work backwards and show the approximate pressure an existing wall can hold.'],
      example: {
        title: 'DN100 pipe at 10 bar',
        given: ['Outside diameter 114.3 mm', 'Design stress 34.3 MPa (includes a factor of 4)', 'Joint efficiency 1, no corrosion allowance'],
        steps: ['P = 10 bar = 1 MPa', 't = 1 × 114.3 / (2 × 34.3 + 0.8 × 1) = 1.65 mm', 'A 2 mm wall allows about 12.2 bar'],
        result: 'At least 1.65 mm for pressure.',
      },
      check: 'The simple P × D / (2 × S) gives 1.67 mm. For a thin wall both formulas must be very close.',
      limits: 'A wall that holds pressure may still be too thin for threading, bending, support spacing or impact. Mill tolerance can leave the wall up to 12.5% below nominal.',
      mistake: 'Entering the DN number as outside diameter. DN100 pipe measures 114.3 mm.',
      faq: [
        { question: 'Can I add thickness for corrosion?', answer: 'Yes. Multiply the expected yearly loss by the design life and enter it as the allowance.' },
        { question: 'Is the result valid for hot lines?', answer: 'Only with the allowable stress at that temperature, taken from the applicable code.' },
      ],
    },
    sources: [{ label: 'ASME B31.3 and EN 13480-3, pressure design of piping' }],
  },
  'o-ring-kanali-hesaplama': {
    tr: {
      example: {
        title: '3,53 mm kesit, statik radyal kanal',
        given: ['Kesit 3,53 mm', 'Sıkışma %18, doluluk %75'],
        steps: ['Derinlik: 3,53 × (1 − 0,18) = 2,89 mm', 'O-ring kesit alanı: π × 3,53² / 4 = 9,79 mm²', 'Genişlik: 9,79 / (2,89 × 0,75) = 4,51 mm'],
        result: 'Kanal 2,89 mm derin, 4,51 mm geniş.',
      },
      check: 'Kanal alanı 2,89 × 4,51 = 13,0 mm². 9,79 / 13,0 = %75 dolulukla uyuşur.',
      limits: 'Kauçuk hacim değiştirmez, yalnız biçim değiştirir. Yağda şişme ve ısınma doluluğu artırır. Yüksek basınçta conta boşluğa akabilir; sertlik ve boşluk değerini üretici tablosundan kontrol edin.',
      mistake: 'Kanalı kesit çapı kadar geniş açmak. Ezilen conta yana yayılacak yer bulamaz ve montajda kesilir.',
    },
    en: {
      title: 'Gland depth and width for an O-ring',
      intro: ['An O-ring seals because the gland is shallower than its cross-section. Depth sets the squeeze, and width leaves room for the squeezed rubber. The tool calculates both from your squeeze and gland fill targets.'],
      example: {
        title: '3.53 mm section in a static radial gland',
        given: ['Cross-section 3.53 mm', 'Squeeze 18%, gland fill 75%'],
        steps: ['Depth: 3.53 × (1 − 0.18) = 2.89 mm', 'O-ring area: π × 3.53² / 4 = 9.79 mm²', 'Width: 9.79 / (2.89 × 0.75) = 4.51 mm'],
        result: 'A gland 2.89 mm deep and 4.51 mm wide.',
      },
      check: 'Gland area is 2.89 × 4.51 = 13.0 mm², and 9.79 / 13.0 returns the 75% fill.',
      limits: 'Rubber changes shape, not volume. Swelling in oil and heating increase the fill. At high pressure the ring can extrude into the gap, so check hardness and gap in the manufacturer’s table.',
      mistake: 'Cutting the gland as wide as the cross-section. The squeezed ring has no room and is damaged during assembly.',
      faq: [
        { question: 'Why is dynamic squeeze lower?', answer: 'Less squeeze means less friction, heat and wear on a moving rod or piston.' },
        { question: 'How much may the ring be stretched?', answer: 'A few percent. Stretching thins the cross-section and reduces the actual squeeze.' },
      ],
    },
    sources: [{ label: 'ISO 3601-2, housing dimensions for O-rings; Parker O-Ring Handbook ORD 5700' }],
  },
  'isil-genlesme-hesaplama': {
    tr: {
      title: 'Isınan parça ne kadar uzar?',
      intro: ['Uzama boy, sıcaklık farkı ve malzeme katsayısıyla doğru orantılıdır: ΔL = α × L × ΔT. Araç sonucu montaj payıyla birlikte verir; böylece kızakta, rayda veya boruda ne kadar boşluk bırakılacağını görürsünüz.'],
      example: {
        title: '1 m çelik, 20 °C’den 80 °C’ye',
        given: ['α = 12 × 10⁻⁶ /°C', 'L = 1.000 mm, ΔT = 60 °C', 'Pay %20'],
        steps: ['ΔL = 12 × 10⁻⁶ × 1.000 × 60 = 0,72 mm', 'Boşluk: 0,72 × 1,20 = 0,86 mm'],
        result: '0,72 mm uzama, en az 0,86 mm boşluk.',
      },
      check: 'Akılda tutulacak ölçü: çelik her metrede 100 °C’de yaklaşık 1,2 mm uzar. 60 °C için 0,72 mm.',
      limits: 'Katsayı sıcaklıkla biraz değişir. Parça iki ucundan sabitse uzayamaz ve gerilir: çelikte E × α × ΔT = 210.000 × 12 × 10⁻⁶ × 60 ≈ 151 MPa.',
      mistake: 'Alüminyum gövde ile çelik mili ayrı düşünmek. Önemli olan farktır; aynı koşulda alüminyum 1,38 mm uzar ve arada 0,66 mm fark oluşur.',
      faq: [
        { question: 'Isınınca delik küçülür mü?', answer: 'Hayır, parça ile birlikte büyür. Rulmanı ısıtarak mile takmak bu yüzden mümkündür.' },
        { question: 'Soğuk ortamda ne girilir?', answer: 'Son sıcaklığı düşük yazın. Sonuç eksi çıkar ve kısalmayı gösterir.' },
      ],
    },
    en: {
      title: 'How much does a part grow when heated?',
      intro: ['Growth is proportional to length, temperature difference and the material coefficient: ΔL = α × L × ΔT. The tool adds a margin so you can see how much clearance a slide, rail or pipe needs.'],
      example: {
        title: '1 m of steel from 20 °C to 80 °C',
        given: ['α = 12 × 10⁻⁶ /°C', 'L = 1,000 mm, ΔT = 60 °C', '20% margin'],
        steps: ['ΔL = 12 × 10⁻⁶ × 1,000 × 60 = 0.72 mm', 'Clearance: 0.72 × 1.20 = 0.86 mm'],
        result: '0.72 mm of growth and at least 0.86 mm of clearance.',
      },
      check: 'A handy figure: steel grows about 1.2 mm per meter per 100 °C, so 60 °C gives 0.72 mm.',
      limits: 'The coefficient changes slightly with temperature. A part fixed at both ends cannot grow and is stressed instead: 210,000 × 12 × 10⁻⁶ × 60 ≈ 151 MPa in steel.',
      mistake: 'Looking at an aluminum housing and a steel shaft separately. The difference matters: aluminum grows 1.38 mm here, leaving a mismatch of 0.66 mm.',
      faq: [
        { question: 'Does a hole shrink when the part is heated?', answer: 'No, it grows with the part. That is why a heated bearing slides onto a shaft.' },
        { question: 'How do I calculate cooling?', answer: 'Enter a lower final temperature. The negative result is the contraction.' },
      ],
    },
    sources: [{ label: 'OpenStax College Physics 2e, thermal expansion', href: 'https://openstax.org/books/college-physics-2e/pages/13-2-thermal-expansion-of-solids-and-liquids' }, { label: 'Engineering ToolBox, linear expansion coefficients', href: 'https://www.engineeringtoolbox.com/linear-expansion-coefficients-d_95.html' }],
  },
  'reynolds-sayisi-hesaplama': {
    tr: {
      title: 'Akış düzgün mü, çalkantılı mı?',
      intro: ['Reynolds sayısı atalet etkisini viskozite etkisiyle karşılaştırır: Re = ρ × v × D / μ. Boruda 2.300’ün altı genellikle laminer, 4.000’in üstü türbülanslıdır. Rejim, basınç kaybı ve ısı geçişi için hangi bağıntıyı kullanacağınızı belirler.'],
      example: {
        title: '50 mm borudan 6 m³/h su',
        given: ['D = 50 mm, Q = 6 m³/h', '20 °C su: 998 kg/m³, 1,002 mPa·s'],
        steps: ['Hız: (6 / 3.600) / 0,0019635 = 0,849 m/s', 'Re = 998 × 0,849 × 0,05 / 0,001002 ≈ 42.270', 'Sürtünme katsayısı (Blasius): 0,316 / Re^0,25 ≈ 0,022'],
        result: 'Türbülanslı akış.',
      },
      check: 'Katsayıyla 10 m boruda kayıp: 0,0221 × (10 / 0,05) × 998 × 0,849² / 2 ≈ 1.590 Pa, yani 0,016 bar. Düşük hız için makul bir değerdir.',
      limits: 'Sınırlar düz dairesel boru içindir. Dikdörtgen kanalda D yerine hidrolik çap kullanılır. Blasius yalnız pürüzsüz boruda ve yaklaşık 100.000’e kadar geçerlidir.',
      mistake: 'cSt ile cP’yi karıştırmak. Yağda bu hata Re’yi %10–15 değiştirir; mPa·s alanına kinematik değer yazılmaz.',
      faq: [
        { question: '2.300 ile 4.000 arasında ne yapmalıyım?', answer: 'Akış iki rejim arasında gidip gelebilir. Tasarımı bu aralığa oturtmayın; çap veya debiyi değiştirin.' },
        { question: 'Hidrolik yağda Re neden düşük?', answer: 'Viskozitesi sudan onlarca kat yüksektir. Aynı boruda akış çoğu zaman laminer kalır ve kayıp hızla doğru orantılı artar.' },
      ],
    },
    en: {
      title: 'Is the flow laminar or turbulent?',
      intro: ['The Reynolds number compares inertia with viscosity: Re = ρ × v × D / μ. In a pipe, flow is usually laminar below 2,300 and turbulent above 4,000. The regime decides which formulas apply for pressure loss and heat transfer.'],
      example: {
        title: '6 m³/h of water in a 50 mm pipe',
        given: ['D = 50 mm, Q = 6 m³/h', 'Water at 20 °C: 998 kg/m³, 1.002 mPa·s'],
        steps: ['Velocity: (6 / 3,600) / 0.0019635 = 0.849 m/s', 'Re = 998 × 0.849 × 0.05 / 0.001002 ≈ 42,270', 'Friction factor (Blasius): 0.316 / Re^0.25 ≈ 0.022'],
        result: 'Turbulent flow.',
      },
      check: 'Loss over 10 m: 0.0221 × (10 / 0.05) × 998 × 0.849² / 2 ≈ 1,590 Pa, or 0.016 bar. That is plausible at this low velocity.',
      limits: 'The limits are for straight round pipes. Use the hydraulic diameter for ducts. Blasius applies to smooth pipes up to about Re 100,000.',
      mistake: 'Mixing cSt and cP. With oil this changes Re by 10–15%; the mPa·s field does not take a kinematic value.',
      faq: [
        { question: 'What if Re is between 2,300 and 4,000?', answer: 'Flow can switch between regimes. Avoid designing in this range; change the diameter or flow rate.' },
        { question: 'Why is Re low for hydraulic oil?', answer: 'Oil is tens of times more viscous than water, so flow in the same pipe is often laminar.' },
      ],
    },
    sources: [{ label: 'NASA Glenn Research Center, Reynolds number', href: 'https://www.grc.nasa.gov/www/k-12/airplane/reynolds.html' }],
  },
  'basincli-kap-cidar-kalinligi': {
    tr: {
      example: {
        title: 'Ø1000 mm kap, 1 MPa',
        given: ['İç çap 1.000 mm, 10 bar', 'S = 160 MPa, kaynak verimi 0,85', 'Korozyon payı 1 mm'],
        steps: ['t = 1 × 1.000 / (2 × 160 × 0,85 − 1,2 × 1) = 3,69 mm', 'Korozyonla 3,69 + 1 = 4,69 mm'],
        result: 'Bir üst ticari sac 5 mm.',
      },
      check: 'İnce cidar gerilmesi P × D / (2t) = 1.000 / (2 × 3,69) = 135 MPa. S × E = 136 MPa sınırının hemen altında kalır.',
      limits: 'Yalnız silindirik gövde ve iç basınç içindir. Bombe, ağızlar, ayaklar, vakum ve burkulma ayrıca hesaplanır. Basınçlı kap yasal muayeneye tabidir; bu sonuç imalat izni değildir.',
      mistake: 'Test basıncını tasarım basıncı yerine koymak ya da tersi. Kap test sırasında daha yüksek gerilmeye çıkar ve bu durum ayrı kontrol edilir.',
    },
    en: {
      title: 'Shell thickness of a cylindrical vessel',
      intro: ['Internal pressure creates hoop stress in the shell. The tool uses t = P × D / (2 × S × E − 1.2 × P), where S is allowable stress and E weld joint efficiency, and then adds the corrosion allowance.'],
      example: {
        title: '1,000 mm vessel at 1 MPa',
        given: ['Inside diameter 1,000 mm, 10 bar', 'S = 160 MPa, joint efficiency 0.85', 'Corrosion allowance 1 mm'],
        steps: ['t = 1 × 1,000 / (2 × 160 × 0.85 − 1.2 × 1) = 3.69 mm', 'With corrosion: 4.69 mm'],
        result: 'The next commercial plate is 5 mm.',
      },
      check: 'Thin-wall hoop stress is P × D / (2t) = 135 MPa, just below S × E = 136 MPa.',
      limits: 'Cylindrical shell and internal pressure only. Heads, nozzles, supports, vacuum and buckling need their own calculation. Pressure vessels are subject to legal inspection, and this result is not approval to build.',
      mistake: 'Swapping test pressure and design pressure. The shell sees a higher stress during the test, which is checked separately.',
      faq: [
        { question: 'Why does weld efficiency matter?', answer: 'A seam that is not fully examined cannot use the full plate strength. At E = 0.70 this shell would need 4.49 mm.' },
        { question: 'Does the formula hold for thick walls?', answer: 'No. ASME limits it to a thickness up to half the inside radius and a pressure up to 0.385 × S × E.' },
      ],
    },
    sources: [{ label: 'ASME BPVC Section VIII Division 1', href: 'https://www.asme.org/codes-standards/find-codes-standards/bpvc-viii-1-bpvc-section-viii-rules-construction-pressure-vessels-division-1' }, { label: 'EN 13445-3, unfired pressure vessels: design' }],
  },
  'kayis-kasnak-hesaplama': {
    tr: {
      example: {
        title: 'Ø100 ve Ø250 kasnak, 500 mm eksen',
        given: ['d₁ = 100, d₂ = 250, C = 500 mm', 'n₁ = 1.450 dev/dak'],
        steps: ['i = 250 / 100 = 2,5; n₂ = 580 dev/dak', 'L ≈ 2 × 500 + π × 350 / 2 + 150² / 2.000 = 1.561 mm', 'Sarım açısı: 180° − 2 × arcsin(150 / 1.000) = 162,7°', 'Hız: π × 0,100 × 1.450 / 60 = 7,59 m/s'],
        result: 'Yaklaşık 1.561 mm kayış, 162,7° sarım.',
      },
      check: 'Kayış iki kasnakta aynı hızla akar: π × 0,250 × 580 / 60 yine 7,59 m/s verir.',
      limits: 'Bulunan boy en yakın standart kayışa yuvarlanır ve eksen mesafesi yeniden hesaplanır. Kayış sayısı üreticinin güç tablosundan seçilir. V-kayışta %1–2 kayma olabilir.',
      mistake: 'Dış çapla hesap yapmak. V-kayışta oran, kayışın çalıştığı etkin çapla bulunur; küçük kasnakta aradaki fark sonucu hissedilir biçimde kaydırır.',
    },
    en: {
      title: 'Belt length, ratio and wrap angle',
      intro: ['The ratio follows from the pulley diameters, belt length from both diameters and the center distance. The wrap angle on the small pulley shows how well it can grip: below about 120° power capacity drops quickly.'],
      example: {
        title: '100 and 250 mm pulleys at 500 mm centers',
        given: ['d₁ = 100, d₂ = 250, C = 500 mm', 'n₁ = 1,450 rpm'],
        steps: ['i = 2.5; n₂ = 580 rpm', 'L ≈ 2 × 500 + π × 350 / 2 + 150² / 2,000 = 1,561 mm', 'Wrap: 180° − 2 × arcsin(150 / 1,000) = 162.7°', 'Speed: π × 0.100 × 1,450 / 60 = 7.59 m/s'],
        result: 'Belt of about 1,561 mm with 162.7° of wrap.',
      },
      check: 'The belt moves at one speed on both pulleys: π × 0.250 × 580 / 60 is also 7.59 m/s.',
      limits: 'Round the length to a standard belt and recalculate the center distance. Take the number of belts from the manufacturer’s power table. Expect 1–2% slip with V-belts.',
      mistake: 'Using outside diameters. The ratio of a V-belt drive follows the pitch diameters, and the difference matters on small pulleys.',
      faq: [
        { question: 'How do I increase the wrap angle?', answer: 'Increase the center distance, reduce the ratio or add an idler on the slack side.' },
        { question: 'Why is there a minimum pulley diameter?', answer: 'Tight bending heats the belt and causes early cracks. Each section has its own limit.' },
      ],
    },
    sources: [{ label: 'RoyMech, vee belts (length and contact angle)', href: 'https://roymech.org/Useful_Tables/Drive/Vee_belts.html' }],
  },
  'pompa-guc-hesaplama': {
    tr: {
      example: {
        title: '50 m³/h su, 30 m basma',
        given: ['Q = 50 m³/h = 0,01389 m³/s', 'H = 30 m, ρ = 998 kg/m³', 'Pompa verimi %70, motor verimi %90'],
        steps: ['Hidrolik güç: 998 × 9,81 × 0,01389 × 30 = 4,08 kW', 'Mil gücü: 4,08 / 0,70 = 5,83 kW', '%15 payla 6,70 kW; standart motor 7,5 kW', 'Şebekeden çekilen: 5,83 / 0,90 = 6,48 kW'],
        result: '7,5 kW motor; çalışma noktasında yaklaşık 6,5 kW tüketim.',
      },
      check: 'Kısa kontrol: su için P(kW) ≈ Q(m³/h) × H(m) / 367. 50 × 30 / 367 = 4,09 kW.',
      limits: 'H yalnız kuyu derinliği değildir; dinamik su seviyesinden çıkışa yükseklik, boru kaybı ve çıkış basıncı toplanır. Pompa verimi yalnız eğri üzerindeki çalışma noktasında geçerlidir.',
      mistake: 'Statik su seviyesini kullanmak. Pompa çalışınca seviye düşer; aradaki fark birkaç on metreyi bulabilir ve pompa beklenen debiyi veremez.',
    },
    en: {
      title: 'From flow and head to motor size',
      intro: ['Lifting water needs hydraulic power P = ρ × g × Q × H. Dividing by pump efficiency gives shaft power, and dividing that by motor efficiency gives the electrical input. The tool shows all three separately, because they answer different questions.'],
      example: {
        title: '50 m³/h of water at 30 m head',
        given: ['Q = 50 m³/h = 0.01389 m³/s', 'H = 30 m, ρ = 998 kg/m³', 'Pump efficiency 70%, motor 90%'],
        steps: ['Hydraulic: 998 × 9.81 × 0.01389 × 30 = 4.08 kW', 'Shaft: 4.08 / 0.70 = 5.83 kW', 'With 15% margin 6.70 kW, so a 7.5 kW motor', 'Electrical input: 5.83 / 0.90 = 6.48 kW'],
        result: '7.5 kW motor drawing about 6.5 kW at this point.',
      },
      check: 'Shortcut for water: kW ≈ m³/h × m / 367. 50 × 30 / 367 = 4.09 kW.',
      limits: 'Head is not only well depth. Add the lift from the dynamic water level, pipe losses and outlet pressure. Pump efficiency holds only at the operating point on the curve.',
      mistake: 'Using the static water level. The level falls while pumping, sometimes by tens of meters, and the pump then misses its flow.',
      faq: [
        { question: 'Can I choose the pump from this result?', answer: 'It gives the motor size range. Select the pump on the manufacturer’s Q–H curve near its best efficiency point.' },
        { question: 'What happens if I halve the speed?', answer: 'By the affinity laws flow halves, head falls to a quarter and power to about an eighth, apart from static head.' },
      ],
    },
    sources: [{ label: 'U.S. Department of Energy, pump systems', href: 'https://www.energy.gov/cmei/ito/pump-systems' }],
  },
  'kaynak-dikisi-hesaplama': {
    tr: {
      example: {
        title: 'a = 5 mm köşe kaynağı, 200 mm, S235',
        given: ['Boğaz a = 5 mm, tek dikiş L = 200 mm', 'fu = 360 MPa, βw = 0,8, γM2 = 1,25'],
        steps: ['f = 360 / (√3 × 0,8 × 1,25) = 207,8 MPa', 'Alan: 5 × 200 = 1.000 mm²', 'Kapasite: 207,8 × 1.000 = 207,8 kN'],
        result: 'Yaklaşık 208 kN; 100 kN yükte kullanım %48.',
      },
      check: 'Birim boya bakın: 207,8 × 5 = 1,04 kN/mm. 100 kN için en az 96 mm dikiş gerekir.',
      limits: 'Basitleştirilmiş yöntem yükün yönünü dikkate almaz ve güvenli taraftadır. Yorulma, eğilme momenti, dikiş başı ve sonu kusurları ile kaynak kalite sınıfı ayrıca kontrol edilir.',
      mistake: 'Dik kenarı boğaz kalınlığı sanmak. 7 mm dik kenarlı eşkenar köşe kaynağında boğaz yaklaşık 5 mm’dir; 7 girerseniz kapasite %40 fazla çıkar.',
    },
    en: {
      title: 'Design resistance of butt and fillet welds',
      intro: ['For fillet welds the simplified method of EN 1993-1-8 uses the throat area and the design shear strength fu / (√3 × βw × γM2), whatever the load direction. A full-penetration butt weld is as strong as the weaker plate.'],
      example: {
        title: '5 mm throat, 200 mm fillet weld in S235',
        given: ['Throat a = 5 mm, one weld of 200 mm', 'fu = 360 MPa, βw = 0.8, γM2 = 1.25'],
        steps: ['f = 360 / (√3 × 0.8 × 1.25) = 207.8 MPa', 'Area: 5 × 200 = 1,000 mm²', 'Resistance: 207.8 kN'],
        result: 'About 208 kN, so 100 kN uses 48%.',
      },
      check: 'Per unit length this is 207.8 × 5 = 1.04 kN/mm, so 100 kN needs at least 96 mm of weld.',
      limits: 'The simplified method ignores load direction and is on the safe side. Check fatigue, bending, end craters and weld quality class separately.',
      mistake: 'Entering the leg as the throat. An equal-leg fillet with a 7 mm leg has a throat of about 5 mm; entering 7 overstates the resistance by 40%.',
      faq: [
        { question: 'Does a stronger electrode raise the resistance?', answer: 'Not beyond the parent metal. The tool uses the lower tensile strength of plate and electrode.' },
        { question: 'How do I enter welds on both sides?', answer: 'Add their lengths. Two 200 mm welds count as 400 mm.' },
      ],
    },
    sources: [{ label: 'EN 1993-1-8, clause 4.5.3.3 simplified method for fillet welds' }, { label: 'RoyMech, strength of welds', href: 'https://roymech.org/Useful_Tables/Form/Weld_strength.html' }],
  },
};

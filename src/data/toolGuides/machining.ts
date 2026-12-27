import type { ToolGuide } from './types';

export const machiningGuides: Record<string, ToolGuide> = {
  'freze-devir-ilerleme-hesaplama': {
    tr: {
      example: {
        title: 'Ø10, 4 ağızlı karbür freze',
        given: ['D = 10 mm, z = 4', 'Vc = 120 m/dak', 'fz = 0,05 mm/diş'],
        steps: ['n = 1000 × 120 / (π × 10) = 3.820 dev/dak', 'Vf = 3.820 × 4 × 0,05 = 764 mm/dak'],
        result: '3.820 dev/dak, 764 mm/dak.',
      },
      check: 'Devir başına ilerleme 4 × 0,05 = 0,2 mm olmalıdır; 764 / 3.820 de 0,2 verir.',
      limits: 'Radyal paso takım çapının yarısından azsa gerçek talaş kalınlığı fz’den küçük kalır ve takım kesmek yerine sürter. Uzun bağlama, ince cidar ve zayıf mengene ilerlemeyi düşürmeyi gerektirir.',
      mistake: 'Tezgâhın çıkabildiği en yüksek devir yetmediğinde ilerlemeyi aynı bırakmak. Devir 3.000’e düşerse ilerleme de 600 mm/dak olmalıdır, yoksa diş yükü artar.',
    },
    en: {
      title: 'Spindle speed and table feed are two separate settings',
      intro: ['Cutting speed Vc is the speed of the tool edge in m/min. Spindle speed follows as n = 1000 × Vc / (π × D). Table feed is Vf = n × z × fz, where z is the number of effective teeth and fz the feed per tooth.'],
      example: {
        title: '10 mm four-flute carbide end mill',
        given: ['D = 10 mm, z = 4', 'Vc = 120 m/min', 'fz = 0.05 mm/tooth'],
        steps: ['n = 1000 × 120 / (π × 10) = 3,820 rpm', 'Vf = 3,820 × 4 × 0.05 = 764 mm/min'],
        result: '3,820 rpm and 764 mm/min.',
      },
      check: 'Feed per revolution must be 4 × 0.05 = 0.2 mm, and 764 / 3,820 also gives 0.2.',
      limits: 'With a radial depth below half the diameter, the real chip is thinner than fz and the edge may rub. Long overhang, thin walls and weak clamping call for a lower feed.',
      mistake: 'Keeping the feed when the spindle cannot reach the calculated speed. At 3,000 rpm the feed must drop to 600 mm/min, or the load per tooth rises.',
      faq: [
        { question: 'Does the tool recommend cutting data?', answer: 'No. Take Vc and fz from the tool maker for your material, coating and operation.' },
        { question: 'Which number of teeth do I enter?', answer: 'The teeth that actually cut. On an indexable cutter with staggered inserts this can be fewer than the total number of inserts.' },
      ],
    },
    sources: [{ label: 'Sandvik Coromant, milling formulas and definitions', href: 'https://www.sandvik.coromant.com/en-us/knowledge/machining-formulas-definitions/milling-formulas-definitions' }],
  },
  'levha-agirlik-hesaplama': {
    tr: {
      example: {
        title: '2000 × 1000 × 5 mm çelik sac',
        given: ['2 m × 1 m × 5 mm', 'Çelik, 7,85 g/cm³'],
        steps: ['Hacim: 2 × 1 × 0,005 = 0,010 m³', 'Ağırlık: 0,010 × 7.850 = 78,5 kg'],
        result: '78,5 kg; metrekaresi 39,25 kg.',
      },
      check: 'Çelikte mm başına 7,85 kg/m² kuralını kullanın: 5 × 7,85 × 2 m² = 78,5 kg.',
      limits: 'Anma kalınlığı esas alınır. Sıcak haddede kalınlık toleransı ağırlığı birkaç yüzde oynatır. Delik ve kesilen köşeler otomatik düşülmez; büyük boşlukların alanını elle çıkarın.',
      mistake: 'Paslanmaz ve alüminyumda çelik yoğunluğunu bırakmak. Aynı levha alüminyumda 27 kg gelir.',
    },
    en: {
      title: 'Sheet and plate weight',
      intro: ['Weight is length × width × thickness × density. The main risk is units: dimensions are in millimeters, density in g/cm³. The tool converts them and also shows the weight per square meter, which is easy to compare with a supplier list.'],
      example: {
        title: '2000 × 1000 × 5 mm steel plate',
        given: ['2 m × 1 m × 5 mm', 'Steel, 7.85 g/cm³'],
        steps: ['Volume: 2 × 1 × 0.005 = 0.010 m³', 'Weight: 0.010 × 7,850 = 78.5 kg'],
        result: '78.5 kg, or 39.25 kg/m².',
      },
      check: 'Steel weighs 7.85 kg/m² per millimeter: 5 × 7.85 × 2 m² = 78.5 kg.',
      limits: 'Nominal thickness is used. Rolling tolerance can change the weight by a few percent. Holes and cut corners are not deducted automatically.',
      mistake: 'Leaving the steel density selected for stainless or aluminum. The same plate in aluminum weighs 27 kg.',
      faq: [
        { question: 'How do I handle a round blank?', answer: 'Use its area: π × D² / 4 × thickness × density. A 500 mm disc in 5 mm steel weighs 7.7 kg.' },
        { question: 'Which weight does a cutting quote use?', answer: 'Often the rectangular blank, because the offcut is also purchased. Ask the supplier.' },
      ],
    },
    sources: [{ label: 'EN 10029 / EN 10051, thickness tolerances for hot-rolled plate and strip' }],
  },
  'iso-gecme-tolerans-hesaplama': {
    tr: {
      example: {
        title: 'Ø30 H7/h6',
        given: ['Delik Ø30 H7: +21 / 0 µm', 'Mil Ø30 h6: 0 / −13 µm'],
        steps: ['En küçük boşluk: 30,000 − 30,000 = 0', 'En büyük boşluk: 30,021 − 29,987 = 0,034 mm'],
        result: 'Boşluk 0–34 µm arasında; geçme boşluklu sınıftadır.',
      },
      check: 'En büyük boşluk iki toleransın toplamına eşit olmalıdır: 21 + 13 = 34 µm.',
      limits: 'Sınırlar 20 °C içindir ve yalnız çapı anlatır. Ovallik, eksen kaçıklığı ve yüzey pürüzlülüğü gerçek montajı değiştirir. Isıl işlem veya kaplama sonradan yapılacaksa ölçü payı bırakılmalıdır.',
      mistake: 'h6’yı “sıkı geçme” sanmak. h harfinin üst sınırı anma ölçüsüdür; sıkılık p, r, s gibi harflerle başlar.',
    },
    en: {
      title: 'What does H7/h6 mean in millimeters?',
      intro: ['The capital letter gives the position of the hole tolerance, the small letter that of the shaft, and the number gives the grade. The tool turns the code into minimum and maximum sizes and shows the resulting clearance or interference.'],
      example: {
        title: 'Ø30 H7/h6',
        given: ['Hole Ø30 H7: +21 / 0 µm', 'Shaft Ø30 h6: 0 / −13 µm'],
        steps: ['Minimum clearance: 30.000 − 30.000 = 0', 'Maximum clearance: 30.021 − 29.987 = 0.034 mm'],
        result: 'Clearance from 0 to 34 µm.',
      },
      check: 'The maximum clearance must equal the sum of both tolerances: 21 + 13 = 34 µm.',
      limits: 'Limits apply at 20 °C and describe diameter only. Roundness, coaxiality and roughness change the real assembly. Leave stock if the part is coated or heat treated later.',
      mistake: 'Reading h6 as a tight fit. The upper limit of h is the nominal size; interference starts with letters such as p, r and s.',
      faq: [
        { question: 'Why is the hole usually H?', answer: 'Reamers and plug gauges are made for fixed hole sizes, so it is cheaper to adjust the shaft.' },
        { question: 'Can I use the same deviations at Ø80?', answer: 'No. Deviations depend on the size range. Recalculate for each nominal diameter.' },
      ],
    },
    sources: [{ label: 'ISO 286-1 and ISO 286-2, ISO code system for tolerances on linear sizes' }],
  },
  'kilavuz-matkap-hesaplama': {
    tr: {
      example: {
        title: 'M10 × 1,5 diş için ön delik',
        given: ['d = 10 mm, P = 1,5 mm'],
        steps: ['Matkap ≈ d − P = 8,5 mm', 'İç diş dibi D1 = 10 − 1,0825 × 1,5 = 8,376 mm', 'Diş yüksekliği oranı: (10 − 8,5) / (10 − 8,376) = %92'],
        result: 'Ø8,5 mm matkap; boşluk deliği normal seride Ø11 mm.',
      },
      check: 'Matkap çapı D1’den biraz büyük olmalıdır. 8,5 > 8,376 olduğu için kılavuz dibe kadar malzeme ezmez.',
      limits: 'Bağıntı talaş kaldıran kılavuz içindir. Ovalama kılavuzu malzemeyi şişirir ve daha büyük ön delik ister; çapı kılavuz üreticisinin tablosundan alın. Matkap kaçıklığı deliği birkaç yüzde milimetre büyütebilir.',
      mistake: 'Paslanmazda kılavuz kırılınca çapı küçültmek. Zor malzemede sınır içinde biraz büyük matkap torku düşürür.',
    },
    en: {
      title: 'Tap drill size from diameter and pitch',
      intro: ['For cutting taps the practical start is drill ≈ d − P. The tool also shows the internal minor diameter D1 = d − 1.0825 × P, so you can see how much thread height the selected drill leaves.'],
      example: {
        title: 'Pilot hole for M10 × 1.5',
        given: ['d = 10 mm, P = 1.5 mm'],
        steps: ['Drill ≈ 10 − 1.5 = 8.5 mm', 'D1 = 10 − 1.0825 × 1.5 = 8.376 mm', 'Thread height ratio: (10 − 8.5) / (10 − 8.376) = 92%'],
        result: '8.5 mm drill; normal clearance hole 11 mm.',
      },
      check: 'The drill must be slightly larger than D1. 8.5 > 8.376, so the tap does not have to cut the root.',
      limits: 'The rule is for cutting taps. Forming taps displace material and need a larger hole from the tap maker’s table. A wandering drill can enlarge the hole by several hundredths.',
      mistake: 'Going to a smaller drill when taps break in stainless steel. A slightly larger drill within the limit lowers the torque.',
      faq: [
        { question: 'Is a 75% thread strong enough?', answer: 'Usually yes. Beyond a certain engagement the bolt fails before the thread strips, so length of engagement matters more than a full profile.' },
        { question: 'How deep should a blind hole be?', answer: 'Full thread length plus the tap chamfer and room for chips. Several pitches of extra depth is common.' },
      ],
    },
    sources: [
      { label: 'ISO 68-1 and ISO 724, basic profile and dimensions of metric threads' },
      { label: 'ISO 273, clearance holes for bolts and screws' },
    ],
  },
  'yuzey-puruzlulugu-rehberi': {
    tr: {
      example: {
        title: 'Ra 3,2 frezelenmiş yüzey',
        given: ['Hedef Ra = 3,2 µm'],
        steps: ['Eski N sınıfı karşılığı N8', 'Yaklaşık Rz ≈ 4 × 3,2 = 12,8 µm'],
        result: 'Montaj yüzeyi için N8; ek taşlama gerekmez.',
      },
      check: 'N sınıfları ikişer kat ilerler: N7 1,6, N8 3,2, N9 6,3 µm. Bulduğunuz sınıfın iki komşusuna bakmanız yeter.',
      limits: 'Ra ortalama bir değerdir. Tek bir derin çizik Ra’yı az etkiler ama O-ring’i kaçırır. Sızdırmazlık yüzeyinde Rz veya Rmax ile işleme izinin yönünü de yazın.',
      mistake: 'Rz’yi Ra’dan kesin hesaplamak. Oran tornada, taşlamada ve kumlamada farklıdır; kabul ölçümünde resimde yazan parametre ölçülür.',
    },
    en: {
      title: 'Choosing an Ra value for the drawing',
      intro: ['Ra is the average distance of the profile from its mean line. The guide links a target Ra to the older N grade, gives an approximate Rz and shows which process normally reaches it.'],
      example: {
        title: 'Milled surface with Ra 3.2',
        given: ['Target Ra = 3.2 µm'],
        steps: ['Matching N grade: N8', 'Approximate Rz ≈ 4 × 3.2 = 12.8 µm'],
        result: 'N8 suits a mounting face; grinding is not needed.',
      },
      check: 'N grades double each step: N7 is 1.6, N8 is 3.2 and N9 is 6.3 µm.',
      limits: 'Ra is an average. One deep scratch hardly changes it but can leak under an O-ring. For sealing faces specify Rz or Rmax and the lay direction too.',
      mistake: 'Treating Rz calculated from Ra as exact. The ratio differs between turning, grinding and blasting; inspect the parameter written on the drawing.',
      faq: [
        { question: 'Does a finer finish always work better?', answer: 'No. A sliding face needs some texture to hold oil, and a finer finish costs more.' },
        { question: 'Is coating thickness included in Ra?', answer: 'No. State whether the roughness applies before or after coating.' },
      ],
    },
    sources: [{ label: 'ISO 21920-1 and ISO 21920-2, profile surface texture' }],
  },
  'teknik-resim-cagri-olusturucu': {
    tr: {
      title: 'Atölyenin soru sormadan okuyacağı not',
      intro: ['İyi bir imalat notu dört soruyu yanıtlar: ne işlenecek, hangi ölçüde, hangi yüzeyle ve nasıl kontrol edilecek. Araç delik, diş, pah, kaynak, sertleştirme ve kaplama için bu sırayı koruyan bir metin üretir.'],
      example: {
        title: 'Yataklama deliği notu',
        given: ['Ø25 H7 delik', '0,5 × 45° giriş pahı', 'Ra 1,6'],
        steps: ['Ölçü ve tolerans birlikte yazılır: Ø25 H7', 'Pah ve çapak alma eklenir', 'Kontrol yöntemi belirtilir: tampon mastar'],
        result: '“Ø25 H7 delik işlenecek. Giriş pahı 0,5×45°. Çapaksız. Ra 1,6. Mastarla kontrol edilecek.”',
      },
      check: 'Notu resmi görmeyen birine okutun. Çap, tolerans veya derinlik sorusu geliyorsa not eksiktir.',
      limits: 'Araç standart sembol çizmez ve toleransı doğrulamaz. Kaynak ve geometrik tolerans için resimde standart semboller kullanılmalıdır. Sayıları siz seçersiniz.',
      mistake: 'Aynı bilgiyi hem ölçüde hem notta farklı yazmak. Çelişki varsa atölye hangisini uygulayacağını bilemez; bilgi tek yerde durmalıdır.',
      faq: [
        { question: 'Kör delikte derinlik nasıl yazılır?', answer: 'Matkap derinliği ile tam diş boyunu ayrı verin. “M8, tam diş 16, delik 22” gibi.' },
        { question: 'Kaplama notunda ne bulunmalı?', answer: 'Kaplama türü, kalınlık aralığı ve ölçünün kaplama öncesi mi sonrası mı geçerli olduğu.' },
      ],
    },
    en: {
      title: 'A note the shop can follow without asking',
      intro: ['A good manufacturing note answers four questions: what to machine, to which size, with which surface and how to inspect it. The builder keeps that order for holes, threads, chamfers, welds, hardening and coatings.'],
      example: {
        title: 'Note for a bearing bore',
        given: ['Ø25 H7 hole', '0.5 × 45° entry chamfer', 'Ra 1.6'],
        steps: ['Write size and tolerance together: Ø25 H7', 'Add chamfer and deburring', 'State the inspection method: plug gauge'],
        result: '“Machine Ø25 H7. Entry chamfer 0.5×45°. Deburr. Ra 1.6. Check with plug gauge.”',
      },
      check: 'Ask someone who has not seen the drawing to read it. A question about size, tolerance or depth means something is missing.',
      limits: 'The builder does not draw standard symbols or verify tolerances. Use standard symbols for welds and geometric tolerances. The numbers remain your decision.',
      mistake: 'Giving the same information twice with different values. Keep each requirement in one place.',
      faq: [
        { question: 'How do I specify a blind threaded hole?', answer: 'Give drill depth and full thread length separately, for example “M8, full thread 16, hole 22”.' },
        { question: 'What belongs in a coating note?', answer: 'Type, thickness range and whether dimensions apply before or after coating.' },
      ],
    },
    sources: [{ label: 'ISO 129-1 (dimensioning) and ISO 2553 (welding symbols)' }],
  },
  'civata-sikma-torku-hesaplama': {
    tr: {
      example: {
        title: 'M10 8.8 cıvata, K = 0,20',
        given: ['Çekme alanı 58 mm², akma 640 MPa', 'Ön yük oranı %75'],
        steps: ['F = 0,75 × 640 × 58 = 27.840 N', 'T = K × F × d = 0,20 × 27.840 × 0,010 = 55,7 Nm'],
        result: 'Yaklaşık 56 Nm.',
      },
      check: 'Yağlı montajda K 0,15’e inerse aynı 27,8 kN için 41,8 Nm yeter. Torku 56 Nm’de tutarsanız ön yük üçte bir artar ve cıvata akmaya yaklaşır.',
      limits: 'Uygulanan torkun yaklaşık onda biri ön yüke dönüşür, kalanı sürtünmede harcanır. Bu yüzden aynı torkta ön yük ±%25 dolayında dağılabilir. Kritik bağlantıda tork-açı, uzama ölçümü veya deneme gerekir.',
      mistake: 'Kuru tablo değerini yağlanmış cıvatada kullanmak. Kaplama ve yağ K değerini değiştirir.',
    },
    en: {
      title: 'Turning a preload into a wrench setting',
      intro: ['The joint is held by bolt tension, not by torque. The tool finds the preload from stress area and property class, then converts it with T = K × F × d. K gathers thread and head friction in one number.'],
      example: {
        title: 'M10 class 8.8 with K = 0.20',
        given: ['Stress area 58 mm², yield 640 MPa', 'Preload at 75% of yield'],
        steps: ['F = 0.75 × 640 × 58 = 27,840 N', 'T = 0.20 × 27,840 × 0.010 = 55.7 Nm'],
        result: 'About 56 Nm.',
      },
      check: 'If lubrication lowers K to 0.15, the same 27.8 kN needs only 41.8 Nm. Keeping 56 Nm would raise the preload by a third and bring the bolt close to yield.',
      limits: 'Only about a tenth of the torque becomes preload; friction takes the rest. Preload can scatter by around ±25% at the same torque. Critical joints need torque-angle control, elongation measurement or tests.',
      mistake: 'Using a dry torque table for a lubricated bolt. Coatings and oil change K.',
      faq: [
        { question: 'Can I reuse the value for a stainless bolt?', answer: 'No. A2-70 has a lower yield strength and tends to gall. Recalculate and use an anti-seize lubricant.' },
        { question: 'Does a washer change the torque?', answer: 'It can, because about half of the friction acts under the head or nut.' },
      ],
    },
    sources: [{ label: 'ISO 898-1, mechanical properties of bolts; VDI 2230, bolted joint calculation' }],
  },
  'sac-bukum-acinim-hesaplama': {
    tr: {
      example: {
        title: '100 + 60 mm L parça, 3 mm sac',
        given: ['Dış ölçüler 100 ve 60 mm', 't = 3, R = 3 mm, 90°', 'K = 0,40'],
        steps: ['Büküm payı: π/2 × (3 + 0,40 × 3) = 6,60 mm', 'Dış geri çekme: R + t = 6 mm', 'Büküm düşümü: 2 × 6 − 6,60 = 5,40 mm', 'Açınım: 160 − 5,40 = 154,6 mm'],
        result: '154,6 mm.',
      },
      check: 'İkinci yol: düz kısımlar 94 + 54 = 148 mm, üstüne 6,60 mm yay eklenince yine 154,6 mm bulunur.',
      limits: 'K faktörü malzeme, kalıp ve iç radiusla değişir. Kendi tezgâhınızda bir numune bükün, ölçülen açınımdan K’yi geri hesaplayın ve bunu kaydedin.',
      mistake: 'Dış ölçüleri toplayıp kesmek. Bu parçada 5,4 mm uzun kalır; dört bükümlü parçada hata 20 mm’yi geçer.',
    },
    en: {
      title: 'Flat length of a bent part',
      intro: ['Outside dimensions cannot simply be added, because the material follows an arc in the bend. The tool finds the arc length at the neutral axis (bend allowance) and subtracts the bend deduction from the outside dimensions.'],
      example: {
        title: '100 + 60 mm angle in 3 mm sheet',
        given: ['Outside flanges 100 and 60 mm', 't = 3, R = 3 mm, 90°', 'K = 0.40'],
        steps: ['Bend allowance: π/2 × (3 + 0.40 × 3) = 6.60 mm', 'Outside setback: R + t = 6 mm', 'Bend deduction: 2 × 6 − 6.60 = 5.40 mm', 'Flat length: 160 − 5.40 = 154.6 mm'],
        result: '154.6 mm.',
      },
      check: 'Second route: the straight parts are 94 + 54 = 148 mm. Adding the 6.60 mm arc gives 154.6 mm again.',
      limits: 'K varies with material, tooling and inside radius. Bend a sample on your own press, measure it and calculate K back.',
      mistake: 'Cutting the sum of the outside dimensions. This part would be 5.4 mm too long, and a part with four bends more than 20 mm.',
      faq: [
        { question: 'Which K factor should I start with?', answer: 'Values from about 0.33 to 0.45 are common for air bending. Replace the assumption with a test result.' },
        { question: 'Does bend direction matter?', answer: 'Yes. Bending parallel to the rolling direction raises the risk of cracks, so a larger inside radius may be needed.' },
      ],
    },
    sources: [{ label: 'SSAB, bending calculators and guidance', href: 'https://www.ssab.com/en/support/support-and-tools/calculators-and-tools' }],
  },
  'sac-bukum-kesim-hesaplayici': {
    tr: {
      example: {
        title: '1 m boyunda 3 mm S235 büküm',
        given: ['Rm = 360 MPa, t = 3 mm', 'L = 1.000 mm, V = 24 mm (8t)'],
        steps: ['F = 1,54 × 360 × 3² × 1.000 / (24 × 1.000) = 207,9 kN', 'Metre başına 207,9 / 9,81 = 21,2 ton', 'İç radius ≈ 0,16 × 24 = 3,84 mm; en küçük flanş ≈ 0,7 × 24 = 16,8 mm'],
        result: '21,2 ton/m; V24 kalıpta en az 16,8 mm flanş.',
      },
      check: 'Kuvvet kalınlığın karesiyle artar. Aynı V kalıpta 4 mm sac 207,9 × 16/9 = 370 kN ister; V’yi 32’ye çıkarınca 277 kN’a düşer.',
      limits: 'Bağıntı havada büküm içindir. Tabana vurarak veya ezerek bükmede kuvvet birkaç katına çıkar. Makine tonajının yanında kalıbın ve üst takımın ton/metre sınırına da bakın.',
      mistake: 'Kısa parçayı makinenin toplam tonajıyla karşılaştırmak. 100 mm’lik kısa parça yükü dar bir alana toplar ve kalıp sınırı daha önce aşılır.',
    },
    en: {
      title: 'Press brake force and shearing force',
      intro: ['Bending force grows with tensile strength, length and the square of thickness, and falls as the V-opening widens. The tool also gives the natural inside radius and the shortest flange the die can support, and it has separate modes for shearing and cylinders.'],
      example: {
        title: '1 m bend in 3 mm S235',
        given: ['Rm = 360 MPa, t = 3 mm', 'L = 1,000 mm, V = 24 mm (8t)'],
        steps: ['F = 1.54 × 360 × 3² × 1,000 / (24 × 1,000) = 207.9 kN', 'Per meter: 207.9 / 9.81 = 21.2 t', 'Inside radius ≈ 0.16 × 24 = 3.84 mm; minimum flange ≈ 0.7 × 24 = 16.8 mm'],
        result: '21.2 t/m, with a flange of at least 16.8 mm in a V24 die.',
      },
      check: 'Force follows thickness squared. In the same die 4 mm sheet needs 207.9 × 16/9 = 370 kN; a V32 die brings it down to 277 kN.',
      limits: 'The formula is for air bending. Bottoming and coining need several times more force. Check the t/m rating of the punch and die as well as the machine.',
      mistake: 'Comparing a short part only with total machine tonnage. A 100 mm part concentrates the load, so tooling limits are reached first.',
      faq: [
        { question: 'Why does a wider V reduce force?', answer: 'The sheet acts like a beam on two supports. A longer span needs less force, but the inside radius and minimum flange grow.' },
        { question: 'Is the inside radius set by the punch?', answer: 'In air bending mostly by the V-opening. The punch radius takes over only when it is larger than the natural radius.' },
      ],
    },
    sources: [{ label: 'SSAB, bending calculators and guidance', href: 'https://www.ssab.com/en/support/support-and-tools/calculators-and-tools' }],
  },
  'konik-hesaplama': {
    tr: {
      example: {
        title: 'Ø50’den Ø40’a, 100 mm boyda',
        given: ['D = 50, d = 40, L = 100 mm'],
        steps: ['Koniklik: (50 − 40) / 100 = 1:10', 'Yarım açı: arctan(10 / 200) = 2,8624°', 'Tam açı: 5,7248°'],
        result: 'Üst kızak 2° 51′ 45″ açıya ayarlanır.',
      },
      check: 'Kızağı 100 mm ilerletin; komparatör yarıçapta yaklaşık 5 mm sapma göstermelidir. 50 mm ilerlemede sapma 2,5 mm’dir.',
      limits: 'L eksen boyunca ölçülür, eğik yüzey boyu değildir. Bölüntülü kızakla dakika hassasiyeti zordur; son ayar mastar ve boya ile yapılır.',
      mistake: 'Tam açıyı kızağa vermek. 5,72° ayarlanırsa çap farkı iki katı çıkar ve parça hurdaya gider.',
    },
    en: {
      title: 'Setting the compound slide for a taper',
      intro: ['The lathe slide is set to half of the cone angle. With large diameter D, small diameter d and axial length L, the half angle is arctan((D − d) / (2L)). The taper ratio is (D − d) / L.'],
      example: {
        title: '50 mm to 40 mm over 100 mm',
        given: ['D = 50, d = 40, L = 100 mm'],
        steps: ['Taper: (50 − 40) / 100 = 1:10', 'Half angle: arctan(10 / 200) = 2.8624°', 'Included angle: 5.7248°'],
        result: 'Set the slide to 2° 51′ 45″.',
      },
      check: 'Move the slide 100 mm; an indicator must show about 5 mm on the radius. At 50 mm it must show 2.5 mm.',
      limits: 'L is measured along the axis, not along the sloping face. A graduated slide rarely holds minutes, so finish with a gauge and marking blue.',
      mistake: 'Setting the included angle. At 5.72° the diameter difference doubles and the part is scrap.',
      faq: [
        { question: 'How do I find the small diameter from a taper ratio?', answer: 'd = D − L × C. For 1:10 over 60 mm from a diameter of 50 mm, d = 44 mm.' },
        { question: 'Can I turn it with an offset tailstock?', answer: 'Yes for long, slight tapers. The offset is about total length × (D − d) / (2L).' },
      ],
    },
    sources: [{ label: 'ISO 1119 (series of conical tapers) and ISO 3040 (cones on drawings)' }],
  },
};

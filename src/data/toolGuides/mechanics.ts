import type { ToolGuide } from './types';

export const mechanicsGuides: Record<string, ToolGuide> = {
  'burc-yuzey-basinci-pv-hesaplama': {
    tr: {
      example: {
        title: '5 ton-kuvvet taşıyan Ø20 × 20 burç',
        given: ['F = 5 tf = 49.033 N', 'd = 20 mm, L = 20 mm', 'Salınım 45°, dakikada 14 tam çevrim'],
        steps: ['p = 49.033 / (20 × 20) = 122,6 MPa', 'Çevrim yolu: π × 0,020 × 90 / 360 = 0,0157 m', 'v = 0,0157 × 14 / 60 = 0,00367 m/s', 'PV = 122,6 × 0,00367 = 0,45 MPa·m/s'],
        result: 'PV düşük, basınç ise yüksek. Seçimi PV değil statik basınç sınırı belirler.',
      },
      check: 'Boyu iki katına çıkarın: basınç ve PV yarıya inmeli, kayma hızı değişmemelidir.',
      limits: 'İzdüşüm alanı yükün burç boyunca eşit dağıldığını varsayar. Mil eğilirse yük kenarda toplanır ve yerel basınç hesabın birkaç katına çıkabilir. Ömür bu değerden okunamaz.',
      mistake: 'İki burçlu bağlantıda toplam kuvveti tek burca girmek. Simetrik çatalda her burca yarısı düşer.',
    },
    en: {
      title: 'Bearing pressure and PV of a plain bushing',
      intro: ['Nominal pressure is the radial load divided by the projected area, p = F / (d × L). In rotation the sliding speed is π × d × rpm; in oscillation it comes from the angle travelled per cycle. PV is their product and indicates frictional heating.'],
      example: {
        title: '20 × 20 mm bushing carrying 5 tonnes-force',
        given: ['F = 5 tf = 49,033 N', 'd = 20 mm, L = 20 mm', '45° swing, 14 full cycles per minute'],
        steps: ['p = 49,033 / (20 × 20) = 122.6 MPa', 'Path per cycle: π × 0.020 × 90 / 360 = 0.0157 m', 'v = 0.0157 × 14 / 60 = 0.00367 m/s', 'PV = 122.6 × 0.00367 = 0.45 MPa·m/s'],
        result: 'PV is low but pressure is high, so the static pressure limit governs.',
      },
      check: 'Double the length: pressure and PV must halve, while sliding speed stays the same.',
      limits: 'The projected area assumes an even load. A bent shaft loads the edge, where local pressure can be several times higher. Wear life cannot be read from this value.',
      mistake: 'Entering the total force for one bushing when two share it. In a symmetrical clevis each carries half.',
      faq: [
        { question: 'How is the oscillation angle entered?', answer: 'As the one-way angle between end positions. Movement from −22.5° to +22.5° is 45°.' },
        { question: 'Can a bushing with acceptable PV still fail?', answer: 'Yes. Maximum pressure, speed and temperature are separate catalog limits, and all of them must be met.' },
      ],
    },
    sources: [{ label: 'GGB, DU metal-polymer bearings (pressure, speed and PV limits)', href: 'https://www.ggbearings.com/en/our-products/metal-polymer-bearings/du' }],
  },
  'burc-mil-boslugu-hesaplama': {
    tr: {
      example: {
        title: 'Ø20 mil ve takılı burç',
        given: ['Takılı burç içi 20,020–20,050 mm', 'Mil 19,980–20,000 mm'],
        steps: ['En küçük boşluk: 20,020 − 20,000 = 0,020 mm', 'En büyük boşluk: 20,050 − 19,980 = 0,070 mm'],
        result: 'Çapta 20–70 µm boşluk.',
      },
      check: 'Aralık genişliği iki toleransın toplamıdır: 0,030 + 0,020 = 0,050 mm. 70 − 20 = 50 µm ile aynıdır.',
      limits: 'Burç yuvaya çakılınca iç çapı küçülür. Katalogdaki serbest çapı değil, montajdan sonra ölçülen çapı girin. Sıcak çalışan plastik burçta genleşme payı da gerekir.',
      mistake: 'Yarıçap boşluğu ile çap boşluğunu karıştırmak. Araç çap farkını verir; tek taraftaki pay bunun yarısıdır.',
    },
    en: {
      title: 'Running clearance between shaft and bushing',
      intro: ['The smallest clearance comes from the smallest bore and largest shaft; the largest clearance from the opposite pair. Enter the bore measured after the bushing has been pressed in.'],
      example: {
        title: '20 mm shaft in an installed bushing',
        given: ['Installed bore 20.020–20.050 mm', 'Shaft 19.980–20.000 mm'],
        steps: ['Minimum: 20.020 − 20.000 = 0.020 mm', 'Maximum: 20.050 − 19.980 = 0.070 mm'],
        result: 'Diametral clearance of 20–70 µm.',
      },
      check: 'The spread equals the sum of both tolerances: 0.030 + 0.020 = 0.050 mm, the same as 70 − 20 µm.',
      limits: 'Pressing a bushing into its housing closes the bore. Use the installed size, not the free catalog size. Polymer bushings also need room for thermal expansion.',
      mistake: 'Mixing up radial and diametral clearance. The tool gives the diametral value; one side has half of it.',
      faq: [
        { question: 'What does a negative result mean?', answer: 'At least one combination of sizes interferes. The shaft may not enter or may seize.' },
        { question: 'How much clearance do I need?', answer: 'It depends on material, lubrication, speed and temperature. Follow the bushing maker’s recommendation.' },
      ],
    },
    sources: [{ label: 'GGB, DU metal-polymer bearings', href: 'https://www.ggbearings.com/en/our-products/metal-polymer-bearings/du' }],
  },
  'tork-hesaplama': {
    tr: {
      title: 'Tork, kuvvetin nereden uygulandığına bağlıdır',
      intro: ['Tork T = F × r bağıntısıyla bulunur. r, dönme ekseninden kuvvetin etki çizgisine dik uzaklıktır. Aynı kuvvet iki kat uzun kolda iki kat tork verir. Araç üç değerden bilinmeyeni çözer ve birimleri çevirir.'],
      example: {
        title: '30 cm anahtara 150 N',
        given: ['F = 150 N (yaklaşık 15 kg’lık çekme)', 'r = 0,30 m'],
        steps: ['T = 150 × 0,30 = 45 Nm', '45 / 9,80665 = 4,59 kgf·m'],
        result: '45 Nm.',
      },
      check: 'Kolu 0,60 m yapıp kuvveti 75 N’a indirin; tork yine 45 Nm çıkmalıdır.',
      limits: 'Kuvvetin kola dik olduğu varsayılır. 60° açıyla çekiyorsanız sin 60° = 0,866 ile çarpın; 45 yerine 39 Nm elde edilir.',
      mistake: 'Tork anahtarının ucuna uzatma takıp ekrandaki değeri gerçek tork sanmak. Uzatma kol boyunu değiştirir ve cıvataya daha büyük tork gider.',
      faq: [
        { question: 'Motor gücünden tork bulunur mu?', answer: 'Evet, T = 9.550 × P / n. 5,5 kW ve 1.450 dev/dak için 36,2 Nm eder.' },
        { question: 'Nm ile Joule aynı mı?', answer: 'Boyutları aynıdır ama tork enerji değildir. Tork bir dönme açısı boyunca etki ederse iş ortaya çıkar.' },
      ],
    },
    en: {
      title: 'Torque depends on where the force acts',
      intro: ['Torque is T = F × r, where r is the perpendicular distance from the axis to the line of force. The same force on twice the arm gives twice the torque. The tool solves for any of the three values.'],
      example: {
        title: '150 N on a 30 cm wrench',
        given: ['F = 150 N (a pull of about 15 kg)', 'r = 0.30 m'],
        steps: ['T = 150 × 0.30 = 45 Nm', '45 × 0.7376 = 33.2 lbf·ft'],
        result: '45 Nm.',
      },
      check: 'Use 0.60 m and 75 N. The torque must still be 45 Nm.',
      limits: 'The force is assumed to be perpendicular to the arm. At 60° multiply by sin 60° = 0.866, which gives 39 Nm.',
      mistake: 'Adding an extension to the end of a torque wrench and trusting the display. The longer arm delivers more torque to the bolt.',
      faq: [
        { question: 'Can I get torque from motor power?', answer: 'Yes: T = 9,550 × P / n. For 5.5 kW at 1,450 rpm it is 36.2 Nm.' },
        { question: 'Is a newton meter the same as a joule?', answer: 'The dimensions match, but torque is not energy. Work appears only when torque acts through an angle.' },
      ],
    },
    sources: [{ label: 'OpenStax University Physics Vol. 1, section 10.6 Torque', href: 'https://openstax.org/books/university-physics-volume-1/pages/10-6-torque' }],
  },
  'basinc-hesaplama': {
    tr: {
      title: 'Basınçtan kuvvete geçmek',
      intro: ['Basınç birim alana düşen kuvvettir. MPa ile mm² birlikte kullanıldığında sonuç doğrudan newton çıkar, çünkü 1 MPa = 1 N/mm². Önce manometre değerini MPa’ya çevirin, sonra alanla çarpın.'],
      example: {
        title: '160 bar hatta Ø50 silindirin itme kuvveti',
        given: ['P = 160 bar', 'Piston çapı 50 mm'],
        steps: ['160 bar = 16 MPa', 'A = π × 50² / 4 = 1.963,5 mm²', 'F = 16 × 1.963,5 = 31.416 N'],
        result: '31,4 kN, yaklaşık 3,2 ton-kuvvet.',
      },
      check: '1 bar yaklaşık 1,02 kgf/cm² eder. 19,6 cm² × 163 kgf/cm² ≈ 3.200 kgf çıkar.',
      limits: 'Bu sayfa birim çevirir; conta sürtünmesi, karşı basınç ve hat kaybını hesaplamaz. Gerçek silindir kuvveti bu nedenlerle daha düşüktür.',
      mistake: 'Mutlak basınçla manometre basıncını karıştırmak. Manometre atmosferi sıfır gösterir; mutlak değer için yaklaşık 1,013 bar eklenir.',
      faq: [
        { question: '10 metre su kaç bar eder?', answer: 'ρgh = 1.000 × 9,81 × 10 = 98.100 Pa, yani yaklaşık 0,98 bar.' },
        { question: 'bar ile kgf/cm² aynı sayılabilir mi?', answer: 'Kaba kontrolde evet, fark %2’dir. Test ve emniyet ventili ayarında çevirin.' },
      ],
    },
    en: {
      title: 'From pressure to force',
      intro: ['Pressure is force per unit area. MPa and mm² combine directly into newtons because 1 MPa = 1 N/mm². Convert the gauge reading to MPa first, then multiply by area.'],
      example: {
        title: 'Push force of a 50 mm cylinder at 160 bar',
        given: ['P = 160 bar', 'Piston diameter 50 mm'],
        steps: ['160 bar = 16 MPa', 'A = π × 50² / 4 = 1,963.5 mm²', 'F = 16 × 1,963.5 = 31,416 N'],
        result: '31.4 kN, about 3.2 tonnes-force.',
      },
      check: '1 bar is about 1.02 kgf/cm², and 19.6 cm² × 163 kgf/cm² gives roughly 3,200 kgf.',
      limits: 'This page converts units. Seal friction, back pressure and line loss are not included, so the real cylinder force is lower.',
      mistake: 'Mixing absolute and gauge pressure. A gauge reads zero at atmospheric pressure; add about 1.013 bar for the absolute value.',
      faq: [
        { question: 'How many bar is 10 m of water?', answer: 'ρgh = 1,000 × 9.81 × 10 = 98,100 Pa, about 0.98 bar.' },
        { question: 'Can I treat bar and kgf/cm² as equal?', answer: 'For a rough check, since they differ by 2%. Convert for tests and relief valve settings.' },
      ],
    },
    sources: [{ label: 'NIST SP 811, Appendix B: conversion factors', href: 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors' }],
  },
  'hiz-hesaplama': {
    tr: {
      title: 'Ortalama hız, yol ve süre',
      intro: ['Hız, alınan yolun geçen süreye bölümüdür. Bulunan değer ortalamadır; yoldaki duruş ve hızlanmalar tek sayı içinde erir. Araç eksik olan büyüklüğü çözer ve km/h, m/s, mph, knot karşılıklarını birlikte verir.'],
      example: {
        title: '90 km yolu 1 saat 15 dakikada almak',
        given: ['s = 90 km', 't = 1,25 saat'],
        steps: ['v = 90 / 1,25 = 72 km/h', '72 / 3,6 = 20 m/s'],
        result: '72 km/h, yani 20 m/s.',
      },
      check: 'Tersinden gidin: 20 m/s × 4.500 s = 90.000 m.',
      limits: 'Sonuç anlık hız değildir. Konveyör veya makine ekseninde hızlanma ve yavaşlama süreleri kısa mesafede çevrimi belirler; bu durumda hareket profiliyle hesap gerekir.',
      mistake: '1 saat 15 dakikayı 1,15 saat yazmak. 15 dakika 0,25 saattir; 1,15 girerseniz hız 78 km/h çıkar.',
      faq: [
        { question: 'Gidiş 60, dönüş 40 km/h ise ortalama 50 mi?', answer: 'Hayır, 48 km/h. Yavaş bölümde daha uzun süre geçtiği için toplam yol toplam süreye bölünür.' },
        { question: 'km/h değerini m/s yapmak için ne yapılır?', answer: '3,6’ya bölünür; çünkü 1 km 1.000 m, 1 saat 3.600 saniyedir.' },
      ],
    },
    en: {
      title: 'Average speed, distance and time',
      intro: ['Speed is distance divided by time. The result is an average, so stops and acceleration are hidden in one number. The tool solves for the missing value and shows km/h, m/s, mph and knots.'],
      example: {
        title: '90 km in 1 hour 15 minutes',
        given: ['s = 90 km', 't = 1.25 h'],
        steps: ['v = 90 / 1.25 = 72 km/h', '72 / 3.6 = 20 m/s'],
        result: '72 km/h, or 20 m/s.',
      },
      check: 'Work backwards: 20 m/s × 4,500 s = 90,000 m.',
      limits: 'This is not instantaneous speed. On a short machine axis, acceleration and braking dominate the cycle and need a motion profile.',
      mistake: 'Typing 1 h 15 min as 1.15 h. Fifteen minutes is 0.25 h; the wrong entry gives 78 km/h.',
      faq: [
        { question: 'Is the average of 60 out and 40 back equal to 50 km/h?', answer: 'No, it is 48 km/h. More time is spent at the slow speed, so divide total distance by total time.' },
        { question: 'Why divide by 3.6?', answer: 'One kilometer is 1,000 m and one hour is 3,600 s.' },
      ],
    },
    sources: [{ label: 'NIST SP 811, Guide for the Use of the SI', href: 'https://www.nist.gov/pml/special-publication-811' }],
  },
  'mil-mukavemet-hesaplama': {
    tr: {
      example: {
        title: '400 Nm taşıyan S235 mil',
        given: ['T = 400 Nm', 'Akma 235 MPa, güvenlik 2'],
        steps: ['İzin verilen kayma: 0,577 × 235 / 2 = 67,8 MPa', 'd = ∛(16 × 400.000 / (π × 67,8)) = 31,1 mm', 'Bir üst yaygın çap: 32 mm'],
        result: 'En az 31,1 mm; kama kanalı varsa 35 mm düşünün.',
      },
      check: 'Ø32 için τ = 16 × 400.000 / (π × 32³) = 62,2 MPa. 67,8’in altında kalır.',
      limits: 'Hesap yalnız sabit burulmayı kapsar. Kayış veya dişli milde eğilme de yaratır. Kama kanalı, segman yuvası ve kademe köşesi gerilmeyi yükseltir; dönen milde yorulma ayrıca hesaplanır.',
      mistake: 'Çapı iki katına çıkarınca dayanımın da iki kat arttığını sanmak. Tork kapasitesi çapın küpüyle, sekiz kat artar.',
    },
    en: {
      title: 'Shaft diameter from torque',
      intro: ['A solid round shaft in torsion has its highest shear stress at the surface: τ = 16T / (πd³). The tool takes the allowable shear as 0.577 × yield ÷ safety factor and solves for diameter, torque or stress.'],
      example: {
        title: 'S235 shaft carrying 400 Nm',
        given: ['T = 400 Nm', 'Yield 235 MPa, safety factor 2'],
        steps: ['Allowable shear: 0.577 × 235 / 2 = 67.8 MPa', 'd = ∛(16 × 400,000 / (π × 67.8)) = 31.1 mm', 'Next common size: 32 mm'],
        result: 'At least 31.1 mm; consider 35 mm with a keyway.',
      },
      check: 'For 32 mm, τ = 16 × 400,000 / (π × 32³) = 62.2 MPa, below 67.8 MPa.',
      limits: 'Only steady torsion is covered. Belts and gears also bend the shaft. Keyways, circlip grooves and shoulders raise the stress, and rotating shafts need a fatigue check.',
      mistake: 'Assuming that doubling the diameter doubles the strength. Torque capacity follows the cube and rises eightfold.',
      faq: [
        { question: 'Where does 0.577 come from?', answer: 'From the von Mises criterion: shear yield is tensile yield divided by √3.' },
        { question: 'Is a hollow shaft weaker?', answer: 'Slightly at the same outside diameter. With a bore of half the diameter it keeps 94% of the torque capacity and loses 25% of the weight.' },
      ],
    },
    sources: [{ label: 'RoyMech, drive components index', href: 'https://roymech.org/Useful_Tables/Drive/Drive_Index.html' }],
  },
  'kama-kanali-hesaplama': {
    tr: {
      example: {
        title: 'Ø35 mil için kama ve boy kontrolü',
        given: ['Mil 35 mm, tork 400 Nm', 'Kama 10 × 8, t₁ = 5, t₂ = 3,3 mm'],
        steps: ['Çevresel kuvvet: 2 × 400 / 0,035 = 22.857 N', 'Göbekte temas yüksekliği: 8 − 5 = 3 mm', 'Yüzey basıncı 100 MPa kabulüyle boy: 22.857 / (3 × 100) = 76 mm'],
        result: '10 × 8 kama; bu torkta en az 76 mm etkili boy.',
      },
      check: 'Göbek tepesinde boşluk kalmalıdır: t₁ + t₂ = 8,3 mm, kama yüksekliği 8 mm, yani 0,3 mm boşluk vardır.',
      limits: 'İzin verilen basınç göbek malzemesine bağlıdır; dökme demirde çeliktekinden düşüktür. Darbeli ve yön değiştiren yükte kama yanağı zamanla ezilir, sıkı geçme veya kamalı mil düşünülür.',
      mistake: 'Derinliği kanalın kenarından ölçmek. t₁ milin en üst noktasından tabana verilir; kenardan ölçülürse kanal fazla derin açılır.',
    },
    en: {
      title: 'Key size and depth from the shaft diameter',
      intro: ['DIN 6885-1 assigns a key section to each shaft range. The tool gives width b, height h and the depths t₁ in the shaft and t₂ in the hub. It selects dimensions; the required length depends on torque.'],
      example: {
        title: 'Key and length for a 35 mm shaft',
        given: ['35 mm shaft, 400 Nm', 'Key 10 × 8, t₁ = 5, t₂ = 3.3 mm'],
        steps: ['Tangential force: 2 × 400 / 0.035 = 22,857 N', 'Contact height in the hub: 8 − 5 = 3 mm', 'Length at an assumed 100 MPa: 22,857 / (3 × 100) = 76 mm'],
        result: '10 × 8 key with at least 76 mm effective length at this torque.',
      },
      check: 'Some space must remain above the key: t₁ + t₂ = 8.3 mm against a height of 8 mm leaves 0.3 mm.',
      limits: 'Allowable pressure depends on the hub material and is lower for cast iron. Reversing or shock loads crush the flanks over time; consider an interference fit or splines.',
      mistake: 'Measuring depth from the edge of the slot. t₁ is measured from the top of the shaft.',
      faq: [
        { question: 'Can I use a longer key instead of a larger shaft?', answer: 'Only up to a point. Load is not shared evenly along a long key, and the hub length limits it.' },
        { question: 'P9 or N9 for the shaft keyway?', answer: 'P9 gives a tight side fit for alternating loads, N9 a lighter one. Follow your drawing standard.' },
      ],
    },
    sources: [{ label: 'DIN 6885-1, parallel keys' }, { label: 'RoyMech, keyways index', href: 'https://roymech.org/Useful_Tables/Keyways/keyways_index.html' }],
  },
  'disli-carki-hesaplama': {
    tr: {
      example: {
        title: 'Modül 2, 20 ve 40 diş',
        given: ['m = 2, z₁ = 20, z₂ = 40', 'n₁ = 1.450 dev/dak'],
        steps: ['d₁ = 2 × 20 = 40 mm, d₂ = 80 mm', 'a = (40 + 80) / 2 = 60 mm', 'i = 40 / 20 = 2, n₂ = 725 dev/dak', 'v = π × 40 × 1.450 / 60.000 = 3,04 m/s'],
        result: 'Eksen mesafesi 60 mm, çıkış 725 dev/dak.',
      },
      check: 'Temas noktasında iki dişlinin çevre hızı aynı olmalıdır: π × 80 × 725 / 60.000 yine 3,04 m/s verir.',
      limits: 'Bu geometri hesabıdır; diş dibi eğilmesi ve yüzey yorulması kontrol edilmez. Profil kaydırma varsa eksen mesafesi değişir.',
      mistake: 'Dış çapı taksimat çapı sanmak. Standart dişlide dış çap m × (z + 2) olur; 20 dişte 44 mm ölçülür.',
    },
    en: {
      title: 'Basic geometry of a spur gear pair',
      intro: ['Two spur gears mesh only when their module is the same. Pitch diameter is d = m × z, center distance is half the sum of both diameters, and the ratio is z₂ / z₁.'],
      example: {
        title: 'Module 2 with 20 and 40 teeth',
        given: ['m = 2, z₁ = 20, z₂ = 40', 'n₁ = 1,450 rpm'],
        steps: ['d₁ = 40 mm, d₂ = 80 mm', 'a = (40 + 80) / 2 = 60 mm', 'i = 2, n₂ = 725 rpm', 'v = π × 40 × 1,450 / 60,000 = 3.04 m/s'],
        result: 'Center distance 60 mm, output 725 rpm.',
      },
      check: 'Both gears must have the same pitch line speed: π × 80 × 725 / 60,000 is also 3.04 m/s.',
      limits: 'Geometry only. Root bending and surface fatigue are not checked, and profile shift changes the center distance.',
      mistake: 'Taking the outside diameter for the pitch diameter. The outside diameter is m × (z + 2), so a 20-tooth gear measures 44 mm.',
      faq: [
        { question: 'How do I find the module of an old gear?', answer: 'Measure the outside diameter and divide it by z + 2. Compare the result with the standard module series.' },
        { question: 'How few teeth can I use?', answer: 'Below about 17 teeth a standard 20° pinion starts to undercut. Use profile shift or a larger pinion.' },
      ],
    },
    sources: [{ label: 'ISO 54, modules for cylindrical gears' }, { label: 'RoyMech, gears and gearboxes', href: 'https://roymech.org/Useful_Tables/Drive/Gears_Gearboxes.html' }],
  },
  'yay-hesaplama': {
    tr: {
      title: 'Basma yayı ne kadar çöker, ne kadar zorlanır?',
      intro: ['Yay rijitliği k = G × d⁴ / (8 × D³ × n) ile bulunur. Tel çapı dördüncü kuvvetle etki eder; bu yüzden küçük bir tel değişikliği yayı belirgin sertleştirir. Araç çökmeyi, Wahl düzeltmeli kayma gerilmesini ve blok boyunu birlikte verir.'],
      example: {
        title: 'd = 5, D = 40, 8 etkin sarım, 500 N',
        given: ['G = 80.000 MPa', 'Sarım oranı C = 40 / 5 = 8'],
        steps: ['k = 80.000 × 625 / (8 × 64.000 × 8) = 12,21 N/mm', 'Çökme: 500 / 12,21 = 40,96 mm', 'Wahl: (4C−1)/(4C−4) + 0,615/C = 1,184', 'τ = 8 × 500 × 40 × 1,184 / (π × 125) = 482 MPa'],
        result: '41 mm çökme, 482 MPa kayma gerilmesi, blok boyu yaklaşık 50 mm.',
      },
      check: 'Serbest boy en az 50 + 41 = 91 mm olmalı, üstüne pay bırakılmalıdır. Daha kısaysa yay 500 N’a ulaşmadan kapanır.',
      limits: 'Sabit yük için ön hesaptır. Sürekli açılıp kapanan yayda yorulma belirleyicidir. Serbest boy orta çapın yaklaşık 4 katını geçerse yan yatma kontrol edilir.',
      mistake: 'Dış çapı orta çap yerine girmek. Orta çap, dış çap eksi tel çapıdır; 45 mm dış çaplı bu yayda D = 40 mm’dir.',
      faq: [
        { question: 'Teli 5’ten 6 mm’ye çıkarırsam ne olur?', answer: 'Diğer ölçüler aynıysa rijitlik (6/5)⁴ = 2,07 katına çıkar.' },
        { question: '482 MPa uygun mu?', answer: 'Tel kalitesine bağlıdır. İzin verilen değer telin çekme dayanımından ve çapından bulunur; üreticiden alın.' },
      ],
    },
    en: {
      title: 'Deflection and stress of a compression spring',
      intro: ['Spring rate is k = G × d⁴ / (8 × D³ × n). Wire diameter acts with the fourth power, so a small change makes the spring much stiffer. The tool gives deflection, Wahl-corrected shear stress and solid length.'],
      example: {
        title: 'd = 5, D = 40, 8 active coils, 500 N',
        given: ['G = 80,000 MPa', 'Spring index C = 40 / 5 = 8'],
        steps: ['k = 80,000 × 625 / (8 × 64,000 × 8) = 12.21 N/mm', 'Deflection: 500 / 12.21 = 40.96 mm', 'Wahl: (4C−1)/(4C−4) + 0.615/C = 1.184', 'τ = 8 × 500 × 40 × 1.184 / (π × 125) = 482 MPa'],
        result: '41 mm deflection, 482 MPa, solid length about 50 mm.',
      },
      check: 'Free length must be at least 50 + 41 = 91 mm plus a margin. A shorter spring closes before it reaches 500 N.',
      limits: 'A static first check. Springs that cycle need a fatigue check, and buckling should be checked when free length exceeds about four mean diameters.',
      mistake: 'Entering the outside diameter. Mean diameter is outside diameter minus wire: 45 mm outside means D = 40 mm.',
      faq: [
        { question: 'What if I go from 5 to 6 mm wire?', answer: 'With the other dimensions unchanged the rate rises (6/5)⁴ = 2.07 times.' },
        { question: 'Is 482 MPa acceptable?', answer: 'It depends on wire grade and diameter. Take the allowable value from the wire supplier.' },
      ],
    },
    sources: [{ label: 'RoyMech, helical springs (rate and Wahl factor)', href: 'https://roymech.org/Useful_Tables/Springs/Springs_helical.html' }, { label: 'EN 13906-1, cylindrical helical compression springs' }],
  },
  'rulman-omru-hesaplama': {
    tr: {
      example: {
        title: 'C = 30 kN bilyalı rulman, 5 kN yük',
        given: ['C/P = 30 / 5 = 6', 'n = 1.450 dev/dak, bilyalı (p = 3)'],
        steps: ['L10 = 6³ = 216 milyon devir', 'Saat: 216.000.000 / (60 × 1.450) = 2.483 saat'],
        result: 'Günde 8 saat çalışmayla yaklaşık 10 ay.',
      },
      check: 'Yükü yarıya indirin; ömür 2³ = 8 katına, yaklaşık 19.900 saate çıkmalıdır.',
      limits: 'L10, aynı rulmanların %90’ının ulaştığı temel ömürdür; tek bir rulman için garanti değildir. Kirli veya yetersiz yağlama ömrü bu değerin çok altına indirebilir.',
      mistake: 'Statik C0 değerini dinamik C yerine kullanmak. Katalogda ikisi yan yana yazılır; ömür hesabına C girer.',
    },
    en: {
      title: 'Basic rating life of a rolling bearing',
      intro: ['ISO 281 gives L10 = (C / P)^p in millions of revolutions, with p = 3 for ball and 10/3 for roller bearings. Dividing by speed turns it into hours. C is the dynamic load rating from the catalog and P the equivalent load.'],
      example: {
        title: 'Ball bearing with C = 30 kN under 5 kN',
        given: ['C/P = 6', 'n = 1,450 rpm, p = 3'],
        steps: ['L10 = 6³ = 216 million revolutions', 'Hours: 216,000,000 / (60 × 1,450) = 2,483 h'],
        result: 'About ten months at 8 hours a day.',
      },
      check: 'Halve the load. Life must rise 2³ = 8 times, to about 19,900 h.',
      limits: 'L10 is reached by 90% of identical bearings; it does not guarantee one bearing. Dirt or poor lubrication can reduce life far below it.',
      mistake: 'Using the static rating C0 instead of the dynamic rating C. Catalogs print them side by side.',
      faq: [
        { question: 'What if there is also an axial load?', answer: 'Calculate the equivalent load P = X × Fr + Y × Fa with the factors from the bearing catalog.' },
        { question: 'How many hours are enough?', answer: 'It depends on the machine. The 20,000 h shown in the tool is only an optional reference, not an ISO requirement.' },
      ],
    },
    sources: [{ label: 'ISO 281, dynamic load ratings and rating life' }],
  },
  'viskozite-donusumu': {
    tr: {
      title: 'cSt ile cP neden aynı değil?',
      intro: ['Dinamik viskozite (cP) akışkanın kaymaya direncidir. Kinematik viskozite (cSt) bunun yoğunluğa bölünmüş hâlidir. Yağ kataloğu cSt, pompa ve rulman hesabı çoğunlukla cP ister; aradaki bağ yoğunluktur: cP = cSt × ρ / 1000.'],
      example: {
        title: '100 cSt mineral yağ, 870 kg/m³',
        given: ['ν = 100 cSt', 'ρ = 870 kg/m³'],
        steps: ['μ = 100 × 870 / 1000 = 87 cP', 'SI karşılığı 0,087 Pa·s', 'Saybolt karşılığı yaklaşık 463 SUS'],
        result: '87 cP.',
      },
      check: 'Suyla deneyin: 1 cSt ve 1000 kg/m³ için sonuç 1 cP olmalıdır. Yoğunluğu 1000’den küçük yağlarda cP her zaman cSt’den küçüktür.',
      limits: 'Dönüşüm aynı sıcaklıktaki değerler için geçerlidir. ISO VG 46 yağ 40 °C’de 46 cSt’dir; 100 °C’de 7 cSt dolayına iner. Yoğunluğu da aynı sıcaklıkta alın.',
      mistake: '40 °C katalog değerini soğuk kalkışta kullanmak. 0 °C’de aynı yağ on kat kalın olabilir ve pompa hava yapabilir.',
      faq: [
        { question: 'ISO VG 46 ne demek?', answer: '40 °C’de orta değeri 46 cSt olan yağ sınıfıdır; izin verilen aralık ±%10’dur, yani 41,4–50,6 cSt.' },
        { question: 'SUS hâlâ kullanılıyor mu?', answer: 'Eski katalog ve ABD kaynaklı belgelerde görülür. Yeni işte cSt yazın.' },
      ],
    },
    en: {
      title: 'Why cSt and cP are different numbers',
      intro: ['Dynamic viscosity (cP) is resistance to shear. Kinematic viscosity (cSt) is the same property divided by density. Oil datasheets list cSt, while pump and bearing formulas often need cP: cP = cSt × ρ / 1000.'],
      example: {
        title: '100 cSt mineral oil at 870 kg/m³',
        given: ['ν = 100 cSt', 'ρ = 870 kg/m³'],
        steps: ['μ = 100 × 870 / 1000 = 87 cP', 'In SI units 0.087 Pa·s', 'Saybolt equivalent about 463 SUS'],
        result: '87 cP.',
      },
      check: 'Try water: 1 cSt at 1000 kg/m³ must give 1 cP. For oils lighter than water, cP is always lower than cSt.',
      limits: 'Both values must refer to the same temperature. An ISO VG 46 oil has 46 cSt at 40 °C but only about 7 cSt at 100 °C.',
      mistake: 'Using the 40 °C value for a cold start. Near 0 °C the same oil can be ten times thicker, and the pump may cavitate.',
      faq: [
        { question: 'What does ISO VG 46 mean?', answer: 'A mid-point of 46 cSt at 40 °C with a permitted range of ±10%, or 41.4–50.6 cSt.' },
        { question: 'Is SUS still used?', answer: 'It appears in older and US documents. The tool converts it with the ASTM D2161 relation.' },
      ],
    },
    sources: [{ label: 'ASTM D2161, kinematic to Saybolt viscosity', href: 'https://store.astm.org/d2161-20.html' }, { label: 'ISO 3448, ISO viscosity classification' }],
  },
};

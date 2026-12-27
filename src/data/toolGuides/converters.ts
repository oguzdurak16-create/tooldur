import type { ToolGuide } from './types';

const nist = { label: 'NIST SP 811, Appendix B: conversion factors', href: 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors' };

export const converterGuides: Record<string, ToolGuide> = {
  'uzunluk-birimi-cevirici': {
    tr: {
      title: 'İnç ölçüyü resme aktarırken',
      intro: ['1 inç tam olarak 25,4 mm’dir; yuvarlanmış bir değer değildir. Bu yüzden dönüşüm hatası katsayıdan değil, sonucu erken yuvarlamaktan çıkar. Tolerans dar ise milimetrede en az iki, gerekirse üç ondalık bırakın.'],
      example: {
        title: '3/8 inç cıvata ve 5 ft 10 in boy',
        given: ['3/8 in = 0,375 in', '5 ft 10 in = 70 in'],
        steps: ['0,375 × 25,4 = 9,525 mm', '70 × 25,4 = 1.778 mm'],
        result: '9,525 mm ve 1,778 m.',
      },
      check: '9,525 mm’yi 25,4’e bölün; 0,375 geri gelmelidir.',
      limits: 'Boru ölçülerinde inç adı gerçek çap değildir. 1/2" boru dıştan 21,3 mm’dir; dönüşümle 12,7 mm bulmak yanlış parça seçtirir.',
      mistake: '10 mm anahtarı 3/8" somunda denemek. 0,475 mm fark köşeleri yuvarlar.',
      faq: [
        { question: 'Deniz mili ile kara mili aynı mı?', answer: 'Hayır. Deniz mili 1.852 m, kara mili 1.609,344 m’dir.' },
        { question: '1/16 inç kaç mm?', answer: '1,5875 mm. Kesirli matkap serileri bu adımla ilerler.' },
      ],
    },
    en: {
      title: 'Moving inch dimensions to a metric drawing',
      intro: ['One inch is exactly 25.4 mm by definition. Errors come from rounding too early, not from the factor. With tight tolerances keep two or three decimals in millimeters.'],
      example: {
        title: 'A 3/8 in bolt and a height of 5 ft 10 in',
        given: ['3/8 in = 0.375 in', '5 ft 10 in = 70 in'],
        steps: ['0.375 × 25.4 = 9.525 mm', '70 × 25.4 = 1,778 mm'],
        result: '9.525 mm and 1.778 m.',
      },
      check: 'Divide 9.525 by 25.4. It must return 0.375.',
      limits: 'Nominal pipe sizes are names, not diameters. A 1/2 in pipe measures 21.3 mm outside, not 12.7 mm.',
      mistake: 'Using a 10 mm wrench on a 3/8 in nut. The 0.475 mm difference rounds the corners.',
      faq: [
        { question: 'Is a nautical mile the same as a mile?', answer: 'No. A nautical mile is 1,852 m and a statute mile 1,609.344 m.' },
        { question: 'How many millimeters is 1/16 in?', answer: '1.5875 mm. Fractional drill sets commonly step by this amount.' },
      ],
    },
    sources: [nist],
  },
  'agirlik-birimi-cevirici': {
    tr: {
      title: 'Hangi ton, hangi ons?',
      intro: ['Kütle birimlerinde aynı ad farklı değerlere karşılık gelebilir. Metrik ton 1.000 kg, ABD kısa tonu 907,185 kg’dır. Yurt dışı belgelerde “ton” yazıyorsa önce hangisi olduğunu sorun.'],
      example: {
        title: '2.500 lb sınırlı sapanın kg karşılığı',
        given: ['2.500 lb', '1 lb = 0,45359237 kg'],
        steps: ['2.500 × 0,45359237 = 1.134 kg'],
        result: '1.134 kg; 1.200 kg yük için uygun değildir.',
      },
      check: 'Kabaca lb değerini ikiye bölüp %10 düşün: 1.250 − 125 = 1.125 kg.',
      limits: 'Araç kütleyi çevirir, kuvveti çevirmez. kN cinsinden vinç yükü için kg değerini 9,81 ile çarpıp 1.000’e bölün.',
      mistake: 'Altın gramını mutfak onsuyla hesaplamak. Kıymetli maden onsu (troy) 31,103 g, araçtaki ons 28,350 g’dır.',
      faq: [
        { question: 'Kısa ton ile metrik ton farkı ne kadar?', answer: '%9,3. 20 kısa ton 18,14 metrik ton eder.' },
        { question: 'Karat ağırlık mı, saflık mı?', answer: 'Taşta ağırlıktır ve 0,2 g eder. Altında ayar ayrı bir kavramdır; bu araç ağırlığı çevirir.' },
      ],
    },
    en: {
      title: 'Which ton and which ounce?',
      intro: ['The same name can mean different masses. A metric tonne is 1,000 kg and a US short ton 907.185 kg. When a foreign document says “ton”, ask which one it means.'],
      example: {
        title: 'A sling rated at 2,500 lb in kilograms',
        given: ['2,500 lb', '1 lb = 0.45359237 kg'],
        steps: ['2,500 × 0.45359237 = 1,134 kg'],
        result: '1,134 kg, so it must not lift 1,200 kg.',
      },
      check: 'Halve the pounds and take off 10%: 1,250 − 125 = 1,125 kg.',
      limits: 'The tool converts mass, not force. For a crane load in kN multiply kilograms by 9.81 and divide by 1,000.',
      mistake: 'Using the kitchen ounce for gold. A troy ounce is 31.103 g; the ounce in this tool is 28.350 g.',
      faq: [
        { question: 'How far apart are short and metric tons?', answer: 'By 9.3%. Twenty short tons are 18.14 tonnes.' },
        { question: 'Is a carat weight or purity?', answer: 'For gemstones it is a weight of 0.2 g. Gold purity uses karat, which this tool does not convert.' },
      ],
    },
    sources: [nist],
  },
  'alan-birimi-cevirici': {
    tr: {
      title: 'Arsa alanını doğru okumak',
      intro: ['Türkiye’de bugün kullanılan dönüm 1.000 m²’dir ve dekarla aynıdır. Hektar 10.000 m², yani 10 dönümdür. Alan katsayısı uzunluk katsayısının karesidir; santimetreden metreye geçerken 100’e değil 10.000’e bölünür.'],
      example: {
        title: '48 × 52 m parsel',
        given: ['48 m × 52 m'],
        steps: ['Alan: 48 × 52 = 2.496 m²', '2.496 / 1.000 = 2,496 dönüm', '2.496 / 4.046,86 = 0,617 acre'],
        result: 'Yaklaşık 2,5 dönüm.',
      },
      check: '2,5 dönümü hektara çevirin: 0,25 ha. Kenarı 50 m olan kareyle aynı büyüklüktür.',
      limits: 'Eğimli arazide tapu alanı yatay izdüşümdür. Şerit metreyle eğim boyunca ölçülen kenarlar alanı olduğundan büyük gösterir.',
      mistake: 'Eski ölçülerle bugünkü dönümü karıştırmak. Eski kayıtlardaki dönüm yaklaşık 919 m²’dir; resmî işlemde m² değerini esas alın.',
      faq: [
        { question: '1 dönüm kaç metrekaredir?', answer: '1.000 m². Kenarı yaklaşık 31,6 m olan bir karedir.' },
        { question: 'Evlek nedir?', answer: 'Dönümün dörtte biri olarak kullanılır ve araçta 250 m² alınır. Yöreye göre değişebildiği için belgede m² yazın.' },
      ],
    },
    en: {
      title: 'Reading land area correctly',
      intro: ['Area factors are the square of length factors: going from centimeters to meters means dividing by 10,000, not 100. The tool also covers the Turkish dönüm, today equal to 1,000 m² (one decare).'],
      example: {
        title: 'A 48 × 52 m plot',
        given: ['48 m × 52 m'],
        steps: ['Area: 2,496 m²', '2,496 / 4,046.86 = 0.617 acre', '2,496 / 10,000 = 0.2496 ha'],
        result: 'About 0.62 acre, or 2.5 dönüm.',
      },
      check: '0.25 ha is a square with 50 m sides, which is close to this plot.',
      limits: 'Registered area on sloping land is the horizontal projection. Sides measured along the slope overstate it.',
      mistake: 'Dividing square feet by 3.28 to get square meters. One square meter is 10.764 ft².',
      faq: [
        { question: 'How many acres are in a hectare?', answer: '2.471 acres.' },
        { question: 'What is a dönüm?', answer: 'A land unit used in Türkiye and nearby countries. The Turkish value is 1,000 m²; older Ottoman records used about 919 m².' },
      ],
    },
    sources: [nist],
  },
  'hacim-birimi-cevirici': {
    tr: {
      title: 'Galon deyince hangisi?',
      intro: ['ABD galonu 3,785 litre, İngiliz galonu 4,546 litredir; aradaki fark %20’dir. Makine kılavuzunda yağ miktarı galonla verilmişse üreticinin ülkesine bakın. Metreküp ile litre arasında ise yalnız 1.000 katsayısı vardır.'],
      example: {
        title: '55 galonluk varil',
        given: ['55 US gal'],
        steps: ['55 × 3,78541 = 208,2 L', 'İngiliz galonu sayılsaydı 55 × 4,54609 = 250,0 L olurdu'],
        result: '208 L; standart sanayi varili budur.',
      },
      check: '208,2 L ÷ 1.000 = 0,208 m³. Çapı 0,57 m, yüksekliği 0,85 m olan bir varilin iç hacmiyle uyumludur.',
      limits: 'Araç hacim çevirir. Kütle için yoğunluk gerekir: 208 L mineral yağ, 0,87 kg/L ile yaklaşık 181 kg’dır.',
      mistake: 'Tarifteki cup ölçüsünü su bardağı saymak. ABD cup’ı 236,6 mL’dir; Türk su bardağı genellikle 200 mL dolayındadır.',
      faq: [
        { question: 'Petrol varili de 208 litre mi?', answer: 'Hayır. Ham petrol ticaretinde varil 42 US gal, yani 158,99 L’dir.' },
        { question: 'cc ile mL farklı mı?', answer: 'Aynıdır. 1 cm³ = 1 mL.' },
      ],
    },
    en: {
      title: 'Which gallon is it?',
      intro: ['A US gallon is 3.785 L and an imperial gallon 4.546 L, a 20% difference. If a machine manual gives the oil quantity in gallons, check where it was written. Between cubic meters and liters the factor is simply 1,000.'],
      example: {
        title: 'A 55-gallon drum',
        given: ['55 US gal'],
        steps: ['55 × 3.78541 = 208.2 L', 'As imperial gallons it would be 250.0 L'],
        result: '208 L, the usual industrial drum.',
      },
      check: '0.208 m³ matches a drum about 0.57 m in diameter and 0.85 m high.',
      limits: 'Mass needs density as well: 208 L of mineral oil at 0.87 kg/L weighs about 181 kg.',
      mistake: 'Reading a crude oil barrel as a 55-gallon drum. An oil barrel is 42 US gal, or 158.99 L.',
      faq: [
        { question: 'Are cc and mL the same?', answer: 'Yes. 1 cm³ = 1 mL.' },
        { question: 'Is a US fluid ounce a weight?', answer: 'No, it is a volume of 29.57 mL. The ounce used for weight is 28.35 g.' },
      ],
    },
    sources: [nist],
  },
  'sicaklik-birimi-cevirici': {
    tr: {
      title: 'Sıcaklık ile sıcaklık farkını ayırın',
      intro: ['Diğer birimlerin aksine Celsius ve Fahrenheit’ın sıfırları farklıdır. Bu yüzden değeri çevirirken hem oran hem kaydırma gerekir: °F = °C × 1,8 + 32. Kelvin’de ise yalnız 273,15 eklenir.'],
      example: {
        title: '180 °C’lik kürlenme fırını',
        given: ['180 °C'],
        steps: ['180 × 1,8 + 32 = 356 °F', '180 + 273,15 = 453,15 K'],
        result: '356 °F.',
      },
      check: 'Bilinen iki noktayı deneyin: 0 °C = 32 °F ve 100 °C = 212 °F.',
      limits: 'Bu dönüşüm tek bir sıcaklık içindir. Katsayılarda (W/m·K gibi) ve ısıl genleşmede fark kullanılır; orada 1 K = 1 °C’dir.',
      mistake: '±5 °C toleransı 41 °F yazmak. Farkta 32 eklenmez; ±5 °C, ±9 °F’tır.',
      faq: [
        { question: 'İki ölçek nerede eşittir?', answer: '−40 derecede. −40 °C = −40 °F.' },
        { question: 'Hangi hesapta Kelvin şarttır?', answer: 'Gaz yasası ve ışınım gibi mutlak sıcaklık isteyen bağıntılarda. °C girmek sonucu anlamsız yapar.' },
      ],
    },
    en: {
      title: 'A temperature is not a temperature difference',
      intro: ['Celsius and Fahrenheit have different zero points, so converting a value needs both a factor and an offset: °F = °C × 1.8 + 32. Kelvin only adds 273.15 to Celsius.'],
      example: {
        title: 'A curing oven at 180 °C',
        given: ['180 °C'],
        steps: ['180 × 1.8 + 32 = 356 °F', '180 + 273.15 = 453.15 K'],
        result: '356 °F.',
      },
      check: 'Try two known points: 0 °C = 32 °F and 100 °C = 212 °F.',
      limits: 'This applies to a single temperature. Coefficients such as W/m·K and thermal expansion use differences, where 1 K equals 1 °C.',
      mistake: 'Writing a ±5 °C tolerance as 41 °F. Differences have no offset: ±5 °C is ±9 °F.',
      faq: [
        { question: 'Where do both scales meet?', answer: 'At −40. −40 °C equals −40 °F.' },
        { question: 'When must I use kelvin?', answer: 'In formulas that need absolute temperature, such as the gas law and thermal radiation.' },
      ],
    },
    sources: [{ label: 'NIST, SI units: temperature', href: 'https://www.nist.gov/pml/owm/si-units-temperature' }],
  },
  'basinc-birimi-cevirici': {
    tr: {
      title: 'Manometredeki değeri çevirmeden önce',
      intro: ['bar, psi ve MPa arasındaki oran sabittir; sorun çoğunlukla neyin ölçüldüğündedir. Manometre atmosfere göre ölçer (barg, psig). Gaz ve vakum hesapları mutlak basınç (bara, psia) ister. Çevirici oranı uygular, bu ayrımı siz yaparsınız.'],
      example: {
        title: '32 psi lastik basıncı',
        given: ['32 psi (manometre)', '1 psi = 6.894,76 Pa'],
        steps: ['32 × 6.894,76 = 220.632 Pa', '220.632 / 100.000 = 2,21 bar'],
        result: '2,2 bar; mutlak değer yaklaşık 3,2 bar.',
      },
      check: '1 bar ≈ 14,5 psi. 2,2 × 14,5 = 31,9 psi.',
      limits: 'mmHg ve metre su sütunu, sıvının yoğunluğuna ve yerçekimine bağlı tanımlardır; araç standart değerleri kullanır.',
      mistake: '0,7 MPa’yı 0,7 bar okumak. 0,7 MPa 7 bardır; on kat hata emniyet ventili seçiminde tehlikelidir.',
      faq: [
        { question: 'Vakum değeri nasıl çevrilir?', answer: 'Manometrede −0,6 bar okunuyorsa mutlak basınç yaklaşık 1,013 − 0,6 = 0,41 bar’dır. Önce mutlağa geçin, sonra çevirin.' },
        { question: 'atm ile bar aynı mı?', answer: 'Hayır. 1 atm = 1,01325 bar.' },
      ],
    },
    en: {
      title: 'Before you convert a gauge reading',
      intro: ['The ratios between bar, psi and MPa are fixed. Trouble usually comes from what was measured. A gauge reads relative to the atmosphere (barg, psig), while gas and vacuum calculations need absolute pressure (bara, psia).'],
      example: {
        title: 'Tire pressure of 32 psi',
        given: ['32 psi (gauge)', '1 psi = 6,894.76 Pa'],
        steps: ['32 × 6,894.76 = 220,632 Pa', '220,632 / 100,000 = 2.21 bar'],
        result: '2.2 bar gauge, about 3.2 bar absolute.',
      },
      check: '1 bar ≈ 14.5 psi, and 2.2 × 14.5 = 31.9 psi.',
      limits: 'mmHg and water column depend on liquid density and gravity; the tool uses standard values.',
      mistake: 'Reading 0.7 MPa as 0.7 bar. It is 7 bar, and a tenfold error is dangerous when choosing a relief valve.',
      faq: [
        { question: 'How do I convert a vacuum reading?', answer: 'A gauge at −0.6 bar means about 1.013 − 0.6 = 0.41 bar absolute. Go to absolute first, then convert.' },
        { question: 'Is 1 atm equal to 1 bar?', answer: 'No. 1 atm = 1.01325 bar.' },
      ],
    },
    sources: [nist],
  },
};

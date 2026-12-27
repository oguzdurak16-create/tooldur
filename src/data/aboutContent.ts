import type { BlogDetail } from './blogDetails';

export const ABOUT_UPDATED_AT = '2026-12-27';

export const turkishAbout: BlogDetail[] = [
  {
    heading: 'Bir hesap nasıl hazırlanıyor?',
    body: [
      'Önce hesabın hangi bağıntıya dayandığı belirlenir: standart, ders kitabı veya üretici kılavuzu. Araç sayfasında bu kaynak adıyla yazılır; erişime açıksa bağlantısı verilir. Ücretli standartların tabloları kopyalanmaz, yalnız hangi standarda bakılacağı söylenir.',
      'Sonra örnek bir değer elle çözülür ve aracın verdiği sonuçla karşılaştırılır. Bu örnek sayfada verilenler, işlem adımları ve sonuçla birlikte durur. Aynı değeri siz de girip sonucu denetleyebilirsiniz.',
      'Son olarak sonucun ikinci bir yoldan nasıl kontrol edileceği, hesabın nerede geçersiz kaldığı ve en sık yapılan hata yazılır.',
    ],
  },
  {
    heading: 'Sonuçlar ne için kullanılabilir?',
    body: [
      'Ön boyutlandırma, teklif, atölye kontrolü ve öğrenme için. Basınçlı kap, kaldırma ekipmanı, taşıyıcı yapı ve elektrik tesisatı gibi güvenlik gerektiren işlerde sonuç, yürürlükteki standart ve yetkili mühendis kontrolünün yerine geçmez.',
    ],
  },
  {
    heading: 'Düzeltme kaydı',
    body: [
      'Yanlış çıkan bir hesap sessizce değiştirilmez. 27 Aralık 2026 gözden geçirmesinde düzeltilenler:',
    ],
    table: {
      headers: ['Araç', 'Düzeltme'],
      rows: [
        ['Kaynak dikişi', 'Köşe kaynağı dayanımı ve alın kaynağı kapasitesi olduğundan yüksek çıkıyordu. EN 1993-1-8’deki basitleştirilmiş yönteme geçildi; S235 köşe kaynağı değeri 288,7 yerine 207,8 MPa.'],
        ['Viskozite', 'cSt–SUS dönüşümü ASTM D2161 bağıntısıyla yenilendi; 100 cSt için sonuç 494 yerine yaklaşık 463 SUS.'],
        ['Tuğla ve duvar', 'Standart tuğlada metrekareye düşen adet 65 yerine 83 olarak düzeltildi.'],
        ['Merdiven', 'Eğim açısı rıht ve basamak ölçüsünden hesaplanıyor.'],
        ['Tork, merdiven, kablo ve gerilim düşümü çizimleri', 'Çizimler artık girilen değerleri gösteriyor.'],
      ],
    },
  },
  {
    heading: 'Hata bildirmek için',
    body: [
      'Aracın adını, girdiğiniz değerleri, çıkan sonucu ve beklediğiniz sonucu tooldur@gmail.com adresine yazın. Beklediğiniz değerin kaynağını eklerseniz karşılaştırma kolaylaşır. Çizim veya belge göndermeniz gerekmez; işvereninize ait gizli bilgi paylaşmayın.',
    ],
  },
  {
    heading: 'Ücret, reklam ve bağımsızlık',
    body: [
      'Hesaplama araçları ücretsizdir ve üyelik istemez. Sitede reklam veya destek bağlantısı bulunabilir; bunlar bir formülü, sonucu ya da kaynak seçimini etkilemez. Kaynak olarak anılan üretici ve kuruluşlarla ortaklık olduğu anlamı çıkarılmamalıdır.',
    ],
  },
];

export const englishAbout: BlogDetail[] = [
  {
    heading: 'How a calculator is prepared',
    body: [
      'We first identify the relation behind the calculation: a standard, a textbook or a manufacturer’s guide. The tool page names that source and links to it when it is public. Tables from paid standards are not copied; the page only tells you which standard to consult.',
      'Next, an example is solved by hand and compared with the tool. The inputs, steps and result stay on the page, so you can enter the same values and check them yourself.',
      'Finally, the page describes a second way to check the result, the point where the calculation stops being valid and the most common mistake.',
    ],
  },
  {
    heading: 'What the results are for',
    body: [
      'Preliminary sizing, quotations, workshop checks and learning. For pressure vessels, lifting equipment, load-bearing structures and electrical installations, the result does not replace the current standard or review by a qualified engineer.',
    ],
  },
  {
    heading: 'Corrections',
    body: ['Wrong results are not changed silently. The review of 27 December 2026 corrected the following:'],
    table: {
      headers: ['Tool', 'Correction'],
      rows: [
        ['Weld strength', 'Fillet and butt weld resistance was too high. The tool now uses the simplified method of EN 1993-1-8; the S235 fillet weld value is 207.8 MPa instead of 288.7.'],
        ['Viscosity', 'The cSt to SUS conversion follows ASTM D2161. 100 cSt gives about 463 SUS instead of 494.'],
        ['Brick and wall', 'Standard bricks per square meter corrected from 65 to 83.'],
        ['Stairs', 'The slope is calculated from riser and tread.'],
        ['Torque, stair, cable and voltage drop drawings', 'The drawings now show the values you enter.'],
        ['English forms', 'Labels and messages that were still partly in Turkish were translated.'],
      ],
    },
  },
  {
    heading: 'Report an error',
    body: ['Write the tool name, your inputs, the result and the value you expected to tooldur@gmail.com. A source for the expected value helps. Please do not send drawings or confidential information that belongs to your employer.'],
  },
  {
    heading: 'Cost, advertising and independence',
    body: ['The calculators are free and need no account. The site may show advertising or a support link; neither affects a formula, a result or the choice of sources. Naming a manufacturer or organization as a source does not imply a partnership.'],
  },
];

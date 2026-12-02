export const referencePath = '/teknik-tablolar';
export const referencePublishedAt = '2026-12-02T00:00:00+03:00';

export const references = [
  { slug: 'segman-kanal-olculeri', title: 'Segman kanal ölçüleri', intro: 'Mil üzerindeki dış segmanı veya delik içindeki iç segmanı seçin. Nominal çapa göre kanal ölçülerini görün.', spec: 'DIN 471 · DIN 472' },
  { slug: 'kama-yuvasi-olculeri', title: 'Kama yuvası ölçüleri', intro: 'Mil çapına göre kama genişliğini, yüksekliğini ve iki kanal derinliğini bulun.', spec: 'DIN 6885-1' },
  { slug: 'dn-inc-boru-tablosu', title: 'DN – inç boru tablosu', intro: 'DN ile NPS ölçüsünü eşleştirin ve standart çelik borunun dış çapını görün.', spec: 'ASME B36.10' },
  { slug: 'pnomatik-silindir-kuvveti', title: 'Pnömatik silindir kuvveti', intro: 'Piston çapını, mil çapını ve çalışma basıncını girin. İleri ve geri yöndeki teorik kuvveti karşılaştırın.', spec: 'Kuvvet · N' },
  { slug: 'kremayer-pinyon-ataleti', title: 'Kremayer ve pinyon ataleti', intro: 'Doğrusal hareket eden kütlenin pinyon ve motor milinde oluşturduğu eşdeğer ataleti hesaplayın.', spec: 'kg·m²' },
] as const;

export type ReferenceSlug = typeof references[number]['slug'];

export const sources: Record<ReferenceSlug, readonly { name: string; url: string }[]> = {
  'segman-kanal-olculeri': [
    { name: 'Ramseier · DIN 471 ve DIN 472 ölçüleri', url: 'https://ftp.ramseier-normteile.at/onlinekatalog_at_en/870/' },
    { name: 'Westfield · DIN 471 kanal ölçüleri', url: 'https://www.westfieldfasteners.co.uk/Standards/Clip-CircExt.html' },
    { name: 'MTK · DIN 472 iç segman', url: 'https://www.mtkrulman.com.tr/urunler/segmanlar/i-c-segman' },
  ],
  'kama-yuvasi-olculeri': [
    { name: 'Odak Kama · Kama yuvası ölçüleri', url: 'https://www.odakkama.com.tr/topic.aspx?topicid=46' },
    { name: 'CNC71 · DIN 6885-1 mil çapı aralıkları', url: 'https://services.cnc71.com/en/calculators/machine-elements/parallel-keys' },
  ],
  'dn-inc-boru-tablosu': [
    { name: 'CRN Tech · DN ve inç eşleştirmesi', url: 'https://crntech.com.tr/makaleler/DN-Olculeri-Inch-Donusum-Tablosu/' },
    { name: 'PipeData · ASME B36.10 boru dış çapları', url: 'https://pipedata.org/pipes/' },
  ],
  'pnomatik-silindir-kuvveti': [
    { name: 'Pemaks · ISO 15552 silindir kataloğu', url: 'https://pemaks.com.tr/docs/temel_urunler.pdf' },
    { name: 'SMC · Pnömatik kuvvet hesabı', url: 'https://ocpneumatics.com/content/pdfs/smc/basic_pneumatics.pdf#page=59' },
  ],
  'kremayer-pinyon-ataleti': [
    { name: 'RMK Mekatronik · Kremayer ve pinyon ataleti', url: 'https://www.rmkmekatronik.com/sistem-tasarimi-sirasinda-kremayer-ve-pinyon-ataleti-nasil-hesaba-katilir/' },
    { name: 'Omron · Motor miline indirgenmiş yük ataleti', url: 'https://www.ia.omron.com/data_pdf/guide/14/servo_selection_tg_e_1_1_3-13%28further_info%29.pdf#page=6' },
  ],
};

// d₁ nominal diameter, d₂ groove diameter, m groove width, s ring thickness.
export const externalRings = [
  [10, 9.6, 1.1, 1], [12, 11.5, 1.1, 1], [14, 13.4, 1.1, 1], [15, 14.3, 1.1, 1],
  [16, 15.2, 1.1, 1], [18, 17, 1.3, 1.2], [20, 19, 1.3, 1.2], [22, 21, 1.3, 1.2],
  [25, 23.9, 1.3, 1.2], [30, 28.6, 1.6, 1.5], [32, 30.3, 1.6, 1.5], [35, 33, 1.6, 1.5],
  [40, 37.5, 1.85, 1.75], [42, 39.5, 1.85, 1.75], [45, 42.5, 1.85, 1.75],
  [50, 47, 2.15, 2], [55, 52, 2.15, 2], [60, 57, 2.15, 2], [63, 60, 2.15, 2],
  [65, 62, 2.65, 2.5], [70, 67, 2.65, 2.5], [75, 72, 2.65, 2.5], [80, 76.5, 2.65, 2.5],
] as const;
export const internalRings = [
  [10, 10.4, 1.1, 1], [12, 12.5, 1.1, 1], [14, 14.6, 1.1, 1], [15, 15.7, 1.1, 1],
  [16, 16.8, 1.1, 1], [18, 19, 1.1, 1], [20, 21, 1.1, 1], [22, 23, 1.1, 1],
  [25, 26.2, 1.3, 1.2], [30, 31.4, 1.3, 1.2], [32, 33.7, 1.3, 1.2], [35, 37, 1.6, 1.5],
  [40, 42.5, 1.85, 1.75], [42, 44.5, 1.85, 1.75],
  [50, 53, 2.15, 2], [55, 58, 2.15, 2], [60, 63, 2.15, 2], [63, 66, 2.15, 2],
  [65, 68, 2.65, 2.5], [70, 73, 2.65, 2.5], [75, 78, 2.65, 2.5], [80, 83.5, 2.65, 2.5],
] as const;

// Shaft diameter: lower bound excluded, upper bound included.
export const keyways = [
  [6, 8, 2, 2, 1.2, 1], [8, 10, 3, 3, 1.8, 1.4], [10, 12, 4, 4, 2.5, 1.8],
  [12, 17, 5, 5, 3, 2.3], [17, 22, 6, 6, 3.5, 2.8], [22, 30, 8, 7, 4, 3.3],
  [30, 38, 10, 8, 5, 3.3], [38, 44, 12, 8, 5, 3.3], [44, 50, 14, 9, 5.5, 3.8],
  [50, 58, 16, 10, 6, 4.3], [58, 65, 18, 11, 7, 4.4], [65, 75, 20, 12, 7.5, 4.9],
  [75, 85, 22, 14, 9, 5.4], [85, 95, 25, 14, 9, 5.4],
] as const;

export const pipes = [
  [6, '1/8', 10.29], [8, '1/4', 13.72], [10, '3/8', 17.15], [15, '1/2', 21.34],
  [20, '3/4', 26.67], [25, '1', 33.4], [32, '1 1/4', 42.16], [40, '1 1/2', 48.26],
  [50, '2', 60.33], [65, '2 1/2', 73.03], [80, '3', 88.9], [90, '3 1/2', 101.6],
  [100, '4', 114.3], [125, '5', 141.3], [150, '6', 168.28], [200, '8', 219.08],
  [250, '10', 273.05], [300, '12', 323.85], [350, '14', 355.6], [400, '16', 406.4],
] as const;

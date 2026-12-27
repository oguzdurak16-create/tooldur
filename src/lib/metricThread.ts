export interface MetricThread { size: number; pitch: number; drill: number }

/** Kılavuz matkap yazılarında gösterilen kaba ve ince dişler. */
export const tapThreads: Readonly<Record<string, readonly MetricThread[]>> = {
  'm6-kilavuz-matkap-capi-kac-mm': [{ size: 6, pitch: 1, drill: 5 }, { size: 6, pitch: 0.75, drill: 5.2 }],
  'm8-kilavuz-matkap-capi-kac-mm': [{ size: 8, pitch: 1.25, drill: 6.8 }, { size: 8, pitch: 1, drill: 7 }],
  'm10-kilavuz-matkap-capi-kac-mm': [{ size: 10, pitch: 1.5, drill: 8.5 }, { size: 10, pitch: 1.25, drill: 8.8 }],
  'm12-kilavuz-matkap-capi-kac-mm': [{ size: 12, pitch: 1.75, drill: 10.2 }, { size: 12, pitch: 1.5, drill: 10.5 }, { size: 12, pitch: 1.25, drill: 10.8 }],
  'm16-kilavuz-matkap-capi-kac-mm': [{ size: 16, pitch: 2, drill: 14 }, { size: 16, pitch: 1.5, drill: 14.5 }],
  'm20-kilavuz-matkap-capi-kac-mm': [{ size: 20, pitch: 2.5, drill: 17.5 }, { size: 20, pitch: 2, drill: 18 }, { size: 20, pitch: 1.5, drill: 18.5 }],
  'm30-hatve-kilavuz-matkap-capi': [{ size: 30, pitch: 3.5, drill: 26.5 }, { size: 30, pitch: 2, drill: 28 }],
};

// ISO 965-1, 6H iç diş küçük çap toleransı TD1 (mm), hatveye göre.
const MINOR_TOLERANCE: Readonly<Record<string, number>> = {
  '0.75': 0.19, '1': 0.236, '1.25': 0.265, '1.5': 0.3, '1.75': 0.335, '2': 0.375, '2.5': 0.45, '3': 0.5, '3.5': 0.56,
};

/** 6H iç dişin küçük çap sınırları: D1 = D − 1,0825 × P, üst sınır D1 + TD1. */
export function minorDiameterLimits(size: number, pitch: number): { min: number; max: number } {
  const tolerance = MINOR_TOLERANCE[String(pitch)];
  if (!(size > 0) || tolerance === undefined) throw new RangeError('Unsupported metric thread');
  const min = size - 1.082532 * pitch;
  return { min, max: min + tolerance };
}

export function threadLabel({ size, pitch }: MetricThread, numberLocale: string) {
  return `M${size} × ${pitch.toLocaleString(numberLocale, { minimumFractionDigits: 1 })}`;
}

export function threadTable(threads: readonly MetricThread[], locale: 'tr' | 'en') {
  const numberLocale = locale === 'tr' ? 'tr-TR' : 'en-US';
  const fixed = (value: number, digits: number) => value.toLocaleString(numberLocale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return {
    headers: locale === 'tr'
      ? ['Diş', 'Matkap (mm)', '6H küçük çap sınırı (mm)']
      : ['Thread', 'Drill (mm)', '6H minor diameter limits (mm)'],
    rows: threads.map((thread) => {
      const { min, max } = minorDiameterLimits(thread.size, thread.pitch);
      return [threadLabel(thread, numberLocale), fixed(thread.drill, 1), `${fixed(min, 3)} – ${fixed(max, 3)}`];
    }),
  };
}

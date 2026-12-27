export type WeldInput = {
  kind: 'butt' | 'fillet';
  /** Levha kalınlığı (alın) veya boğaz kalınlığı a (köşe), mm */
  thickness: number;
  /** Etkili dikiş boyu, mm */
  length: number;
  /** Zayıf parçanın akma dayanımı, MPa */
  fy: number;
  /** Zayıf parçanın çekme dayanımı, MPa */
  fu: number;
  gammaM2: number;
};

export const GAMMA_M0 = 1;

/** EN 1993-1-8 Tablo 4.1 korelasyon katsayısı. */
export function correlationFactor(fy: number): number {
  if (fy <= 235) return 0.8;
  if (fy <= 275) return 0.85;
  if (fy <= 355) return 0.9;
  return 1;
}

/**
 * Köşe kaynağı: EN 1993-1-8 4.5.3.3 basitleştirilmiş yöntem; fu zayıf parçaya aittir.
 * Tam nüfuziyetli alın kaynağı: 4.7.1 uyarınca zayıf levhanın dayanımı (akma ve net kesit) esas alınır.
 */
export function weldResistance({ kind, thickness, length, fy, fu, gammaM2 }: WeldInput) {
  const area = thickness * length;
  const strength = kind === 'fillet'
    ? fu / (Math.sqrt(3) * correlationFactor(fy) * gammaM2)
    : Math.min(fy / GAMMA_M0, (0.9 * fu) / gammaM2);
  return { area, strength, resistanceKN: (area * strength) / 1000 };
}

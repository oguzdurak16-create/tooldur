/** ASTM D2161: 37,8 °C için cSt → SUS. 1 cSt altında tanımlı değildir. */
export function cstToSus(nu: number): number {
  if (!(nu >= 1)) return 0;
  return 4.6324 * nu + (1 + 0.03264 * nu) / ((3930.2 + 262.7 * nu + 23.97 * nu ** 2 + 1.646 * nu ** 3) * 1e-5);
}

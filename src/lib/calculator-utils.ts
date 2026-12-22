/**
 * Türkçe (1.234,5) ve İngilizce (1,234.5) sayıları okur. Yalnız kesin olan binlik
 * ayırıcılar kaldırılır; tek ayırıcılı "1.125" gibi değerler ondalık sayılır.
 */
export function parseLocalizedNumber(value: string): number {
  const text = String(value ?? '').trim();
  if (text === '') return Number.NaN;
  if (/^[+-]?[1-9]\d{0,2}(?:(?:\.\d{3})+,\d+|(?:\.\d{3}){2,})$/.test(text)) {
    return Number(text.replace(/\./g, '').replace(',', '.'));
  }
  if (/^[+-]?[1-9]\d{0,2}(?:(?:,\d{3})+\.\d+|(?:,\d{3}){2,})$/.test(text)) {
    return Number(text.replace(/,/g, ''));
  }
  return Number(text.replace(',', '.'));
}

/**
 * Tutar ve kuvvet (N) gibi üç ondalık hane beklenmeyen alanlar içindir:
 * Türkçede "27.840", İngilizcede "27,840" yirmi yedi bin sekiz yüz kırk okunur.
 */
export function parseGroupedNumber(value: string, locale = 'tr-TR'): number {
  const text = String(value ?? '').trim();
  const grouped = locale.startsWith('en') ? /^[1-9]\d{0,2}(?:,\d{3})+$/ : /^[1-9]\d{0,2}(?:\.\d{3})+$/;
  return grouped.test(text) ? Number(text.replace(/[.,]/g, '')) : parseLocalizedNumber(text);
}

  export function formatSmartNumber(
    value: number,
    locale = 'tr-TR',
    maxFractionDigits = 10
  ): string {
    if (!Number.isFinite(value)) return '';

    if (value !== 0 && (Math.abs(value) < 0.000001 || Math.abs(value) > 999999999)) {
      return value.toExponential(6);
    }

    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: maxFractionDigits,
      minimumFractionDigits: 0,
    }).format(value);
  }

  export function formatCompactNumber(
    value: number,
    locale = 'tr-TR',
    maxFractionDigits = 6
  ): string {
    if (!Number.isFinite(value)) return '';

    if (value !== 0 && (Math.abs(value) < 0.0001 || Math.abs(value) > 999999)) {
      return value.toExponential(4);
    }

    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: maxFractionDigits,
    }).format(value);
  }

  export async function copyTextSafe(text: string) {
    if (!text) return false;

    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

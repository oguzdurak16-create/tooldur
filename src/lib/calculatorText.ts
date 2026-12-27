import { calculatorEnglish } from '@/data/calculatorEnglish';

const NUMBER = /\d[\d.,]*(?<![.,])/g;

/**
 * Ekrandaki Türkçe metnin tam İngilizce karşılığını döndürür. Metnin içindeki
 * sayılar anahtarda '#' ile temsil edilir ve aynı sırayla geri yazılır.
 */
export function lookupCalculatorEnglish(text: string): string | undefined {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return undefined;
  const literal = calculatorEnglish[normalized];
  if (literal !== undefined) return literal;
  const equals = normalized.match(/^(\S+) (.+?), (\S+) (.+) eder\.$/);
  if (equals) {
    const unit = (name: string) => calculatorEnglish[name] ?? name;
    return `${equals[1]} ${unit(equals[2])} = ${equals[3]} ${unit(equals[4])}`;
  }
  const numbers = normalized.match(NUMBER) || [];
  const template = calculatorEnglish[normalized.replace(NUMBER, '#')];
  if (template === undefined) return undefined;
  let index = 0;
  return template.replace(/#/g, () => numbers[index++] ?? '#');
}

const LETTER = /[\p{L}]/u;

/** Kelimenin yalnız bütün hâlini değiştirir; "Çapı" içindeki "Çap" gibi parçalara dokunmaz. */
export function replaceWholePhrase(text: string, source: string, target: string): string {
  let result = '';
  let from = 0;
  for (;;) {
    const at = text.indexOf(source, from);
    if (at < 0) return result + text.slice(from);
    const end = at + source.length;
    const whole =
      !(LETTER.test(source[0]) && at > 0 && LETTER.test(text[at - 1])) &&
      !(LETTER.test(source[source.length - 1]) && end < text.length && LETTER.test(text[end]));
    result += text.slice(from, at) + (whole ? target : source);
    from = end;
  }
}

/** %85 → 85% */
export function englishPercent(text: string): string {
  return text.replace(/%\s?(\d[\d.,]*)/g, '$1%');
}

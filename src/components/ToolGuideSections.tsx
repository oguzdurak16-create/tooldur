import type { GuideText, ToolGuide } from '@/data/toolGuides';

const labels = {
  tr: { example: 'Çözümlü örnek', given: 'Verilenler', steps: 'Hesap', result: 'Sonuç', check: 'Sonucu nasıl kontrol edersiniz?', limits: 'Hesabın sınırı', mistake: 'Sık yapılan hata', sources: 'Kaynaklar' },
  en: { example: 'Worked example', given: 'Given', steps: 'Calculation', result: 'Result', check: 'How to check the result', limits: 'Where the calculation stops', mistake: 'Common mistake', sources: 'References' },
};

interface Props {
  guide: GuideText;
  sources: ToolGuide['sources'];
  locale: 'tr' | 'en';
}

/** Araca özgü çözümlü örnek, bağımsız kontrol, sınır, hata ve kaynak bölümleri. */
export default function ToolGuideSections({ guide, sources, locale }: Props) {
  const text = labels[locale];
  return (
    <>
      <section>
        <h3>{text.example}: {guide.example.title}</h3>
        <p><strong>{text.given}</strong></p>
        <ul>{guide.example.given.map((item) => <li key={item}>{item}</li>)}</ul>
        <p><strong>{text.steps}</strong></p>
        <ul>{guide.example.steps.map((item) => <li key={item}>{item}</li>)}</ul>
        <p><strong>{text.result}:</strong> {guide.example.result}</p>
      </section>
      <section><h3>{text.check}</h3><p>{guide.check}</p></section>
      <section><h3>{text.limits}</h3><p>{guide.limits}</p></section>
      <section><h3>{text.mistake}</h3><p>{guide.mistake}</p></section>
      {sources.length > 0 && (
        <section>
          <h3>{text.sources}</h3>
          <ul>
            {sources.map((source) => (
              <li key={source.label}>
                {source.href ? <a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a> : source.label}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

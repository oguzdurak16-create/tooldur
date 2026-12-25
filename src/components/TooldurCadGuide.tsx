import Image from 'next/image';
import css from './TooldurCadGuide.module.css';

type Locale = 'tr' | 'en';

/* Kesit çizimleri şematiktir; ölçüler tablodan gelir. */
const drawings = {
  circlip: <><path className={css.solid} d="M8 26h34v9h7v-9h63v28H49v-9h-7v9H8z" /><path className={css.axis} d="M2 40h116" /><path className={css.cut} d="M42 26v9h7v-9M42 54v-9h7v9" /></>,
  oring: <><path className={css.solid} d="M8 26h30v8h18v-8h56v28H56v-8H38v8H8z" /><path className={css.axis} d="M2 40h116" /><path className={css.cut} d="M38 26v8h18v-8M38 54v-8h18v8" /><circle className={css.ring} cx="47" cy="28.5" r="5.5" /><circle className={css.ring} cx="47" cy="51.5" r="5.5" /></>,
  key: <><rect className={css.solid} x="8" y="24" width="104" height="32" /><path className={css.axis} d="M2 40h116" /><rect className={css.slot} x="30" y="34" width="56" height="12" rx="6" /></>,
  counterbore: <><path className={css.solid} d="M8 16h34v22h8v28H8zM112 16H78v22h-8v28h42z" /><path className={css.axis} d="M60 8v66" /><path className={css.cut} d="M42 16v22h8M78 16v22h-8" /></>,
  countersink: <><path className={css.solid} d="M8 16h26l16 16v34H8zM112 16H86L70 32v34h42z" /><path className={css.axis} d="M60 8v66" /><path className={css.cut} d="M34 16l16 16M86 16L70 32" /></>,
};

const copy = {
  tr: {
    title: 'Ölçüyü okur, kanalı modele açar',
    lead: 'Mil ya da delik yüzünü seçtiğinizde panel çapı okur ve o çapa uyan kanalları listeler. Seçtiğiniz kanal, tablo ölçüsüyle doğrudan SOLIDWORKS parçasına kesilir.',
    cuts: [
      ['circlip', 'Segman kanalı', 'Mil ve delikte, DIN 471 ve DIN 472 ölçüleriyle.'],
      ['oring', 'O-ring kanalı', 'Mil ve delikte, statik sızdırmazlık için. Kesiti listeden seçersiniz.'],
      ['key', 'Kama kanalı', 'Milde istediğiniz boyda, göbekte delik boyunca. DIN 6885.'],
      ['counterbore', 'İmbus baş yuvası', 'M3–M24 boşluk deliklerinde. Seçili bütün deliklere birden açılır.'],
      ['countersink', '90° havşa', 'M3–M20 havşa başlı imbus cıvatalar için.'],
    ],
    howTitle: 'Üç adımda segman kanalı',
    howLead: 'Örnek: Ø25 mm mil, uçtan 5 mm içeride.',
    steps: [
      ['Yüzü seçin', 'SOLIDWORKS’te milin yüzüne, ölçüyü başlatacağınız uca yakın tıklayın. Çap ve uygun kanallar panelde kendiliğinden görünür.', 'Ø25 mm mil seçildiğinde listelenen kanallar'],
      ['Kanalı ve mesafeyi girin', 'Segman kanalına basın. Kanal çapı ve genişliği tablodan gelir; siz yalnızca uçtan mesafeyi yazarsınız.', 'Segman kanalı için uçtan mesafe kutusu'],
      ['Modele açın', 'Eklenti kestikten sonra kanalı ölçer. Tutmazsa eklediklerini siler. Geri almak için bir kez Ctrl+Z yeterlidir.', 'Kanalın açıldığını bildiren sonuç satırı'],
    ],
    limitsTitle: 'Kullanmadan önce bilin',
    limits: [
      'Modele açma yalnızca parça penceresinde çalışır, montajda çalışmaz.',
      'Silindirin ekseni ana düzlemlere paralel ya da dik olmalıdır.',
      'Baş yuvası için deliğin ağzı düz bir yüzeyde olmalıdır.',
      'Çapı sonradan değiştirirseniz kanal kendini güncellemez; silip yeniden açın.',
      'Parça kendiliğinden kaydedilmez. İlk denemeyi parçanın kopyasında yapın.',
    ],
    fixTitle: 'v1.0.37 veya daha eski sürümü kullanıyorsanız güncelleyin',
    fix: 'Eski sürümdeki segman kanalı tablosu ve havşa çapları düzeltildi. O sürümden aldığınız segman kanalı ve havşa ölçülerini üretime göndermeden önce yeni sürümle karşılaştırın.',
  },
  en: {
    title: 'Reads the size, cuts the groove',
    lead: 'Select a shaft or hole face and the panel reads its diameter and lists the grooves that fit. The one you choose is cut straight into the SOLIDWORKS part with table dimensions. The panel itself is in Turkish.',
    cuts: [
      ['circlip', 'Retaining ring groove', 'On shafts and in bores, to DIN 471 and DIN 472.'],
      ['oring', 'O-ring groove', 'On shafts and in bores, for static sealing. Pick the section from a list.'],
      ['key', 'Keyway', 'Any length on the shaft, full length in the hub. DIN 6885.'],
      ['counterbore', 'Socket head counterbore', 'For M3–M24 clearance holes. Cuts every selected hole at once.'],
      ['countersink', '90° countersink', 'For M3–M20 countersunk socket screws.'],
    ],
    howTitle: 'A retaining ring groove in three steps',
    howLead: 'Example: 25 mm shaft, groove 5 mm from the end.',
    steps: [
      ['Select the face', 'In SOLIDWORKS, click the shaft face near the end you want to measure from. The diameter and matching grooves appear in the panel.', 'Grooves listed for a selected 25 mm shaft'],
      ['Choose the groove and distance', 'Open the retaining ring row. Groove diameter and width come from the table; you only type the distance from the end.', 'Distance field for the retaining ring groove'],
      ['Cut it into the model', 'The add-in measures the groove after cutting. If it does not match, everything it added is removed. One Ctrl+Z undoes the cut.', 'Result line confirming the groove was cut'],
    ],
    limitsTitle: 'Before you use it',
    limits: [
      'Cutting works in part windows only, not in assemblies.',
      'The cylinder axis must be parallel or perpendicular to the main planes.',
      'For counterbores and countersinks, the hole must open on a flat face.',
      'If you change the diameter later the groove does not follow; delete it and cut it again.',
      'The part is never saved for you. Try it on a copy first.',
    ],
    fixTitle: 'Update if you use v1.0.37 or earlier',
    fix: 'The retaining ring groove table and countersink diameters in the old version have been corrected. Check any groove or countersink size taken from it against the new version before manufacturing.',
  },
} as const;

export default function TooldurCadGuide({ locale = 'tr' }: { locale?: Locale }) {
  const text = copy[locale];
  return (
    <>
      <section id="modele-ac" className={css.section} aria-labelledby="tdcad-cuts">
        <h2 id="tdcad-cuts">{text.title}</h2>
        <p className={css.lead}>{text.lead}</p>
        <ul className={css.cuts}>
          {text.cuts.map(([id, name, desc]) => (
            <li key={id}>
              <svg viewBox="0 0 120 80" aria-hidden="true">{drawings[id]}</svg>
              <div><h3>{name}</h3><p>{desc}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section id="nasil-kullanilir" className={css.section} aria-labelledby="tdcad-how">
        <h2 id="tdcad-how">{text.howTitle}</h2>
        <p className={css.lead}>{text.howLead}</p>
        <ol className={css.steps}>
          {text.steps.map(([name, desc, alt], index) => (
            <li key={name}>
              <Image unoptimized src={`/tooldurcad/v42/step-${index + 1}.webp`} width={510} height={620} alt={alt} />
              <h3>{index + 1}. {name}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
        <div className={css.notes}>
          <div>
            <h3>{text.limitsTitle}</h3>
            <ul>{text.limits.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className={css.fix}>
            <h3>{text.fixTitle}</h3>
            <p>{text.fix}</p>
          </div>
        </div>
      </section>
    </>
  );
}

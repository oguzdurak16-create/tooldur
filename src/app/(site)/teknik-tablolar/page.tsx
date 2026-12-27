import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Circle, Gauge, GitCommitHorizontal, KeyRound, Ruler } from 'lucide-react';
import styles from './reference.module.css';
import { Favorites } from './favorites';
import { referencePath, references } from './reference-data';

const icons = [Circle, KeyRound, Ruler, Gauge, GitCommitHorizontal];
const description = 'Segman, kama yuvası ve boru ölçülerini bulun. Pnömatik silindir kuvvetini ve kremayer-pinyon ataletini hesaplayın.';

export const metadata: Metadata = {
  title: 'Teknik Tablolar ve Hızlı Hesaplar',
  description,
  alternates: { canonical: referencePath },
};

export default function TechnicalReferences() {
  return (
    <>
      <section className={styles.landingHero} aria-labelledby="page-title">
        <p className={styles.kicker}>Makine tasarımı ve imalat</p>
        <h1 id="page-title">Teknik Tablolar</h1>
        <p>Ölçü bulmak veya hızlı bir hesap yapmak için aşağıdan bir konu seçin.</p>
      </section>
      <Favorites />
      <section className={styles.directory} aria-label="Teknik tablolar ve hesaplar">
        {references.map((item, index) => {
          const Icon = icons[index];
          return (
            <Link className={styles.tile} key={item.slug} href={`${referencePath}/${item.slug}`}>
              <span className={styles.tileIcon}><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
              <div className={styles.tileCopy}>
                <h2>{item.title}</h2>
                <p>{item.intro}</p>
              </div>
              <span className={styles.tileSpec}>{item.spec}</span>
              <ArrowUpRight className={styles.tileArrow} size={20} aria-hidden="true" />
            </Link>
          );
        })}
      </section>
      <section className={styles.explain} aria-labelledby="table-use">
        <h2 id="table-use">Tablo değerini resme geçirmeden önce</h2>
        <p>Tablodaki kanal çapı ve genişliği nominal değerdir. Resimde toleransı da yazın; segman ve kama kanalında montajı belirleyen çoğu zaman bu toleranstır.</p>
        <p>Nominal çap aralığın sınırındaysa satır başlığını dikkatli okuyun. “22’den büyük, 30 dahil” ifadesinde 30 mm bu satıra, 30,5 mm sonraki satıra girer.</p>
        <p>DN ve inç değerleri borunun adıdır, ölçüsü değildir. Kelepçe, flanş veya delik için dış çap sütununu kullanın.</p>
      </section>
    </>
  );
}

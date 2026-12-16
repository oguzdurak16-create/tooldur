import type { Metadata } from 'next';
import Link from 'next/link';
import { CadSupportRingTool } from '../teknik-tablolar/reference-tools';
import { referencePath, references, sources } from '../teknik-tablolar/reference-data';
import styles from '../teknik-tablolar/reference.module.css';

export const metadata: Metadata = {
  title: 'Tooldur CAD Destek | Segman ve Teknik Ölçü Araçları',
  description: 'DIN 471 ve DIN 472 segman ve kanal ölçülerini Ø100 mm dahil hesaplayın. Tarayıcıda çalışan CAD destek araçları.',
  alternates: { canonical: 'https://www.tooldur.com/kurulum-indir' },
};

export default function CadSupportPage() {
  return (
    <main className={`td-container ${styles.main}`}>
      <header className={styles.landingHero}>
        <p className={styles.kicker}>TOOLDUR CAD DESTEK · ONLINE</p>
        <h1>CAD Destek</h1>
        <p>Mekanik tasarım ve teknik resim için standart ölçüler. Kurulum veya üyelik gerektirmez.</p>
      </header>
      <section aria-labelledby="ring-heading">
        <p className={styles.kicker}>DIN 471 · DIN 472</p>
        <h2 id="ring-heading">Segman ve kanal ölçüleri</h2>
        <p className={styles.note}>Dış (mil) ve iç (delik) segmanlar için katalogda bulunan nominal çaplar, Ø100 mm dahil. Toleranslar ve imalat limitleri seçilen çapa göre gösterilir.</p>
        <CadSupportRingTool />
        <section className={styles.sources} aria-labelledby="ring-sources">
          <h2 id="ring-sources">Katalog kaynakları</h2>
          <ul>{sources['segman-kanal-olculeri'].map((source) => <li key={source.url}><a href={source.url}>{source.name}</a></li>)}</ul>
        </section>
        <Link className={styles.textLink} href={referencePath + '/segman-kanal-olculeri'}>Ø100 üzeri ölçüler için tam katalog (Ø300 dahil) ↗</Link>
      </section>
      <section style={{marginTop: '2rem'}} aria-labelledby="other-cad-tools">
        <h2 id="other-cad-tools">Diğer CAD destek araçları</h2>
        <div className={styles.directory}>
          {references.filter(item => item.slug !== 'segman-kanal-olculeri').map(item => (
            <Link className={styles.tile} href={referencePath + '/' + item.slug} key={item.slug}>
              <div className={styles.tileCopy}><h2>{item.title}</h2><p>{item.intro}</p></div>
              <span className={styles.tileSpec}>{item.spec}</span><span className={styles.tileArrow} aria-hidden="true">↗</span>
            </Link>
          ))}
          <Link className={styles.tile} href="/teknik-cagri-kutuphanesi"><div className={styles.tileCopy}><h2>Teknik çağrı kütüphanesi</h2><p>Teknik resim notları ve çağrıları.</p></div><span className={styles.tileArrow} aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}

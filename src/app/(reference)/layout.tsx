import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './reference.module.css';
import { referencePath } from './teknik-tablolar/reference-data';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tooldur.com'),
  title: { default: 'Teknik Tablolar | Tooldur', template: '%s | Tooldur' },
};

export default function ReferenceLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className={styles.body}>
        <a className={styles.skip} href="#main">İçeriğe geç</a>
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Link className={styles.brand} href="/" aria-label="Tooldur ana sayfa">
              <span className={styles.brandMark} aria-hidden="true">T</span>
              Tooldur
            </Link>
            <nav aria-label="Tooldur">
              <Link href={referencePath}>Teknik Tablolar</Link>
              <Link href="/araclar">Tüm araçlar</Link>
            </nav>
          </div>
        </header>
        <main id="main" className={styles.main}>{children}</main>
      </body>
    </html>
  );
}

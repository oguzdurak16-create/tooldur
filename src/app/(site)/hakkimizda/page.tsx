import type { Metadata } from 'next';
import Link from 'next/link';
import BlogDetailSections from '@/components/BlogDetailSections';
import { ABOUT_UPDATED_AT, turkishAbout } from '@/data/aboutContent';
import { categories, tools } from '@/data/tools';
import { getIndexableCategories, getIndexableTools } from '@/lib/seoFocus';
import { languageAlternates } from '@/lib/siteLanguage';

const description = 'Tooldur hesaplarının hangi kaynaklara dayandığını, sonuçların nasıl kontrol edildiğini, yapılan düzeltmeleri ve hata bildirme yolunu görün.';

export const metadata: Metadata = {
  title: 'Hakkımızda – Hesaplar Nasıl Hazırlanıyor?',
  description,
  openGraph: { title: 'Hakkımızda - Tooldur', description, url: 'https://www.tooldur.com/hakkimizda', images: [{ url: '/og-image.png' }] },
  alternates: { canonical: 'https://www.tooldur.com/hakkimizda', languages: languageAlternates('about') },
};

export default function AboutPage() {
  const toolCount = getIndexableTools(tools).length;
  const categoryCount = getIndexableCategories(categories).length;
  const updated = new Date(`${ABOUT_UPDATED_AT}T00:00:00Z`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

  return (
    <main className="td-about">
      <div className="section-label">Hakkımızda</div>
      <h1>Tooldur hesapları nasıl hazırlanıyor?</h1>
      <p>
        Tooldur; makine, imalat, elektrik ve yapı işlerinde sık yapılan hesapları tarayıcıda çözen ücretsiz bir sitedir.
        {' '}{categoryCount} kategoride {toolCount} mühendislik aracı, Türkçe ve İngilizce olarak kullanılabilir.
        {' '}<Link href="/muhendis-gozuyle">Mühendis Gözüyle</Link> bölümünde aynı konular gündelik örneklerle anlatılır.
      </p>
      <BlogDetailSections sections={turkishAbout} sectionClass="td-about-section" />
      <p>
        <Link href="/araclar">Bütün araçları gör</Link> · <Link href="/iletisim">İletişim</Link> · <Link href="/gizlilik">Gizlilik</Link>
      </p>
      <p><small>Son güncelleme: <time dateTime={ABOUT_UPDATED_AT}>{updated}</time></small></p>
    </main>
  );
}

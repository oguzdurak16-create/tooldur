import type { Metadata } from 'next';
import LocalizedCategoryPage from '@/components/LocalizedCategoryPage';
import { categories } from '@/data/tools';
import { languageAlternates } from '@/lib/siteLanguage';
import { getLocalizedCategory } from '@/lib/toolLocalization';
import { isSearchCategory } from '@/lib/seoFocus';
// Content comes from this deployment; refresh it when the source is published.
export const revalidate = false;

interface Props { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const original = categories.find((c) => c.slug === slug);
  if (!original) return { robots: { index: false, follow: false } };
  const category = getLocalizedCategory(original, 'en');
  const canonical = `/en/category/${category.slug}`;
  const robots = isSearchCategory(original) ? { index: true, follow: true } : { index: false, follow: true };
  return {
    title: category.name,
    description: category.description,
    robots,
    alternates: { canonical, languages: isSearchCategory(original) ? languageAlternates('category', category.slug) : undefined },
    openGraph: {
      title: category.name,
      description: category.description,
      url: canonical,
      type: 'website',
      locale: 'en_US',
      siteName: 'Tooldur',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${category.name} engineering tools` }],
    },
    twitter: { card: 'summary_large_image', title: category.name, description: category.description, images: ['/og-image.png'] },
  };
}

export default async function EnglishCategoryRoute({ params }: Props) {
  const { slug } = await params;
  return <LocalizedCategoryPage locale="en" slug={slug} />;
}

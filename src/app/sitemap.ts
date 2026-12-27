import { MetadataRoute } from 'next';
import { tools, categories } from '@/data/tools';
import { bushingGuideDate, bushingGuidePath } from '@/data/bushingGuides';
import { blogPosts } from '@/data/blogPosts';
import { getEnglishGuide } from '@/data/englishBlog';
import { getBlogDetails } from '@/data/blogDetails';
import { mgStories, MG_SITE_PUBLISHED_AT } from '@/data/mgStories';
import { getIndexableTools, isSearchCategory } from '@/lib/seoFocus';
import { BASE_URL, getLocalizedPath, type Locale } from '@/lib/siteLanguage';
import { referencePath, referencePublishedAt, references } from '@/app/(site)/teknik-tablolar/reference-data';

const BASE = BASE_URL;
// ES/ZH/HI/AR remain available to visitors but are intentionally noindex until
// each locale has enough independently reviewed editorial content.
const INDEXABLE_LOCALES: Locale[] = ['tr', 'en'];
type LocalizedRoute = Parameters<typeof getLocalizedPath>[1];

// Update only after a meaningful content or SEO change.
const SITE_RELEASE_DATE = new Date('2026-09-14T00:00:00+03:00');
const CONTENT_RELEASE_DATE = new Date('2026-09-14T00:00:00+03:00');
const HOME_RELEASE_DATE = new Date(bushingGuideDate);
// 27 Aralık 2026: çözümlü örnek, kontrol ve kaynak eklenen sayfalar.
const GUIDE_UPDATE = new Date('2026-12-27T00:00:00+03:00');
// TooldurCAD v1.0.42 sayfaları.
const CAD_RELEASE_DATE = new Date('2026-12-25T00:00:00+03:00');
const POLICY_RELEASE_DATE = new Date('2026-05-21T00:00:00+03:00');

function roundPriority(value: number) {
  return Math.round(value * 100) / 100;
}

function priorityForTool(t: typeof tools[number]) {
  return t.featured ? 0.9 : t.popular ? 0.82 : t.category === 'makine' ? 0.74 : 0.62;
}

function languageAlternates(route: LocalizedRoute, slug?: string) {
  const languages: Record<string, string> = {
    'x-default': `${BASE}${getLocalizedPath('tr', route, slug)}`,
  };

  INDEXABLE_LOCALES.forEach((locale) => {
    languages[locale] = `${BASE}${getLocalizedPath(locale, route, slug)}`;
  });

  return { languages };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const indexableTools = getIndexableTools(tools);
  const indexableCategories = categories.filter(isSearchCategory);

  const localizedStaticRoutes: Array<{
    route: LocalizedRoute;
    priority: number;
    frequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  }> = [
    { route: 'home', priority: 1.0, frequency: 'daily' },
    { route: 'tools', priority: 0.95, frequency: 'weekly' },
    { route: 'blog', priority: 0.88, frequency: 'weekly' },
    { route: 'tooldurcad', priority: 0.9, frequency: 'weekly' },
  ];

  const localizedStatic: MetadataRoute.Sitemap = INDEXABLE_LOCALES.flatMap((locale) =>
    localizedStaticRoutes.map((item) => ({
      url: `${BASE}${getLocalizedPath(locale, item.route)}`,
      lastModified: item.route === 'home' ? HOME_RELEASE_DATE : item.route === 'tooldurcad' ? CAD_RELEASE_DATE : CONTENT_RELEASE_DATE,
      changeFrequency: item.frequency,
      priority: roundPriority(locale === 'tr' ? item.priority : Math.max(item.priority - 0.08, 0.45)),
      alternates: languageAlternates(item.route),
    }))
  );

  const trOnlyStatic: MetadataRoute.Sitemap = [
    // İngilizce karşılıkları yalnız kısa özet olduğu için dizine açık değildir.
    { url: `${BASE}/bizi-destekle`, lastModified: CONTENT_RELEASE_DATE, changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/teknik-cagri-kutuphanesi`, lastModified: CONTENT_RELEASE_DATE, changeFrequency: 'weekly', priority: 0.86 },
    { url: `${BASE}/surum-notlari`, lastModified: CAD_RELEASE_DATE, changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/gizlilik`, lastModified: POLICY_RELEASE_DATE, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/kullanim-sartlari`, lastModified: POLICY_RELEASE_DATE, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/cerez-politikasi`, lastModified: POLICY_RELEASE_DATE, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/kvkk-basvuru-formu`, lastModified: POLICY_RELEASE_DATE, changeFrequency: 'yearly', priority: 0.2 },
  ];

  const aboutPages: MetadataRoute.Sitemap = (['about', 'contact'] as const).flatMap((route) =>
    INDEXABLE_LOCALES.map((locale) => ({
      url: `${BASE}${getLocalizedPath(locale, route)}`,
      lastModified: route === 'about' ? GUIDE_UPDATE : SITE_RELEASE_DATE,
      changeFrequency: 'monthly' as const,
      priority: 0.45,
      alternates: languageAlternates(route),
    }))
  );

  const categoryPages: MetadataRoute.Sitemap = indexableCategories.flatMap((category) =>
    INDEXABLE_LOCALES.map((locale) => ({
      url: `${BASE}${getLocalizedPath(locale, 'category', category.slug)}`,
      lastModified: CONTENT_RELEASE_DATE,
      changeFrequency: 'weekly' as const,
      priority: locale === 'tr' ? 0.85 : 0.74,
      alternates: languageAlternates('category', category.slug),
    }))
  );

  const toolPages: MetadataRoute.Sitemap = indexableTools.flatMap((tool) =>
    INDEXABLE_LOCALES.map((locale) => ({
      url: `${BASE}${getLocalizedPath(locale, 'tool', tool.slug)}`,
      lastModified: GUIDE_UPDATE,
      changeFrequency: tool.new ? ('weekly' as const) : ('monthly' as const),
      priority: roundPriority(locale === 'tr' ? priorityForTool(tool) : Math.max(priorityForTool(tool) - 0.08, 0.45)),
      alternates: languageAlternates('tool', tool.slug),
    }))
  );

  const blogPages: MetadataRoute.Sitemap = blogPosts.flatMap((post) => {
    const locales: Locale[] = getEnglishGuide(post.slug) ? INDEXABLE_LOCALES : ['tr'];
    return locales.map(locale => ({
      url: `${BASE}${getLocalizedPath(locale, 'blog-post', post.slug)}`,
      lastModified: getBlogDetails(post.slug, locale === 'en' ? 'en' : 'tr').length > 0 ? GUIDE_UPDATE : new Date(post.updated ?? post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      ...(locales.length > 1 ? { alternates: languageAlternates('blog-post', post.slug) } : {}),
    }));
  });

  const mgPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/muhendis-gozuyle`, lastModified: new Date(MG_SITE_PUBLISHED_AT), changeFrequency: 'weekly', priority: 0.83 },
    ...mgStories.map((story) => ({
      url: `${BASE}/muhendis-gozuyle/${story.slug}`,
      lastModified: new Date(story.updatedAt ?? MG_SITE_PUBLISHED_AT),
      changeFrequency: 'monthly' as const,
      priority: 0.76,
    })),
  ];

  return [
    ...localizedStatic,
    ...trOnlyStatic,
    ...aboutPages,
    ...[referencePath, ...references.map(({ slug }) => `${referencePath}/${slug}`)].map((path) => ({
      url: `${BASE}${path}`,
      lastModified: path === referencePath || path.endsWith('/pnomatik-silindir-kuvveti') || path.endsWith('/kremayer-pinyon-ataleti') ? GUIDE_UPDATE : new Date(referencePublishedAt),
    })),
    { url: `${BASE}${bushingGuidePath}`, lastModified: new Date(bushingGuideDate) },
    ...categoryPages,
    ...toolPages,
    ...blogPages,
    ...mgPages,
    ...['/cad-viewer', '/en/cad-viewer'].map(path => ({
      url: `${BASE}${path}`,
      lastModified: new Date('2026-11-18T00:00:00+03:00'),
      alternates: { languages: { tr: `${BASE}/cad-viewer`, en: `${BASE}/en/cad-viewer`, 'x-default': `${BASE}/cad-viewer` } },
    })),
    { url: `${BASE}/arac/sac-yerlesim-hesaplama`, lastModified: new Date('2026-11-18T00:00:00+03:00') },
  ];
}
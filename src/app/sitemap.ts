import { MetadataRoute } from 'next';
import { tools, categories } from '@/data/tools';
import { bushingGuideDate, bushingGuidePath } from '@/data/bushingGuides';
import { blogPosts } from '@/data/blogPosts';
import { getEnglishGuide } from '@/data/englishBlog';
import { mgStories, MG_SITE_PUBLISHED_AT } from '@/data/mgStories';
import { getIndexableCategories, getIndexableTools } from '@/lib/seoFocus';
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
const TOOL_RELEASE_DATES: Record<string, Date> = {
  'burc-yuzey-basinci-pv-hesaplama': new Date(bushingGuideDate),
  'burc-mil-boslugu-hesaplama': new Date(bushingGuideDate),
  'freze-devir-ilerleme-hesaplama': new Date('2026-11-03T00:00:00Z'),
  'kilavuz-matkap-hesaplama': new Date('2026-10-05T00:00:00+03:00'),
  'konik-hesaplama': new Date('2026-09-29T00:00:00+03:00'),
};
// 22 Aralık 2026’da içeriği değişen sayfalar, dile göre.
const DECEMBER_UPDATE = new Date('2026-12-22T00:00:00+03:00');
const DECEMBER_PATHS = new Set([
  '/arac/kilavuz-matkap-hesaplama',
  '/arac/iso-gecme-tolerans-hesaplama',
  '/arac/kama-kanali-hesaplama',
  '/arac/civata-sikma-torku-hesaplama',
  '/arac/sac-bukum-acinim-hesaplama',
  '/arac/mil-mukavemet-hesaplama',
  '/arac/disli-carki-hesaplama',
  '/arac/rulman-omru-hesaplama',
  '/arac/boru-eti-hesaplama',
  '/arac/o-ring-kanali-hesaplama',
  '/arac/kablo-kesiti-hesaplama',
  '/arac/voltaj-dusumu-hesaplama',
  '/arac/kaynak-dikisi-hesaplama',
  '/arac/yuzey-puruzlulugu-rehberi',
  '/blog/m12-kilavuz-matkap-capi-kac-mm',
  '/en/tool/iso-gecme-tolerans-hesaplama',
  '/en/tool/kablo-kesiti-hesaplama',
]);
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
  const indexableCategories = getIndexableCategories(categories);

  const localizedStaticRoutes: Array<{
    route: LocalizedRoute;
    priority: number;
    frequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  }> = [
    { route: 'home', priority: 1.0, frequency: 'daily' },
    { route: 'tools', priority: 0.95, frequency: 'weekly' },
    { route: 'blog', priority: 0.88, frequency: 'weekly' },
    { route: 'tooldurcad', priority: 0.9, frequency: 'weekly' },
    { route: 'support', priority: 0.65, frequency: 'monthly' },
    { route: 'technical-call-library', priority: 0.86, frequency: 'weekly' },
    { route: 'roadmap', priority: 0.55, frequency: 'monthly' },
    { route: 'release-notes', priority: 0.65, frequency: 'monthly' },
  ];

  const localizedStatic: MetadataRoute.Sitemap = INDEXABLE_LOCALES.flatMap((locale) =>
    localizedStaticRoutes.map((item) => ({
      url: `${BASE}${getLocalizedPath(locale, item.route)}`,
      lastModified: item.route === 'home' ? HOME_RELEASE_DATE : item.route === 'tooldurcad' || item.route === 'release-notes' ? CAD_RELEASE_DATE : CONTENT_RELEASE_DATE,
      changeFrequency: item.frequency,
      priority: roundPriority(locale === 'tr' ? item.priority : Math.max(item.priority - 0.08, 0.45)),
      alternates: languageAlternates(item.route),
    }))
  );

  const trOnlyStatic: MetadataRoute.Sitemap = [
    { url: `${BASE}/hakkimizda`, lastModified: new Date('2026-11-01T00:00:00Z'), changeFrequency: 'monthly', priority: 0.45 },
    { url: `${BASE}/iletisim`, lastModified: SITE_RELEASE_DATE, changeFrequency: 'monthly', priority: 0.45 },
    { url: `${BASE}/gizlilik`, lastModified: POLICY_RELEASE_DATE, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/kullanim-sartlari`, lastModified: POLICY_RELEASE_DATE, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/cerez-politikasi`, lastModified: POLICY_RELEASE_DATE, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/kvkk-basvuru-formu`, lastModified: POLICY_RELEASE_DATE, changeFrequency: 'yearly', priority: 0.2 },
  ];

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
      lastModified: DECEMBER_PATHS.has(getLocalizedPath(locale, 'tool', tool.slug)) ? DECEMBER_UPDATE : TOOL_RELEASE_DATES[tool.slug] || CONTENT_RELEASE_DATE,
      changeFrequency: tool.new ? ('weekly' as const) : ('monthly' as const),
      priority: roundPriority(locale === 'tr' ? priorityForTool(tool) : Math.max(priorityForTool(tool) - 0.08, 0.45)),
      alternates: languageAlternates('tool', tool.slug),
    }))
  );

  const blogPages: MetadataRoute.Sitemap = blogPosts.flatMap((post) => {
    const locales: Locale[] = getEnglishGuide(post.slug) ? INDEXABLE_LOCALES : ['tr'];
    return locales.map(locale => ({
      url: `${BASE}${getLocalizedPath(locale, 'blog-post', post.slug)}`,
      lastModified: DECEMBER_PATHS.has(getLocalizedPath(locale, 'blog-post', post.slug)) ? DECEMBER_UPDATE : new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      ...(locales.length > 1 ? { alternates: languageAlternates('blog-post', post.slug) } : {}),
    }));
  });

  const mgPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/muhendis-gozuyle`, lastModified: new Date(MG_SITE_PUBLISHED_AT), changeFrequency: 'weekly', priority: 0.83 },
    ...mgStories.map((story) => ({
      url: `${BASE}/muhendis-gozuyle/${story.slug}`,
      lastModified: new Date(MG_SITE_PUBLISHED_AT),
      changeFrequency: 'monthly' as const,
      priority: 0.76,
    })),
  ];

  return [
    ...localizedStatic,
    ...trOnlyStatic,
    ...[referencePath, ...references.map(({ slug }) => `${referencePath}/${slug}`)].map((path) => ({
      url: `${BASE}${path}`,
      lastModified: new Date(referencePublishedAt),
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
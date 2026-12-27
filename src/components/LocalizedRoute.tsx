import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LocalizedSeoPage from '@/components/LocalizedSeoPage';
import { blogPosts } from '@/data/blogPosts';
import { getEnglishGuide } from '@/data/englishBlog';
import { categories, tools } from '@/data/tools';
import { getCopy, type LocalizedPageKey } from '@/lib/localizedContent';
import {
  absoluteLocalizedUrl,
  languageAlternates,
  PUBLIC_LOCALES,
  STATIC_I18N_LOCALES,
  type Locale,
  type PublicLocale,
  type RouteKey,
} from '@/lib/siteLanguage';

// Content comes from this deployment; refresh it when the source is published.


type PageParams = {
  locale: string;
  slug?: string[];
};



const staticPageSegments: Array<{ route: RouteKey; slug: string[] }> = [
  { route: 'home', slug: [] },
  { route: 'blog', slug: ['blog'] },
  { route: 'tooldurcad', slug: ['tooldurcad'] },
  { route: 'support', slug: ['support'] },
  { route: 'technical-call-library', slug: ['technical-call-library'] },
  { route: 'roadmap', slug: ['roadmap'] },
  { route: 'release-notes', slug: ['release-notes'] },
  { route: 'project-management', slug: ['project-management'] },
  { route: 'about', slug: ['about'] },
  { route: 'contact', slug: ['contact'] },
  { route: 'privacy', slug: ['privacy'] },
  { route: 'terms', slug: ['terms'] },
  { route: 'cookies', slug: ['cookies'] },
];

const pageKeyByRoute: Partial<Record<RouteKey, LocalizedPageKey>> = {
  home: 'home',
  tools: 'tools',
  blog: 'blog',
  tooldurcad: 'tooldurcad',
  support: 'support',
  'technical-call-library': 'technical-call-library',
  roadmap: 'roadmap',
  'release-notes': 'release-notes',
  'project-management': 'project-management',
  about: 'about',
  contact: 'contact',
  privacy: 'privacy',
  terms: 'terms',
  cookies: 'cookies',
};

// Yalnız kısa özet içeren İngilizce sayfalar: ziyaretçiye açık, arama dizinine kapalı.
const SUMMARY_ROUTES: ReadonlySet<RouteKey> = new Set<RouteKey>(['privacy', 'terms', 'cookies', 'roadmap', 'support', 'technical-call-library', 'release-notes']);

function resolveSlug(slug?: string[]): { route: RouteKey; itemSlug?: string } | null {
  const parts = slug || [];
  if (parts.length === 0) return { route: 'home' };
  const first = parts[0];

  const direct = staticPageSegments.find((item) => item.slug.length === parts.length && item.slug.every((segment, index) => segment === parts[index]));
  if (direct) return { route: direct.route };

  if (first === 'blog' && parts[1]) return { route: 'blog-post', itemSlug: parts[1] };

  return null;
}

function isGeneratedLocale(locale: string): locale is PublicLocale {
  return (PUBLIC_LOCALES as readonly string[]).includes(locale);
}

const OG_LOCALE: Record<Locale, string> = {
  tr: 'tr_TR',
  en: 'en_US',
  es: 'es_ES',
  zh: 'zh_CN',
  hi: 'hi_IN',
  ar: 'ar_AR',
};

function socialMetadata(locale: Locale, title: string, description: string, url: string): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: OG_LOCALE[locale],
      siteName: 'Tooldur',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${title} | Tooldur` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
  };
}


export async function localizedRouteMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const resolvedParams = await params;
  if (!isGeneratedLocale(resolvedParams.locale)) return { title: 'Sayfa Bulunamadı', robots: { index: false, follow: false } };

  const resolved = resolveSlug(resolvedParams.slug);
  if (!resolved) return { title: 'Page Not Found', robots: { index: false, follow: false } };

  const locale = resolvedParams.locale as Locale;
  const copy = getCopy(locale);
  const route = resolved.route;
  const robots: Metadata['robots'] = locale === 'en' && route !== 'project-management' && !SUMMARY_ROUTES.has(route)
    ? { index: true, follow: true }
    : { index: false, follow: true };

  if (route === 'tool') {
    const tool = tools.find((item) => item.slug === resolved.itemSlug);
    if (!tool) return {};
    return {
      title: tool.name,
      robots,
      description: `${copy.toolIntro} ${tool.description}`,
      alternates: {
        canonical: absoluteLocalizedUrl(locale, route, tool.slug),
        languages: languageAlternates(route, tool.slug),
      },
      ...socialMetadata(locale, tool.name, tool.description, absoluteLocalizedUrl(locale, route, tool.slug)),
    };
  }

  if (route === 'category') {
    const category = categories.find((item) => item.slug === resolved.itemSlug);
    if (!category) return {};
    const title = copy.categoryNames[category.id] || category.name;
    const description = copy.categoryDescriptions[category.id] || category.description;
    return {
      title,
      robots,
      description,
      alternates: {
        canonical: absoluteLocalizedUrl(locale, route, category.slug),
        languages: languageAlternates(route, category.slug),
      },
      ...socialMetadata(locale, title, description, absoluteLocalizedUrl(locale, route, category.slug)),
    };
  }

  if (route === 'blog-post') {
    const post = blogPosts.find((item) => item.slug === resolved.itemSlug);
    if (!post) return {};
    const guide = locale === 'en' ? getEnglishGuide(post.slug) : undefined;
    const title = guide?.title ?? post.title;
    const description = guide?.summary ?? `${copy.blogIntro} ${post.description}`;
    return {
      title,
      robots,
      description,
      alternates: {
        canonical: absoluteLocalizedUrl(locale, route, post.slug),
        languages: languageAlternates(route, post.slug),
      },
      ...socialMetadata(locale, title, description, absoluteLocalizedUrl(locale, route, post.slug)),
    };
  }

  const pageKey = pageKeyByRoute[route] || 'home';
  const page = copy.pages[pageKey];
  return {
    title: page.title,
    robots,
    description: page.description,
    alternates: {
      canonical: absoluteLocalizedUrl(locale, route),
      ...(SUMMARY_ROUTES.has(route) ? {} : { languages: languageAlternates(route) }),
    },
    ...socialMetadata(locale, page.title, page.description, absoluteLocalizedUrl(locale, route)),
  };
}

export async function LocalizedRoutePage({ params }: { params: Promise<PageParams> }) {
  const resolvedParams = await params;
  if (!isGeneratedLocale(resolvedParams.locale)) {
    notFound();
  }

  const resolved = resolveSlug(resolvedParams.slug);
  if (!resolved) {
    notFound();
  }

  const locale = resolvedParams.locale as Locale;

  if (resolved.route === 'blog-post' && !blogPosts.some((item) => item.slug === resolved.itemSlug)) notFound();

  return <LocalizedSeoPage locale={locale} route={resolved.route} slug={resolved.itemSlug} />;
}

import type { Tool } from '@/data/tools';
import type { BlogPost } from '@/data/blogPosts';
import { toolArticles, type ToolArticle } from '@/data/toolArticles';
import { getToolGuide } from '@/data/toolGuides';

/** Araca özgü metin yoksa yalnız aracın kendi açıklaması gösterilir; ortak dolgu metni eklenmez. */
export function getToolSeoContent(tool: Tool): ToolArticle {
  const article = toolArticles[tool.slug];
  if (article) return article;

  const guide = getToolGuide(tool.slug)?.tr;
  if (guide?.intro && guide.title && guide.faq) return { title: guide.title, intro: guide.intro, sections: [], faq: guide.faq };
  return { title: tool.name, intro: [tool.description], sections: [], faq: [] };
}

export function getRelatedBlogPosts(tool: Tool, blogPosts: BlogPost[], limit = 3): BlogPost[] {
  const terms = [tool.slug, tool.name, tool.shortName, ...(tool.keywords || []), ...(tool.tags || [])]
    .join(' ')
    .toLocaleLowerCase('tr-TR')
    .split(/[^a-zA-ZığüşöçİĞÜŞÖÇ0-9]+/)
    .filter((term) => term.length > 2 && !['hesaplama', 'hesaplayici', 'hesaplayıcı', 'hesap', 'online', 'araci', 'aracı', 'teknik', 'mühendislik', 'ücretsiz', 'nasil', 'nasıl', 'nedir'].includes(term));

  const scored = blogPosts.map((post) => {
    const haystack = [post.slug, post.title, post.description, post.category, ...(post.keywords || [])]
      .join(' ')
      .toLocaleLowerCase('tr-TR');
    let score = 0;
    for (const term of Array.from(new Set(terms))) {
      if (haystack.split(/[^a-zA-ZığüşöçİĞÜŞÖÇ0-9]+/).includes(term)) score += 1;
    }
    if (post.relatedTools?.some((rt) => rt.href.includes(tool.slug))) score += 5;
    return { post, score };
  });

  return scored
    .filter((item) => item.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.post);
}

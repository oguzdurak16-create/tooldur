import type { Tool } from '@/data/tools';
import type { Locale } from '@/lib/siteLanguage';
import { getLocalizedTools, getToolHref } from '@/lib/toolLocalization';

export type DiscoveryTool = Tool & { href: string };

const segman: DiscoveryTool = {
  id: 'segman-kanal-olculeri', slug: 'segman-kanal-olculeri',
  name: 'Segman Kanal Ölçüleri (DIN 471 / DIN 472)', shortName: 'Segman kanalı',
  description: 'Dış mil ve iç delik segmanları için kanal çapı, genişliği ve ölçü tablosu.',
  category: 'makine', icon: 'Circle',
  keywords: ['segman', 'segman kanalı', 'dış segman', 'iç segman', 'DIN471', 'DIN472', 'DIN 471', 'DIN 472', 'circlip', 'seger', 'snap ring'],
  href: '/teknik-tablolar/segman-kanal-olculeri',
};

const cad: DiscoveryTool = {
  id: 'cad-viewer', slug: 'cad-viewer',
  name: 'DWG ve STEP Görüntüleyici', shortName: 'DWG / STEP aç',
  description: 'DWG, STEP ve STP çizimlerini tarayıcıda aç ve iki nokta arasını ölç.',
  category: 'makine', icon: 'Box',
  keywords: ['dwg', 'step', 'stp', 'cad viewer', 'dwg aç', 'step aç', 'dwg ölç', 'cad görüntüleyici', 'autocad', 'teknik resim görüntüleme'],
  href: '/cad-viewer',
};

/** Index existing standalone pages without creating duplicate calculator routes. */
export function getDiscoveryTools(locale: Locale = 'tr'): DiscoveryTool[] {
  const result = getLocalizedTools(locale).map(tool => ({ ...tool, href: getToolHref(tool.slug, locale) }));
  if (locale === 'tr') result.push(segman, cad);
  if (locale === 'en') result.push({
    ...cad, href: '/en/cad-viewer', name: 'DWG and STEP Viewer', shortName: 'Open DWG / STEP',
    description: 'Open and measure DWG, STEP and STP files directly in your browser.',
  });
  return result;
}

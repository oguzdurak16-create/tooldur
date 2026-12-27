import { getToolBySlug } from '@/data/tools';

export type SiteVisual = {
  src: string;
  og: string;
  alt: string;
  caption: string;
};

const topic = (name: string, alt: string, caption: string): SiteVisual => ({
  src: `/visuals/topics/${name}.webp`,
  og: `/visuals/topics/${name}-og.webp`,
  alt,
  caption,
});

export const siteVisuals = {
  home: topic('dashboard-workbench', 'Mühendislik hesaplama paneli, grafikler ve teknik araçlar', 'Mühendislik hesapları ve dijital çalışma alanı'),
  manufacturing: topic('tool-sheet-metal', 'Sac büküm kalıbı, büküm çizgisi ve ölçülendirme şeması', 'Sac metal, büküm ve imalat hesapları'),
  cad: topic('tool-software', 'Kod ve CAD iş akışını temsil eden temiz teknik arayüz', 'TooldurCAD ve dijital mühendislik araçları'),
  guides: topic('tool-general', 'Hesap makinesi, geometri ve teknik ölçülendirme araçları', 'Teknik bilgi, formüller ve uygulama rehberleri'),
  project: topic('project-management', 'Kanban kolonları, görev kartları ve tamamlanma işareti', 'Proje, görev, termin ve ekip yönetimi'),
  dashboard: topic('dashboard-workbench', 'Mühendislik paneli, hesaplama grafiği ve modül kartları', 'Mühendislik paneli ve kişisel çalışma alanı'),
} satisfies Record<string, SiteVisual>;

const categoryVisuals: Record<string, SiteVisual> = {
  makine: topic('category-makine', 'Dişli, rulman ve cıvata teknik illüstrasyonu', 'Makine, mekanik ve imalat hesapları'),
  cevirici: topic('category-cevirici', 'Karşılıklı dönüşüm okları ve ölçüm hesap makinesi', 'Hızlı ve doğru birim dönüşümleri'),
  elektrik: topic('category-elektrik', 'Elektrik devresi, kablo kesiti ve ölçülendirme', 'Elektrik ve elektronik hesapları'),
  insaat: topic('category-insaat', 'Yapı, betonarme kesit ve teknik ölçüler', 'İnşaat, yapı ve metraj hesapları'),
  endustri: topic('category-endustri', 'Fabrika, dişli ve üretim verimliliği göstergesi', 'Endüstri ve üretim verimliliği'),
  kimya: topic('category-kimya', 'Farklı çözeltiler içeren laboratuvar balonları', 'Kimya, çözelti ve proses hesapları'),
  cevre: topic('category-cevre', 'Güneş paneli, güneş ve sürdürülebilirlik yaprağı', 'Çevre, enerji ve sürdürülebilirlik'),
  yazilim: topic('category-yazilim', 'Kod penceresi ve bağlı veri düğümleri', 'Yazılım, veri ve sistem hesapları'),
  genel: topic('category-genel', 'Hesap makinesi ve analog ölçüm göstergesi', 'Genel amaçlı hesaplama araçları'),
};

const blogVisuals = {
  sheetMetal: topic('tool-sheet-metal', 'V kalıpta bükülen sac ve büküm ölçü çizgileri', 'Sac büküm, açınım ve kesim hesabı'),
  fastener: topic('tool-fastener-torque', 'Cıvata üzerinde tork yönü ve tork göstergesi', 'Cıvata ve sıkma torku hesabı'),
  bearing: topic('tool-bearing', 'Bilyalı rulman ve rulman ömrü ölçülendirmesi', 'Rulman ömrü hesabı'),
  gear: topic('tool-gear', 'Birbiriyle çalışan iki dişli çark ve modül ölçüsü', 'Dişli çark ve aktarım hesabı'),
  beltPulley: topic('tool-belt-pulley', 'Kayışla bağlanan iki kasnak ve oran ölçüsü', 'Kayış ve kasnak hesabı'),
  shaft: topic('tool-shaft', 'Kademeli makine mili ve çap ölçülendirmesi', 'Mil mukavemeti ve çap hesabı'),
  spring: topic('tool-spring', 'Helisel yay ve kuvvet yönü şeması', 'Yay sabiti ve kuvvet hesabı'),
  tolerance: topic('tool-tolerance', 'Mil ve delik geçmesi için tolerans kesiti', 'ISO geçme ve tolerans hesabı'),
  fluid: topic('tool-fluid-pressure', 'Boru hattı ve basınç göstergesi', 'Basınç ve akışkan hesabı'),
  pump: topic('tool-pump', 'Santrifüj pompa çarkı ve akış yönleri', 'Pompa gücü ve debi hesabı'),
  thermal: topic('tool-thermal', 'Sıcak ve soğuk yüzeyler arasında ısı akışı', 'Isı iletimi ve genleşme hesabı'),
  electricalCable: topic('tool-electrical-cable', 'Üç damarlı kablo kesiti ve iletken alanı', 'Kablo kesiti ve akım hesabı'),
  electricalCircuit: topic('tool-electrical-circuit', 'Direnç ağı ve elektrik devresi şeması', 'Gerilim, direnç ve güç hesabı'),
  concrete: topic('tool-concrete', 'Betonarme kiriş kesiti ve donatı çubukları', 'Beton miktarı ve kesit hesabı'),
  profile: topic('tool-profile-weight', 'Çelik I profil kesiti ve ölçülendirme', 'Profil ve levha ağırlığı hesabı'),
  chemistry: topic('tool-chemistry', 'Kimyasal çözelti balonu ve molekül ağı', 'Molarite ve seyreltme hesabı'),
  energy: topic('tool-energy', 'Güneş paneli ve güneş enerjisi ölçümü', 'Güneş enerjisi ve karbon hesabı'),
  software: topic('tool-software', 'Kod penceresi ve bağlı sistem düğümleri', 'Yazılım, API ve sistem hesabı'),
  units: topic('tool-units', 'Ölçü birimleri arasında dönüşüm okları', 'Birim ve ölçü dönüşümü'),
  production: topic('tool-production', 'Fabrika ve verimlilik göstergesi', 'OEE, takt ve kapasite hesabı'),
  finance: topic('tool-finance', 'Finans grafiği ve para göstergeleri', 'Finansal hesaplama aracı'),
  health: topic('tool-health', 'Vücut ölçümü ve boy skalası', 'Vücut kitle indeksi hesabı'),
  general: topic('tool-general', 'Hesap makinesi ve temel geometri şekli', 'Genel hesaplama aracı'),
};

export function getCategoryVisual(categoryId?: string): SiteVisual {
  return categoryVisuals[categoryId || ''] || categoryVisuals.genel;
}

export function getToolVisual(categoryId?: string, slug = ''): SiteVisual {
  const tool = slug ? getToolBySlug(slug) : undefined;
  if (tool) {
    const path = `/api/tool-visual/${encodeURIComponent(tool.slug)}.svg?v=2`;
    return {
      src: path,
      og: path,
      alt: 'teknik illüstrasyon',
      caption: `${tool.shortName} hesaplama çalışma alanı`,
    };
  }
  return getCategoryVisual(categoryId);
}

export function getBlogVisual(post: { slug: string; title: string; category: string; keywords?: string[] }): SiteVisual {
  if (post.slug === 'pap-burc-olculeri-ptfe-pom-farki') {
    return {
      ...getToolVisual('makine', 'burc-mil-boslugu-hesaplama'),
      og: '/visuals/topics/blog-pap-burc-og.webp',
      alt: 'Preslenmiş burcun kesitinde gövde, burç, mil ve radyal boşluk',
      caption: 'Montaj sonrası burç–mil boşluğu',
    };
  }
  if (post.slug === 'agir-yuk-burcu-5-ton-salinimli-mafsal') {
    return {
      ...getToolVisual('makine', 'burc-yuzey-basinci-pv-hesaplama'),
      og: '/visuals/topics/blog-agir-yuk-burcu-og.webp',
      alt: 'Kaymalı burç kesitinde radyal kuvvet ve milin salınım yönü',
      caption: 'Salınımlı mafsalda radyal yük ve yüzey basıncı',
    };
  }
  const text = [post.title, post.category, ...(post.keywords || [])].join(' ').toLocaleLowerCase('tr-TR');
  if (/(sac|büküm|bukum|açınım|acinim|kesim|levha)/.test(text)) return blogVisuals.sheetMetal;
  if (/(kılavuz|kilavuz|metrik diş|metrik dis|hatve|ön delik|on delik)/.test(text)) return getToolVisual('makine', 'kilavuz-matkap-hesaplama');
  if (/kama/.test(text)) return getToolVisual('makine', 'kama-kanali-hesaplama');
  if (/(cıvata|civata|tork|vida)/.test(text)) return blogVisuals.fastener;
  if (/(rulman)/.test(text)) return blogVisuals.bearing;
  if (/(dişli|disli)/.test(text)) return blogVisuals.gear;
  if (/(kayış|kayis|kasnak)/.test(text)) return blogVisuals.beltPulley;
  if (/(mil|şaft|saft|konik)/.test(text)) return blogVisuals.shaft;
  if (/(yay)/.test(text)) return blogVisuals.spring;
  if (/(tolerans|geçme|gecme|o-ring|oring|kaynak)/.test(text)) return blogVisuals.tolerance;
  if (/(pompa)/.test(text)) return blogVisuals.pump;
  if (/(basınç|basinc|reynolds|viskozite|akış|akis|boru)/.test(text)) return blogVisuals.fluid;
  if (/(termal|ısıl|isil|genleşme|genlesme)/.test(text)) return blogVisuals.thermal;
  if (/(kablo|voltaj|gerilim)/.test(text)) return blogVisuals.electricalCable;
  if (/(elektrik|ohm|led|güç faktörü|guc faktoru)/.test(text)) return blogVisuals.electricalCircuit;
  if (/(beton|donatı|donati|demir|merdiven|tuğla|tugla)/.test(text)) return blogVisuals.concrete;
  if (/(profil|çelik|celik|ağırlık|agirlik)/.test(text)) return blogVisuals.profile;
  if (/(kimya|molarite|seyreltme|çözelti|cozelti)/.test(text)) return blogVisuals.chemistry;
  if (/(enerji|güneş|gunes|karbon|çevre|cevre)/.test(text)) return blogVisuals.energy;
  if (/(tooldurcad|solidworks|cad|yazılım|yazilim|api|sla)/.test(text)) return blogVisuals.software;
  if (/(oee|takt|üretim|uretim|verimlilik|kapasite)/.test(text)) return blogVisuals.production;
  if (/(birim|çevir|cevir|uzunluk|sıcaklık|sicaklik)/.test(text)) return blogVisuals.units;
  if (/(kredi|kdv|fiyat|pazaryeri|kira|finans)/.test(text)) return blogVisuals.finance;
  if (/(bmi|vücut kitle|vucut kitle)/.test(text)) return blogVisuals.health;
  return categoryVisuals[post.category] || blogVisuals.general;
}

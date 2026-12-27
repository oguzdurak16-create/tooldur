import { bushingBlogPosts } from './bushingGuides';
import { BLOG_TEXTS_UPDATED, blogTexts, type BlogText } from './blogTexts';
import { seoBlogExpansionPosts } from './seoBlogExpansion';

export type BlogSection = {
  heading: string;
  body: string[];
  list?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Metin yayın tarihinden sonra değiştiyse son düzenleme günü. */
  updated?: string;
  readTime: string;
  category: string;
  keywords: string[];
  relatedTools: { label: string; href: string }[];
  intro: string[];
  sections: BlogSection[];
  faq: { question: string; answer: string }[];
};

export type BlogMeta = Omit<BlogPost, keyof BlogText>;

const blogMetas: BlogMeta[] = [
  {
    slug: 'mil-delik-toleransi-h7-h8-h6-js9-nedir',
    title: 'Mil Delik Toleransı Nedir? H7, H8, h6 ve JS9 Geçme Seçimi',
    date: '2026-05-21',
    readTime: '7 dk okuma',
    category: 'Tolerans',
    keywords: ['mil delik toleransı', 'H7 tolerans', 'H8 tolerans', 'h6 tolerans', 'JS9 geçme', 'ISO geçme toleransı'],
    relatedTools: [
      { label: 'Geçme Toleransı Hesapla', href: '/arac/iso-gecme-tolerans-hesaplama' },
      { label: 'Tolerans Rehberi', href: '/arac/iso-gecme-tolerans-hesaplama' },
      { label: 'Teknik Çağrı Oluşturucu', href: '/arac/teknik-resim-cagri-olusturucu' },
    ],
  },
  {
    slug: 'kama-kanali-hesaplama-mil-capina-gore-kama-olcusu',
    title: 'Kama Kanalı Hesaplama: Mil Çapına Göre Kama Ölçüsü Nasıl Seçilir?',
    date: '2026-05-21',
    readTime: '6 dk okuma',
    category: 'Makine Tasarımı',
    keywords: ['kama kanalı hesaplama', 'mil kama ölçüsü', 'DIN 6885 kama', 'kama genişliği', 'kama kanalı toleransı'],
    relatedTools: [
      { label: 'Kama Kanalı Hesapla', href: '/arac/kama-kanali-hesaplama' },
      { label: 'Mil Mukavemet Hesaplama', href: '/arac/mil-mukavemet-hesaplama' },
      { label: 'Teknik Çağrı Oluşturucu', href: '/arac/teknik-resim-cagri-olusturucu' },
    ],
  },
  {
    slug: 'kilavuz-matkap-capi-nasil-hesaplanir-metrik-dis-tablosu',
    title: 'Kılavuz Matkap Çapı Nasıl Hesaplanır? Metrik Diş İçin Pratik Rehber',
    date: '2026-05-21',
    readTime: '6 dk okuma',
    category: 'Delik ve Diş',
    keywords: ['kılavuz matkap çapı', 'metrik diş tablosu', 'M8 matkap çapı', 'M10 kılavuz matkap', 'ön delik çapı'],
    relatedTools: [
      { label: 'Kılavuz / Matkap Hesapla', href: '/arac/kilavuz-matkap-hesaplama' },
      { label: 'Cıvata Torku Hesapla', href: '/arac/civata-sikma-torku-hesaplama' },
      { label: 'Teknik Çağrı Oluşturucu', href: '/arac/teknik-resim-cagri-olusturucu' },
    ],
  },
  {
    slug: 'teknik-resimde-yuzey-puruzlulugu-ra-rz-nedir',
    title: 'Teknik Resimde Yüzey Pürüzlülüğü: Ra, Rz ve İşaretler Ne Anlama Gelir?',
    date: '2026-05-21',
    readTime: '7 dk okuma',
    category: 'Teknik Resim',
    keywords: ['yüzey pürüzlülüğü', 'Ra nedir', 'Rz nedir', 'teknik resim işaretleri', 'yüzey kalitesi'],
    relatedTools: [
      { label: 'Yüzey Pürüzlülüğü Rehberi', href: '/arac/yuzey-puruzlulugu-rehberi' },
      { label: 'Teknik Çağrı Oluşturucu', href: '/arac/teknik-resim-cagri-olusturucu' },
      { label: 'Geçme Toleransı Hesapla', href: '/arac/iso-gecme-tolerans-hesaplama' },
    ],
  },
  {
    slug: 'm8-kilavuz-matkap-capi-kac-mm',
    title: 'M8 Kılavuz Matkap Çapı Kaç mm? Pratik Delik Hazırlama Rehberi',
    date: '2026-05-21',
    readTime: '4 dk okuma',
    category: 'Kılavuz Matkap',
    keywords: ['M8 kılavuz matkap çapı', 'M8 matkap kaç mm', 'M8 diş çekme', 'metrik kılavuz tablosu'],
    relatedTools: [{ label: 'Kılavuz Matkap Hesapla', href: '/arac/kilavuz-matkap-hesaplama?size=M8x1.25#hesaplama' }, { label: 'Teknik Çağrı Oluşturucu', href: '/arac/teknik-resim-cagri-olusturucu' }],
  },
  {
    slug: 'm10-kilavuz-matkap-capi-kac-mm',
    title: 'M10 Kılavuz Matkap Çapı Kaç mm? Metrik Diş Ön Delik Rehberi',
    date: '2026-05-21',
    readTime: '4 dk okuma',
    category: 'Kılavuz Matkap',
    keywords: ['M10 kılavuz matkap çapı', 'M10 matkap kaç mm', 'M10 diş çekme', 'M10 ön delik'],
    relatedTools: [{ label: 'Kılavuz Matkap Hesapla', href: '/arac/kilavuz-matkap-hesaplama?size=M10x1.5#hesaplama' }, { label: 'Teknik Çağrı Kütüphanesi', href: '/teknik-cagri-kutuphanesi' }],
  },
  {
    slug: 'h7-tolerans-tablosu-nasil-okunur',
    title: 'H7 Tolerans Tablosu Nasıl Okunur? Delik Toleransı Pratik Rehberi',
    date: '2026-05-21',
    readTime: '5 dk okuma',
    category: 'Tolerans',
    keywords: ['H7 tolerans tablosu', 'H7 delik toleransı', 'H7 nedir', 'delik toleransı'],
    relatedTools: [{ label: 'ISO Geçme Toleransı', href: '/arac/iso-gecme-tolerans-hesaplama' }, { label: 'Tolerans Rehberi', href: '/arac/iso-gecme-tolerans-hesaplama' }],
  },
  {
    slug: 'rulman-yatagi-toleransi-nasil-secilir',
    title: 'Rulman Yatağı Toleransı Nasıl Seçilir?',
    date: '2026-05-21',
    readTime: '6 dk okuma',
    category: 'Rulman',
    keywords: ['rulman yatağı toleransı', 'rulman geçme toleransı', 'rulman mil toleransı', 'rulman gövde toleransı'],
    relatedTools: [{ label: 'ISO Geçme Toleransı', href: '/arac/iso-gecme-tolerans-hesaplama' }, { label: 'Rulman Ömrü Hesapla', href: '/arac/rulman-omru-hesaplama' }],
  },
  {
    slug: 'civata-sikma-torku-nasil-hesaplanir',
    title: 'Cıvata Sıkma Torku Nasıl Hesaplanır?',
    date: '2026-05-21',
    readTime: '5 dk okuma',
    category: 'Bağlantı Elemanları',
    keywords: ['cıvata sıkma torku', 'M8 tork', 'M10 tork', 'cıvata tork hesabı'],
    relatedTools: [{ label: 'Cıvata Tork Hesapla', href: '/arac/civata-sikma-torku-hesaplama' }],
  },
  {
    slug: 'ra-3-2-yuzey-puruzlulugu-ne-demek',
    title: 'Ra 3.2 Yüzey Pürüzlülüğü Ne Demek?',
    date: '2026-05-21',
    readTime: '5 dk okuma',
    category: 'Teknik Resim',
    keywords: ['Ra 3.2 nedir', 'yüzey pürüzlülüğü', 'teknik resimde Ra', 'Ra Rz farkı'],
    relatedTools: [{ label: 'Yüzey Pürüzlülüğü Rehberi', href: '/arac/yuzey-puruzlulugu-rehberi' }, { label: 'Teknik Çağrı Kütüphanesi', href: '/teknik-cagri-kutuphanesi' }],
  },
  {
    slug: 'sac-bukum-k-faktoru-nedir',
    title: 'Sac Büküm K Faktörü Nedir? Açınım Hesabında Neden Önemlidir?',
    date: '2026-05-21',
    readTime: '5 dk okuma',
    category: 'Sac Metal',
    keywords: ['K faktörü', 'sac büküm açınım', 'bend allowance', 'sac açınım hesabı'],
    relatedTools: [{ label: 'Sac Büküm Açınım Hesapla', href: '/arac/sac-bukum-acinim-hesaplama' }],
  },
  {
    slug: 'teknik-resimde-genel-tolerans-nasil-yazilir',
    title: 'Teknik Resimde Genel Tolerans Nasıl Yazılır?',
    date: '2026-05-21',
    readTime: '5 dk okuma',
    category: 'Teknik Resim',
    keywords: ['genel tolerans', 'teknik resim tolerans notu', 'ISO 2768', 'teknik çağrı'],
    relatedTools: [{ label: 'Teknik Çağrı Oluşturucu', href: '/arac/teknik-resim-cagri-olusturucu' }, { label: 'Teknik Çağrı Kütüphanesi', href: '/teknik-cagri-kutuphanesi' }],
  },
  {
    slug: 'segman-kanali-olcusu-nasil-belirlenir',
    title: 'Segman Kanalı Ölçüsü Nasıl Belirlenir?',
    date: '2026-05-21',
    readTime: '5 dk okuma',
    category: 'Makine Tasarımı',
    keywords: ['segman kanalı ölçüsü', 'iç segman kanalı', 'dış segman kanalı', 'segman kanal toleransı'],
    relatedTools: [{ label: 'Teknik Çağrı Oluşturucu', href: '/arac/teknik-resim-cagri-olusturucu' }, { label: 'Kama Kanalı Hesapla', href: '/arac/kama-kanali-hesaplama' }],
  },
  {
    slug: 'kaynak-sembolu-ve-kaynak-notu-nasil-yazilir',
    title: 'Kaynak Sembolü ve Kaynak Notu Nasıl Yazılır?',
    date: '2026-05-21',
    readTime: '5 dk okuma',
    category: 'Teknik Resim',
    keywords: ['kaynak sembolü', 'kaynak notu', 'teknik resimde kaynak', 'kaynaklı imalat notu'],
    relatedTools: [{ label: 'Kaynak Dikişi Hesapla', href: '/arac/kaynak-dikisi-hesaplama' }, { label: 'Teknik Çağrı Kütüphanesi', href: '/teknik-cagri-kutuphanesi' }],
  },


  {
    slug: 'm6-kilavuz-matkap-capi-kac-mm',
    title: 'M6 Kılavuz Matkap Çapı Kaç mm? M6 × 1 ve İnce Diş Tablosu',
    date: '2026-09-29',
    readTime: '4 dk okuma',
    category: 'Kılavuz Matkap',
    keywords: ['M6 matkap çapı', 'M6 kılavuz matkap çapı', 'M6 diş adımı', 'M6 hatve', 'M6 ön delik'],
    relatedTools: [
      { label: 'Metrik Diş ve Kılavuz Matkap Tablosu', href: '/arac/kilavuz-matkap-hesaplama?size=M6x1#hesaplama' },
      { label: 'Cıvata Sıkma Torku', href: '/arac/civata-sikma-torku-hesaplama' },
    ],
  },
  {
    slug: 'm12-kilavuz-matkap-capi-kac-mm',
    title: 'M12 Kılavuz Matkap Çapı Kaç mm? M12 Hatve ve Ön Delik',
    date: '2026-09-29',
    readTime: '4 dk okuma',
    category: 'Kılavuz Matkap',
    keywords: ['M12 matkap çapı', 'M12 kılavuz matkap çapı', 'M12 diş adımı', 'M12 hatve', 'M12 ön delik'],
    relatedTools: [
      { label: 'Metrik Diş ve Kılavuz Matkap Tablosu', href: '/arac/kilavuz-matkap-hesaplama?size=M12x1.75#hesaplama' },
      { label: 'Teknik Resim Çağrısı', href: '/arac/teknik-resim-cagri-olusturucu' },
    ],
  },
  {
    slug: 'm16-kilavuz-matkap-capi-kac-mm',
    title: 'M16 Kılavuz Matkap Çapı Kaç mm? M16 × 2 ve M16 × 1,5',
    date: '2026-09-29',
    readTime: '4 dk okuma',
    category: 'Kılavuz Matkap',
    keywords: ['M16 kılavuz matkap çapı', 'M16 matkap çapı', 'M16 diş adımı', 'M16 hatve', 'M16 ön delik'],
    relatedTools: [
      { label: 'Metrik Diş ve Kılavuz Matkap Tablosu', href: '/arac/kilavuz-matkap-hesaplama?size=M16x2#hesaplama' },
      { label: 'Cıvata Sıkma Torku', href: '/arac/civata-sikma-torku-hesaplama' },
    ],
  },
  {
    slug: 'm20-kilavuz-matkap-capi-kac-mm',
    title: 'M20 Kılavuz Matkap Çapı Kaç mm? Kaba ve İnce Diş Değerleri',
    date: '2026-09-29',
    readTime: '4 dk okuma',
    category: 'Kılavuz Matkap',
    keywords: ['M20 matkap çapı', 'M20 kılavuz matkap çapı', 'M20 diş adımı', 'M20 hatve', 'M20 ön delik'],
    relatedTools: [
      { label: 'Metrik Diş ve Kılavuz Matkap Tablosu', href: '/arac/kilavuz-matkap-hesaplama?size=M20x2.5#hesaplama' },
      { label: 'Cıvata Sıkma Torku', href: '/arac/civata-sikma-torku-hesaplama' },
    ],
  },
  {
    slug: 'm30-hatve-kilavuz-matkap-capi',
    title: 'M30 Hatve Kaç mm? M30 Kılavuz Matkap Çapı ve İnce Diş',
    date: '2026-09-29',
    readTime: '4 dk okuma',
    category: 'Kılavuz Matkap',
    keywords: ['M30 hatve', 'M30 diş adımı', 'M30 matkap çapı', 'M30 kılavuz matkap çapı', 'M30 ince diş'],
    relatedTools: [
      { label: 'Metrik Diş ve Kılavuz Matkap Tablosu', href: '/arac/kilavuz-matkap-hesaplama?size=M30x3.5#hesaplama' },
      { label: 'Teknik Resim Çağrısı', href: '/arac/teknik-resim-cagri-olusturucu' },
    ],
  },

  ...seoBlogExpansionPosts,
];

export const blogPosts: BlogPost[] = [
  ...blogMetas.map((meta) => ({ ...meta, updated: BLOG_TEXTS_UPDATED, ...blogTexts[meta.slug] })),
  ...bushingBlogPosts,
];

export const getBlogPost = (slug: string) => blogPosts.find((post) => post.slug === slug);

import type { Metadata } from 'next';
import DownloadSetupClient from './DownloadSetupClient';

export const metadata: Metadata = {
  title: 'TooldurCAD Kurulum Dosyaları',
  description:
    'TooldurCAD v1.0.37 SOLIDWORKS eklentisinin çevrimdışı Windows kurulumunu indirin ve üç adımda etkinleştirin.',
  alternates: {
    canonical: 'https://www.tooldur.com/kurulum-indir',
  },
  openGraph: {
    title: 'TooldurCAD Kurulum Dosyaları | Tooldur',
    description:
      'TooldurCAD SOLIDWORKS eklentisi için çevrimdışı setup dosyası, kurulum adımları ve ekran görüntüleri.',
    url: 'https://www.tooldur.com/kurulum-indir',
    type: 'website',
    images: [{ url: '/visuals/topics/tool-software-og.webp', width: 1200, height: 630, alt: 'TooldurCAD mühendislik çalışma alanı' }],
  },
};

export default function DownloadSetupPage() {
  return <DownloadSetupClient />;
}

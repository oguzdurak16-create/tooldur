import type { Metadata } from 'next';
import { TOOLDUR_CAD } from '@/data/tooldurCad';
import DownloadSetupClient from './DownloadSetupClient';
import { languageAlternates } from '@/lib/siteLanguage';

export const metadata: Metadata = {
  title: 'TooldurCAD Kurulum Dosyaları',
  description:
    `TooldurCAD v${TOOLDUR_CAD.version} SOLIDWORKS eklentisini indirin: segman, O-ring ve kama kanalını, imbus yuvasını ve havşayı seçtiğiniz yüzden modele açın.`,
  alternates: { canonical: 'https://www.tooldur.com/kurulum-indir', languages: languageAlternates('tooldurcad') },
  openGraph: {
    title: 'TooldurCAD Kurulum Dosyaları | Tooldur',
    description:
      'Segman, O-ring ve kama kanalını doğrudan SOLIDWORKS modeline açan eklenti: kurulum dosyası, kullanım adımları ve ekran görüntüleri.',
    url: 'https://www.tooldur.com/kurulum-indir',
    type: 'website',
    images: [{ url: '/visuals/topics/tool-software-og.webp', width: 1200, height: 630, alt: 'TooldurCAD mühendislik çalışma alanı' }],
  },
};

export default function DownloadSetupPage() {
  return <DownloadSetupClient />;
}

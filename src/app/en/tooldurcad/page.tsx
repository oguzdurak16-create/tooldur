import { languageAlternates } from '@/lib/siteLanguage';
import Link from 'next/link';
import TooldurCadGallery, { TooldurCadPreview } from '@/components/TooldurCadGallery';
import TooldurCadGuide from '@/components/TooldurCadGuide';
import { TOOLDUR_CAD } from '@/data/tooldurCad';
import type { Metadata } from 'next';
import { Download, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'TooldurCAD Download | English',
  description: `Free SOLIDWORKS add-in v${TOOLDUR_CAD.version}: cut retaining ring, O-ring and keyway grooves, counterbores and countersinks from a selected face.`,
  alternates: { canonical: 'https://www.tooldur.com/en/tooldurcad', languages: languageAlternates('tooldurcad') },
  openGraph: {
    title: 'TooldurCAD Download | English',
    description: `Free SOLIDWORKS add-in v${TOOLDUR_CAD.version}: cut retaining ring, O-ring and keyway grooves, counterbores and countersinks from a selected face.`,
    url: 'https://www.tooldur.com/en/tooldurcad',
    type: 'website',
    locale: 'en_US',
    siteName: 'Tooldur',
    images: [{ url: '/visuals/topics/tool-software-og.webp', width: 1200, height: 630, alt: 'TooldurCAD engineering workspace' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TooldurCAD Download | English',
    description: 'Offline Windows installer for the TooldurCAD SOLIDWORKS add-in.',
    images: ['/visuals/topics/tool-software-og.webp'],
  },
};

export default function EnglishTooldurCadPage() {
  return (
    <main style={{ maxWidth: 1120, margin: '0 auto', padding: '76px 20px' }}>
      <p style={{ color: 'var(--amber)', fontWeight: 900, letterSpacing: '.12em', textTransform: 'uppercase', fontSize: 12 }}>TooldurCAD</p>
      <h1 style={{ color: 'var(--ink)', fontSize: 'clamp(34px,5vw,58px)', letterSpacing: '-.05em', margin: '0 0 14px' }}>CAD helper for machine design workflows</h1>
      <p style={{ color: 'var(--ink-3)', lineHeight: 1.75, maxWidth: 780, fontSize: 17 }}>TooldurCAD is a free add-in for the SOLIDWORKS task pane. It reads the diameter of the shaft or hole you select and cuts retaining ring, O-ring and keyway grooves, counterbores and countersinks with table dimensions. The panel also holds 38 calculations.</p>
      <div style={{ maxWidth: 680, marginTop: 26 }}><TooldurCadPreview locale="en" /></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14, marginTop: 30 }}>
        <Link href="/kurulum-indir" style={{ textDecoration: 'none', border: '1px solid rgba(255,177,27,.24)', background: 'rgba(255,177,27,.08)', borderRadius: 22, padding: 22, display: 'grid', gap: 10, color: 'var(--ink)' }}>
          <Download color="var(--amber)" />
          <strong>TooldurCAD SolidWorks Setup</strong>
          <span style={{ color: 'var(--ink-4)' }}>{TOOLDUR_CAD.fileName} · {TOOLDUR_CAD.sizeEn}</span>
        </Link>
      </div>
      <TooldurCadGuide locale="en" />
      <TooldurCadGallery locale="en" />
      <div style={{ marginTop: 24, border: '1px solid var(--border)', borderRadius: 20, padding: 18, color: 'var(--ink-4)', lineHeight: 1.65, display: 'flex', gap: 12 }}>
        <ShieldCheck color="var(--amber)" /> TooldurCAD is an independent engineering helper. It is not an official, certified or endorsed product of Dassault Systèmes or SOLIDWORKS.
      </div>
      <Link href="/kurulum-indir" style={{ display: 'inline-block', marginTop: 18, color: 'var(--amber)' }}>Open full Turkish download page</Link>
    </main>
  );
}

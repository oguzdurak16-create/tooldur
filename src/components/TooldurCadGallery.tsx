'use client';

import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Box, Calculator, Compass, DraftingCompass, Layers3, LibraryBig, ShieldCheck } from 'lucide-react';
import { useId, useState } from 'react';
import css from './TooldurCadGallery.module.css';

const dir = '/tooldurcad/screens/';
const screens = [
  { id: 'drawing', size: [476, 1234], icon: DraftingCompass, tr: ['Teknik resim', 'Görünüş, pafta ve ölçülendirme seçeneklerini bir araya getir. Oluşturulan taslak, imalat öncesi tasarımcı kontrolü gerektirir.'], en: ['Technical drawing', 'Choose views, a sheet and dimensioning options. The designer must review the draft before manufacturing.'] },
  { id: 'assembly', size: [469, 807], icon: Layers3, tr: ['Montaj karşılaştırma', 'Açık montajın ürün ağacındaki parça kodlarını emsal Excel listesiyle karşılaştır.'], en: ['Assembly comparison', 'Compare part codes in the open assembly tree with a reference Excel list.'] },
  { id: 'decision', size: [476, 1231], icon: Compass, tr: ['Karar rehberi', 'Ne yapmak istediğini yaz; uygun SOLIDWORKS aracını, menü yolunu ve uygulama sınırlarını gör.'], en: ['Decision guide', 'Describe the task to see a suggested SOLIDWORKS tool, its menu location and practical limits.'] },
  { id: 'quick-tools', size: [478, 1226], icon: Calculator, tr: ['Hızlı araçlar', 'Kama, iç ve dış segman, kılavuz matkap ve geçme toleransı araçlarına görev bölmesinden ulaş.'], en: ['Quick tools', 'Open keyway, retaining ring, tap drill and fit-tolerance tools from the task pane.'] },
  { id: 'keyway', size: [470, 1232], icon: Box, tr: ['Örnek kama hesabı', 'Ekrandaki Ø25 mm mil örneğinde önerilen kama 8 × 7 mm. İşleme ve kontrol bilgileri aynı kartta.'], en: ['Example keyway calculation', 'For the 25 mm shaft shown, the suggested key is 8 × 7 mm. The same card includes machining and check dimensions.'] },
  { id: 'library', size: [474, 1224], icon: LibraryBig, tr: ['SOLIDWORKS kütüphanesi', 'Araç ve iş akışı kartlarını konuya göre süz; aradığın komuta ilişkili örneklerden ulaş.'], en: ['SOLIDWORKS library', 'Filter tool and workflow cards by topic and find commands through practical examples.'] },
  { id: 'offline', size: [455, 532], icon: ShieldCheck, tr: ['Çevrimdışı çalışma', 'Hesap ve karar rehberi yerelde çalışır. Bu ekran eklentinin çalışma biçimini ve sürümünü gösterir.'], en: ['Offline operation', 'Calculations and guidance run locally. This screen shows how the add-in works and its version.'] },
] as const;

export function TooldurCadPreview({ locale = 'tr' }: { locale?: 'tr' | 'en' }) {
  const tr = locale === 'tr';
  return (
    <a href="#ekranlar" className={css.preview} aria-label={tr ? 'Gerçek TooldurCAD ekranlarını incele' : 'Explore real TooldurCAD screenshots'}>
      <div className={css.previewMeta}><span><i /> SOLIDWORKS {tr ? 'görev bölmesi' : 'task pane'}</span><ArrowDownRight aria-hidden size={17} /></div>
      <div className={css.heroStack}>
        <Image unoptimized preload src={dir + 'drawing.webp'} width={476} height={1234} alt={tr ? 'TooldurCAD akıllı teknik resim görev bölmesi' : 'TooldurCAD smart drawing task pane'} className={css.primary} />
        <Image unoptimized src={dir + 'keyway.webp'} width={470} height={1232} alt={tr ? 'TooldurCAD kama hesap sonucu' : 'TooldurCAD keyway results'} className={css.secondary} />
      </div>
      <div className={css.previewFooter}><span>{tr ? 'Gerçek uygulama ekranları' : 'Real product screenshots'}</span><strong>v1.0.37</strong></div>
    </a>
  );
}

export default function TooldurCadGallery({ locale = 'tr' }: { locale?: 'tr' | 'en' }) {
  const tr = locale === 'tr';
  const [index, select] = useState(0);
  const titleId = useId();
  const active = screens[index];
  const [name, desc] = active[locale];
  const src = dir + active.id + '.webp';
  return (
    <section id="ekranlar" className={css.section} aria-labelledby={titleId}>
      <div className={css.eyebrow}>{tr ? 'GERÇEK ÜRÜN EKRANLARI' : 'REAL PRODUCT SCREENSHOTS'}</div>
      <h2 id={titleId}>{tr ? 'TooldurCAD’i iş başında görün' : 'See TooldurCAD in action'}</h2>
      <p className={css.lead}>{tr ? 'Bir ekran seçip SOLIDWORKS görev bölmesindeki gerçek arayüzü inceleyin. Görseli tam boy da açabilirsiniz.' : 'Choose a screen to explore the real SOLIDWORKS task pane. Open any screenshot at full size.'}</p>
      <div className={css.gallery}>
        <div className={css.controls} role="group" aria-label={tr ? 'TooldurCAD ekran seçimi' : 'Choose a TooldurCAD screen'}>
          {screens.map((screen, i) => {
            const Icon = screen.icon;
            return (
              <button type="button" key={screen.id} aria-pressed={index === i} onClick={() => select(i)} className={css.option}>
                <Icon size={18} aria-hidden /><span>{screen[locale][0]}</span><span className={css.optionNumber}>{String(i + 1).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>
        <figure className={css.figure} aria-live="polite">
          <div className={css.art}>
            <a href={src} target="_blank" rel="noreferrer" className={css.imageLink} aria-label={tr ? name + ' ekranını tam boy aç (yeni sekme)' : 'Open ' + name + ' full size (new tab)'}>
              <Image key={active.id} unoptimized src={src} alt={'TooldurCAD v1.0.37: ' + name} width={active.size[0]} height={active.size[1]} className={css.screenshot} />
            </a>
          </div>
          <figcaption className={css.caption}>
            <div><h3>{name}</h3><p>{desc}</p></div>
            <a href={src} target="_blank" rel="noreferrer" className={css.open}>{tr ? 'Tam boy aç' : 'Full size'} <ArrowUpRight size={16} aria-hidden /></a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

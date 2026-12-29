'use client';

import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Box, Calculator, CircleDot, Compass, DraftingCompass, Layers3, Ruler, Search, Weight } from 'lucide-react';
import { useId, useState } from 'react';
import { TOOLDUR_CAD } from '@/data/tooldurCad';
import css from './TooldurCadGallery.module.css';

const dir = '/tooldurcad/v2/';
const screens = [
  { id: 'bolt-seat', size: [510, 1185], icon: Box, tr: ['Cıvata deliğine baş yuvası', 'Dört Ø9 mm delik birlikte seçildi. Panel M8’i çaptan tanır ve imbus baş yuvasını dördüne birden açar.'], en: ['Bolt head seats', 'Four 9 mm holes selected together. The panel recognises M8 from the diameter and cuts all four counterbores at once.'] },
  { id: 'oring', size: [510, 1089], icon: CircleDot, tr: ['O-ring kanalı', 'Kesiti seçince kanal çapı ve genişliği değişir. Uçtan mesafeyi siz belirlersiniz.'], en: ['O-ring groove', 'Groove diameter and width follow the section you pick. You set the distance from the end.'] },
  { id: 'fit', size: [510, 1474], icon: Ruler, tr: ['Geçme toleransı', 'Ø40 H7/k6 örneği: delik ve mil limitleri, en fazla boşluk ve sıkılık. Bir değere tıklayınca kopyalanır.'], en: ['Fit tolerance', 'Ø40 H7/k6 example: hole and shaft limits, maximum clearance and interference. Click a value to copy it.'] },
  { id: 'search', size: [510, 489], icon: Search, tr: ['Hızlı arama', '“tork m8” yazıp Enter’a basın; uygun hesap değerle birlikte açılır.'], en: ['Quick search', 'Type a tool and a size, such as “tork m8”, and press Enter to open the calculation with the value filled in.'] },
  { id: 'tools', size: [510, 1995], icon: Calculator, tr: ['38 hesap', 'Mil, cıvata, sac, güç aktarma ve malzeme hesapları konuya göre gruplu durur.'], en: ['38 calculations', 'Shaft, bolt, sheet metal, power transmission and material calculations, grouped by topic.'] },
  { id: 'weight', size: [510, 1354], icon: Weight, tr: ['Kutulu hesap formları', 'Her değerin kendi kutusu var. Sonuç siz yazarken çıkar.'], en: ['Labelled forms', 'Every value has its own field and the result appears as you type.'] },
  { id: 'drawing', size: [510, 916], icon: DraftingCompass, tr: ['Teknik resim taslağı', 'Görünüşleri ve ölçüleri yerleştirir, kör delik varsa kesit ekler. İmalattan önce tasarımcı kontrolü gerekir.'], en: ['Drawing draft', 'Places views and dimensions, and adds a section for blind bores. A designer must review it before manufacturing.'] },
  { id: 'assembly', size: [510, 453], icon: Layers3, tr: ['Montaj karşılaştırma', 'Açık montajın parça kodlarını ve adetlerini Excel listenizle karşılaştırır.'], en: ['Assembly comparison', 'Compares part codes and quantities in the open assembly with your Excel list.'] },
  { id: 'guide', size: [510, 1500], icon: Compass, tr: ['Karar rehberi', 'Ne yapmak istediğinizi yazın; uygun SOLIDWORKS aracını, menü yolunu ve adımları görün.'], en: ['Decision guide', 'Describe the task to see the suggested SOLIDWORKS tool, its menu path and the steps.'] },
] as const;

export function TooldurCadPreview({ locale = 'tr' }: { locale?: 'tr' | 'en' }) {
  const tr = locale === 'tr';
  return (
    <a href="#ekranlar" className={css.preview} aria-label={tr ? 'CAD Destek panel ekranlarını incele' : 'Explore CAD Destek panel screens'}>
      <div className={css.previewMeta}><span><i /> SOLIDWORKS {tr ? 'görev bölmesi' : 'task pane'}</span><ArrowDownRight aria-hidden size={17} /></div>
      <div className={css.heroStack}>
        <Image unoptimized preload src={dir + 'bolt-seat.webp'} width={510} height={1185} alt={tr ? 'CAD Destek panelinde M8 imbus baş yuvası' : 'M8 counterbore in the CAD Destek panel'} className={css.primary} />
        <Image unoptimized src={dir + 'fit.webp'} width={510} height={1475} alt={tr ? 'CAD Destek geçme toleransı sonucu' : 'CAD Destek fit tolerance results'} className={css.secondary} />
      </div>
      <div className={css.previewFooter}><span>{tr ? 'Yeni panel' : 'New panel'}</span><strong>v{TOOLDUR_CAD.version}</strong></div>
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
      <div className={css.eyebrow}>{tr ? 'PANEL EKRANLARI' : 'PANEL SCREENS'}</div>
      <h2 id={titleId}>{tr ? 'Panelde neler var?' : 'What is in the panel'}</h2>
      <p className={css.lead}>{tr ? 'SOLIDWORKS görev bölmesinde açılan v' + TOOLDUR_CAD.version + ' paneli, örnek ölçülerle. Bir ekran seçin ya da görseli tam boy açın.' : 'The v' + TOOLDUR_CAD.version + ' panel that opens in the SOLIDWORKS task pane, shown with example sizes. Choose a screen or open it at full size.'}</p>
      <div className={css.gallery}>
        <div className={css.controls} role="group" aria-label={tr ? 'CAD Destek ekran seçimi' : 'Choose a CAD Destek screen'}>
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
              <Image key={active.id} unoptimized src={src} alt={'CAD Destek v' + TOOLDUR_CAD.version + ': ' + name} width={active.size[0]} height={active.size[1]} className={css.screenshot} />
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

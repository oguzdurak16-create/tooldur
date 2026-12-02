'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import styles from '../reference.module.css';
import { externalRings, internalRings, keyways, pipes, type ReferenceSlug } from './reference-data';

const formatter = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 3 });
const diameterFormatter = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const inertiaFormatter = new Intl.NumberFormat('tr-TR', { maximumSignificantDigits: 6 });

function number(value: string) {
  const text = value.trim().replace(',', '.');
  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(text)) return NaN;
  const result = Number(text);
  return Number.isFinite(result) ? result : NaN;
}

function Input({ label, value, unit, change }: { label: string; value: string; unit: string; change: (value: string) => void }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <span className={styles.unitField}>
        <input inputMode="decimal" value={value} onChange={(event) => change(event.target.value)} />
        <span>{unit}</span>
      </span>
    </label>
  );
}

function Select({ label, value, change, children }: { label: string; value: string; change: (value: string) => void; children: ReactNode }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <select value={value} onChange={(event) => change(event.target.value)}>{children}</select>
    </label>
  );
}

function Results({ rows }: { rows: [string, string][] }) {
  return (
    <dl className={styles.results} aria-live="polite" aria-atomic="true">
      {rows.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: ReadonlyArray<ReadonlyArray<string | number>> }) {
  return (
    <div className={styles.tableWrap}>
      <table>
        <thead><tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              <th scope="row">{row[0]}</th>
              {row.slice(1).map((value, index) => <td key={headers[index + 1]}>{typeof value === 'number' ? formatter.format(value) : value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Segman() {
  const [side, setSide] = useState<'external' | 'internal'>('external');
  const [diameter, setDiameter] = useState('25');
  const rows = side === 'external' ? externalRings : internalRings;
  // Only one size differs by type. Keep a valid reference size when switching types.
  const row = rows.find(([size]) => Number(diameter) === size) || rows[0];
  const [size, groove, width, thickness] = row;
  const outside = side === 'external';

  return (
    <>
      <div className={styles.fields}>
        <Select label="Segman nerede?" value={side} change={(value) => {
          const next = value === 'internal' ? 'internal' : 'external';
          const nextRows = next === 'internal' ? internalRings : externalRings;
          if (!nextRows.some(([size]) => String(size) === diameter)) setDiameter('25');
          setSide(next);
        }}>
          <option value="external">Mil üzerinde · DIN 471</option>
          <option value="internal">Delik içinde · DIN 472</option>
        </Select>
        <Select label={outside ? 'Mil dış çapı (d₁)' : 'Delik iç çapı (d₁)'} value={String(size)} change={setDiameter}>
          {rows.map(([d]) => <option key={d} value={d}>Ø{d} mm</option>)}
        </Select>
      </div>
      <Results rows={[
        ['Kanal dibi çapı (d₂)', `Ø${formatter.format(groove)} mm`],
        ['Kanal genişliği (m)', `${formatter.format(width)} mm`],
        ['Radyal kanal derinliği', `${formatter.format(Math.abs(size - groove) / 2)} mm`],
        ['Segman kalınlığı (s)', `${formatter.format(thickness)} mm`],
      ]} />
      <p className={styles.note}>Standart seri için seçili nominal ölçüler. İşlemeden önce katalogdan kanal toleransını, omuz mesafesini ve eksenel yükü doğrulayın.</p>
      <details className={styles.details}>
        <summary>Seçili segman tipinin tüm ölçüleri</summary>
        <Table headers={['Nominal Ø (mm)', 'Kanal Ø (mm)', 'Genişlik (mm)', 'Kalınlık (mm)']} rows={rows} />
      </details>
    </>
  );
}

function Kama() {
  const [diameter, setDiameter] = useState('30');
  const d = number(diameter);
  const match = keyways.find(([lower, upper]) => d > lower && d <= upper);
  return (
    <>
      <div className={styles.fields}><Input label="Mil çapı (d)" unit="mm" value={diameter} change={setDiameter} /></div>
      {match ? <Results rows={[
        ['Kama genişliği × yüksekliği', `${match[2]} × ${match[3]} mm`],
        ['Mil yuvası derinliği (t₁)', `${formatter.format(match[4])} mm`],
        ['Göbek yuvası derinliği (t₂)', `${formatter.format(match[5])} mm`],
      ]} /> : <p className={styles.error} role="status">6 mm’den büyük, 95 mm’ye kadar bir mil çapı girin.</p>}
      <p className={styles.note}>Aralıkta alt sınır hariç, üst sınır dahildir. Örneğin Ø30 mm, 8 × 7 mm kama satırına girer.</p>
      <details className={styles.details}>
        <summary>DIN 6885-1 ölçü tablosu</summary>
        <Table headers={['Mil çapı (mm)', 'Kama (mm)', 'Mil t₁ (mm)', 'Göbek t₂ (mm)']} rows={keyways.map(([min, max, b, h, t1, t2]) => [`${min} < d ≤ ${max}`, `${b} × ${h}`, t1, t2])} />
      </details>
      <Link className={styles.textLink} href="/arac/kama-kanali-hesaplama">Çizim ve tolerans seçeneklerini aç ↗</Link>
    </>
  );
}

function Boru() {
  const [size, setSize] = useState('50');
  const [dn, nps, outer] = pipes.find(([item]) => String(item) === size) || pipes[0];
  return (
    <>
      <div className={styles.fields}><Select label="DN veya inç ölçüsünü seçin" value={size} change={setSize}>
        {pipes.map(([item, nps]) => <option value={item} key={item}>DN {item} · {nps}″</option>)}
      </Select></div>
      <Results rows={[
        ['Nominal çap', `DN ${dn}`],
        ['İnç karşılığı', `NPS ${nps}″`],
        ['Boru dış çapı', `Ø${diameterFormatter.format(outer)} mm`],
      ]} />
      <p className={styles.note}>ASME B36.10 çelik boru serisi. NPS, ölçü adıdır. İç çap için borunun et kalınlığını da bilin.</p>
      <details className={styles.details}>
        <summary>DN – inç – dış çap tablosu</summary>
        <Table headers={['DN', 'NPS (inç)', 'Dış çap (mm)']} rows={pipes.map(([dn, nps, outer]) => [dn, nps, diameterFormatter.format(outer)])} />
      </details>
    </>
  );
}

function Cylinder() {
  const [bore, setBore] = useState('63');
  const [rod, setRod] = useState('20');
  const [pressure, setPressure] = useState('6');
  const d = number(bore);
  const r = number(rod);
  const p = number(pressure);
  const valid = d > 0 && r > 0 && r < d && p > 0;
  const forward = p * 0.1 * Math.PI * d ** 2 / 4;
  const reverse = p * 0.1 * Math.PI * (d ** 2 - r ** 2) / 4;
  return (
    <>
      <div className={styles.fields}>
        <Input label="Piston çapı (D)" unit="mm" value={bore} change={setBore} />
        <Input label="Mil çapı (d)" unit="mm" value={rod} change={setRod} />
        <Input label="Çalışma basıncı" unit="bar" value={pressure} change={setPressure} />
      </div>
      {valid && Number.isFinite(forward) && Number.isFinite(reverse) ? <Results rows={[
        ['İleri kuvvet', `${formatter.format(Math.round(forward))} N`],
        ['Geri kuvvet', `${formatter.format(Math.round(reverse))} N`],
      ]} /> : <p className={styles.error} role="status">Pozitif değerler girin. Mil çapı piston çapından küçük olmalı.</p>}
      <p className={styles.note}>Teorik kuvvet = basınç × etkin alan. Geri yönde mil alanı çıkarılır. Sürtünme ve karşı basınç gerçek kuvveti düşürebilir.</p>
    </>
  );
}

function Inertia() {
  const [mass, setMass] = useState('100');
  const [diameter, setDiameter] = useState('80');
  const [ratio, setRatio] = useState('3');
  const [pinion, setPinion] = useState('0');
  const m = number(mass);
  const d = number(diameter);
  const i = number(ratio);
  const j = number(pinion);
  const valid = m > 0 && d > 0 && i > 0 && j >= 0;
  const linear = m * (d / 2000) ** 2;
  const shaft = (linear + j) / i ** 2;
  return (
    <>
      <div className={styles.fields}>
        <Input label="Doğrusal hareket eden toplam kütle" unit="kg" value={mass} change={setMass} />
        <Input label="Pinyon hatve çapı" unit="mm" value={diameter} change={setDiameter} />
        <Input label="Oran (motor devri ÷ pinyon devri)" unit=":1" value={ratio} change={setRatio} />
        <Input label="Pinyonun kendi ataleti (bilinmiyorsa 0)" unit="kg·m²" value={pinion} change={setPinion} />
      </div>
      {valid && Number.isFinite(shaft) && Number.isFinite(linear) ? <Results rows={[
        ['Doğrusal yükün pinyondaki ataleti', `${inertiaFormatter.format(linear)} kg·m²`],
        ['Motor miline indirgenmiş atalet', `${inertiaFormatter.format(shaft)} kg·m²`],
      ]} /> : <p className={styles.error} role="status">Kütle, çap ve oran pozitif olmalı. Pinyon ataleti için sıfır veya pozitif değer girin.</p>}
      <p className={styles.note}>Doğrusal yük: J = m × r². Motor mili: J = (m × r² + Jₚᵢₙᵧₒₙ) ÷ i². Yarıçap metre cinsindendir. Motor, redüktör ve kuplajın kendi ataletleri ayrıca değerlendirilir.</p>
    </>
  );
}

const calculators = {
  'segman-kanal-olculeri': Segman,
  'kama-yuvasi-olculeri': Kama,
  'dn-inc-boru-tablosu': Boru,
  'pnomatik-silindir-kuvveti': Cylinder,
  'kremayer-pinyon-ataleti': Inertia,
};

export function ReferenceTool({ slug }: { slug: ReferenceSlug }) {
  const Calculator = calculators[slug];
  return <section className={styles.calculator} aria-label="Ölçü ve sonuç"><Calculator /></section>;
}

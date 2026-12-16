'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import styles from './reference.module.css';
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

// ISO 286 IT13, nominal groove width in mm; the catalogue uses H13 (zero lower deviation).
function grooveWidthTolerance(m: number) {
  return m <= 3 ? 0.14 : m <= 6 ? 0.18 : 0.22;
}

function RingSketch({ outside }: { outside: boolean }) {
  const grooveY = outside ? 112 : 68;
  return (
    <svg viewBox="0 0 340 190" role="img" aria-label={outside ? 'DIN 471 mil kanalı yarım kesiti' : 'DIN 472 delik kanalı yarım kesiti'} style={{width: '100%', maxWidth: 480, display: 'block', margin: '1rem auto', color: 'var(--ink)'}}>
      <path d={outside ? 'M35 90 H130 V112 H166 V90 H235 V150 H35 Z' : 'M35 90 H130 V68 H166 V90 H235 V35 H35 Z'} fill="var(--bg-muted)" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M25 150 H300" stroke="currentColor" strokeDasharray="10 4 2 4" opacity=".65"/>
      <rect x="134" y={outside ? 75 : 72} width="28" height={outside ? 37 : 34} fill="var(--accent-strong)" opacity=".85"/>
      <g stroke="currentColor" fill="none" strokeWidth="1">
        <path d="M130 55 V90 M166 55 V90 M235 55 V90 M130 52 H166 M166 52 H235"/>
        <path d="M130 52 l6 -3 m-6 3 l6 3 M166 52 l-6 -3 m6 3 l-6 3 M166 52 l6 -3 m-6 3 l6 3 M235 52 l-6 -3 m6 3 l-6 3"/>
        <path d={'M235 90 H267 M166 '+grooveY+' H315 M267 90 V150 M315 '+grooveY+' V150'}/>
        <path d="M267 90 l-3 6 m3 -6 l3 6 M267 150 l-3 -6 m3 6 l3 -6"/>
        <path d={'M315 '+grooveY+' l-3 6 m3 -6 l3 6 M315 150 l-3 -6 m3 6 l3 -6'}/>
      </g>
      <g fill="currentColor" fontSize="12" textAnchor="middle">
        <text x="148" y="45">m</text><text x="200" y="45">n min</text>
        <text x="280" y="125" transform="rotate(-90 280 125)">d₁ / 2</text>
        <text x="328" y="125" transform="rotate(-90 328 125)">d₂ / 2</text>
        <text x="170" y="178">Şematik yarım kesit · ölçekli değildir</text>
      </g>
    </svg>
  );
}

function Segman({ maxDiameter = 300 }: { maxDiameter?: number }) {
  const [side, setSide] = useState<'external' | 'internal'>('external');
  const [diameter, setDiameter] = useState('25');
  const outside = side === 'external';
  const rows = (outside ? externalRings : internalRings).filter(([size]) => size <= maxDiameter);
  const row = rows.find(([size]) => number(diameter) === size);
  const standard = outside ? 'DIN 471' : 'DIN 472';
  const fmt = formatter.format;
  const signed = (v: number) => v > 0 ? '+' + fmt(v) : fmt(v);
  const range = (lo: number, hi: number) => fmt(lo) + ' – ' + fmt(hi) + ' mm';
  const mm = (v: number) => fmt(v) + ' mm';

  return (
    <>
      <div className={styles.fields}>
        <Select label="Segman tipi" value={side} change={(value) => setSide(value === 'internal' ? 'internal' : 'external')}>
          <option value="external">Dış (mil) segmanı · DIN 471</option>
          <option value="internal">İç (delik) segmanı · DIN 472</option>
        </Select>
        <Input label={outside ? 'Mil çapı (d₁)' : 'Delik çapı (d₁)'} value={diameter} unit="mm" change={setDiameter}/>
        <Select label="Katalog ölçüsü seç" value={row ? String(row[0]) : ''} change={setDiameter}>
          <option value="">Ölçü seçin</option>
          {rows.map(([d]) => <option key={d} value={d}>Ø{d} mm</option>)}
        </Select>
      </div>
      <RingSketch outside={outside}/>
      {row ? (() => {
        const [size, groove, width, thickness, hi, lo, n, d3, a, b, d5, sHi, sLo, d3Hi, d3Lo, special] = row;
        const wt = grooveWidthTolerance(width);
        const depth = Math.abs(size - groove) / 2;
        const depthMax = outside ? (size - groove - lo) / 2 : (groove + hi - size) / 2;
        const callout = standard + ' – Ø' + fmt(size) + ' × ' + fmt(thickness) + ' | Kanal Ø' + fmt(groove) + ' (' + signed(hi) + '/' + signed(lo) + ') | m ' + fmt(width) + ' H13 | n ≥ ' + mm(n);
        return <>
          <h2>Kanal ve imalat ölçüleri</h2>
          <Results rows={[
            ['Kanal dibi çapı (d₂)', 'Ø' + mm(groove)],
            ['Kanal çapı toleransı', signed(hi) + ' / ' + signed(lo) + ' mm'],
            ['Kanal çapı limitleri', range(groove + lo, groove + hi)],
            ['Kanal genişliği (m)', mm(width) + ' H13'],
            ['Genişlik limitleri', range(width, width + wt)],
            ['Radyal kanal derinliği (t)', mm(depth)],
            ['Derinlik limitleri (nominal d₁)', range(depth, depthMax)],
            ['Uca minimum mesafe (n)', mm(n)],
          ]}/>
          <h2>Segman ölçüleri</h2>
          <Results rows={[
            ['Segman standardı', standard + ' – ' + fmt(size)],
            ['Kalınlık (s)', mm(thickness)],
            ['Kalınlık toleransı', signed(sHi) + ' / ' + signed(sLo) + ' mm'],
            ['Serbest çap (d₃)', 'Ø' + mm(d3)],
            ['Serbest çap toleransı', signed(d3Hi) + ' / ' + signed(d3Lo) + ' mm'],
            ['Kulak yüksekliği (a max)', mm(a)],
            ['Gövde genişliği (b yaklaşık)', mm(b)],
            ['Pense deliği (d₅ min)', 'Ø' + mm(d5)],
          ]}/>
          <p className={styles.note}>Teknik resim çağrısı (seçip kopyalayın): <strong>{callout}</strong></p>
          {special === 1 && <p className={styles.error}>Bu çap üretici kataloğunda yıldızlıdır. DIN kapsamını ve tedarik durumunu üreticiden doğrulayın.</p>}
        </>;
      })() : <p className={styles.error} role="status">Bu nominal çap desteklenen katalog aralığında bulunmuyor. Listeden bir ölçü seçin; en yakın çapa otomatik yuvarlama yapılmaz.</p>}
      <p className={styles.note}>Beneri normal seri katalog verileri. Derinlik sınırları nominal d₁ kabulüyle hesaplanır; gerçek mil/delik toleransı, eksenel yük ve omuz geometrisi ayrıca kontrol edilmelidir.</p>
      <details className={styles.details}>
        <summary>Seçili segman tipinin tüm ölçüleri ({rows.length})</summary>
        <Table headers={['Nominal Ø', 'Kanal Ø', 'm H13', 's', 'd₂ üst sapma', 'd₂ alt sapma', 'n min', 'd₃', 'a max', 'b yaklaşık', 'd₅ min']} rows={rows.map(r => r.slice(0, 11))}/>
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

// The CAD Support workspace intentionally limits the displayed series to Ø100 mm.
export function CadSupportRingTool() {
  return <section className={styles.calculator} aria-label="DIN 471 ve DIN 472 segman ölçüleri"><Segman maxDiameter={100} /></section>;
}

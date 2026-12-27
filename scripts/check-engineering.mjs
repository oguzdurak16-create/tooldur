// Hesap çekirdekleri için bağımsız bilinen örnek ve sınır testleri.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { minorDiameterLimits, tapThreads, threadTable } from '../src/lib/metricThread.ts';
import { cstToSus } from '../src/lib/viscosity.ts';
import { correlationFactor, weldResistance } from '../src/lib/weld.ts';

const near = (actual, expected, tolerance, label) => assert.ok(Math.abs(actual - expected) <= tolerance, `${label}: ${actual} ≠ ${expected}`);

// EN 1993-1-8 4.5.3.3: fu / (√3 × βw × γM2)
const fillet = { kind: 'fillet', thickness: 5, length: 200, gammaM2: 1.25 };
near(weldResistance({ ...fillet, fy: 235, fu: 360 }).strength, 207.8, 0.1, 'S235 köşe kaynağı');
near(weldResistance({ ...fillet, fy: 275, fu: 430 }).strength, 233.7, 0.1, 'S275 köşe kaynağı');
near(weldResistance({ ...fillet, fy: 355, fu: 490 }).strength, 251.5, 0.1, 'S355 köşe kaynağı');
near(weldResistance({ kind: 'butt', thickness: 10, length: 200, fy: 235, fu: 360, gammaM2: 1.25 }).resistanceKN, 470, 0.01, 'S235 alın kaynağı');
assert.deepEqual([235, 275, 355, 460].map(correlationFactor), [0.8, 0.85, 0.9, 1]);
near(weldResistance({ ...fillet, length: 400, fy: 235, fu: 360 }).resistanceKN, 2 * weldResistance({ ...fillet, fy: 235, fu: 360 }).resistanceKN, 1e-9, 'iki kat dikiş boyu');

// ASTM D2161 tablosundaki bilinen noktalar
near(cstToSus(10), 58.8, 0.3, '10 cSt');
near(cstToSus(100), 463.5, 1, '100 cSt');
near(cstToSus(1000) / 1000, 4.632, 0.01, 'yüksek viskozite oranı');
assert.equal(cstToSus(0.5), 0);
assert.equal(cstToSus(Number.NaN), 0);

// Her matkap çapı 6H küçük çap sınırının içinde kalmalı; M12 × 1,75 için 10,5 mm dışarıda.
for (const thread of Object.values(tapThreads).flat()) {
  const { min, max } = minorDiameterLimits(thread.size, thread.pitch);
  assert.ok(thread.drill > min && thread.drill < max, `M${thread.size}×${thread.pitch}: ${thread.drill} sınır dışında (${min}–${max})`);
}
near(minorDiameterLimits(10, 1.5).min, 8.376, 0.001, 'M10 küçük çap');
near(minorDiameterLimits(30, 3.5).max, 26.771, 0.001, 'M30 küçük çap üst sınır');
assert.ok(10.5 > minorDiameterLimits(12, 1.75).max);
assert.throws(() => minorDiameterLimits(10, 1.1), RangeError);
assert.throws(() => minorDiameterLimits(0, 1.5), RangeError);
assert.deepEqual(threadTable(tapThreads['m8-kilavuz-matkap-capi-kac-mm'], 'tr').rows[0], ['M8 × 1,25', '6,8', '6,647 – 6,912']);
assert.deepEqual(threadTable(tapThreads['m8-kilavuz-matkap-capi-kac-mm'], 'en').rows[0], ['M8 × 1.25', '6.8', '6.647 – 6.912']);

// Dizine açık 56 aracın hepsinde iki dilde örnek, kontrol, sınır, hata ve kaynak bulunmalı.
const guideText = ['electrical', 'construction', 'machining', 'mechanics', 'systems', 'converters', 'operations']
  .map((name) => readFileSync(new URL(`../src/data/toolGuides/${name}.ts`, import.meta.url), 'utf8')).join('\n');
const count = (pattern) => (guideText.match(pattern) ?? []).length;
const slugs = guideText.match(/^ {2}'[a-z0-9-]+': \{/gm) ?? [];
assert.equal(slugs.length, 56);
assert.equal(new Set(slugs).size, 56);
assert.equal(count(/^ {4}(tr|en): \{/gm), 112);
for (const field of ['example', 'check', 'limits', 'mistake']) assert.equal(count(new RegExp(`^ {6}${field}: `, 'gm')), 112, field);
assert.equal(count(/^ {4}sources: \[/gm), 56);
console.log('Engineering reference and boundary checks passed.');

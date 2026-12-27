// Çalışan sitede araçların ekrandaki sonuçlarını, burada ayrıca hesaplanan değerlerle karşılaştırır.
// Kullanım: UI_TEST_URL=http://localhost:3000 node scripts/check-tool-results.cjs
// Seçenekler: PLAYWRIGHT_MODULE, UI_TEST_CHANNEL (ör. chrome)
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const base = process.env.UI_TEST_URL || 'http://localhost:3000';
const { PI, sqrt, atan, asin, ceil } = Math;

/** button: önce basılacak seçenek düğmesinin sırası. inputs: formdaki alan sırası → değer. expected: bağımsız hesaplanan sayı ve ondalık basamak sayısı. */
const cases = [
  { slug: 'levha-agirlik-hesaplama', inputs: { 1: '2000', 2: '1000', 3: '5' }, expected: [[2 * 1 * 0.005 * 7850, 1]] },
  { slug: 'demir-agirligi-hesaplama', inputs: { 1: '120' }, expected: [[120 * (PI / 4) * 0.012 ** 2 * 7850, 1, 0.2]] },
  { slug: 'beton-miktari-hesaplama', inputs: { 0: '6', 1: '4', 2: '0.15' }, expected: [[6 * 4 * 0.15 * 1.1, 2]] },
  { slug: 'tugla-hesaplama', inputs: { 1: '5', 2: '2.7', 3: '1.89' }, expected: [[ceil((5 * 2.7 - 1.89) * 83 * 1.05), 0]] },
  { slug: 'elektrik-fatura-hesaplama', inputs: { 0: '350', 1: '3', 2: '1.5' }, expected: [[350 * 4.5 * 1.2, 0]] },
  { slug: 'voltaj-dusumu-hesaplama', inputs: {}, expected: [[(sqrt(3) * 32 * 40 * 0.0175) / 6, 3]] },
  { slug: 'tork-hesaplama', inputs: { 0: '150', 2: '0.3' }, expected: [[150 * 0.3, 0]] },
  { slug: 'hiz-hesaplama', inputs: { 0: '90', 2: '1.25' }, expected: [[90 / 1.25 / 3.6, 0]] },
  { slug: 'civata-sikma-torku-hesaplama', inputs: {}, expected: [[0.2 * 0.75 * 640 * 58 * 0.01, 1], [0.75 * 640 * 58, 0]] },
  { slug: 'sac-bukum-acinim-hesaplama', inputs: {}, expected: [[94 + 54 + (PI / 2) * (3 + 0.4 * 3), 1]] },
  { slug: 'rulman-omru-hesaplama', inputs: {}, expected: [[6 ** 3, 0], [(6 ** 3 * 1e6) / (60 * 1450), 0]] },
  { slug: 'disli-carki-hesaplama', inputs: {}, expected: [[(2 * 20 + 2 * 40) / 2, 0], [1450 / 2, 0]] },
  { slug: 'konik-hesaplama', inputs: {}, expected: [[(atan(10 / 200) * 180) / PI, 5]] },
  { slug: 'konik-hesaplama', inputs: { 0: '40', 1: '30', 2: '100' }, expected: [[(atan(5 / 100) * 180) / PI, 4], [100 / (40 - 30), 0]] },
  { slug: 'mil-mukavemet-hesaplama', button: 2, inputs: { 1: '100', 2: '20' }, expected: [[(16 * 100 * 1000) / (PI * 20 ** 3), 2]] },
  { slug: 'mil-mukavemet-hesaplama', button: 2, inputs: { 1: '100', 2: '25' }, expected: [[(16 * 100 * 1000) / (PI * 25 ** 3), 2]] },
  { slug: 'kaynak-dikisi-hesaplama', inputs: {}, expected: [[(10 * 200 * 235) / 1000, 0], [100000 / 2000, 0]] },
  { slug: 'kayis-kasnak-hesaplama', inputs: {}, expected: [[1450 / 2.5, 0], [180 - (2 * asin(150 / 1000) * 180) / PI, 1]] },
  { slug: 'reynolds-sayisi-hesaplama', inputs: {}, expected: [[6 / 3600 / ((PI / 4) * 0.05 ** 2), 3]] },
  { slug: 'basincli-kap-cidar-kalinligi', inputs: {}, expected: [[1000 / (2 * 160 * 0.85 - 1.2), 3]] },
  { slug: 'oee-uretim-verimliligi-hesaplama', inputs: {}, expected: [[(660 * 35 * 100) / (480 * 60), 1]] },
  { slug: 'isil-genlesme-hesaplama', inputs: {}, expected: [[12e-6 * 1000 * 60, 2]] },
  { slug: 'kama-kanali-hesaplama', inputs: { 0: '35' }, expected: [[3.3, 1]] },
];

const format = (value, digits, locale) => value.toLocaleString(locale === 'tr' ? 'tr-TR' : 'en-US', { minimumFractionDigits: 0, maximumFractionDigits: digits });

async function check(page, locale, { slug, inputs, expected, button }) {
  await page.goto(`${base}${locale === 'tr' ? '/arac/' : '/en/tool/'}${slug}`, { waitUntil: 'load' });
  const form = page.locator('[data-engineering-localization]');
  await form.locator('input, select').first().waitFor();
  await page.waitForTimeout(400);
  if (button !== undefined) await form.locator('button').nth(button).click();
  const fields = form.locator('input, select');
  for (const [index, value] of Object.entries(inputs)) await fields.nth(Number(index)).fill(value);
  const buttons = form.locator('button').filter({ hasText: /^\s*(.*hesapla|calculate.*|.*calculate)\s*$/i });
  if (await buttons.count()) await buttons.last().click();
  await page.waitForTimeout(300);
  const text = (await form.innerText()).replace(/\s+/g, ' ');
  const numbers = (text.match(/\d[\d.,]*/g) ?? []).map((item) => item.replace(/[.,]$/, ''));
  for (const [value, digits, tolerance] of expected) {
    const wanted = format(value, digits, locale);
    const plain = value.toFixed(digits).replace('.', locale === 'tr' ? ',' : '.');
    const close = tolerance && numbers.some((item) => Math.abs(Number(locale === 'tr' ? item.replace(/\./g, '').replace(',', '.') : item.replace(/,/g, '')) - value) <= tolerance);
    assert.ok(close || numbers.includes(wanted) || numbers.includes(plain), `${locale} ${slug}: ${wanted} sayfada yok → ${text.slice(0, 1500)}`);
  }
  assert.doesNotMatch(text, /\b(NaN|Infinity|undefined)\b/, `${locale} ${slug}: geçersiz sonuç`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(overflow <= 1, `${locale} ${slug}: sayfa ${overflow} px yana taşıyor`);

  // Sınır: sayısal alanlar boş, sıfır ve eksi iken sayfa bozulmamalı.
  const numeric = form.locator('input[type="number"], input[inputmode="decimal"]');
  for (const value of ['', '0', '-5']) {
    for (let index = 0; index < await numeric.count(); index += 1) await numeric.nth(index).fill(value, { timeout: 500 }).catch(() => {});
    if (await buttons.count()) await buttons.last().click({ timeout: 1500 }).catch(() => {});
    await page.waitForTimeout(100);
    const edge = (await form.innerText()).replace(/\s+/g, ' ');
    assert.doesNotMatch(edge, /\b(NaN|Infinity|undefined)\b|∞/, `${locale} ${slug}: "${value}" girdisinde geçersiz sonuç → ${edge.slice(0, 1500)}`);
  }
}

(async () => {
  const browser = await chromium.launch({ channel: process.env.UI_TEST_CHANNEL || undefined });
  const failures = [];
  let passed = 0;
  for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
    const context = await browser.newContext({ viewport });
    await context.route(/googletagmanager|googlesyndication|google-analytics|doubleclick|supabase/, (route) => route.abort());
    for (const locale of ['tr', 'en']) {
      for (const item of cases) {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', (error) => errors.push(String(error)));
        try {
          await check(page, locale, item);
          assert.deepEqual(errors, [], `${locale} ${item.slug}: sayfa hatası`);
          passed += 1;
        } catch (error) {
          failures.push(`[${viewport.width}px] ${error.message.split('\n')[0]}`);
        }
        await page.close();
      }
    }
    await context.close();
  }
  await browser.close();
  console.log(`${passed} araç akışı geçti, ${failures.length} hata.`);
  failures.forEach((failure) => console.error(failure));
  process.exitCode = failures.length ? 1 : 0;
})();

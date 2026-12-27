// Çerez rızası akışını çalışan sitede dener: onaydan önce ve retten sonra Google'a istek gitmemeli.
// Kullanım: UI_TEST_URL=http://localhost:3000 node scripts/check-consent.cjs
// Seçenekler: PLAYWRIGHT_MODULE, UI_TEST_CHANNEL (ör. chrome)
// Google adresleri testte boş yanıtla karşılanır; gerçek ölçüm verisi gönderilmez.
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const base = process.env.UI_TEST_URL || 'http://localhost:3000';
const TRACKER = /(?:googletagmanager|google-analytics|analytics\.google|googlesyndication|doubleclick|googleadservices|adtrafficquality|fundingchoicesmessages|google\.[a-z.]+\/(?:ccm|pagead|ads))/;
const PAGES = ['/', '/arac/konik-hesaplama', '/blog', '/en', '/en/tool/konik-hesaplama'];
const REJECT = /^(?:tümünü )?reddet$|^reject(?: all)?$/i;
const ACCEPT = /kabul et$|^accept(?: all)?$/i;
const MANAGE = /yönet|manage/i;
const SAVE = /kaydet|save/i;

async function open(browser, viewport) {
  const context = await browser.newContext({ viewport, serviceWorkers: 'block' });
  const seen = [];
  await context.route((url) => TRACKER.test(url.href), (route) => {
    seen.push(route.request().url());
    return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
  });
  await context.route('**/api/traffic/visit', (route) => {
    seen.push(route.request().url());
    return route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
  const page = await context.newPage();
  const visit = async (path) => { await page.goto(base + path, { waitUntil: 'load' }); await page.waitForTimeout(700); };
  const click = async (name) => {
    const dialog = page.locator('[role="dialog"]');
    const scope = await dialog.count() ? dialog.last() : page;
    await scope.getByRole('button', { name }).last().click();
    await page.waitForTimeout(900);
  };
  const commands = () => page.evaluate(() => (window.dataLayer || []).map((item) => Array.from(item)));
  const cookies = async () => (await context.cookies()).map((item) => item.name).filter((name) => /^(?:_ga|_gid|_gat|_gcl|__gads|__gpi)/.test(name));
  const quiet = async (label) => {
    assert.deepEqual(seen, [], `${label}: ölçüm veya reklam isteği gitti`);
    assert.deepEqual(await cookies(), [], `${label}: ölçüm çerezi var`);
    const list = await commands();
    assert.ok(!list.some((item) => item[0] === 'event' || item[0] === 'config' || item[0] === 'js'), `${label}: sırada bekleyen ölçüm komutu var`);
    assert.ok(!list.some((item) => item[0] === 'set' && item[1] === 'url_passthrough' && item[2]), `${label}: URL ile kimlik aktarımı açık`);
    assert.equal(await page.locator('script[src*="google"]').count(), 0, `${label}: Google betiği sayfada`);
    const decorated = await page.locator('a[href*="_gl="], a[href*="gclid="], a[href*="_ga="]').count();
    assert.equal(decorated, 0, `${label}: bağlantılara izleme parametresi eklenmiş`);
  };
  const reset = () => { seen.length = 0; };
  return { context, page, seen, visit, click, commands, cookies, quiet, reset };
}

const scenarios = {
  'onaydan önce hiçbir istek yok': async (s) => {
    for (const path of PAGES) { await s.visit(path); await s.quiet(path); }
    // Formu kullanmak da ölçüm sıraya koymamalı.
    await s.visit('/arac/konik-hesaplama');
    await s.page.locator('[data-engineering-localization] input').first().fill('42');
    await s.page.waitForTimeout(500);
    await s.quiet('araç kullanımı');
  },
  'ret: aynı ziyaret ve tekrar ziyaret': async (s) => {
    await s.visit('/');
    await s.click(REJECT);
    await s.quiet('ret sonrası');
    for (const path of PAGES) { await s.visit(path); await s.quiet(`ret, ${path}`); }
    assert.equal(await s.page.getByRole('button', { name: ACCEPT }).count(), 0, 'ret kaydedildiği hâlde kutu yeniden açıldı');
  },
  'kabul: betikler yüklenir, önceki hareket gönderilmez': async (s) => {
    await s.visit('/arac/konik-hesaplama');
    await s.quiet('kabulden önce');
    await s.click(ACCEPT);
    assert.ok(s.seen.some((url) => url.includes('gtag/js?id=G-')), 'Analytics betiği yüklenmedi');
    assert.ok(s.seen.some((url) => url.includes('adsbygoogle.js')), 'reklam betiği yüklenmedi');
    const list = await s.commands();
    assert.equal(list.filter((item) => item[1] === 'page_view').length, 1, 'kabulden sonra tek sayfa görüntüleme olmalı');
    assert.equal(list.filter((item) => item[0] === 'config' && item[1].startsWith('G-')).length, 1, 'Analytics birden çok kez kuruldu');
    assert.ok(list.findIndex((item) => item[0] === 'consent' && item[1] === 'update') < list.findIndex((item) => item[0] === 'config'), 'izin, kurulumdan sonra bildirildi');
    s.reset();
    await s.visit('/blog');
    assert.ok(s.seen.some((url) => url.includes('gtag/js')), 'tekrar ziyarette izin hatırlanmadı');
    assert.equal(await s.page.getByRole('button', { name: ACCEPT }).count(), 0, 'kabul kaydedildiği hâlde kutu yeniden açıldı');
  },
  'vazgeçme: kabulden sonra ret': async (s) => {
    await s.visit('/arac/konik-hesaplama');
    await s.click(ACCEPT);
    await s.context.addCookies([{ name: '_ga', value: 'test', url: base }, { name: '__gads', value: 'test', url: base }]);
    await s.page.evaluate(() => window.dispatchEvent(new Event('tooldur:cookie-settings')));
    await s.page.waitForTimeout(300);
    s.reset();
    await s.click(REJECT);
    await s.page.waitForLoadState('load');
    await s.page.waitForTimeout(900);
    await s.quiet('vazgeçme sonrası');
    assert.equal(await s.page.evaluate(() => localStorage.getItem('tooldur-traffic-browser')), null, 'yerel ziyaret kimliği silinmedi');
    for (const path of PAGES) { await s.visit(path); await s.quiet(`vazgeçme, ${path}`); }
  },
  'yalnız analiz izni': async (s) => {
    await s.visit('/arac/konik-hesaplama');
    await s.click(MANAGE);
    await s.page.locator('[role="dialog"] input[type="checkbox"]').nth(0).check({ force: true });
    await s.click(SAVE);
    assert.ok(s.seen.some((url) => url.includes('gtag/js?id=G-')), 'Analytics betiği yüklenmedi');
    assert.ok(!s.seen.some((url) => /adsbygoogle|doubleclick/.test(url)), 'reklam izni yokken reklam betiği yüklendi');
    assert.ok(!(await s.commands()).some((item) => item[0] === 'config' && item[1].startsWith('AW-')), 'reklam izni yokken Google Ads kuruldu');
  },
  'yalnız reklam izni': async (s) => {
    await s.visit('/arac/konik-hesaplama');
    await s.click(MANAGE);
    await s.page.locator('[role="dialog"] input[type="checkbox"]').nth(1).check({ force: true });
    await s.click(SAVE);
    assert.ok(s.seen.some((url) => url.includes('adsbygoogle.js')), 'reklam betiği yüklenmedi');
    assert.ok(!s.seen.some((url) => /id=G-|traffic\/visit/.test(url)), 'analiz izni yokken ölçüm yüklendi');
    assert.ok(!(await s.commands()).some((item) => item[1] === 'page_view' || String(item[1]).startsWith('G-')), 'analiz izni yokken ölçüm komutu var');
  },
  'pencere kapatma ret sayılmaz ama istek de göndermez': async (s) => {
    await s.visit('/');
    await s.click(MANAGE);
    await s.page.keyboard.press('Escape');
    await s.page.waitForTimeout(300);
    await s.quiet('ayar penceresi kapatıldı');
    assert.ok(await s.page.getByRole('button', { name: REJECT }).count(), 'karar verilmeden kutu kayboldu');
  },
  'ikinci sekmedeki ret bu sekmeyi de durdurur': async (s) => {
    await s.visit('/arac/konik-hesaplama');
    await s.click(ACCEPT);
    const other = await s.context.newPage();
    await other.goto(`${base}/blog`, { waitUntil: 'load' });
    await other.waitForTimeout(900);
    await other.evaluate(() => window.dispatchEvent(new Event('tooldur:cookie-settings')));
    await other.locator('[role="dialog"]').getByRole('button', { name: REJECT }).last().click();
    await other.waitForTimeout(1200);
    await other.close();
    s.reset();
    await s.page.waitForTimeout(1200);
    await s.quiet('diğer sekmede ret');
    await s.visit('/blog');
    await s.quiet('diğer sekmede ret, yeni sayfa');
  },
};

(async () => {
  const browser = await chromium.launch({ channel: process.env.UI_TEST_CHANNEL });
  let failed = 0;
  let total = 0;
  for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }, { width: 360, height: 740 }]) {
    for (const [name, run] of Object.entries(scenarios)) {
      const session = await open(browser, viewport);
      total += 1;
      try { await run(session); console.log(`OK    ${viewport.width}px  ${name}`); }
      catch (error) { failed += 1; console.error(`HATA  ${viewport.width}px  ${name}: ${error.message}`); }
      await session.context.close();
    }
  }
  await browser.close();
  console.log(`${total - failed}/${total} rıza senaryosu geçti`);
  process.exit(failed ? 1 : 0);
})();

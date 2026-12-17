import { chromium, firefox, webkit } from 'playwright';
import { createServer } from 'node:http';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('dist');
const artifacts = path.resolve('.kiro/artifacts/screenshots');
const reports = path.resolve('reports');
await Promise.all([mkdir(artifacts, { recursive: true }), mkdir(reports, { recursive: true })]);

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://127.0.0.1');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/') pathname = '/index.html';
    const file = path.resolve(root, `.${pathname}`);
    if (!file.startsWith(root)) throw new Error('Forbidden');
    const info = await stat(file);
    const target = info.isDirectory() ? path.join(file, 'index.html') : file;
    const body = await readFile(target);
    response.writeHead(200, {
      'Content-Type': contentType(path.extname(target)),
      'Cache-Control': 'no-store',
    });
    response.end(body);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain' });
    response.end('Not found');
  }
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const results = [];

try {
  results.push(await checkMobile());
  results.push(await checkDesktopHigh());
  results.push(await checkReducedMotion());
  for (const [width, height, touch] of [[412, 915, true], [768, 1024, true], [1024, 768, false], [1920, 1080, false]]) {
    results.push(await checkViewportLayout(width, height, touch));
  }
  results.push(await checkAndroidWebView());
  results.push(await checkSecondaryBrowser('firefox-desktop', firefox, { width: 1024, height: 768, isMobile: false, hasTouch: false }));
  results.push(await checkSecondaryBrowser('webkit-desktop', webkit, { width: 1024, height: 768, isMobile: false, hasTouch: false }));
  results.push(await checkSecondaryBrowser('webkit-mobile', webkit, { width: 390, height: 844, isMobile: true, hasTouch: true }));
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

const report = {
  generatedAt: new Date().toISOString(),
  baseUrl,
  passed: results.every((result) => result.errors.length === 0),
  results,
};
await writeFile(path.join(reports, 'browser-check.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (!report.passed) process.exitCode = 1;

async function checkMobile() {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, locale: 'bn-IN', timezoneId: 'Asia/Kolkata' });
  await setCapabilities(context, { memory: 4, cores: 6, saveData: false, effectiveType: '4g' });
  const result = createResult('mobile-390x844');
  const page = await context.newPage();
  monitor(page, result);
  await stubExternalMap(page);

  try {
    await page.goto(`${baseUrl}/?guest=${encodeURIComponent('মৌসুমী')}`, { waitUntil: 'networkidle' });
    await check(result, 'Bengali document language', async () => assert((await page.locator('html').getAttribute('lang')) === 'bn'));
    await check(result, 'SEO and event schema', async () => {
      assert((await page.title()) === 'অর্ণব ও ঋতুপর্ণার শুভ বিবাহ');
      assert((await page.locator('script[type="application/ld+json"]').count()) === 1);
      const nodes = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
      assert(nodes.length === 3);
    });
    await page.getByRole('button', { name: 'খুলুন' }).click();
    await page.waitForTimeout(1250);
    await check(result, 'Personalised Bengali greeting', async () => assert((await page.locator('#guest-greeting').textContent()) === 'প্রিয় মৌসুমী, আপনাকে সাদর আমন্ত্রণ।'));
    await check(result, 'No horizontal overflow', async () => {
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      assert(overflow <= 1, `overflow ${overflow}px`);
    });
    await check(result, 'Countdown uses Bengali numerals', async () => {
      const text = await page.locator('[data-countdown]').innerText();
      assert(/[০-৯]/.test(text));
    });
    await page.locator('[data-locale-toggle]').click();
    await check(result, 'English locale switch', async () => {
      assert((await page.locator('html').getAttribute('lang')) === 'en');
      assert((await page.locator('#hero-title').innerText()).includes('Arnab Sengupta'));
      assert((await page.locator('#guest-greeting').textContent()) === 'Dear মৌসুমী, you are warmly invited.');
    });
    await page.locator('[data-locale-toggle]').click();

    await page.locator('#invitation').scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    await check(result, 'Invitation unfolds in adaptive mode', async () => assert(await page.locator('[data-patri-card]').evaluate((element) => element.classList.contains('is-revealed'))));

    const calendarDownload = page.waitForEvent('download');
    await page.locator('[data-add-calendar="wedding"]').first().click();
    await check(result, 'ICS calendar download', async () => assert((await calendarDownload).suggestedFilename() === 'wedding.ics'));

    await page.locator('#gallery').scrollIntoViewIfNeeded();
    await page.locator('[data-gallery-index="0"]').click();
    await check(result, 'Gallery lightbox opens accessibly', async () => {
      const lightbox = page.locator('.lightbox');
      await lightbox.waitFor({ state: 'visible' });
      assert((await lightbox.getAttribute('role')) === 'dialog');
      assert((await lightbox.getAttribute('aria-modal')) === 'true');
    });
    await page.keyboard.press('Escape');

    await page.locator('#rsvp').scrollIntoViewIfNeeded();
    await page.locator('[data-rsvp-form] [type="submit"]').click();
    await check(result, 'RSVP Bengali validation', async () => assert((await page.locator('[data-form-status]').textContent()).includes('নাম লিখুন')));

    await page.locator('#venue').scrollIntoViewIfNeeded();
    await page.locator('[data-venue-tab="gaye-holud"]').click();
    await check(result, 'Event-wise venue tabs', async () => assert(await page.locator('[data-venue-panel="gaye-holud"]').isVisible()));
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(artifacts, 'wedding-mobile-390x844.png'), fullPage: false });
  } finally {
    await context.close();
  }
  return result;
}

async function checkDesktopHigh() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, hasTouch: false, locale: 'bn-IN', timezoneId: 'Asia/Kolkata' });
  await setCapabilities(context, { memory: 8, cores: 12, saveData: false, effectiveType: '4g' });
  const result = createResult('desktop-high-1440x900');
  const page = await context.newPage();
  monitor(page, result);
  await stubExternalMap(page);

  try {
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'খুলুন' }).click();
    await page.waitForTimeout(1800);
    await check(result, 'High quality tier selected', async () => assert((await page.locator('html').getAttribute('data-tier')) === 'high'));
    await check(result, 'Deferred motion chunks loaded only on high tier', async () => {
      const resources = await page.evaluate(() => performance.getEntriesByType('resource').map((entry) => entry.name));
      assert(resources.some((url) => url.includes('motion-gsap')));
      assert(resources.some((url) => url.includes('motion-lenis')));
    });
    await check(result, 'Hero fills dynamic viewport', async () => {
      const box = await page.locator('#hero').boundingBox();
      assert(box.height >= 898 && box.height <= 902, `height ${box.height}`);
    });
    await page.screenshot({ path: path.join(artifacts, 'wedding-desktop-hero-1440x900.png'), fullPage: false });
    await page.locator('[data-theme-toggle]').click();
    await check(result, 'Royal night theme toggle', async () => assert((await page.locator('html').getAttribute('data-theme')) === 'night'));
    await page.locator('#couple').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await check(result, 'Desktop couple split layout', async () => {
      const left = await page.locator('[data-couple-card="left"]').boundingBox();
      const right = await page.locator('[data-couple-card="right"]').boundingBox();
      assert(left.x < right.x && left.width > 400 && right.width > 400);
    });
    await page.screenshot({ path: path.join(artifacts, 'wedding-desktop-couple-1440x900.png'), fullPage: false });
  } finally {
    await context.close();
  }
  return result;
}

async function checkReducedMotion() {
  const context = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, reducedMotion: 'reduce', locale: 'bn-IN' });
  await setCapabilities(context, { memory: 2, cores: 2, saveData: true, effectiveType: '3g' });
  const result = createResult('low-reduced-motion-360x640');
  const page = await context.newPage();
  monitor(page, result);
  await stubExternalMap(page);

  try {
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await check(result, 'Reduced motion forces low tier', async () => assert((await page.locator('html').getAttribute('data-tier')) === 'low'));
    await page.getByRole('button', { name: 'খুলুন' }).click();
    await page.locator('#invitation').scrollIntoViewIfNeeded();
    await check(result, 'Low tier keeps invitation content visible', async () => {
      assert(await page.locator('.patri-inside').isVisible());
      assert((await page.locator('.patri-front').evaluate((element) => getComputedStyle(element).display)) === 'none');
    });
    await check(result, 'Low tier skips premium motion bundles', async () => {
      const resources = await page.evaluate(() => performance.getEntriesByType('resource').map((entry) => entry.name));
      assert(!resources.some((url) => url.includes('motion-gsap')));
      assert(!resources.some((url) => url.includes('motion-lenis')));
    });
    await check(result, 'Low tier has no map iframe before explicit navigation', async () => assert((await page.locator('[data-map-embed] iframe').count()) === 0));
  } finally {
    await context.close();
  }
  return result;
}

async function checkViewportLayout(width, height, hasTouch) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch, isMobile: hasTouch && width < 600, locale: 'bn-IN' });
  await setCapabilities(context, { memory: 4, cores: 6, saveData: false, effectiveType: '4g' });
  const result = createResult(`layout-${width}x${height}`);
  const page = await context.newPage();
  monitor(page, result);
  await stubExternalMap(page);
  try {
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'খুলুন' }).click();
    await page.waitForTimeout(1250);
    await page.locator('footer').scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    await check(result, 'Viewport has no horizontal overflow', async () => {
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(overflow <= 1, `overflow ${overflow}px`);
    });
    await check(result, 'Visible controls meet 44px touch target', async () => {
      const undersized = await page.evaluate(() => [...document.querySelectorAll('button, a[href], input, textarea')]
        .filter((element) => {
          const style = getComputedStyle(element);
          const box = element.getBoundingClientRect();
          return style.display !== 'none' && style.visibility !== 'hidden' && box.width > 0 && box.height > 0 && !element.closest('[aria-hidden="true"]');
        })
        .filter((element) => {
          const box = element.getBoundingClientRect();
          return box.width < 44 || box.height < 44;
        })
        .map((element) => `${element.tagName.toLowerCase()}.${element.className || ''}:${Math.round(element.getBoundingClientRect().width)}x${Math.round(element.getBoundingClientRect().height)}`));
      assert(undersized.length === 0, undersized.slice(0, 6).join(', '));
    });
  } finally {
    await context.close();
  }
  return result;
}

async function checkAndroidWebView() {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    hasTouch: true,
    isMobile: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 13; Pixel 6 Build/TQ3A.230805.001; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0.0.0 Mobile Safari/537.36 [FB_IAB/FB4A;]',
    locale: 'bn-IN',
  });
  await setCapabilities(context, { memory: 4, cores: 6, saveData: false, effectiveType: '4g' });
  const result = createResult('android-in-app-webview-emulation');
  const page = await context.newPage();
  monitor(page, result);
  await stubExternalMap(page);
  try {
    await page.goto(`${baseUrl}/?guest=${encodeURIComponent('মৌসুমী')}`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'খুলুন' }).click();
    await page.waitForTimeout(1250);
    await check(result, 'Invitation opens in Android WebView emulation', async () => assert((await page.locator('#hero-title').innerText()).includes('অর্ণব')));
    await check(result, 'WhatsApp share fallback is a valid link', async () => assert((await page.locator('[data-share-whatsapp]').getAttribute('href')).startsWith('https://wa.me/')));
  } finally {
    await context.close();
  }
  return result;
}

async function checkSecondaryBrowser(name, engine, device) {
  const result = createResult(name);
  let secondary;
  try {
    secondary = await engine.launch({ headless: true });
  } catch {
    result.skipped = true;
    result.skipReason = 'Required Firefox/WebKit host libraries are unavailable in this sandbox.';
    return result;
  }
  const context = await secondary.newContext({
    viewport: { width: device.width, height: device.height },
    isMobile: device.isMobile,
    hasTouch: device.hasTouch,
    locale: 'bn-IN',
    timezoneId: 'Asia/Kolkata',
  });
  await setCapabilities(context, { memory: 4, cores: 6, saveData: false, effectiveType: '4g' });
  const page = await context.newPage();
  monitor(page, result);
  await stubExternalMap(page);
  try {
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'খুলুন' }).click();
    await page.waitForTimeout(1250);
    await check(result, 'Core invitation renders', async () => assert((await page.locator('#hero-title').innerText()).includes('অর্ণব')));
    await check(result, 'Language toggle works', async () => {
      await page.locator('[data-locale-toggle]').click();
      assert((await page.locator('html').getAttribute('lang')) === 'en');
    });
    await check(result, 'No horizontal overflow', async () => {
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(overflow <= 1, `overflow ${overflow}px`);
    });
    await check(result, 'Countdown renders', async () => assert((await page.locator('[data-countdown]').innerText()).length > 8));
  } finally {
    await context.close();
    await secondary.close();
  }
  return result;
}

async function setCapabilities(context, values) {
  await context.addInitScript((capabilities) => {
    Object.defineProperty(navigator, 'deviceMemory', { configurable: true, get: () => capabilities.memory });
    Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => capabilities.cores });
    Object.defineProperty(navigator, 'connection', {
      configurable: true,
      get: () => ({ saveData: capabilities.saveData, effectiveType: capabilities.effectiveType }),
    });
  }, values);
}

async function stubExternalMap(page) {
  await page.route(/https:\/\/www\.google\.com\/maps.*/, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>Map facade test</title>' }));
}

function monitor(page, result) {
  page.on('console', (message) => {
    if (message.type() === 'error') result.errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => result.errors.push(`pageerror: ${error.message}`));
  page.on('requestfailed', (request) => {
    if (!request.url().startsWith('data:')) result.errors.push(`requestfailed: ${request.url()} ${request.failure()?.errorText || ''}`);
  });
}

function createResult(name) {
  return { name, checks: [], errors: [] };
}

async function check(result, name, assertion) {
  try {
    await assertion();
    result.checks.push({ name, passed: true });
  } catch (error) {
    result.checks.push({ name, passed: false, error: error.message });
    result.errors.push(`${name}: ${error.message}`);
  }
}

function assert(condition, message = 'assertion failed') {
  if (!condition) throw new Error(message);
}

function contentType(extension) {
  return ({
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json',
    '.webmanifest': 'application/manifest+json',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.avif': 'image/avif',
    '.woff2': 'font/woff2',
    '.mp3': 'audio/mpeg',
  })[extension] || 'application/octet-stream';
}

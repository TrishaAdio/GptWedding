import lighthouse from 'lighthouse';
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('dist');
const reports = path.resolve('reports');
await mkdir(reports, { recursive: true });

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://127.0.0.1');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/') pathname = '/index.html';
    const file = path.resolve(root, `.${pathname}`);
    if (!file.startsWith(root)) throw new Error('Forbidden');
    const info = await stat(file);
    const target = info.isDirectory() ? path.join(file, 'index.html') : file;
    response.writeHead(200, { 'Content-Type': contentType(path.extname(target)), 'Cache-Control': 'public, max-age=31536000, immutable' });
    response.end(await readFile(target));
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain' });
    response.end('Not found');
  }
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const url = `http://127.0.0.1:${port}`;
const auditPort = 9222;
let browser;

try {
  browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', `--remote-debugging-port=${auditPort}`],
  });
  const runner = await lighthouse(url, {
    port: auditPort,
    output: 'json',
    logLevel: 'error',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    formFactor: 'mobile',
    throttlingMethod: 'simulate',
    screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 2, disabled: false },
  });
  const lhr = runner.lhr;
  const summary = {
    generatedAt: lhr.fetchTime,
    lighthouseVersion: lhr.lighthouseVersion,
    url,
    scores: Object.fromEntries(Object.entries(lhr.categories).map(([key, category]) => [key, Math.round(category.score * 100)])),
    metrics: {
      firstContentfulPaintMs: numeric(lhr, 'first-contentful-paint'),
      largestContentfulPaintMs: numeric(lhr, 'largest-contentful-paint'),
      totalBlockingTimeMs: numeric(lhr, 'total-blocking-time'),
      cumulativeLayoutShift: numeric(lhr, 'cumulative-layout-shift', 3),
      speedIndexMs: numeric(lhr, 'speed-index'),
    },
    targets: { performance: 90, lcpMs: 2500, tbtMs: 200, cls: .05 },
    targetStatus: {},
    opportunities: Object.values(lhr.audits)
      .filter((audit) => audit.details?.type === 'opportunity' && audit.numericValue > 0)
      .map((audit) => ({ id: audit.id, title: audit.title, savingsMs: Math.round(audit.details.overallSavingsMs || 0) }))
      .sort((a, b) => b.savingsMs - a.savingsMs)
      .slice(0, 8),
    failedAudits: Object.values(lhr.audits)
      .filter((audit) => audit.score !== null && audit.score < 1 && ['binary', 'numeric'].includes(audit.scoreDisplayMode))
      .map((audit) => ({ id: audit.id, title: audit.title, score: audit.score, displayValue: audit.displayValue }))
      .slice(0, 20),
  };
  summary.targetStatus = {
    performance: summary.scores.performance >= summary.targets.performance,
    lcp: summary.metrics.largestContentfulPaintMs < summary.targets.lcpMs,
    tbt: summary.metrics.totalBlockingTimeMs < summary.targets.tbtMs,
    cls: summary.metrics.cumulativeLayoutShift < summary.targets.cls,
  };
  summary.passed = Object.values(summary.targetStatus).every(Boolean);

  await writeFile(path.join(reports, 'lighthouse-mobile.json'), JSON.stringify(summary, null, 2));
  await writeFile(path.join(reports, 'lighthouse-mobile.full.json'), runner.report);
  console.log(JSON.stringify(summary, null, 2));
} finally {
  if (browser) await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

function numeric(lhr, id, precision = 0) {
  const value = lhr.audits[id]?.numericValue ?? 0;
  return Number(value.toFixed(precision));
}

function contentType(extension) {
  return ({
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
    '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png',
    '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg',
  })[extension] || 'application/octet-stream';
}

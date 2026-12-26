// Runs the real service worker in a browser against a small local copy of the site.
// Nothing outside this machine can be reached: every other address is blocked.
import test, { after, before, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { playwright, root } from './helpers.mjs';

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };

let server, browser, base, ctx, page;
let swExtra;    // text added to sw.js to make it a new version
let fault;      // (path) => undefined | 'offline' | an HTTP status

before(async () => {
    server = http.createServer(async (req, res) => {
        const file = req.url.split('?')[0].replace(/^\/$/, '/index.html');
        const f = fault(file);
        if (f === 'offline') { req.socket.destroy(); return; }
        if (f) { res.writeHead(f); res.end('error'); return; }
        try {
            const body = await readFile(path.join(root, path.normalize(file)));
            res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
            res.end(file === '/sw.js' ? body + swExtra : body);
        } catch { res.writeHead(404); res.end(); }
    });
    await new Promise((done) => server.listen(0, '127.0.0.1', done));
    base = `http://127.0.0.1:${server.address().port}/`;
    browser = await playwright.chromium.launch({ args: ['--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1'] });
});
after(async () => { await browser?.close(); server?.closeAllConnections(); server?.close(); });

beforeEach(async () => { fault = () => undefined; swExtra = ''; ctx = await browser.newContext(); page = await ctx.newPage(); });
afterEach(() => ctx.close());

const cards = () => page.$$eval('#conditionList .card', (els) => els.length);

// Loads the page and gives the worker up to 3 seconds to finish installing.
async function visit() {
    await page.goto(base);
    for (let i = 0; i < 30; i++) {
        if (await page.evaluate(async () => (await navigator.serviceWorker.getRegistration())?.active?.state === 'activated')) return 'activated';
        await page.waitForTimeout(100);
    }
    return 'not installed';
}

test('after one visit the tool opens offline with every condition', async () => {
    assert.equal(await visit(), 'activated');
    fault = () => 'offline';
    await page.goto(base);
    assert.equal(await cards(), 96);
});

test('B11: offline set-up fails if the clinical data cannot be saved', async () => {
    fault = (f) => (f === '/conditions.js' ? 503 : undefined);
    assert.equal(await visit(), 'not installed');
});

test('B11: a failed update keeps the last good copy for a later offline launch', async () => {
    assert.equal(await visit(), 'activated');
    swExtra = '\n// new version';
    fault = (f) => (f === '/conditions.js' ? 503 : undefined);
    const updated = await page.evaluate(async () => {
        const reg = await navigator.serviceWorker.getRegistration();
        const before = reg.active;
        await reg.update().catch(() => {});
        const worker = reg.installing;
        if (worker) await new Promise((done) => worker.addEventListener('statechange', () => { if (['activated', 'redundant'].includes(worker.state)) done(); }));
        return reg.active !== before;
    });
    assert.equal(updated, false);
    fault = () => 'offline';
    await page.goto(base);
    assert.equal(await cards(), 96);
});

test('B11: a missing icon does not stop offline set-up', async () => {
    fault = (f) => (f.startsWith('/icons/') ? 404 : undefined);
    assert.equal(await visit(), 'activated');
});

test('B12: a server error falls back to the saved copy', async () => {
    assert.equal(await visit(), 'activated');
    fault = () => 503;
    const response = await page.goto(base);
    assert.equal(response.status(), 200);
    assert.equal(await cards(), 96);
});

test('B12: a server error is passed on when there is no saved copy, and a 404 is never masked', async () => {
    assert.equal(await visit(), 'activated');
    await page.goto(base);      // now controlled by the worker
    const status = (url) => page.evaluate((u) => fetch(u).then((r) => r.status), url);
    fault = () => 503;
    assert.equal(await status('not-saved.js'), 503);
    fault = () => 404;
    assert.equal(await status('conditions.js'), 404);
});

test('B13: only this app\'s old saved copies are removed', async () => {
    await page.route('**/sw-register.js', (r) => r.abort());
    await page.goto(base);
    await page.evaluate(async () => { await caches.open('other-app-cache'); await caches.open('wmebemdvla-v0'); });
    await page.unroute('**/sw-register.js');
    assert.equal(await visit(), 'activated');
    const keys = await page.evaluate(() => caches.keys());
    assert.ok(keys.includes('other-app-cache'));
    assert.ok(!keys.includes('wmebemdvla-v0'));
});

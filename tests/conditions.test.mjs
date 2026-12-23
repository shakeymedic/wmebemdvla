// Checks the DVLA data and the page that shows it. The data tests stop a broken or half-edited
// entry reaching the site; the spot check for a first seizure was read against the live
// GOV.UK neurological disorders page on 23 Dec 2026.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { openPage, closeBrowser, set, text, root } from './helpers.mjs';

after(closeBrowser);

const ctx = {};
vm.createContext(ctx);
vm.runInContext(readFileSync(path.join(root, 'conditions.js'), 'utf8') + ';globalThis.out = { DVLA_PAGES, DVLA_CONDITIONS, DVLA_CATEGORIES };', ctx);
const { DVLA_PAGES, DVLA_CONDITIONS, DVLA_CATEGORIES } = ctx.out;

test('every condition is complete: id, name, category, GOV.UK source and Group 1 and 2 rules', () => {
    const cats = new Set(DVLA_CATEGORIES.map((c) => c.id));
    const ids = new Set();
    for (const c of DVLA_CONDITIONS) {
        assert.ok(c.id && !ids.has(c.id), `duplicate or missing id ${c.id}`);
        ids.add(c.id);
        assert.ok(c.name, c.id);
        assert.ok(cats.has(c.cat), `${c.id}: unknown category ${c.cat}`);
        assert.ok(DVLA_PAGES[c.src?.[0]]?.startsWith('https://www.gov.uk/guidance/'), `${c.id}: bad source page`);
        assert.ok(c.src[1] && c.src[2], `${c.id}: source needs an anchor and a label`);
        assert.ok(c.rows.length > 0, `${c.id}: no rules`);
        for (const r of c.rows) for (const g of ['g1', 'g2']) {
            assert.ok(Array.isArray(r[g]) && r[g].length > 0, `${c.id}: no ${g} rule`);
            for (const [s, t] of r[g]) {
                assert.ok(['x', '!', 'ok'].includes(s), `${c.id}: unknown symbol ${s}`);
                assert.ok(t && t.trim().length > 3, `${c.id}: empty ${g} text`);
            }
        }
    }
});

test('every category has at least one condition', () => {
    for (const cat of DVLA_CATEGORIES) assert.ok(DVLA_CONDITIONS.some((c) => c.cat === cat.id), cat.id);
});

test('first unprovoked seizure: Group 1 6 months (12 if a causative factor), Group 2 5 years', () => {
    const c = DVLA_CONDITIONS.find((x) => x.id === 'first-seizure');
    const [g1] = c.rows[0].g1, [g2] = c.rows[0].g2;
    assert.equal(g1[0], 'x');
    assert.match(g1[1], /6 months/);
    assert.match(g1[1], /12 months/);
    assert.equal(g2[0], 'x');
    assert.match(g2[1], /5 years/);
});

test('the page loads with no script errors and lists every condition', async () => {
    const p = await openPage();
    assert.deepEqual(p.errors, []);
    assert.equal(await p.$$eval('#conditionList .card', (els) => els.length), DVLA_CONDITIONS.length);
});

test('search narrows the list, and nonsense shows "no results"', async () => {
    const p = await openPage();
    await set(p, '#searchInput', 'first fit');
    assert.equal(await p.$eval('#c-first-seizure', (el) => el.hidden), false);
    assert.match(await text(p, '#resultCount'), new RegExp(`^\\d+ of ${DVLA_CONDITIONS.length} conditions$`));
    assert.ok(Number((await text(p, '#resultCount')).split(' ')[0]) < DVLA_CONDITIONS.length);
    await set(p, '#searchInput', 'zzqqxx');
    assert.equal(await p.$eval('#noResults', (el) => el.hidden), false);
});

test('first seizure card says "Must not drive" for Group 1, Group 2 and both', async () => {
    const p = await openPage();
    const pills = () => text(p, '#c-first-seizure .pills');
    assert.match(await pills(), /Must not drive/);
    await p.click('#btnG2');
    assert.match(await pills(), /Must not drive/);
    await p.click('#btnBoth');
    assert.match(await pills(), /G1: Must not drive.*G2: Must not drive/);
});

// Browser tests for search, filters, the Group 2 rules, the menu and the discharge advice dialogue.
// All patient details used here are made up.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { openPage, closeBrowser, set, text } from './helpers.mjs';

after(closeBrowser);

// Cards a user can actually see, not just the ones without a "hidden" flag.
const visibleCards = (p) => p.$$eval('#conditionList .card', (els) => els.filter((el) => el.getClientRects().length).map((el) => el.dataset.id));
// Cards the filters let through, whether or not the page then hides the rest properly (see B02).
const matchingCards = (p) => p.$$eval('#conditionList .card:not([hidden])', (els) => els.map((el) => el.dataset.id));
const shownCount = async (p) => Number((await text(p, '#resultCount')).split(' ')[0]);
const openLetter = (p, id) => p.click(`[data-letter="${id}"]`);
const letter = (p) => p.$eval('#letterText', (el) => el.textContent);
const focusedId = (p) => p.evaluate(() => document.activeElement.id);

/* ---------- Search and filters ---------- */

test('B02: a search shows only the matching cards, at phone and desktop widths', async () => {
    for (const width of [320, 1280]) {
        const p = await openPage('index.html', { width });
        await set(p, '#searchInput', 'NSTEMI');
        assert.deepEqual(await visibleCards(p), ['acs']);
        const buttons = await p.$$eval('#conditionList button', (els) => els.filter((el) => el.getClientRects().length).length);
        assert.equal(buttons, 2, 'only the matching card has buttons to tab to');
    }
});

test('B02: the outcome filters show exactly the number of cards they count', async () => {
    const p = await openPage();
    for (const f of ['x', 'notify']) {
        await p.click(`[data-filter="${f}"]`);
        const shown = await visibleCards(p);
        assert.ok(shown.length > 0 && shown.length < 96);
        assert.equal(shown.length, await shownCount(p));
    }
});

test('B05: the filters find rules that say to stop or notify in other words', async () => {
    const p = await openPage();
    const found = async (group, filter, id) => {
        await p.click(group === '2' ? '#btnG2' : '#btnG1');
        await p.click(`[data-filter="${filter}"]`);
        assert.ok((await matchingCards(p)).includes(id), `${id} missing from Group ${group} "${filter}"`);
    };
    await found('2', 'x', 'insulin');
    await found('1', 'x', 'brain-tumour');
    await found('2', 'notify', 'ect');
    await found('2', 'notify', 'aed-withdrawal');
    await found('2', 'notify', 'tga');
    await found('1', 'notify', 'disability');
});

test('B05: the filters still leave out rules with no stop or notification', async () => {
    const p = await openPage();
    for (const f of ['x', 'notify']) {
        await p.click(`[data-filter="${f}"]`);
        const shown = await matchingCards(p);
        for (const id of ['mild-depression', 'pre-excitation', 'lbbb', 'pad']) assert.ok(!shown.includes(id), `${id} in "${f}"`);
    }
});

test('B10: a section link clears a search that is hiding that section', async () => {
    const p = await openPage();
    const visionShown = () => p.$eval('#cat-vision', (el) => el.getClientRects().length > 0);
    await set(p, '#searchInput', 'NSTEMI');
    await p.click('#navLinks a[href="#cat-vision"]');
    assert.equal(await visionShown(), true);
    assert.equal(await p.$eval('#searchInput', (el) => el.value), '');

    // Same link again: the address does not change, so the link itself must do the work.
    await set(p, '#searchInput', 'NSTEMI');
    await p.click('#navLinks a[href="#cat-vision"]');
    assert.equal(await visionShown(), true);

    // A section that is already showing keeps the search.
    await set(p, '#searchInput', 'NSTEMI');
    await p.click('#navLinks a[href="#cat-cardio"]');
    assert.equal(await p.$eval('#searchInput', (el) => el.value), 'NSTEMI');
});

/* ---------- Group 2 rules and symbols ---------- */

const SHARED = ['neurodevelopmental', 'ect', 'respiratory', 'surgery', 'temporary', 'fracture'];

test('B03: "As for Group 1." is replaced by the full rule on the card and in both outputs', async () => {
    const p = await openPage();
    await p.click('#btnG2');
    for (const id of SHARED) {
        const rules = (g) => p.$$eval(`#c-${id} .group-block.g${g} .rule`, (els) => els.map((el) => el.textContent));
        assert.deepEqual(await rules(2), await rules(1), id);
        const rule = await p.$eval(`#c-${id} .group-block.g1 .rule span:last-child`, (el) => el.textContent);
        await openLetter(p, id);
        for (const view of ['letter', 'notes']) {
            await p.click(`[data-view="${view}"]`);
            const out = await letter(p);
            assert.ok(out.includes(rule), `${id} ${view}`);
            assert.doesNotMatch(out, /As for Group 1\./);
            assert.match(out, /Group 2 \(lorry and bus\)/);
        }
        await p.click('#closeModal');
    }
});

test('B06: a tick is not labelled "need not notify" when the same rule says to notify', async () => {
    const p = await openPage();
    const wrong = await p.$$eval('.group-block', (blocks) => blocks.flatMap((b) => [...b.querySelectorAll('.sym-ok')]
        .filter((s) => /must notify/i.test(b.textContent) && !/need not notify/i.test(s.nextElementSibling.textContent))
        .map((s) => [s.closest('.card').dataset.id, s.getAttribute('aria-label'), s.title])));
    assert.equal(wrong.length, 3);
    for (const [id, label, title] of wrong) {
        assert.doesNotMatch(label, /need not notify/, id);
        assert.match(label, /must still be notified/, id);
        assert.equal(title, label);
    }
    assert.equal(await p.$eval('#c-lbbb .g1 .sym-ok', (el) => el.title), 'May drive and need not notify DVLA');
    assert.match(await text(p, '.legend'), /need not notify DVLA, unless the rule says otherwise/);
});

/* ---------- Discharge advice ---------- */

test('B01: patient details are cleared however the dialogue is closed', async () => {
    const closers = {
        button: (p) => p.click('#closeModal'),
        Escape: (p) => p.keyboard.press('Escape'),
        backdrop: (p) => p.mouse.click(4, 4)
    };
    for (const [how, close] of Object.entries(closers)) {
        const p = await openPage();
        await openLetter(p, 'first-seizure');
        await p.fill('#ptName', 'Test Patient');
        await p.fill('#ptId', '000 000 0000');
        assert.match(await letter(p), /Test Patient/);
        await close(p);
        assert.equal(await p.$eval('#letterModal', (el) => el.hidden), true, how);
        assert.equal(await letter(p), '', how);
        await openLetter(p, 'stroke');
        assert.doesNotMatch(await letter(p), /Test Patient|000 000 0000/, how);
        assert.match(await letter(p), /\[Patient name\]/, how);
    }
});

test('B04: both outputs state the situation, including on single-rule cards', async () => {
    const p = await openPage();
    await openLetter(p, 'long-qt');
    for (const view of ['letter', 'notes']) {
        await p.click(`[data-view="${view}"]`);
        assert.match(await letter(p), /Situation: History of syncope or torsades de pointes, or QTc over 500 ms/);
    }
    await p.click('#closeModal');
    await openLetter(p, 'parkinsons');
    assert.doesNotMatch(await letter(p), /Situation:/, 'no repeat when it is the same as the condition name');
});

// Opens a card's discharge advice for one situation and licence group, and returns both outputs.
async function outputs(p, id, row, group) {
    await openLetter(p, id);
    if (row) await set(p, '#scenarioSelect', row);
    await set(p, '#letterGroup', group);
    const out = [];
    for (const view of ['letter', 'notes']) {
        await p.click(`[data-view="${view}"]`);
        out.push(await letter(p));
    }
    await p.click('#closeModal');
    return out;
}

// Rules corrected against DVLA, GMC and NICE on 26 Dec 2026 (see docs/perplexity-clinical-fixes.md).
test('C01: the letter says a surrendered or revoked licence must be reapplied for', async () => {
    const p = await openPage();
    const [patientLetter] = await outputs(p, 'first-seizure', 0, '1');
    assert.match(patientLetter, /3 months or more, check whether you need to surrender your licence/);
    assert.match(patientLetter, /surrendered or revoked, you must reapply before driving again/);
});

test('C02 and C03: Section 88 limits and the two GMC disclosure routes are stated', async () => {
    const p = await openPage();
    const banner = await text(p, '.banner');
    assert.match(banner, /cannot understand this advice, or if they keep driving when unfit despite persuasion/);
    const principles = await text(p, '#principles');
    for (const words of [/INF188\/6/, /within the last 12 months/, /disqualified by a court/, /high-risk offender/, /persuade them to stop/, /consider any objections/, /record it in their notes/]) assert.match(principles, words);
});

test('C04: syncope cards and outputs say not to drive while awaiting specialist assessment', async () => {
    const p = await openPage();
    const wait = /waiting for a specialist assessment of a blackout must not drive in the meantime/;
    for (const id of ['reflex-syncope-prodrome', 'reflex-syncope-no-prodrome', 'presyncope-pots']) {
        assert.match(await text(p, `#c-${id} .card-unsure`), wait, id);
        for (const g of ['1', '2']) for (const out of await outputs(p, id, 0, g)) assert.match(out, wait, `${id} Group ${g}`);
    }
    for (const out of await outputs(p, 'stroke', 0, '1')) assert.doesNotMatch(out, wait);
});

test('C05 to C09: corrected cardiac and insulin rules reach both outputs', async () => {
    const p = await openPage();
    const has = async (id, row, g, ...words) => {
        for (const out of await outputs(p, id, row, g)) for (const w of words) assert.match(out, w, `${id} row ${row} Group ${g}`);
    };
    for (const row of [0, 1]) for (const g of ['1', '2']) await has('ablation', row, g, /Successful catheter ablation/, /no other disqualifying condition/);
    await has('icd', 1, '1', /likely to cause incapacity/);
    await has('icd', 2, '1', /inappropriate anti-tachycardia pacing that caused or was likely to cause incapacity/);
    await has('icd', 5, '1', /still asymptomatic and no ICD therapy/, /likely to cause incapacity \(except during normal clinical testing\)/);
    await has('icd', 5, '2', /Must not drive and must notify DVLA\. Licence refused or revoked permanently/);
    await has('acs', 0, '1', /4 weeks from the acute event, provided there is no other disqualifying condition/);
    await has('acs', 1, '1', /Not treated by successful PCI/);
    for (const row of [0, 1]) await has('acs', row, '2', /at least 6 weeks/, /Takotsubo without known coronary/, /no other disqualifying condition/);
    await has('aortic-aneurysm', 0, '2', /5\.5 cm or less: may drive if there is no other disqualifying condition/, /Functional test requirements/);
    await has('insulin', 0, '2', /stable condition for at least 1 month before applying/);
});

test('B08: Tab and Shift+Tab never reach the page behind the dialogue', async () => {
    for (const width of [320, 1280]) {
        const p = await openPage('index.html', { width });
        await openLetter(p, 'first-seizure');
        for (const [start, key] of [['#closeModal', 'Shift+Tab'], ['#printBtn', 'Tab']]) {
            await p.focus(start);
            for (let i = 0; i < 12; i++) {
                await p.keyboard.press(key);
                const outside = await p.evaluate(() => {
                    const el = document.activeElement;
                    return el !== document.body && !document.getElementById('letterModal').contains(el) ? el.outerHTML.slice(0, 80) : '';
                });
                assert.equal(outside, '', `${key} from ${start} at ${width}px`);
            }
        }
        await p.keyboard.press('Escape');
        assert.equal(await p.evaluate(() => document.activeElement.dataset.letter), 'first-seizure', 'focus returns to the opener');
    }
});

test('B09: Copy only says "Copied" when something was copied', async () => {
    for (const ok of [false, true]) {
        const p = await openPage();
        const alerts = [];
        p.on('dialog', (d) => { alerts.push(d.message()); d.accept(); });
        await p.evaluate((result) => {
            Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
            document.execCommand = () => result;
        }, ok);
        await openLetter(p, 'first-seizure');
        await p.click('#copyBtn');
        assert.equal(/Copied/.test(await text(p, '#copyBtn')), ok);
        assert.equal(alerts.length, ok ? 0 : 1);
        if (!ok) assert.match(alerts[0], /Copy failed/);
        assert.equal(await focusedId(p), 'copyBtn', 'keyboard users keep their place');
    }
});

/* ---------- Mobile menu ---------- */

test('B07: the closed mobile menu takes no focus; the open one does and gives it back', async () => {
    const inMenu = (p) => p.evaluate(() => document.getElementById('sidebar').contains(document.activeElement));
    for (const width of [320, 360]) {
        const p = await openPage('index.html', { width });
        await p.focus('#hamburger');
        await p.keyboard.press('Tab');
        assert.equal(await inMenu(p), false, `closed at ${width}px`);
        assert.equal(await focusedId(p), 'searchInput');

        await p.click('#hamburger');
        assert.equal(await inMenu(p), true, 'focus moves into the open menu');
        for (let i = 0; i < 25; i++) {
            await p.keyboard.press('Tab');
            assert.equal(await p.evaluate(() => document.getElementById('top').contains(document.activeElement)), false, 'covered page is out of reach');
        }
        await p.keyboard.press('Escape');
        assert.equal(await focusedId(p), 'hamburger');
        assert.equal(await p.$eval('#top', (el) => el.inert), false);
    }
});

test('B07: opening the menu then widening the window leaves the page and menu usable', async () => {
    const p = await openPage('index.html', { width: 360 });
    await p.click('#hamburger');
    await p.setViewportSize({ width: 1280, height: 900 });
    await p.waitForFunction(() => !document.getElementById('top').inert, null, { timeout: 2000 });
    await p.click('#btnG2');
    assert.equal(await p.$eval('#btnG2', (el) => el.getAttribute('aria-pressed')), 'true');
});

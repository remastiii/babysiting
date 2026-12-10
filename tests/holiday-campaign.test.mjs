import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { CAMPAIGN, COPY, getState, getCountdown, bookingUrl } = require('../holiday-campaign.js');

test('campaign starts and expires at Belgrade midnight, without annual rollover', () => {
  const start = Date.parse(CAMPAIGN.startsAt);
  const end = Date.parse(CAMPAIGN.endsAt);
  assert.equal(getState(start - 1), 'inactive');
  assert.equal(getState(start), 'december');
  assert.equal(getState(Date.parse('2026-12-10T12:00:00+01:00')), 'december');
  assert.equal(getState(end - 1), 'january');
  assert.equal(getState(end), 'inactive');
  assert.equal(getState(Date.parse('2027-12-10T12:00:00+01:00')), 'inactive');
});

test('New Year transition changes the message and removes the countdown in every timezone', () => {
  const midnight = Date.parse(CAMPAIGN.newYearAt);
  assert.equal(midnight, Date.parse('2026-12-31T23:00:00Z'));
  assert.equal(midnight, Date.parse('2026-12-31T18:00:00-05:00'));
  assert.equal(getState(midnight - 1), 'december');
  assert.equal(getState(midnight), 'january');
  assert.deepEqual(getCountdown(midnight - ((2 * 24 + 3) * 60 + 4) * 60000), [2, 3, 4, 0]);
  assert.deepEqual(getCountdown(midnight - 1), [0, 0, 0, 0]);
  assert.deepEqual(getCountdown(midnight + 60000), [0, 0, 0, 0]);
});

test('each language has a holiday booking message with the correct number and no implied confirmation', () => {
  for (const language of ['sr', 'en', 'ru']) {
    const url = new URL(bookingUrl(language));
    assert.equal(url.origin, 'https://wa.me');
    assert.equal(url.pathname, '/381613166770');
    assert.equal(url.searchParams.get('text'), COPY[language].message);
    assert.ok(COPY[language].december !== COPY[language].january);
    assert.ok(COPY[language].note.length > 10);
    assert.equal(COPY[language].units.length, 4);
    assert.match(COPY[language].badge, /LIMITED/);
  }
  assert.equal(bookingUrl('unknown'), bookingUrl('sr'));
  assert.equal(COPY.sr.cta, 'Rezerviši dadilju za praznike');
});

test('all homepages keep the original hero as the no-JavaScript and post-campaign fallback', () => {
  for (const file of ['index.html', 'en.html', 'ru.html']) {
    const html = readFileSync(new URL('../' + file, import.meta.url), 'utf8');
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.match(html, /class="hero-section"/);
    assert.match(html, /class="hero-image__photo"/);
    assert.match(html, /href="\/holiday.css\?v=20261210"/);
    assert.match(html, /src="\/holiday-campaign.js\?v=20261210"/);
    assert.ok(html.indexOf('/holiday-campaign.js') < html.indexOf('src="script.js"'));
  }
});

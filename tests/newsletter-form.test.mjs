import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');

test('only the provider success state notifies the parent, once and without personal data', () => {
  let success = false;
  let changed;
  let disconnected = false;
  const messages = [];
  const panel = { classList: { contains: name => name === 'sib-form-message-panel--active' && success } };
  const context = {
    window: { parent: { postMessage: (data, origin) => messages.push({ data, origin }) } },
    location: { origin: 'https://babyguard.rs' },
    document: { getElementById: name => name === 'success-message' ? panel : null },
    MutationObserver: class {
      constructor(callback) { changed = callback; }
      observe(target, options) { assert.equal(target, panel); assert.equal(options.attributes, true); }
      disconnect() { disconnected = true; }
    }
  };
  vm.runInNewContext(read('newsletter-form.js'), context);
  changed();
  assert.equal(messages.length, 0, 'rendering and errors do not imply success');
  success = true;
  changed();
  changed();
  assert.equal(messages.length, 1);
  assert.equal(messages[0].origin, 'https://babyguard.rs');
  assert.equal(messages[0].data.type, 'babyguard:newsletter-submitted');
  assert.deepEqual(Object.keys(messages[0].data), ['type']);
  assert.equal(disconnected, true);
});

test('embedded form retains the live provider endpoint, optional consent, honeypot and CAPTCHA', () => {
  const html = read('newsletter-form.html');
  const config = read('newsletter-config.js');
  const formUrl = config.match(/formUrl: '([^']+)'/)[1];
  const action = html.match(/action="([^"]+)"/)[1];
  assert.equal(action, formUrl.replace('/serve/', '/v2/serve/'));
  assert.match(html, /name="EMAIL"/);
  assert.match(html, /name="email_address_check"/);
  assert.match(html, /class="g-recaptcha sib-visible-recaptcha"/);
  const optIn = html.match(/<input\b[^>]*name="OPT_IN"[^>]*>/)[0];
  assert.doesNotMatch(optIn, /\b(?:required|checked)\b/);
  assert.match(html, /https:\/\/sibforms.com\/forms\/end-form\/build\/main.js/);
  assert.match(html, /src="\/newsletter-form.js\?v=20261210"/);
});

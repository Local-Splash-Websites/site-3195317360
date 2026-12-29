// Run: node --test tests/ls-form.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const script = fs.readFileSync(path.join(__dirname, '../src/assets/js/ls-form.js'), 'utf8');

const cases = [
  ['HTTP 200, JSON ok:true', true, { ok: true }, true],
  ['HTTP 200, HTML (invalid JSON)', true, undefined, false],
  ['HTTP 204, empty body', true, undefined, false],
  ['HTTP 200, JSON without ok', true, {}, false],
  ['HTTP 200, JSON null', true, null, false],
  ['HTTP 200, explicit rejection', true, { ok:false, message: 'Rejected' }, false],
  ['HTTP 200, string rather than Boolean true', true, { ok:'true' }, false],
  ['HTTP 502, JSON ok:true', false, { ok:true }, false],
  ['Network failure', false, null, false],
];

for (const [name, httpOk, body, success] of cases) {
  test(name, async () => {
    let submit, resets = 0, calls = 0;
    const destinations = [];
    const button = { disabled: false };
    const successBox = { hidden: true, style: {} };
    const errorBox = { hidden: true, style: {}, textContent: '' };
    const timestamp = {};
    const form = {
      style: {},
      querySelector(selector) {
        if (selector.includes('ts')) return timestamp;
        if (selector.includes('submit')) return button;
        if (selector === '.dmform-success') return successBox;
        if (selector === '.dmform-error') return errorBox;
        return null;
      },
      closest() { return this; },
      contains() { return true; },
      addEventListener(_, listener) { submit = listener; },
      getAttribute() { return '/v1/lead'; },
      reset() { resets++; },
      appendChild() {},
    };
    const document = {
      querySelectorAll() { return [form]; },
      createElement() { return { style: {}, setAttribute() {} }; },
    };
    const fetch = () => {
      calls++;
      if (name === 'Network failure') return Promise.reject(new Error('offline'));
      return Promise.resolve({
        ok: httpOk,
        json: () => body === undefined ? Promise.reject(new Error('invalid JSON')) : Promise.resolve(body),
      });
    };
    vm.runInNewContext(script, {
      document, fetch,
      window: { location: { assign: (url) => destinations.push(url) } },
      URLSearchParams: class {}, FormData: class {},
    });
    submit({ preventDefault() {} });
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(calls, 1);
    assert.equal(button.disabled, false);
    assert.equal(resets, success ? 1 : 0);
    assert.deepEqual(destinations, success ? ['/thank-you/'] : []);
    if (success) {
      assert.equal(successBox.hidden, false);
    } else {
      assert.equal(errorBox.hidden, false);
      assert.ok(errorBox.textContent.length > 0);
      if (body?.message) assert.equal(errorBox.textContent, body.message);
    }
  });
}

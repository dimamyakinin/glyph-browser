const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const worker = fs.readFileSync(path.join(__dirname, '../new-tab/startup-worker.js'), 'utf8');

async function run(batches, { fail = false, repeat = false } = {}) {
  const updates = [], queries = [], logs = [];
  const listeners = {};
  let calls = 0;
  const context = vm.createContext({
    chrome: {
      tabs: {
        query: async (filter) => {
          queries.push(filter);
          if (fail) throw new Error('test failure');
          return batches[Math.min(calls++, batches.length - 1)];
        },
        update: async (id, value) => updates.push({ id, ...value })
      },
      runtime: {
        getURL: (file) => `chrome-extension://test/${file}`,
        onStartup: { addListener: (fn) => { listeners.start = fn; } },
        onInstalled: { addListener: (fn) => { listeners.install = fn; } }
      }
    },
    console: { debug: (message) => logs.push(message) },
    setTimeout: (callback) => queueMicrotask(callback)
  });
  vm.runInContext(worker, context);
  if (repeat) { listeners.start(); listeners.install(); }
  await vm.runInContext('startupTask', context);
  return { updates, queries, logs };
}
const tab = (overrides = {}) => ({ id: 7, active: true, pinned: false, incognito: false, url: 'chrome://newtab/', ...overrides });
for (const url of ['chrome://newtab/', 'chrome://new-tab-page/', 'chrome-search://local-ntp/local-ntp.html']) {
  test(`repairs stock URL ${url}`, async () => {
    const result = await run([[tab({ url })]]);
    assert.deepEqual(result.updates, [{ id: 7, url: 'chrome-extension://test/index.html' }]);
    assert.equal(result.queries[0].pinned, false);
    assert.equal(result.queries[0].windowType, 'normal');
  });
}
for (const [name, tabs] of Object.entries({
  'restored site': [tab({ url: 'https://example.com/' })],
  'pending site navigation': [tab({ pendingUrl: 'https://example.com/' })],
  'already on Glyph': [tab({ url: 'chrome-extension://test/index.html' })],
  'pinned tab guard': [tab({ pinned: true })],
  'inactive tab': [tab({ active: false })],
  'incognito': [tab({ incognito: true })],
  'multiple ordinary tabs': [tab(), tab({ id: 8 })]
})) {
  test(`preserves ${name}`, async () => assert.equal((await run([tabs])).updates.length, 0));
}
test('waits for URL then repairs once', async () => {
  const result = await run([[], [tab({ url: '' })], [tab()]]);
  assert.equal(result.queries.length, 3);
  assert.equal(result.updates.length, 1);
});
test('stops after twenty attempts without a URL', async () => {
  const result = await run([[]]);
  assert.equal(result.queries.length, 20);
  assert.equal(result.updates.length, 0);
});
test('startup and install events share one repair', async () => {
  const result = await run([[tab()]], { repeat: true });
  assert.equal(result.queries.length, 1);
  assert.equal(result.updates.length, 1);
});
test('API errors are caught without navigation', async () => {
  const result = await run([], { fail: true });
  assert.deepEqual(result.logs, ['test failure']);
  assert.equal(result.updates.length, 0);
});

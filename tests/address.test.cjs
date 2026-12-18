const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../new-tab/new-tab.js'), 'utf8');
const element = { addEventListener() {} };
const context = vm.createContext({ URL, Intl, Date,
  document: { querySelector: () => ({ ...element }), addEventListener() {} }, setInterval() {}
});
vm.runInContext(source, context);
const address = (value) => context.getWebAddress(value);
for (const [input, expected] of [
  ['example.com', 'https://example.com/'],
  ['https://example.com/path?q=1', 'https://example.com/path?q=1'],
  ['http://localhost:3000', 'http://localhost:3000/'],
  ['localhost:3000/path', 'https://localhost:3000/path'],
  ['[::1]:8080', 'https://[::1]:8080/'],
  ['запрос в поиске', null], ['hello', null],
  ['https://user:password@example.com', null], ['javascript:alert(1)', null]
]) test(`address/search classification: ${input}`, () => assert.equal(address(input), expected));

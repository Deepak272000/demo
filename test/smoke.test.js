const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');

test('index page exists', () => {
  assert.ok(fs.existsSync('src/index.html'));
});
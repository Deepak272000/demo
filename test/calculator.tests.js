const test = require('node:test');
const assert = require('node:assert');
const { monthlyPayment } = require('../src/calculator');

test('standard 30-year mortgage', () => {
  assert.strictEqual(monthlyPayment(200000, 5, 30), 1073.64);
});

test('zero interest rate divides evenly', () => {
  assert.strictEqual(monthlyPayment(12000, 0, 1), 1000);
});

test('rejects invalid input', () => {
  assert.throws(() => monthlyPayment(-1000, 5, 30));
  assert.throws(() => monthlyPayment(1000, 5, 0));
  assert.throws(() => monthlyPayment('abc', 5, 30));
});
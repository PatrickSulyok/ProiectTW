const test = require('node:test');
const assert = require('node:assert/strict');
const { validateTask, isValidDate, validId } = require('../src/validation');

test('acceptă un task valid', () => {
  assert.deepEqual(validateTask({ title: '  Seminar TW  ', priority: 'high' }).value,
    { title: 'Seminar TW', priority: 'high' });
});
test('respinge titlul gol', () => {
  assert.match(validateTask({ title: '  ' }).error, /Titlul/);
});
test('respinge prioritatea invalidă', () => {
  assert.match(validateTask({ title: 'Test', priority: 'urgent' }).error, /Prioritatea/);
});
test('verifică date calendaristice reale', () => {
  assert.equal(isValidDate('2026-02-29'), false);
  assert.equal(isValidDate('2028-02-29'), true);
});
test('validează identificatorii', () => {
  assert.equal(validId('12'), true);
  assert.equal(validId('0'), false);
  assert.equal(validId('abc'), false);
});
test('respinge modificările goale', () => {
  assert.match(validateTask({}, { partial: true }).error, /cel puțin/);
});

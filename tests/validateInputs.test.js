import assert from 'node:assert/strict';
import test from 'node:test';
import { validateInputs } from '../src/utils/validateInputs.js';

const validInputs = {
  amount: '500000',
  interestRate: '8.5',
  tenure: '5',
  tenureUnit: 'years',
};

test('parses the numeric inputs and converts years to months', () => {
  const result = validateInputs(validInputs);

  assert.deepEqual(result.errors, {});
  assert.deepEqual(result.values, { principal: 500000, annualRate: 8.5, months: 60 });
});

test('accepts a term in months and an explicit zero interest rate', () => {
  const result = validateInputs({
    ...validInputs,
    interestRate: '0',
    tenure: '18',
    tenureUnit: 'months',
  });

  assert.deepEqual(result.errors, {});
  assert.deepEqual(result.values, { principal: 500000, annualRate: 0, months: 18 });
});

test('reports each blank numeric field, including the annual rate', () => {
  const result = validateInputs({ ...validInputs, amount: '', interestRate: ' ', tenure: '' });

  assert.deepEqual(Object.keys(result.errors), ['amount', 'interestRate', 'tenure']);
});

test('rejects negative amounts and rates, and fractional tenures', () => {
  const result = validateInputs({ ...validInputs, amount: '-1', interestRate: '-2', tenure: '1.5' });

  assert.deepEqual(Object.keys(result.errors), ['amount', 'interestRate', 'tenure']);
});

test('rejects non-finite inputs, an unsafe month count, and an unknown unit', () => {
  const result = validateInputs({ ...validInputs, amount: 'Infinity', interestRate: 'NaN', tenureUnit: 'weeks' });
  const longTerm = validateInputs({ ...validInputs, tenure: String(Number.MAX_SAFE_INTEGER) });

  assert.deepEqual(Object.keys(result.errors), ['amount', 'interestRate', 'tenureUnit']);
  assert.ok(longTerm.errors.tenure);
});

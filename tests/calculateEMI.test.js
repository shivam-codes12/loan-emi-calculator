import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateEMI } from '../src/utils/calculateEMI.js';

test('calculates a fixed-rate EMI and the full repayment breakdown', () => {
  const summary = calculateEMI({ principal: 1000000, annualRate: 10, months: 120 });

  assert.equal(summary.monthlyPayment.toFixed(2), '13215.07');
  assert.equal(summary.totalInterest.toFixed(2), '585808.84');
  assert.equal(summary.totalPayment.toFixed(2), '1585808.84');
  assert.equal(summary.principal, 1000000);
  assert.equal(summary.months, 120);
});

test('divides the principal by the term for a zero-interest loan', () => {
  const summary = calculateEMI({ principal: 1000, annualRate: 0, months: 3 });

  assert.equal(summary.monthlyPayment, 1000 / 3);
  assert.equal(summary.totalInterest, 0);
  assert.equal(summary.totalPayment, 1000);
});

test('includes exactly one month of interest for a one-month term', () => {
  const summary = calculateEMI({ principal: 10000, annualRate: 12, months: 1 });

  assert.equal(summary.monthlyPayment.toFixed(2), '10100.00');
  assert.equal(summary.totalInterest.toFixed(2), '100.00');
});

test('remains accurate when the annual interest rate is very small', () => {
  const summary = calculateEMI({ principal: 120000, annualRate: 1e-16, months: 12 });

  assert.equal(summary.monthlyPayment.toFixed(2), '10000.00');
  assert.equal(summary.totalInterest.toFixed(2), '0.00');
});

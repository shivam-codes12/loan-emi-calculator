export function validateInputs({ amount, interestRate, tenure, tenureUnit }) {
  const errors = {};
  const principal = Number(amount);
  const annualRate = Number(interestRate);
  const term = Number(tenure);
  const months = tenureUnit === 'years' ? term * 12 : term;

  if (!Number.isFinite(principal) || principal < 0.01) {
    errors.amount = 'Enter a loan amount of at least ₹0.01.';
  }

  if (String(interestRate ?? '').trim() === '' || !Number.isFinite(annualRate) || annualRate < 0) {
    errors.interestRate = 'Enter an annual interest rate of 0% or more.';
  }

  if (!Number.isSafeInteger(term) || term < 1 || !Number.isSafeInteger(months)) {
    errors.tenure = 'Enter a valid tenure in whole months or years.';
  }

  if (tenureUnit !== 'months' && tenureUnit !== 'years') {
    errors.tenureUnit = 'Choose months or years.';
  }

  return { errors, values: { principal, annualRate, months } };
}

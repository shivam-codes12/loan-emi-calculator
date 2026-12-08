export function calculateEMI({ principal, annualRate, months }) {
  const monthlyRate = annualRate / 1200;

  // log1p and expm1 keep the denominator accurate at very small rates.
  const monthlyPayment = monthlyRate === 0
    ? principal / months
    : principal * (monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate)));

  const totalPayment = monthlyRate === 0
    ? principal
    : Math.max(principal, monthlyPayment * months);

  return {
    monthlyPayment,
    principal,
    totalInterest: totalPayment - principal,
    totalPayment,
    months,
  };
}

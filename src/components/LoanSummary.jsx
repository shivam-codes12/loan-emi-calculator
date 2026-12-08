const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});

const number = new Intl.NumberFormat('en-IN');

export default function LoanSummary({ summary, isOutdated }) {
  const { monthlyPayment, principal, totalInterest, totalPayment, months } = summary;
  const principalShare = (principal / totalPayment) * 100;

  return (
    <section
      aria-labelledby="repayment-title"
      className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
    >
      <h2 id="repayment-title" className="text-xl font-semibold tracking-tight">
        Repayment summary
      </h2>
      <p role="status" className="mt-1 text-sm leading-relaxed text-slate-600">
        {isOutdated ? 'Recalculate to update this estimate.' : 'Based on your last calculation.'}
      </p>

      <div className="mt-6 rounded-xl bg-indigo-800 px-5 py-5 text-white sm:px-6" aria-live="polite">
        <p className="text-sm font-medium text-indigo-100">Monthly EMI</p>
        <p className="mt-1 text-3xl font-bold tracking-tight wrap-anywhere tabular-nums sm:text-4xl">
          {currency.format(monthlyPayment)}
        </p>
        <p className="mt-1 text-sm text-indigo-100">
          {number.format(months)} monthly {months === 1 ? 'payment' : 'payments'}
        </p>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold text-slate-900">Payment breakdown</h3>
        <div aria-hidden="true" className="mt-3 flex h-2 overflow-hidden rounded-full bg-indigo-200">
          <div className="rounded-full bg-indigo-700" style={{ width: `${principalShare}%` }} />
        </div>

        <dl className="mt-3 text-sm tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
            <dt className="flex items-center gap-2 text-slate-600">
              <span aria-hidden="true" className="size-2 rounded-full bg-indigo-700" />
              Loan principal
            </dt>
            <dd className="ml-auto min-w-0 text-right font-medium wrap-anywhere">
              {currency.format(principal)}
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
            <dt className="flex items-center gap-2 text-slate-600">
              <span aria-hidden="true" className="size-2 rounded-full bg-indigo-200" />
              Total interest
            </dt>
            <dd className="ml-auto min-w-0 text-right font-medium wrap-anywhere">
              {currency.format(totalInterest)}
            </dd>
          </div>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-slate-200 pt-3 font-semibold">
            <dt>Total repayment</dt>
            <dd className="ml-auto min-w-0 text-right wrap-anywhere">
              {currency.format(totalPayment)}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

const labelClass = 'mb-2 block text-sm font-semibold text-slate-800';
const unitClass = 'pointer-events-none absolute inset-y-0 flex items-center text-sm font-medium text-slate-500';

function inputClass(error) {
  const border = error
    ? 'border-red-600 focus:border-red-600 focus:ring-red-200'
    : 'border-slate-300 hover:border-slate-400 focus:border-indigo-600 focus:ring-indigo-200';

  return `min-h-12 w-full min-w-0 rounded-lg border bg-white text-base tabular-nums text-slate-900 focus:ring-2 focus:outline-none ${border}`;
}

export default function LoanForm({
  inputs,
  errors,
  formError,
  canReset,
  onChange,
  onSubmit,
  onReset,
}) {
  return (
    <section
      aria-labelledby="loan-details-title"
      className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
    >
      <h2 id="loan-details-title" className="text-xl font-semibold tracking-tight">
        Loan details
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">
        Change the example values to estimate your own loan.
      </p>

      <form className="mt-6 space-y-5" onSubmit={onSubmit} noValidate>
        <div>
          <label className={labelClass} htmlFor="amount">Loan amount (INR)</label>
          <div className="relative">
            <span aria-hidden="true" className={`${unitClass} left-3`}>₹</span>
            <input
              id="amount"
              name="amount"
              type="number"
              inputMode="decimal"
              min="0.01"
              step="any"
              required
              value={inputs.amount}
              onChange={onChange}
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? 'amount-error' : undefined}
              className={`${inputClass(errors.amount)} pr-3 pl-8`}
            />
          </div>
          {errors.amount && <p id="amount-error" role="alert" className="mt-1.5 text-sm text-red-700">{errors.amount}</p>}
        </div>

        <div>
          <label className={labelClass} htmlFor="interestRate">Annual interest rate (%)</label>
          <div className="relative">
            <input
              id="interestRate"
              name="interestRate"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              required
              value={inputs.interestRate}
              onChange={onChange}
              aria-invalid={Boolean(errors.interestRate)}
              aria-describedby={errors.interestRate ? 'interest-rate-error' : undefined}
              className={`${inputClass(errors.interestRate)} pr-9 pl-3`}
            />
            <span aria-hidden="true" className={`${unitClass} right-3`}>%</span>
          </div>
          {errors.interestRate && <p id="interest-rate-error" role="alert" className="mt-1.5 text-sm text-red-700">{errors.interestRate}</p>}
        </div>

        <div>
          <label className={labelClass} htmlFor="tenure">Loan tenure</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              id="tenure"
              name="tenure"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              required
              value={inputs.tenure}
              onChange={onChange}
              aria-invalid={Boolean(errors.tenure)}
              aria-describedby="tenure-message"
              className={`${inputClass(errors.tenure)} px-3`}
            />
            <label className="sr-only" htmlFor="tenureUnit">Tenure unit</label>
            <select
              id="tenureUnit"
              name="tenureUnit"
              value={inputs.tenureUnit}
              onChange={onChange}
              aria-invalid={Boolean(errors.tenureUnit)}
              aria-describedby={errors.tenureUnit ? 'tenure-message' : undefined}
              className={`${inputClass(errors.tenureUnit)} px-3`}
            >
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
          <p
            id="tenure-message"
            role={errors.tenure || errors.tenureUnit ? 'alert' : undefined}
            className={`mt-1.5 text-sm ${errors.tenure || errors.tenureUnit ? 'text-red-700' : 'text-slate-500'}`}
          >
            {errors.tenure || errors.tenureUnit || 'Use whole months or years.'}
          </p>
        </div>

        {formError && <p role="alert" className="text-sm text-red-700">{formError}</p>}

        <div className="flex flex-col gap-2 pt-1 sm:flex-row">
          <button
            type="submit"
            className="min-h-12 flex-1 cursor-pointer rounded-lg bg-indigo-700 px-5 text-sm font-semibold text-white hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:bg-indigo-900"
          >
            Calculate EMI
          </button>
          <button
            type="button"
            disabled={!canReset}
            onClick={onReset}
            className="min-h-12 cursor-pointer rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 enabled:hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 enabled:active:bg-slate-100 disabled:cursor-default disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-500"
          >
            Restore example
          </button>
        </div>
      </form>
    </section>
  );
}

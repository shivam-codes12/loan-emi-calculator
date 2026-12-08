import EMICalculator from './components/EMICalculator.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3 font-semibold tracking-tight">
            <span
              aria-hidden="true"
              className="flex size-9 items-end justify-center gap-0.5 rounded-lg bg-indigo-700 pb-2.5"
            >
              <span className="h-1.5 w-1 rounded-sm bg-indigo-200" />
              <span className="h-2.5 w-1 rounded-sm bg-indigo-200" />
              <span className="h-3.5 w-1 rounded-sm bg-white" />
            </span>
            Credit Samadhaan
          </div>
          <a
            href="#about-emi"
            className="rounded-sm text-sm font-medium text-indigo-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
          >
            How EMI works
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-8 sm:pt-14">
        <div className="mb-7 sm:mb-9">
          <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            Loan EMI calculator
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Estimate your monthly payment, total interest, and full loan repayment.
          </p>
        </div>

        <EMICalculator />

        <section
          id="about-emi"
          aria-labelledby="about-title"
          className="mt-5 scroll-mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 sm:px-7"
        >
          <h2 id="about-title" className="text-sm font-semibold text-slate-900">
            How EMI works
          </h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600">
            An equated monthly instalment (EMI) is the fixed amount you pay each month
            toward your loan and its interest. The estimate assumes a fixed interest rate
            and excludes fees and other charges.
          </p>
        </section>
      </main>
    </div>
  );
}

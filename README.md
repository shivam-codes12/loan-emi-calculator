# Loan EMI Calculator

Credit Samadhaan Loan EMI Calculator estimates the equated monthly instalment (EMI), total interest, and total repayment of a fixed-rate loan. Enter a loan amount in Indian rupees, an annual interest rate, and a repayment term in months or years. The app calculates the estimate in the browser and formats the results using Indian currency grouping.

## Features

- Shows the monthly EMI, number of payments, loan principal, total interest, and total repayment.
- Displays the principal and interest shares as a proportional bar with the amounts listed below it.
- Supports 0% interest and whole-month or whole-year repayment terms.
- Keeps the last successful estimate visible while you edit the inputs and prompts you to recalculate.
- Starts with a worked example and lets you restore its inputs and results in one step.
- Provides labeled fields, keyboard submission, visible focus states, inline errors, and screen-reader announcements for changes to the estimate.
- Stacks the form above the summary on smaller screens and places them side by side on large screens.

## Technology stack

| Technology | Role |
| --- | --- |
| React 19 and JavaScript ES modules | Render the interface and manage calculator state with `useState`. |
| Vite 8 | Runs the development server and produces the static production build. |
| Tailwind CSS 4 | Styles the interface with utility classes through `@tailwindcss/vite`. |
| HTML5 | Provides the page entry point and native form controls. |
| ESLint and Node.js's built-in test runner | Check source code and test the calculation and validation utilities. |
| Git and GitHub | Track source changes locally and support remote repository hosting. |

The app is client-side. Loan inputs and estimates live in React state for the current page session. Reloading the page restores the example.

## Run locally

Use Node.js 22.13 or later in the 22.x release line, or Node.js 24 or later. npm is included with Node.js. Run the following from the `loan-emi-calculator/` folder.

```bash
npm ci
npm run dev
```

Open the address printed by Vite. The default is [http://localhost:5173/](http://localhost:5173/). If Vite selects another port, use the address shown in the terminal. Press **Ctrl+C** in that terminal to stop the server.

## Use the calculator

1. Enter the **Loan amount (INR)** without currency symbols or commas.
2. Enter the **Annual interest rate (%)** as a percentage. For example, enter `8.5` for 8.5% or `0` for a loan with zero interest.
3. Enter a whole number for **Loan tenure** and choose **Years** or **Months**. For a term such as 1½ years, enter `18` and choose **Months**.
4. Select **Calculate EMI** or press **Enter** from a numeric field to update the repayment summary.
5. Select **Restore example** to return to the starting values and move focus back to the loan amount.

### Input validation

| Field | Accepted values |
| --- | --- |
| Loan amount | A finite number of at least ₹0.01. |
| Annual interest rate | A finite percentage of 0 or more. The field requires a value even for 0% interest. |
| Loan tenure | A positive whole number. The term converted to months must fit within JavaScript's safe-integer range. |
| Tenure unit | Years or months. Years are multiplied by 12 before calculation. |

An invalid submission shows field-level feedback and moves focus to the first invalid field. If the repayment total exceeds the numeric range JavaScript can represent, the form asks for smaller loan values. The previous estimate stays visible in both cases.

### Worked example

The app opens with a ₹5,00,000 loan at 8.5% annual interest for five years.

| Result | Value |
| --- | ---: |
| Monthly payments | 60 |
| Monthly EMI | ₹10,258.27 |
| Loan principal | ₹5,00,000.00 |
| Total interest | ₹1,15,495.94 |
| Total repayment | ₹6,15,495.94 |

## Calculation

An EMI is the fixed amount paid monthly toward the loan principal and interest. Let `P` be the principal, `r` the monthly interest rate as a decimal, and `n` the number of monthly payments.

```text
r = annual interest rate (%) / 1200
EMI = P × r / (1 − (1 + r)^(-n))    when r > 0
EMI = P / n                        when r = 0

Total repayment = EMI × n
Total interest = total repayment − P
```

The implementation uses `Math.log1p` and `Math.expm1` to evaluate the formula accurately for very small positive rates. For 0% interest, total repayment equals the principal. The app uses the unrounded payment to calculate totals and displays currency to two decimal places, so multiplying the displayed EMI by the term can give a slightly different total.

The estimate assumes equal monthly payments and a constant interest rate over the full term. Fees, other charges, and lender-specific rounding are excluded.

## Project layout

```text
loan-emi-calculator/
├── public/
│   └── .gitkeep
├── src/
│   ├── components/
│   │   ├── EMICalculator.jsx
│   │   ├── LoanForm.jsx
│   │   └── LoanSummary.jsx
│   ├── utils/
│   │   ├── calculateEMI.js
│   │   └── validateInputs.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   ├── calculateEMI.test.js
│   └── validateInputs.test.js
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

| File | Responsibility |
| --- | --- |
| [`src/main.jsx`](src/main.jsx) | Mounts React and imports the Tailwind stylesheet. |
| [`src/App.jsx`](src/App.jsx) | Renders the page layout, calculator, and explanation of EMI. |
| [`EMICalculator.jsx`](src/components/EMICalculator.jsx) | Stores the current inputs, the last successful calculation, and the form errors. |
| [`LoanForm.jsx`](src/components/LoanForm.jsx) | Renders controlled inputs, validation messages, and calculate and restore buttons. |
| [`LoanSummary.jsx`](src/components/LoanSummary.jsx) | Formats results in INR and displays the repayment breakdown. |
| [`validateInputs.js`](src/utils/validateInputs.js) | Parses the form values, validates them, and converts the term into months. |
| [`calculateEMI.js`](src/utils/calculateEMI.js) | Computes the EMI and totals from the validated numbers. |
| [`vite.config.js`](vite.config.js) and [`src/index.css`](src/index.css) | Register the React and Tailwind plugins with Vite and import Tailwind. |

When a user submits the form, `EMICalculator` checks the current values with `validateInputs`. It passes valid numbers to `calculateEMI`, saves the result alongside the submitted inputs, and passes the result to `LoanSummary`. Keeping the formatted display separate from the calculation lets both utilities be tested with plain JavaScript.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm ci` | Installs the dependency versions recorded in `package-lock.json`. |
| `npm run dev` | Starts Vite with live reload for local development. |
| `npm test` | Runs both utility test files with Node.js's built-in test runner. |
| `npm run lint` | Runs ESLint on the project. |
| `npm run build` | Generates the production site in `dist/`. |
| `npm run preview` | Serves the built site locally for inspection after a build. |

## Testing

The test suite covers a standard fixed-rate loan, 0% interest, a one-month loan, very small positive rates, years-to-months conversion, and invalid inputs such as blank fields, negative values, fractional terms, and unsafe month counts.

| Browser check | Expected behavior |
| --- | --- |
| Load the calculator | The worked example shows a monthly EMI of ₹10,258.27. |
| Submit ₹1,20,000 at 0% for 12 months | The EMI is ₹10,000.00, interest is ₹0.00, and total repayment is ₹1,20,000.00. |
| Clear the amount and submit | A validation message appears, the amount field receives focus, and the last estimate remains visible. |
| Change an input and restore the example | The estimate prompts for recalculation after the edit. Restoring clears the prompt and returns the starting inputs and summary. |
| Resize to a narrow mobile viewport | The summary appears below the form, with no horizontal scrolling at 320 px. |

## Production build and hosting

Run these commands to check the production build locally.

```bash
npm run build
npm run preview
```

Open the preview URL printed by Vite. To host the app, publish the contents of `dist/` to a static host. Vite uses relative asset paths through `base: './'`, so this single-page build can load under a repository subpath.

For GitHub Pages, use a GitHub Actions workflow that runs `npm ci` and `npm run build`, then deploys `dist/` as the Pages artifact. Set the workflow's branch trigger to match your repository's default branch. [Sample workflow in Vite's GitHub Pages guide](https://vite.dev/guide/static-deploy.html#github-pages)

## Publish the source to GitHub

To publish the source, first create an empty GitHub repository, then run the following from this project folder. Replace `YOUR_GITHUB_REPOSITORY_URL` with your repository's URL.

```bash
git add .
git commit -m "Add loan EMI calculator"
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin HEAD
```

The commit includes the source, tests, and dependency lockfile. Git ignores installed dependencies and generated build output.

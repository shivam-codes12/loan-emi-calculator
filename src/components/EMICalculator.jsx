import { useState } from 'react';
import { calculateEMI } from '../utils/calculateEMI.js';
import { validateInputs } from '../utils/validateInputs.js';
import LoanForm from './LoanForm.jsx';
import LoanSummary from './LoanSummary.jsx';

const exampleInputs = {
  amount: '500000',
  interestRate: '8.5',
  tenure: '5',
  tenureUnit: 'years',
};

const fields = Object.keys(exampleInputs);
const exampleCalculation = {
  inputs: exampleInputs,
  summary: calculateEMI(validateInputs(exampleInputs).values),
};

export default function EMICalculator() {
  const [inputs, setInputs] = useState(exampleInputs);
  const [calculation, setCalculation] = useState(exampleCalculation);
  const [showErrors, setShowErrors] = useState(false);
  const [formError, setFormError] = useState('');

  const { errors, values } = validateInputs(inputs);
  const isOutdated = fields.some((field) => inputs[field] !== calculation.inputs[field]);
  const canReset = fields.some(
    (field) => inputs[field] !== exampleInputs[field] || calculation.inputs[field] !== exampleInputs[field],
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setInputs((current) => ({ ...current, [name]: value }));
    setFormError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const firstInvalidField = Object.keys(errors)[0];

    if (firstInvalidField) {
      setShowErrors(true);
      event.currentTarget.elements.namedItem(firstInvalidField)?.focus();
      return;
    }

    const summary = calculateEMI(values);
    if (!Number.isFinite(summary.totalPayment)) {
      setFormError('The total is too large to display. Try smaller loan values.');
      return;
    }

    setCalculation({ inputs, summary });
    setShowErrors(false);
    setFormError('');
  }

  function handleReset(event) {
    setInputs(exampleInputs);
    setCalculation(exampleCalculation);
    setShowErrors(false);
    setFormError('');
    event.currentTarget.form.elements.namedItem('amount').focus();
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <LoanForm
        inputs={inputs}
        errors={showErrors ? errors : {}}
        formError={formError}
        canReset={canReset}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onReset={handleReset}
      />
      <LoanSummary summary={calculation.summary} isOutdated={isOutdated} />
    </div>
  );
}

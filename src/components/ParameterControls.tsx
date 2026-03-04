// ABOUTME: Parameter input controls for the financial projection.
// ABOUTME: Renders grouped sliders and number inputs that drive the projection in real-time.

"use client";

import type { ProjectionParameters } from "@/types";

interface Props {
  params: ProjectionParameters;
  onChange: (params: ProjectionParameters) => void;
}

interface ParameterFieldConfig {
  key: keyof ProjectionParameters;
  label: string;
  min: number;
  max: number;
  step: number;
  isPercent?: boolean;
  isCurrency?: boolean;
}

const personalFields: ParameterFieldConfig[] = [
  { key: "currentAge", label: "Current Age", min: 18, max: 80, step: 1 },
  { key: "retirementAge", label: "Retirement Age", min: 18, max: 90, step: 1 },
  { key: "endAge", label: "End Age", min: 50, max: 100, step: 1 },
];

const investmentFields: ParameterFieldConfig[] = [
  {
    key: "investmentBalance",
    label: "Investment Balance",
    min: 0,
    max: 2000000,
    step: 5000,
    isCurrency: true,
  },
  {
    key: "annualContribution",
    label: "Annual Contribution",
    min: 0,
    max: 100000,
    step: 1000,
    isCurrency: true,
  },
  {
    key: "investmentReturnRate",
    label: "Rate of Return",
    min: 0,
    max: 0.2,
    step: 0.005,
    isPercent: true,
  },
];

const loanFields: ParameterFieldConfig[] = [
  {
    key: "loanBalance",
    label: "Loan Balance",
    min: 0,
    max: 1000000,
    step: 5000,
    isCurrency: true,
  },
  {
    key: "loanInterestRate",
    label: "Loan Interest Rate",
    min: 0,
    max: 0.15,
    step: 0.0025,
    isPercent: true,
  },
  {
    key: "loanTermYears",
    label: "Loan Term (years)",
    min: 0,
    max: 30,
    step: 1,
  },
  {
    key: "extraAnnualLoanPayment",
    label: "Extra Annual Loan Payment",
    min: 0,
    max: 50000,
    step: 500,
    isCurrency: true,
  },
];

function displayValue(value: number, config: ParameterFieldConfig): string {
  if (config.isPercent) return `${(value * 100).toFixed(1)}%`;
  if (config.isCurrency) return `$${value.toLocaleString()}`;
  return String(value);
}

function ParameterField({
  config,
  value,
  onValueChange,
}: {
  config: ParameterFieldConfig;
  value: number;
  onValueChange: (key: keyof ProjectionParameters, value: number) => void;
}) {
  const inputId = `param-${config.key}`;

  return (
    <div className="mb-3">
      <div className="flex justify-between items-baseline mb-1">
        <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
          {config.label}
        </label>
        <span className="text-sm text-gray-500 tabular-nums">
          {displayValue(value, config)}
        </span>
      </div>
      <input
        id={inputId}
        type="range"
        min={config.min}
        max={config.max}
        step={config.step}
        value={value}
        onChange={(e) =>
          onValueChange(config.key, parseFloat(e.target.value))
        }
        className="w-full"
      />
    </div>
  );
}

export function ParameterControls({ params, onChange }: Props) {
  function handleChange(key: keyof ProjectionParameters, value: number) {
    onChange({ ...params, [key]: value });
  }

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-800">Personal</h3>
        {personalFields.map((config) => (
          <ParameterField
            key={config.key}
            config={config}
            value={params[config.key]}
            onValueChange={handleChange}
          />
        ))}
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-800">
          Investments
        </h3>
        {investmentFields.map((config) => (
          <ParameterField
            key={config.key}
            config={config}
            value={params[config.key]}
            onValueChange={handleChange}
          />
        ))}
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-800">Loan</h3>
        {loanFields.map((config) => (
          <ParameterField
            key={config.key}
            config={config}
            value={params[config.key]}
            onValueChange={handleChange}
          />
        ))}
      </section>
    </div>
  );
}

// ABOUTME: Parameter input controls for the financial projection.
// ABOUTME: Renders grouped text inputs that drive the projection in real-time.

"use client";

import type { ProjectionParameters } from "@/types";
import { calculateMonthlyLoanPayment } from "@/lib/calculate";
import { formatCurrency } from "@/lib/format";

interface Props {
  params: ProjectionParameters;
  onChange: (params: ProjectionParameters) => void;
}

interface ParameterFieldConfig {
  key: keyof ProjectionParameters;
  label: string;
  step: number;
  isPercent?: boolean;
  isCurrency?: boolean;
}

const personalFields: ParameterFieldConfig[] = [
  { key: "currentAge", label: "Current Age", step: 1 },
  { key: "retirementAge", label: "Retirement Age", step: 1 },
  { key: "endAge", label: "End Age", step: 1 },
];

const budgetFields: ParameterFieldConfig[] = [
  { key: "annualIncome", label: "Annual Income", step: 1000, isCurrency: true },
  { key: "annualSpending", label: "Annual Spending", step: 1000, isCurrency: true },
  { key: "extraAnnualLoanPayment", label: "Extra Annual Loan Payment", step: 500, isCurrency: true },
];

const investmentFields: ParameterFieldConfig[] = [
  { key: "investmentBalance", label: "Investment Balance", step: 1000, isCurrency: true },
  { key: "investmentReturnRate", label: "Rate of Return", step: 0.005, isPercent: true },
];

const retirementFields: ParameterFieldConfig[] = [
  { key: "annualRetirementDrawdown", label: "Retirement Drawdown", step: 1000, isCurrency: true },
];

const loanFields: ParameterFieldConfig[] = [
  { key: "loanBalance", label: "Loan Balance", step: 1000, isCurrency: true },
  { key: "loanInterestRate", label: "Loan Interest Rate", step: 0.0025, isPercent: true },
  { key: "loanTermYears", label: "Loan Term (years)", step: 1 },
];

function toDisplayValue(value: number, config: ParameterFieldConfig): string {
  if (config.isPercent) return (value * 100).toFixed(1);
  return String(value);
}

function fromDisplayValue(displayValue: string, config: ParameterFieldConfig): number {
  const num = parseFloat(displayValue);
  if (isNaN(num)) return 0;
  if (config.isPercent) return num / 100;
  return num;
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
    <div className="mb-1.5 flex items-center gap-2">
      <label htmlFor={inputId} className="text-xs text-gray-700 whitespace-nowrap min-w-[110px]">
        {config.label}
      </label>
      <div className="flex items-center gap-1 flex-1">
        {config.isCurrency && <span className="text-xs text-gray-500">$</span>}
        <input
          id={inputId}
          type="number"
          step={config.isPercent ? 0.1 : config.step}
          value={toDisplayValue(value, config)}
          onChange={(e) =>
            onValueChange(config.key, fromDisplayValue(e.target.value, config))
          }
          className="w-full border border-gray-300 rounded px-2 py-0.5 text-xs tabular-nums"
        />
        {config.isPercent && <span className="text-xs text-gray-500">%</span>}
      </div>
    </div>
  );
}

function derivedInvestmentContribution(params: ProjectionParameters): number {
  const monthlyPayment = calculateMonthlyLoanPayment(
    params.loanBalance,
    params.loanInterestRate,
    params.loanTermYears
  );
  const annualMandatory = monthlyPayment * 12;
  return Math.max(
    0,
    params.annualIncome - params.annualSpending - annualMandatory - params.extraAnnualLoanPayment
  );
}

export function ParameterControls({ params, onChange }: Props) {
  function handleChange(key: keyof ProjectionParameters, value: number) {
    onChange({ ...params, [key]: value });
  }

  const investedPerYear = derivedInvestmentContribution(params);

  return (
    <div className="space-y-3">
      <section>
        <h3 className="text-sm font-medium mb-1.5 text-gray-800">Personal</h3>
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
        <h3 className="text-sm font-medium mb-1.5 text-gray-800">
          Income & Budget
        </h3>
        {budgetFields.map((config) => (
          <ParameterField
            key={config.key}
            config={config}
            value={params[config.key]}
            onValueChange={handleChange}
          />
        ))}
        <div className="mb-1.5 pt-1 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Invested per year:{" "}
            <span className="font-medium text-green-600">
              {formatCurrency(investedPerYear)}
            </span>
          </p>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-medium mb-1.5 text-gray-800">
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
        <h3 className="text-sm font-medium mb-1.5 text-gray-800">
          Retirement
        </h3>
        {retirementFields.map((config) => (
          <ParameterField
            key={config.key}
            config={config}
            value={params[config.key]}
            onValueChange={handleChange}
          />
        ))}
      </section>

      <section>
        <h3 className="text-sm font-medium mb-1.5 text-gray-800">Loan</h3>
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

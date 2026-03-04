// ABOUTME: Self-contained financial projection card with controls, chart, and table.
// ABOUTME: Owns its own parameter state; multiple cards can be stacked independently.

"use client";

import { useState } from "react";
import { ParameterControls } from "@/components/ParameterControls";
import { ProjectionChart } from "@/components/ProjectionChart";
import { ProjectionTable } from "@/components/ProjectionTable";
import { calculateProjection } from "@/lib/calculate";
import type { ProjectionParameters } from "@/types";

const DEFAULT_PARAMS: ProjectionParameters = {
  currentAge: 34,
  endAge: 90,
  retirementAge: 60,
  annualIncome: 120000,
  annualSpending: 65000,
  extraAnnualLoanPayment: 2000,
  investmentBalance: 100000,
  investmentReturnRate: 0.07,
  loanBalance: 400000,
  loanInterestRate: 0.06,
  loanTermYears: 25,
  annualRetirementDrawdown: 40000,
};

interface Props {
  defaultParams?: Partial<ProjectionParameters>;
  onRemove?: () => void;
}

export function ProjectionCard({ defaultParams, onRemove }: Props) {
  const [params, setParams] = useState<ProjectionParameters>({
    ...DEFAULT_PARAMS,
    ...defaultParams,
  });
  const projection = calculateProjection(params);

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <div className="flex justify-between items-start mb-4">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-4 flex-1">
          <aside>
            <ParameterControls params={params} onChange={setParams} />
          </aside>
          <div>
            <ProjectionChart data={projection} />
          </div>
        </div>
        {onRemove && (
          <button
            onClick={onRemove}
            className="ml-4 text-sm text-red-600 hover:text-red-800"
          >
            Remove
          </button>
        )}
      </div>
      <ProjectionTable data={projection} retirementAge={params.retirementAge} />
    </div>
  );
}

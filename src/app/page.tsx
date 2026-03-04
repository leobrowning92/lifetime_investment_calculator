// ABOUTME: Main page that composes all components for the financial projection tool.
// ABOUTME: Owns all parameter state and derives projection data on each render.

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

export default function Home() {
  const [params, setParams] = useState<ProjectionParameters>(DEFAULT_PARAMS);
  const projection = calculateProjection(params);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Lifetime Financial Projection
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        <aside className="bg-white rounded-lg shadow p-5 h-fit">
          <ParameterControls params={params} onChange={setParams} />
        </aside>

        <main className="space-y-6">
          <div className="bg-white rounded-lg shadow p-5">
            <ProjectionChart data={projection} />
          </div>
          <div className="bg-white rounded-lg shadow p-5">
            <ProjectionTable
              data={projection}
              retirementAge={params.retirementAge}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

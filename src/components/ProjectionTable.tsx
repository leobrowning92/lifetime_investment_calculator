// ABOUTME: Yearly financial projection breakdown table.
// ABOUTME: Displays all projection fields with highlighted retirement and loan payoff rows.

"use client";

import { useState } from "react";
import type { YearProjection } from "@/types";
import { formatCurrency } from "@/lib/format";

interface Props {
  data: YearProjection[];
  retirementAge: number;
}

function rowClassName(row: YearProjection, retirementAge: number): string {
  if (row.age === retirementAge) return "bg-blue-50";
  if (row.loanBalanceEnd === 0 && row.loanBalanceStart > 0) return "bg-green-50";
  return "";
}

export function ProjectionTable({ data, retirementAge }: Props) {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div>
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="text-sm text-blue-600 hover:text-blue-800 mb-2"
      >
        {collapsed ? "Show Table" : "Hide Table"}
      </button>
      {!collapsed && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-300 text-left">
                <th className="px-3 py-2">Age</th>
                <th className="px-3 py-2">Year</th>
                <th className="px-3 py-2 text-right">Investments</th>
                <th className="px-3 py-2 text-right">Growth</th>
                <th className="px-3 py-2 text-right">Contribution</th>
                <th className="px-3 py-2 text-right">Drawdown</th>
                <th className="px-3 py-2 text-right">Loan Balance</th>
                <th className="px-3 py-2 text-right">Interest Paid</th>
                <th className="px-3 py-2 text-right">Principal Paid</th>
                <th className="px-3 py-2 text-right">Extra Payment</th>
                <th className="px-3 py-2 text-right">Net Worth</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr
                  key={row.age}
                  className={`border-b border-gray-200 ${rowClassName(row, retirementAge)}`}
                >
                  <td className="px-3 py-1.5 tabular-nums">{row.age}</td>
                  <td className="px-3 py-1.5 tabular-nums">{row.year}</td>
                  <td className="px-3 py-1.5 text-right tabular-nums">
                    {formatCurrency(row.investmentBalanceEnd)}
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums">
                    {formatCurrency(row.investmentGrowth)}
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums">
                    {formatCurrency(row.investmentContribution)}
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums">
                    {formatCurrency(row.investmentDrawdown)}
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums">
                    {formatCurrency(row.loanBalanceEnd)}
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums">
                    {formatCurrency(row.loanInterestPaid)}
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums">
                    {formatCurrency(row.loanPrincipalPaid)}
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums">
                    {formatCurrency(row.extraLoanPayment)}
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums font-medium">
                    {formatCurrency(row.netWorth)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

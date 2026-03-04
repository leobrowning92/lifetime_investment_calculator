// ABOUTME: Line chart showing investment balance, loan balance, and net worth over time.
// ABOUTME: Uses Recharts for reactive visualization driven by projection data.

"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { YearProjection } from "@/types";
import { formatCurrency } from "@/lib/format";

interface Props {
  data: YearProjection[];
}

export function ProjectionChart({ data }: Props) {
  return (
    <div role="region" aria-label="Projection chart" className="w-full h-96">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="age" label={{ value: "Age", position: "insideBottom", offset: -5 }} />
          <YAxis tickFormatter={(v) => formatCurrency(v)} width={100} />
          <Tooltip formatter={(value: number) => formatCurrency(value)} />
          <Legend />
          <Line
            type="monotone"
            dataKey="investmentBalanceEnd"
            name="Investments"
            stroke="#22c55e"
            dot={false}
            strokeWidth={2}
          />
          <Line
            type="monotone"
            dataKey="loanBalanceEnd"
            name="Loan"
            stroke="#ef4444"
            dot={false}
            strokeWidth={2}
          />
          <Line
            type="monotone"
            dataKey="netWorth"
            name="Net Worth"
            stroke="#3b82f6"
            dot={false}
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

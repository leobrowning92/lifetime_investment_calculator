// ABOUTME: Line chart showing investment balance and loan balance over time.
// ABOUTME: Uses Recharts with a toggleable log/linear Y axis scale.

"use client";

import { useState } from "react";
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
  const [logScale, setLogScale] = useState(false);

  return (
    <div role="region" aria-label="Projection chart">
      <div className="flex justify-end mb-2">
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={logScale}
            onChange={(e) => setLogScale(e.target.checked)}
          />
          Log scale
        </label>
      </div>
      <div className="w-full h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="age"
              label={{ value: "Age", position: "insideBottom", offset: -5 }}
            />
            <YAxis
              scale={logScale ? "log" : "auto"}
              domain={logScale ? [1, "auto"] : [0, "auto"]}
              allowDataOverflow={logScale}
              tickFormatter={(v) => formatCurrency(v)}
              width={100}
            />
            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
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
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

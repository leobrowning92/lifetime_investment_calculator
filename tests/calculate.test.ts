// ABOUTME: Tests for financial projection calculation logic.
// ABOUTME: Covers loan payment formula, full projection, and edge cases.

import { describe, it, expect } from "vitest";
import {
  calculateMonthlyLoanPayment,
  calculateProjection,
} from "@/lib/calculate";
import type { ProjectionParameters } from "@/types";

describe("calculateMonthlyLoanPayment", () => {
  it("calculates correct payment for $400k at 6% over 25 years", () => {
    const payment = calculateMonthlyLoanPayment(400000, 0.06, 25);
    // Known value: ~$2,577.08/month
    expect(payment).toBeCloseTo(2577.08, 0);
  });

  it("returns principal / months when interest rate is 0", () => {
    const payment = calculateMonthlyLoanPayment(120000, 0, 10);
    expect(payment).toBe(1000); // 120000 / 120 months
  });

  it("returns 0 when balance is 0", () => {
    const payment = calculateMonthlyLoanPayment(0, 0.06, 25);
    expect(payment).toBe(0);
  });

  it("returns 0 when term is 0", () => {
    const payment = calculateMonthlyLoanPayment(100000, 0.06, 0);
    expect(payment).toBe(0);
  });
});

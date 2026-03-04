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

const baseParams: ProjectionParameters = {
  currentAge: 34,
  endAge: 90,
  retirementAge: 60,
  investmentBalance: 100000,
  annualContribution: 20000,
  investmentReturnRate: 0.07,
  loanBalance: 400000,
  loanInterestRate: 0.06,
  loanTermYears: 25,
  extraAnnualLoanPayment: 2000,
};

describe("calculateProjection", () => {
  it("returns one row per year from currentAge to endAge inclusive", () => {
    const result = calculateProjection(baseParams);
    expect(result).toHaveLength(90 - 34 + 1); // 57 rows
    expect(result[0].age).toBe(34);
    expect(result[result.length - 1].age).toBe(90);
  });

  it("applies investment growth correctly in the first year", () => {
    const result = calculateProjection(baseParams);
    const year1 = result[0];
    expect(year1.investmentBalanceStart).toBe(100000);
    expect(year1.investmentGrowth).toBeCloseTo(7000, 0); // 100k * 7%
    expect(year1.investmentContribution).toBe(20000);
    expect(year1.investmentBalanceEnd).toBeCloseTo(127000, 0);
  });

  it("compounds investment growth year over year", () => {
    const result = calculateProjection(baseParams);
    const year2 = result[1];
    expect(year2.investmentBalanceStart).toBeCloseTo(127000, 0);
    expect(year2.investmentGrowth).toBeCloseTo(127000 * 0.07, 0);
  });

  it("stops contributions at retirement age", () => {
    const result = calculateProjection(baseParams);
    // Age 59 (last year of contribution): age < 60
    const preRetirement = result.find((r) => r.age === 59)!;
    expect(preRetirement.investmentContribution).toBe(20000);

    // Age 60 (retirement year): age >= 60, no contribution
    const retirementYear = result.find((r) => r.age === 60)!;
    expect(retirementYear.investmentContribution).toBe(0);
  });

  it("still applies investment growth after retirement", () => {
    const result = calculateProjection(baseParams);
    const postRetirement = result.find((r) => r.age === 65)!;
    expect(postRetirement.investmentGrowth).toBeGreaterThan(0);
    expect(postRetirement.investmentContribution).toBe(0);
  });

  it("tracks loan balance decreasing over time", () => {
    const result = calculateProjection(baseParams);
    expect(result[0].loanBalanceStart).toBe(400000);
    expect(result[0].loanBalanceEnd).toBeLessThan(400000);
    expect(result[1].loanBalanceStart).toBe(result[0].loanBalanceEnd);
  });

  it("pays interest and principal each year on the loan", () => {
    const result = calculateProjection(baseParams);
    const year1 = result[0];
    expect(year1.loanInterestPaid).toBeGreaterThan(0);
    expect(year1.loanPrincipalPaid).toBeGreaterThan(0);
    // First year interest should be close to 6% of 400k (~24k),
    // but slightly less since principal reduces monthly
    expect(year1.loanInterestPaid).toBeCloseTo(23784, -2);
  });

  it("applies extra annual loan payments", () => {
    const withExtra = calculateProjection(baseParams);
    const withoutExtra = calculateProjection({
      ...baseParams,
      extraAnnualLoanPayment: 0,
    });
    // With extra payments, loan should be paid off sooner
    const extraPayoffYear = withExtra.find((r) => r.loanBalanceEnd === 0);
    const noExtraPayoffYear = withoutExtra.find((r) => r.loanBalanceEnd === 0);
    expect(extraPayoffYear!.age).toBeLessThan(noExtraPayoffYear!.age);
  });

  it("never produces a negative loan balance", () => {
    const result = calculateProjection(baseParams);
    for (const row of result) {
      expect(row.loanBalanceEnd).toBeGreaterThanOrEqual(0);
    }
  });

  it("loan balance stays at 0 after payoff", () => {
    const result = calculateProjection(baseParams);
    const payoffIndex = result.findIndex((r) => r.loanBalanceEnd === 0);
    expect(payoffIndex).toBeGreaterThan(-1); // loan should pay off
    for (let i = payoffIndex; i < result.length; i++) {
      expect(result[i].loanBalanceEnd).toBe(0);
    }
  });

  it("calculates net worth as investments minus loan", () => {
    const result = calculateProjection(baseParams);
    for (const row of result) {
      expect(row.netWorth).toBeCloseTo(
        row.investmentBalanceEnd - row.loanBalanceEnd,
        2
      );
    }
  });

  it("handles investment-only scenario (no loan)", () => {
    const params: ProjectionParameters = {
      ...baseParams,
      loanBalance: 0,
      loanInterestRate: 0,
      loanTermYears: 0,
      extraAnnualLoanPayment: 0,
    };
    const result = calculateProjection(params);
    for (const row of result) {
      expect(row.loanBalanceStart).toBe(0);
      expect(row.loanBalanceEnd).toBe(0);
      expect(row.loanInterestPaid).toBe(0);
      expect(row.loanPrincipalPaid).toBe(0);
    }
    // Investments should still grow
    expect(result[result.length - 1].investmentBalanceEnd).toBeGreaterThan(
      100000
    );
  });

  it("handles single year projection (endAge = currentAge)", () => {
    const params: ProjectionParameters = {
      ...baseParams,
      endAge: 34,
    };
    const result = calculateProjection(params);
    expect(result).toHaveLength(1);
    expect(result[0].age).toBe(34);
  });

  it("handles retirement at current age (no contributions ever)", () => {
    const params: ProjectionParameters = {
      ...baseParams,
      retirementAge: 34,
    };
    const result = calculateProjection(params);
    for (const row of result) {
      expect(row.investmentContribution).toBe(0);
    }
    // Should still have growth from existing balance
    expect(result[1].investmentGrowth).toBeGreaterThan(0);
  });
});

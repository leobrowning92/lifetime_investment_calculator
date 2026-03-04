// ABOUTME: Shared TypeScript interfaces for financial projection parameters and yearly results.
// ABOUTME: Used by calculation logic, components, and tests.

export interface ProjectionParameters {
  currentAge: number;
  endAge: number;
  retirementAge: number;
  annualIncome: number;
  annualSpending: number;
  extraAnnualLoanPayment: number;
  investmentBalance: number;
  investmentReturnRate: number; // e.g. 0.07 for 7%
  loanBalance: number;
  loanInterestRate: number; // e.g. 0.06 for 6%
  loanTermYears: number;
  annualRetirementDrawdown: number;
}

export interface YearProjection {
  age: number;
  year: number;

  // Investments
  investmentBalanceStart: number;
  investmentGrowth: number;
  investmentContribution: number;
  investmentDrawdown: number;
  investmentBalanceEnd: number;

  // Loan
  loanBalanceStart: number;
  loanInterestPaid: number;
  loanPrincipalPaid: number;
  extraLoanPayment: number;
  loanBalanceEnd: number;

  // Summary
  netWorth: number;
}

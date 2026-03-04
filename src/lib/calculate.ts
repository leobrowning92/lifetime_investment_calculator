// ABOUTME: Pure financial projection calculation logic.
// ABOUTME: Computes yearly investment growth and loan amortization over a lifetime.

import type { ProjectionParameters, YearProjection } from "@/types";

/**
 * Standard amortization formula: M = P * [r(1+r)^n] / [(1+r)^n - 1]
 * where r = monthly rate, n = total months.
 */
export function calculateMonthlyLoanPayment(
  principal: number,
  annualRate: number,
  termYears: number
): number {
  if (principal <= 0 || termYears <= 0) return 0;
  if (annualRate === 0) return principal / (termYears * 12);

  const monthlyRate = annualRate / 12;
  const totalMonths = termYears * 12;
  const factor = Math.pow(1 + monthlyRate, totalMonths);

  return principal * (monthlyRate * factor) / (factor - 1);
}

export function calculateProjection(
  params: ProjectionParameters
): YearProjection[] {
  const {
    currentAge,
    endAge,
    retirementAge,
    investmentBalance,
    annualContribution,
    investmentReturnRate,
    loanBalance,
    loanInterestRate,
    loanTermYears,
    extraAnnualLoanPayment,
    annualRetirementDrawdown,
  } = params;

  const currentYear = new Date().getFullYear();
  const monthlyPayment = calculateMonthlyLoanPayment(
    loanBalance,
    loanInterestRate,
    loanTermYears
  );

  const results: YearProjection[] = [];
  let currentInvestmentBalance = investmentBalance;
  let currentLoanBalance = loanBalance;

  for (let age = currentAge; age <= endAge; age++) {
    const year = currentYear + (age - currentAge);

    // Loan calculations: simulate month-by-month for accurate interest/principal split
    const loanBalanceStart = currentLoanBalance;
    let loanInterestPaid = 0;
    let loanPrincipalPaid = 0;
    let loanBal = currentLoanBalance;

    for (let month = 0; month < 12; month++) {
      if (loanBal <= 0) break;

      const monthlyInterest = loanBal * (loanInterestRate / 12);
      const payment = Math.min(monthlyPayment, loanBal + monthlyInterest);
      const principalPayment = payment - monthlyInterest;

      loanInterestPaid += monthlyInterest;
      loanPrincipalPaid += principalPayment;
      loanBal -= principalPayment;
    }

    // Apply extra annual payment after monthly payments
    const extraPayment = Math.min(extraAnnualLoanPayment, Math.max(0, loanBal));
    loanBal -= extraPayment;
    loanPrincipalPaid += extraPayment;

    const loanBalanceEnd = Math.max(0, loanBal);

    // When loan is fully paid off, redirect freed loan payments to investments
    const annualLoanPayment = monthlyPayment * 12;
    const loanPaymentRedirect =
      loanBalanceStart === 0
        ? annualLoanPayment + extraAnnualLoanPayment
        : 0;

    // Investment calculations
    const investmentBalanceStart = currentInvestmentBalance;
    const investmentGrowth = investmentBalanceStart * investmentReturnRate;
    const investmentContribution =
      (age < retirementAge ? annualContribution : 0) + loanPaymentRedirect;
    const investmentDrawdown =
      age >= retirementAge
        ? Math.min(
            annualRetirementDrawdown,
            investmentBalanceStart + investmentGrowth + investmentContribution
          )
        : 0;
    const investmentBalanceEnd =
      investmentBalanceStart +
      investmentGrowth +
      investmentContribution -
      investmentDrawdown;

    results.push({
      age,
      year,
      investmentBalanceStart,
      investmentGrowth,
      investmentContribution,
      investmentDrawdown,
      investmentBalanceEnd,
      loanBalanceStart,
      loanInterestPaid,
      loanPrincipalPaid,
      extraLoanPayment: extraPayment,
      loanBalanceEnd,
      netWorth: investmentBalanceEnd - loanBalanceEnd,
    });

    currentInvestmentBalance = investmentBalanceEnd;
    currentLoanBalance = loanBalanceEnd;
  }

  return results;
}

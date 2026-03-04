// ABOUTME: Tests for the ProjectionTable component.
// ABOUTME: Validates row count, formatted values, column presence, and highlighted rows.

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectionTable } from "@/components/ProjectionTable";
import type { YearProjection } from "@/types";

const sampleData: YearProjection[] = [
  {
    age: 58,
    year: 2050,
    investmentBalanceStart: 900000,
    investmentGrowth: 63000,
    investmentContribution: 20000,
    investmentDrawdown: 0,
    investmentBalanceEnd: 983000,
    loanBalanceStart: 50000,
    loanInterestPaid: 2800,
    loanPrincipalPaid: 28125,
    extraLoanPayment: 2000,
    loanBalanceEnd: 19875,
    netWorth: 963125,
  },
  {
    age: 59,
    year: 2051,
    investmentBalanceStart: 983000,
    investmentGrowth: 68810,
    investmentContribution: 20000,
    investmentDrawdown: 0,
    investmentBalanceEnd: 1071810,
    loanBalanceStart: 19875,
    loanInterestPaid: 800,
    loanPrincipalPaid: 19875,
    extraLoanPayment: 0,
    loanBalanceEnd: 0,
    netWorth: 1071810,
  },
  {
    age: 60,
    year: 2052,
    investmentBalanceStart: 1071810,
    investmentGrowth: 75027,
    investmentContribution: 0,
    investmentDrawdown: 40000,
    investmentBalanceEnd: 1106837,
    loanBalanceStart: 0,
    loanInterestPaid: 0,
    loanPrincipalPaid: 0,
    extraLoanPayment: 0,
    loanBalanceEnd: 0,
    netWorth: 1146837,
  },
];

async function renderAndExpand(retirementAge = 60) {
  render(<ProjectionTable data={sampleData} retirementAge={retirementAge} />);
  const toggle = screen.getByRole("button", { name: /show.*table|expand/i });
  await userEvent.click(toggle);
}

describe("ProjectionTable", () => {
  it("is collapsed by default, hiding data rows", () => {
    render(<ProjectionTable data={sampleData} retirementAge={60} />);
    expect(screen.queryByText("58")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /show.*table/i })).toBeInTheDocument();
  });

  it("expands to show data rows when toggle is clicked", async () => {
    await renderAndExpand();
    expect(screen.getByText("58")).toBeInTheDocument();
    expect(screen.getByText("59")).toBeInTheDocument();
    expect(screen.getByText("60")).toBeInTheDocument();
  });

  it("collapses again when toggle is clicked twice", async () => {
    render(<ProjectionTable data={sampleData} retirementAge={60} />);
    const toggle = screen.getByRole("button", { name: /show.*table/i });
    await userEvent.click(toggle);
    expect(screen.getByText("58")).toBeInTheDocument();

    const collapseToggle = screen.getByRole("button", { name: /hide.*table/i });
    await userEvent.click(collapseToggle);
    expect(screen.queryByText("58")).not.toBeInTheDocument();
  });

  it("renders one row per data entry plus a header row when expanded", async () => {
    await renderAndExpand();
    const rows = screen.getAllByRole("row");
    // 1 header + 3 data rows
    expect(rows).toHaveLength(4);
  });

  it("displays expected column headers when expanded", async () => {
    await renderAndExpand();
    expect(screen.getByText("Age")).toBeInTheDocument();
    expect(screen.getByText("Investments")).toBeInTheDocument();
    expect(screen.getByText("Growth")).toBeInTheDocument();
    expect(screen.getByText("Contribution")).toBeInTheDocument();
    expect(screen.getByText("Drawdown")).toBeInTheDocument();
    expect(screen.getByText("Loan Balance")).toBeInTheDocument();
    expect(screen.getByText("Interest Paid")).toBeInTheDocument();
    expect(screen.getByText("Net Worth")).toBeInTheDocument();
  });

  it("highlights the retirement age row", async () => {
    await renderAndExpand();
    const rows = screen.getAllByRole("row");
    // Row at index 3 is age 60 (retirement year)
    expect(rows[3].className).toContain("bg-blue");
  });

  it("highlights the loan payoff row", async () => {
    await renderAndExpand();
    const rows = screen.getAllByRole("row");
    // Row at index 2 is age 59 (loan pays off: loanBalanceEnd = 0, loanBalanceStart > 0)
    expect(rows[2].className).toContain("bg-green");
  });
});

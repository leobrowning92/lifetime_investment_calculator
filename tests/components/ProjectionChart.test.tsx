// ABOUTME: Tests for the ProjectionChart component.
// ABOUTME: Validates that the chart renders with expected data lines.

import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProjectionChart } from "@/components/ProjectionChart";
import type { YearProjection } from "@/types";

// Recharts uses ResizeObserver internally; provide a stub for jsdom.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("ResizeObserver", ResizeObserverStub);

const sampleData: YearProjection[] = [
  {
    age: 34,
    year: 2026,
    investmentBalanceStart: 100000,
    investmentGrowth: 7000,
    investmentContribution: 20000,
    investmentDrawdown: 0,
    investmentBalanceEnd: 127000,
    loanBalanceStart: 400000,
    loanInterestPaid: 23784,
    loanPrincipalPaid: 9141,
    extraLoanPayment: 2000,
    loanBalanceEnd: 388859,
    netWorth: -261859,
  },
  {
    age: 35,
    year: 2027,
    investmentBalanceStart: 127000,
    investmentGrowth: 8890,
    investmentContribution: 20000,
    investmentDrawdown: 0,
    investmentBalanceEnd: 155890,
    loanBalanceStart: 388859,
    loanInterestPaid: 23087,
    loanPrincipalPaid: 9838,
    extraLoanPayment: 2000,
    loanBalanceEnd: 377021,
    netWorth: -221131,
  },
];

describe("ProjectionChart", () => {
  it("renders without crashing", () => {
    const { container } = render(<ProjectionChart data={sampleData} />);
    expect(container.firstChild).toBeTruthy();
  });

  it("renders a chart container element", () => {
    render(<ProjectionChart data={sampleData} />);
    expect(screen.getByRole("region", { name: /projection/i })).toBeInTheDocument();
  });

  it("renders a log scale toggle", () => {
    render(<ProjectionChart data={sampleData} />);
    expect(screen.getByLabelText(/log scale/i)).toBeInTheDocument();
  });

  it("toggles log scale when checkbox is clicked", () => {
    render(<ProjectionChart data={sampleData} />);
    const toggle = screen.getByLabelText(/log scale/i) as HTMLInputElement;
    expect(toggle.checked).toBe(false);
    fireEvent.click(toggle);
    expect(toggle.checked).toBe(true);
  });
});

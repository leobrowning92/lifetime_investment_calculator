// ABOUTME: Tests for the ParameterControls component.
// ABOUTME: Validates rendering of all parameter inputs and onChange behavior.

import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ParameterControls } from "@/components/ParameterControls";
import type { ProjectionParameters } from "@/types";

const defaultParams: ProjectionParameters = {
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

describe("ParameterControls", () => {
  it("renders all parameter input fields", () => {
    render(<ParameterControls params={defaultParams} onChange={vi.fn()} />);

    expect(screen.getByLabelText(/current age/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/retirement age/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/end age/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/annual income/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/annual spending/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/extra.*loan.*payment/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/investment balance/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/rate of return/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/loan balance/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/loan interest rate/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/loan term/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/retirement drawdown/i)).toBeInTheDocument();
  });

  it("displays current parameter values", () => {
    render(<ParameterControls params={defaultParams} onChange={vi.fn()} />);

    const incomeInput = screen.getByLabelText(/annual income/i) as HTMLInputElement;
    expect(incomeInput.value).toBe("120000");
  });

  it("calls onChange when a parameter value changes", () => {
    const onChange = vi.fn();
    render(<ParameterControls params={defaultParams} onChange={onChange} />);

    const ageInput = screen.getByLabelText(
      /current age/i
    ) as HTMLInputElement;
    // Native setter + change event for React 19 number inputs
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value"
    )!.set!;
    nativeInputValueSetter.call(ageInput, "35");
    ageInput.dispatchEvent(new Event("change", { bubbles: true }));

    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ currentAge: 35 })
    );
  });

  it("renders section headings for parameter groups", () => {
    render(<ParameterControls params={defaultParams} onChange={vi.fn()} />);

    expect(screen.getByRole("heading", { name: /personal/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /income.*budget/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /investments/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /retirement/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^loan$/i })).toBeInTheDocument();
  });
});

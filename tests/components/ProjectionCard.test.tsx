// ABOUTME: Tests for ProjectionCard component.
// ABOUTME: Validates that it renders controls, chart, and table as a self-contained unit.

import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectionCard } from "@/components/ProjectionCard";

// Recharts uses ResizeObserver internally; provide a stub for jsdom.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("ResizeObserver", ResizeObserverStub);

describe("ProjectionCard", () => {
  it("renders parameter controls", () => {
    render(<ProjectionCard />);
    expect(screen.getByLabelText(/current age/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/annual income/i)).toBeInTheDocument();
  });

  it("renders the projection chart", () => {
    render(<ProjectionCard />);
    expect(
      screen.getByRole("region", { name: /projection/i })
    ).toBeInTheDocument();
  });

  it("renders the projection table toggle", () => {
    render(<ProjectionCard />);
    expect(
      screen.getByRole("button", { name: /show.*table/i })
    ).toBeInTheDocument();
  });

  it("accepts optional defaultParams", () => {
    render(<ProjectionCard defaultParams={{ currentAge: 25 }} />);
    const ageInput = screen.getByLabelText(/current age/i) as HTMLInputElement;
    expect(ageInput.value).toBe("25");
  });

  it("renders an onRemove button when callback provided", () => {
    const onRemove = vi.fn();
    render(<ProjectionCard onRemove={onRemove} />);
    expect(
      screen.getByRole("button", { name: /remove/i })
    ).toBeInTheDocument();
  });

  it("does not render a remove button when no callback provided", () => {
    render(<ProjectionCard />);
    expect(
      screen.queryByRole("button", { name: /remove/i })
    ).not.toBeInTheDocument();
  });
});

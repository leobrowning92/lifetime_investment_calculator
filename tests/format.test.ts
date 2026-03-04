// ABOUTME: Tests for currency and percentage formatting utilities.
// ABOUTME: Validates display formatting used throughout the projection UI.

import { describe, it, expect } from "vitest";
import { formatCurrency, formatPercent } from "@/lib/format";

describe("formatCurrency", () => {
  it("formats a typical value as whole dollars with commas", () => {
    expect(formatCurrency(1234.56)).toBe("$1,235");
  });

  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("$0");
  });

  it("formats large values with commas", () => {
    expect(formatCurrency(1000000)).toBe("$1,000,000");
  });

  it("formats negative values", () => {
    expect(formatCurrency(-50000)).toBe("-$50,000");
  });
});

describe("formatPercent", () => {
  it("formats a decimal as a percentage with one decimal place", () => {
    expect(formatPercent(0.07)).toBe("7.0%");
  });

  it("formats zero percent", () => {
    expect(formatPercent(0)).toBe("0.0%");
  });

  it("formats a larger percentage", () => {
    expect(formatPercent(0.125)).toBe("12.5%");
  });
});

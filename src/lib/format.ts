// ABOUTME: Currency and percentage formatting utilities for display.
// ABOUTME: Wraps Intl.NumberFormat for consistent formatting throughout the UI.

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

export function formatPercent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

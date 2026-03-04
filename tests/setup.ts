// ABOUTME: Test setup file that extends vitest matchers with jest-dom assertions.
// ABOUTME: Imported automatically by vitest via setupFiles config.

import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
});

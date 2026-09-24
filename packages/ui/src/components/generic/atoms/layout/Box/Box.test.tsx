import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { Box } from "./Box.js";

describe("Box", () => {
  it("renders child text", () => {
    renderWithUi(<Box>Hello</Box>);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  it("maps sx tokens to utility classes", () => {
    renderWithUi(<Box sx={{ bg: "primary", p: "sm" }}>Swatch</Box>);
    const el = screen.getByText("Swatch");
    expect(el.className).toContain("var(--color-primary)");
    expect(el.className).toMatch(/p-2/);
  });
});

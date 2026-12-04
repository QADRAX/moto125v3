import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Nav } from "./Nav.js";

describe("Nav", () => {
  it("renders a navigation landmark", () => {
    renderWithUi(
      <Nav aria-label="Primary">
        <a href="/">Home</a>
      </Nav>,
    );
    expect(
      screen.getByRole("navigation", { name: "Primary" }),
    ).toBeInTheDocument();
  });
});

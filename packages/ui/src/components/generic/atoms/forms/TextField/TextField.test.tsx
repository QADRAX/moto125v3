import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { TextField } from "./TextField.js";

describe("TextField", () => {
  it("renders without crash", () => {
    renderWithUi(<TextField aria-label="Search" />);
  });

  it("exposes a textbox", () => {
    renderWithUi(<TextField aria-label="Search" placeholder="Find" />);
    expect(screen.getByRole("textbox", { name: "Search" })).toBeInTheDocument();
  });
});

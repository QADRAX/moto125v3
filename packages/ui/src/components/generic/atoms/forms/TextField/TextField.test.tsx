import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { TextField } from "./TextField.js";

describe("TextField", () => {
  it("exposes a textbox", () => {
    renderWithUi(<TextField aria-label="Search" placeholder="Find" />);
    expect(screen.getByRole("textbox", { name: "Search" })).toBeInTheDocument();
  });

  it("applies end adornment padding variant", () => {
    renderWithUi(
      <TextField aria-label="Search" endAdornment={<span>⌕</span>} />,
    );
    expect(screen.getByRole("textbox").className).toContain("pr-9");
  });
});

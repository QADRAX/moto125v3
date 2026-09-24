import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { MenuButton } from "./MenuButton.js";

describe("MenuButton", () => {
  it("renders without crash", () => {
    renderWithUi(<MenuButton>Menu</MenuButton>);
  });

  it("renders a button trigger", () => {
    renderWithUi(<MenuButton>Open</MenuButton>);
    expect(screen.getByRole("button", { name: "Open" })).toBeInTheDocument();
  });
});

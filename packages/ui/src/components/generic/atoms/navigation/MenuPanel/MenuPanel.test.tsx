import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { MenuPanel } from "./MenuPanel.js";

describe("MenuPanel", () => {
  it("renders without crash", () => {
    renderWithUi(<MenuPanel open>Panel</MenuPanel>);
  });

  it("shows panel content when open", () => {
    renderWithUi(<MenuPanel open>Panel items</MenuPanel>);
    expect(screen.getByText("Panel items")).toBeInTheDocument();
  });
});

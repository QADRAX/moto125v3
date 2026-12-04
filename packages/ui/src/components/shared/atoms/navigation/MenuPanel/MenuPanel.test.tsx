import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MenuPanel } from "./MenuPanel.js";

describe("MenuPanel", () => {
  it("shows panel content when open", () => {
    renderWithUi(<MenuPanel open>Panel items</MenuPanel>);
    expect(screen.getByText("Panel items")).toBeInTheDocument();
  });

  it("applies visible styles when open", () => {
    renderWithUi(<MenuPanel open>Panel</MenuPanel>);
    expect(screen.getByText("Panel").parentElement?.className).toContain(
      "opacity-100",
    );
  });

  it("applies hidden styles when closed", () => {
    renderWithUi(<MenuPanel open={false}>Panel</MenuPanel>);
    expect(screen.getByText("Panel").parentElement?.className).toContain(
      "opacity-0",
    );
  });
});

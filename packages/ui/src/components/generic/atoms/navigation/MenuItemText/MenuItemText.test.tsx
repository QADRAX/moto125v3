import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { MenuItemText } from "./MenuItemText.js";

describe("MenuItemText", () => {
  it("renders without crash", () => {
    renderWithUi(<MenuItemText>Note</MenuItemText>);
  });

  it("renders placeholder copy", () => {
    renderWithUi(<MenuItemText>Empty state</MenuItemText>);
    expect(screen.getByText("Empty state")).toBeInTheDocument();
  });
});

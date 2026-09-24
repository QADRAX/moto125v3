import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Menu } from "./Menu.js";

describe("Menu", () => {
  it("renders without crash", () => {
    renderWithUi(<Menu>Anchor</Menu>);
  });

  it("renders children inside menu anchor", () => {
    renderWithUi(<Menu>Anchor content</Menu>);
    expect(screen.getByText("Anchor content")).toBeInTheDocument();
  });
});

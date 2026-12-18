import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MenuAnchor } from "./MenuAnchor.js";

describe("MenuAnchor", () => {
  it("renders children inside the anchor", () => {
    renderWithUi(<MenuAnchor>Anchor content</MenuAnchor>);
    expect(screen.getByText("Anchor content")).toBeInTheDocument();
  });
});

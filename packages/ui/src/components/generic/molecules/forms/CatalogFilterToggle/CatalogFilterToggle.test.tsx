import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CatalogFilterToggle } from "./CatalogFilterToggle.js";

describe("CatalogFilterToggle", () => {
  it("renders as a button with children", () => {
    renderWithUi(
      <CatalogFilterToggle aria-label="Historical">Hist</CatalogFilterToggle>,
    );
    expect(
      screen.getByRole("button", { name: "Historical" }),
    ).toBeInTheDocument();
  });
});

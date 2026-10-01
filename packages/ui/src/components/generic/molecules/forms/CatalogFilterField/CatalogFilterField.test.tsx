import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CatalogFilterField } from "./CatalogFilterField.js";

describe("CatalogFilterField", () => {
  it("renders label and children", () => {
    renderWithUi(
      <CatalogFilterField label="Marca">
        <button type="button">A</button>
      </CatalogFilterField>,
    );
    expect(screen.getByText("Marca")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "A" })).toBeInTheDocument();
  });
});

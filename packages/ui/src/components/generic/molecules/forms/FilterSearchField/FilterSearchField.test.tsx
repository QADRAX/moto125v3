import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { FilterSearchField } from "./FilterSearchField.js";

describe("FilterSearchField", () => {
  it("renders search input", () => {
    renderWithUi(
      <FilterSearchField
        value=""
        onChange={() => undefined}
        placeholder="Filtrar marcas"
        ariaLabel="Filtrar marcas"
      />,
    );
    expect(screen.getByRole("searchbox", { name: "Filtrar marcas" })).toBeInTheDocument();
  });
});

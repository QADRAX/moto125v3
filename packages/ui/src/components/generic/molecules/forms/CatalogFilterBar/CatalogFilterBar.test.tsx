import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CatalogFilterBar } from "./CatalogFilterBar.js";

describe("CatalogFilterBar", () => {
  it("renders search field and submit", () => {
    renderWithUi(
      <CatalogFilterBar
        searchPlaceholder="Buscar"
        submitLabel="Buscar"
        onSearchSubmit={() => undefined}
      />,
    );
    expect(screen.getByRole("search")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Buscar" })).toBeInTheDocument();
  });
});

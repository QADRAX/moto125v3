import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CatalogSortMenu } from "./CatalogSortMenu.js";

describe("CatalogSortMenu", () => {
  it("renders sort trigger", () => {
    renderWithUi(
      <CatalogSortMenu
        label="Orden"
        value="name"
        onChange={() => undefined}
        options={[
          { value: "name", label: "Nombre" },
          { value: "year-desc", label: "Año" },
        ]}
      />,
    );
    expect(screen.getByRole("button", { name: /Orden:/ })).toBeInTheDocument();
  });
});

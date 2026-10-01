import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CatalogViewMenu } from "./CatalogViewMenu.js";

describe("CatalogViewMenu", () => {
  it("renders view trigger", () => {
    renderWithUi(
      <CatalogViewMenu
        label="Vista"
        value="grid-3"
        onChange={() => undefined}
        options={[
          { value: "grid-3", label: "Cuadrícula", icon: "grid-3" },
          { value: "list", label: "Lista", icon: "list" },
        ]}
      />,
    );
    expect(screen.getByRole("button", { name: /Vista:/ })).toBeInTheDocument();
  });
});

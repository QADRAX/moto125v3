import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { EntityGrid } from "./EntityGrid.js";

describe("EntityGrid", () => {
  it("renders grid children", () => {
    renderWithUi(
      <EntityGrid>
        <span>Tarjeta A</span>
        <span>Tarjeta B</span>
      </EntityGrid>,
    );
    expect(screen.getByText("Tarjeta A")).toBeInTheDocument();
  });
});

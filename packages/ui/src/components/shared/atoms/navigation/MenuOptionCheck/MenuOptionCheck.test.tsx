import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MenuOptionCheck } from "./MenuOptionCheck.js";
import { MenuOptionLabel } from "../MenuOptionLabel/MenuOptionLabel.js";

describe("MenuOptionCheck", () => {
  it("is hidden from assistive tech", () => {
    renderWithUi(<MenuOptionCheck checked />);
    expect(screen.getByText("✓")).toHaveAttribute("aria-hidden", "true");
  });

  it("stays in the layout when unchecked", () => {
    renderWithUi(<MenuOptionCheck checked={false} />);
    expect(screen.getByText("✓")).toBeInTheDocument();
  });
});

describe("MenuOptionLabel", () => {
  it("renders its label", () => {
    renderWithUi(<MenuOptionLabel>Limpiar filtros</MenuOptionLabel>);
    expect(screen.getByText("Limpiar filtros").tagName).toBe("SPAN");
  });
});

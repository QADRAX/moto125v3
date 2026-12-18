import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { SpecTableSection } from "./SpecTableSection.js";

describe("SpecTableSection", () => {
  it("renders heading and rows", () => {
    renderWithUi(
      <SpecTableSection
        title="Dimensiones"
        noData="Sin datos"
        rows={[{ label: "Ancho", value: "800 mm" }, { label: "Alto" }]}
      />,
    );
    expect(screen.getByRole("heading", { name: "Dimensiones" })).toBeTruthy();
    expect(screen.getByText("800 mm")).toBeTruthy();
    expect(screen.getByText("Alto")).toBeTruthy();
  });

  it("renders nothing without rows", () => {
    const { container } = renderWithUi(
      <SpecTableSection title="Vacío" noData="-" rows={[]} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

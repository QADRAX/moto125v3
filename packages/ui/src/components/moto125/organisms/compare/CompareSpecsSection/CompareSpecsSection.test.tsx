import { describe, expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CompareSpecsSection } from "./CompareSpecsSection.js";

describe("CompareSpecsSection", () => {
  it("shows the whole sheet, also without data", () => {
    const moto = { ...compareMotos[0]!, specs: {} };
    renderWithUi(<CompareSpecsSection motos={[moto]} />);
    expect(screen.getByText("Cilindrada")).toBeInTheDocument();
    expect(screen.getByText("Neumático trasero")).toBeInTheDocument();
    expect(screen.getAllByText("Sin dato")).toHaveLength(14);
  });
});

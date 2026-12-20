import { describe, expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { fireEvent, renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CompareFitSection } from "./CompareFitSection.js";

describe("CompareFitSection", () => {
  it("updates the answer with the rider height", () => {
    renderWithUi(<CompareFitSection motos={compareMotos.slice(0, 1)} />);
    const slider = screen.getByRole("slider", { name: "Mido" });
    expect(slider).toHaveAttribute("aria-valuetext", "1,70 m");
    fireEvent.change(slider, { target: { value: "195" } });
    expect(screen.getByText("1,95 m")).toBeInTheDocument();
    expect(screen.getByText("Apoyas los dos pies")).toBeInTheDocument();
  });
});

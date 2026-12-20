import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CompareMeasure } from "./CompareMeasure.js";
import { barShare } from "./CompareMeasure.utils.js";

describe("CompareMeasure", () => {
  it("prints figures and the reason of a missing one", () => {
    renderWithUi(
      <CompareMeasure
        icon="weight"
        title="Peso en báscula"
        rows={[
          {
            id: "a",
            name: "Uno",
            unit: "kg",
            value: 144.5,
          },
          { id: "b", name: "Dos", unit: "kg", fallback: "Sin medir" },
        ]}
      />,
    );
    expect(
      screen.getByRole("heading", { name: "Peso en báscula" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/144,5/)).toHaveTextContent("144,5 kg");
    expect(screen.getByText("Sin medir")).toBeInTheDocument();
  });

  it("gives no bar length to a figure alone in its unit", () => {
    const rows = [
      { id: "a", name: "Uno", unit: "l", value: 2 },
      { id: "b", name: "Dos", unit: "l", value: 4 },
      { id: "c", name: "Tres", unit: "kWh", value: 7 },
    ];
    expect(rows.map((row) => barShare(rows, row.unit, row.value))).toEqual([
      50,
      100,
      undefined,
    ]);
    expect(barShare(rows.slice(2), "kWh", 7)).toBe(100);
  });
});

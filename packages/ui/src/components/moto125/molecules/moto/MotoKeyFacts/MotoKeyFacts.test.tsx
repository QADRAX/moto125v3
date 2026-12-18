import { describe, expect, it } from "vitest";
import type { MotoFichaTecnica } from "@moto125/domain-types";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotoKeyFacts } from "./MotoKeyFacts.js";

const labels = {
  power: "Potencia",
  weight: "Peso",
  seat: "Altura del asiento",
  tank: "Depósito",
  battery: "Batería",
};

describe("MotoKeyFacts", () => {
  it("shows horsepower for combustion and skips unknown figures", () => {
    renderWithUi(
      <MotoKeyFacts
        labels={labels}
        ficha={
          {
            totalWeight: 117,
            seatHeight: 0,
            combustionEngine: { horsePower: 10.9 },
          } as MotoFichaTecnica
        }
      />,
    );
    expect(screen.getByText("10,9 CV")).toBeInTheDocument();
    expect(screen.getByText("117 kg")).toBeInTheDocument();
    expect(screen.queryByText("Altura del asiento")).toBeNull();
  });

  it("shows power and battery for electric", () => {
    renderWithUi(
      <MotoKeyFacts
        labels={labels}
        ficha={
          {
            electricEngine: { powerKW: 9, batteryCapacity: 4.2 },
          } as MotoFichaTecnica
        }
      />,
    );
    expect(screen.getByText("9 kW")).toBeInTheDocument();
    expect(screen.getByText("4,2 kWh")).toBeInTheDocument();
  });

  it("renders nothing without data", () => {
    const { container } = renderWithUi(
      <MotoKeyFacts labels={labels} ficha={null} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

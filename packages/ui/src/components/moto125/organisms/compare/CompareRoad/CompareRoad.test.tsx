import { describe, expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { esMessages } from "@/messages/es.js";
import { CompareRoad } from "./CompareRoad.js";
import { buildRoadMeasures } from "./CompareRoad.utils.js";

describe("CompareRoad", () => {
  it("compares measured figures", () => {
    renderWithUi(<CompareRoad motos={compareMotos.slice(0, 3)} />);
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent),
    ).toEqual(["Velocidad máxima", "Peso en báscula", "Autonomía", "Consumo"]);
    expect(screen.getByText(/^144/)).toHaveTextContent("144 kg");
    expect(screen.getByText(/^4,1/)).toBeInTheDocument();
  });

  it("keeps every figure without any test", () => {
    renderWithUi(<CompareRoad motos={compareMotos.slice(3)} />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
    expect(screen.getAllByText("Sin medir")).toHaveLength(4);
  });

  it("compares electrics in kWh and says their riding mode", () => {
    const electric = compareMotos[2]!;
    const eco = { ...electric.test!, rangeMode: "Eco", consumptionKwh: 8.2 };
    const motos = [
      compareMotos[0]!,
      electric,
      { ...electric, id: "e", test: eco },
    ];
    const { range, consumption } = Object.fromEntries(
      buildRoadMeasures(motos, esMessages.compare).map((m) => [m.key, m.rows]),
    );
    expect(range!.map((row) => row.note)).toEqual([
      undefined,
      "Eléctrica",
      "Eléctrica · modo Eco",
    ]);
    expect(consumption!.map((row) => row.unit)).toEqual([
      "l/100 km",
      "kWh/100 km",
      "kWh/100 km",
    ]);
    expect(consumption!.map((row) => row.best)).toEqual([false, true, false]);
  });

  it("prints the cost when an electric test gives nothing else", () => {
    const test = { slug: "a", shared: false, consumptionCost: 0.7 };
    renderWithUi(<CompareRoad motos={[{ ...compareMotos[2]!, test }]} />);
    expect(screen.getByText(/0,7 €\/100 km/)).toBeInTheDocument();
  });
});

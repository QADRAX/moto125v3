import { describe, expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { esMessages } from "@/messages/es.js";
import { COMPARE_RACES } from "@/utils/compare/race.js";
import { CompareLane } from "./CompareLane.js";

const base = { winner: false, maxSpeed: 120, labels: esMessages.compare };
const metres = COMPARE_RACES.find((race) => race.key === "m400")!;
const speed = COMPARE_RACES.find((race) => race.key === "kmh100")!;

describe("CompareLane", () => {
  it("shows the time, the gap and the speed at the finish line", () => {
    renderWithUi(
      <CompareLane
        {...base}
        moto={compareMotos[1]!}
        race={metres}
        moment={{ progress: 360, speed: 93.6 }}
        gap={39.6}
      />,
    );
    expect(screen.getByText("20,4 s")).toBeInTheDocument();
    expect(screen.getByText("a 40 m")).toBeInTheDocument();
    expect(screen.getByText("pasa a 95 km/h")).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Velocidad: 94 km/h" }),
    ).toBeInTheDocument();
  });

  it("gives live figures, and not the result, while it runs", () => {
    renderWithUi(
      <CompareLane
        {...base}
        running
        moto={compareMotos[1]!}
        race={metres}
        moment={{ progress: 51.6, speed: 56 }}
        gap={2.6}
      />,
    );
    expect(screen.getByText("52 m")).toBeInTheDocument();
    expect(screen.getByText("a 2,6 m")).toBeInTheDocument();
    expect(screen.queryByText("20,4 s")).toBeNull();
  });

  it("gives the gap of a race to a speed in km/h", () => {
    renderWithUi(
      <CompareLane
        {...base}
        moto={compareMotos[1]!}
        race={speed}
        moment={{ progress: 86, speed: 86 }}
        gap={14}
      />,
    );
    expect(screen.getByText("26,3 s")).toBeInTheDocument();
    expect(screen.getByText("va a 86 km/h")).toBeInTheDocument();
  });

  it("keeps the lane of a moto without time and says why", () => {
    const { rerender } = renderWithUi(
      <CompareLane {...base} moto={compareMotos[3]!} race={speed} />,
    );
    expect(screen.getByText("Sin medir")).toBeInTheDocument();
    // Its top speed is 96 km/h.
    rerender(<CompareLane {...base} moto={compareMotos[2]!} race={speed} />);
    expect(screen.getByText("No alcanza 100 km/h")).toBeInTheDocument();
  });
});

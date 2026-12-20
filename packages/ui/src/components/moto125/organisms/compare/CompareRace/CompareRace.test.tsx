import { afterEach, describe, expect, it, vi } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import {
  act,
  fireEvent,
  renderWithUi,
  screen,
  within,
} from "@/__test__/renderWithUi.js";
import { esMessages } from "@/messages/es.js";
import {
  COMPARE_RACES,
  compareRaces,
  raceResult,
} from "@/utils/compare/race.js";
import { CompareRace } from "./CompareRace.js";
import { raceSummary } from "./CompareRace.utils.js";

const motos = compareMotos.slice(0, 2);
const races = compareRaces(motos);

describe("CompareRace", () => {
  afterEach(() => vi.useRealTimers());

  it("shows the finish and replays the race on demand", () => {
    vi.useFakeTimers({
      toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"],
    });
    renderWithUi(<CompareRace motos={motos} races={races} />);
    const clock = screen.getByRole("timer");
    expect(clock).toHaveTextContent("18,90 s");
    expect(
      screen.getByText(
        /Cuando Sérac R 125 cruza la meta, Volta Norte City 125 está a/,
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Dar la salida" }));
    act(() => vi.advanceTimersByTime(1000));
    expect(parseFloat(clock.textContent!)).toBeLessThan(4);
    // Choosing another race stops the clock at its finish.
    fireEvent.click(screen.getByRole("button", { name: "1.000 m" }));
    expect(clock).toHaveTextContent("37,20 s");
    fireEvent.click(screen.getByRole("button", { name: "400 m" }));
    fireEvent.click(screen.getByRole("button", { name: "Dar la salida" }));
    act(() => vi.advanceTimersByTime(12200));
    expect(clock).toHaveTextContent("18,90 s");
  });

  it("marks who is ahead at each moment, not who will win", () => {
    vi.useFakeTimers({
      toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"],
    });
    const runner = (id: string, test: object) => ({
      ...motos[0]!,
      id,
      name: id,
      test: { slug: id, shared: false, ...test },
    });
    const pair = [
      runner("Sprint", { acc50: 4, speed50: 60, acc400: 22, speed400: 85 }),
      runner("Fondo", { acc50: 6, speed50: 55, acc400: 20, speed400: 110 }),
    ];
    const { container } = renderWithUi(
      <CompareRace motos={pair} races={compareRaces(pair)} />,
    );
    const first = () => {
      const all = container.textContent!;
      return all.lastIndexOf("Primera") > all.lastIndexOf("Fondo")
        ? "Fondo"
        : "Sprint";
    };
    expect(first()).toBe("Fondo");
    fireEvent.click(screen.getByRole("button", { name: "Dar la salida" }));
    act(() => vi.advanceTimersByTime(2500));
    expect(first()).toBe("Sprint");
    act(() => vi.advanceTimersByTime(10000));
    expect(first()).toBe("Fondo");
  });

  it("offers every measured race, also to a speed", () => {
    renderWithUi(<CompareRace motos={motos} races={races} />);
    const options = within(
      screen.getByRole("group", { name: "Distancia o velocidad" }),
    ).getAllByRole("button");
    expect(options.map((option) => option.textContent)).toEqual([
      "50 m",
      "100 m",
      "400 m",
      "1.000 m",
      "0 a 100 km/h",
    ]);
    fireEvent.click(options[4]!);
    expect(
      screen.getByText(
        /Cuando Sérac R 125 alcanza 100 km\/h, Volta Norte City 125 va a \d+ km\/h/,
      ),
    ).toBeInTheDocument();
  });

  it("does not invent a winner in a tie", () => {
    const twins = [motos[0]!, { ...motos[0]!, id: "x" }];
    expect(
      raceSummary(
        twins,
        raceResult(twins, COMPARE_RACES[2]),
        esMessages.compare.race,
      ),
    ).toBe("Llegan a la vez. Con los tiempos de nuestras pruebas.");
  });

  it("says when only one moto, or none, has a time", () => {
    const untested = { ...motos[1]!, test: undefined };
    const summary = (list: typeof motos) =>
      raceSummary(
        list,
        raceResult(list, COMPARE_RACES[2]),
        esMessages.compare.race,
      );
    expect(summary([untested, motos[0]!])).toBe(
      "Solo hemos medido el tiempo de Sérac R 125.",
    );
    expect(summary([untested])).toBe("No tenemos esta aceleración medida.");
  });
});

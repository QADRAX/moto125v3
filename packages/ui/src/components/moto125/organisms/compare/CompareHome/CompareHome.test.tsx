import { describe, expect, it, vi } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import {
  act,
  renderWithUi,
  screen,
  userEvent,
} from "@/__test__/renderWithUi.js";
import { SHOWCASE_TURN_MS } from "./CompareHome.constants.js";
import { CompareHome } from "./CompareHome.js";

const motos = ["A", "B", "C", "D", "E", "F"].map((name) => ({
  id: name,
  brand: "Marca",
  name,
  cutout: `/${name}.webp`,
}));
const shown = (container: HTMLElement) =>
  [...container.querySelectorAll('[aria-hidden="false"]')]
    .map((slide) => slide.textContent!.replace("Marca ", ""))
    .join("");

describe("CompareHome", () => {
  it("opens the picker", async () => {
    const onChoose = vi.fn();
    renderWithUi(<CompareHome showcase={compareMotos} onChoose={onChoose} />);
    await userEvent.click(screen.getByRole("button", { name: "Elegir moto" }));
    expect(onChoose).toHaveBeenCalledWith();
  });

  it("shows four motos and changes one at a time", () => {
    vi.useFakeTimers();
    const { container } = renderWithUi(
      <CompareHome showcase={motos} onChoose={() => {}} />,
    );
    const seen = [shown(container)];
    for (let i = 0; i < 2; i++) {
      act(() => vi.advanceTimersByTime(SHOWCASE_TURN_MS));
      seen.push(shown(container));
    }
    vi.useRealTimers();
    expect(seen).toEqual(["ABCD", "EBCD", "EFCD"]);
  });

  it("needs two motos for a gallery", () => {
    const { container } = renderWithUi(
      <CompareHome showcase={motos.slice(0, 1)} onChoose={() => {}} />,
    );
    expect(container.querySelector("img")).toBeNull();
  });
});

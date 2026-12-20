import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { SpeedGauge } from "./SpeedGauge.js";

describe("SpeedGauge", () => {
  it("shows the rounded speed and turns the needle within the dial", () => {
    const gauge = (value: number) => (
      <SpeedGauge value={value} max={120} unit="km/h" aria-label="Speed" />
    );
    const { rerender, container } = renderWithUi(gauge(59.6));
    expect(screen.getByRole("img", { name: "Speed" })).toHaveTextContent("60");
    rerender(gauge(60));
    const needle = () =>
      container.querySelector("[transform]")!.getAttribute("transform");
    expect(needle()).toBe("rotate(0 32 32)");
    rerender(gauge(500));
    expect(needle()).toBe("rotate(135 32 32)");
  });
});

import { describe, expect, it, vi } from "vitest";
import { fireEvent, renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Slider } from "./Slider.js";

describe("Slider", () => {
  it("reports numbers and speaks the unit", () => {
    const onValueChange = vi.fn();
    renderWithUi(
      <Slider
        aria-label="Height"
        min={150}
        max={200}
        value={170}
        valueText="1,70 m"
        onValueChange={onValueChange}
      />,
    );
    const slider = screen.getByRole("slider", { name: "Height" });
    expect(slider).toHaveAttribute("aria-valuetext", "1,70 m");
    fireEvent.change(slider, { target: { value: "182" } });
    expect(onValueChange).toHaveBeenCalledWith(182);
  });
});

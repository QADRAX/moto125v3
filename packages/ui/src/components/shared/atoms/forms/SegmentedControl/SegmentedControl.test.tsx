import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { SegmentedControl } from "./SegmentedControl.js";

describe("SegmentedControl", () => {
  it("is one control with a single choice", async () => {
    const onValueChange = vi.fn();
    renderWithUi(
      <SegmentedControl
        aria-label="Class"
        options={["Moto", "Scooter"]}
        value="Moto"
        onValueChange={onValueChange}
      />,
    );
    expect(screen.getByRole("radiogroup", { name: "Class" })).toBeVisible();
    expect(screen.getByRole("radio", { name: "Moto" })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: "Scooter" }));
    expect(onValueChange).toHaveBeenCalledWith("Scooter");
  });
});

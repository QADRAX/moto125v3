import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { Checkbox } from "./Checkbox.js";

describe("Checkbox", () => {
  it("renders checkbox with accessible name", () => {
    renderWithUi(<Checkbox aria-label="Accept" />);
    expect(
      screen.getByRole("checkbox", { name: "Accept" }),
    ).toBeInTheDocument();
  });

  it("fires onChange when clicked", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    renderWithUi(<Checkbox aria-label="Accept" onChange={onChange} />);
    await user.click(screen.getByRole("checkbox", { name: "Accept" }));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("reflects checked state", () => {
    renderWithUi(<Checkbox checked aria-label="Accept" readOnly />);
    expect(screen.getByRole("checkbox")).toBeChecked();
  });
});

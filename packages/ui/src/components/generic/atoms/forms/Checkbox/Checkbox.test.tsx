import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "../../../../../test/renderWithUi.js";
import { Checkbox } from "./Checkbox.js";

describe("Checkbox", () => {
  it("renders without crash", () => {
    renderWithUi(<Checkbox aria-label="Accept" />);
  });

  it("fires onChange when clicked", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    renderWithUi(<Checkbox aria-label="Accept" onChange={onChange} />);
    await user.click(screen.getByRole("checkbox", { name: "Accept" }));
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

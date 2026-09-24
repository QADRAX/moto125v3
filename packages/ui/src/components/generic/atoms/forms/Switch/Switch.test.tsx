import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "../../../../../test/renderWithUi.js";
import { Switch } from "./Switch.js";

describe("Switch", () => {
  it("renders without crash", () => {
    renderWithUi(
      <Switch checked={false} onChange={vi.fn()} aria-label="Toggle" />,
    );
  });

  it("toggles via click", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    renderWithUi(
      <Switch checked={false} onChange={onChange} aria-label="Toggle" />,
    );
    await user.click(screen.getByRole("switch", { name: "Toggle" }));
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

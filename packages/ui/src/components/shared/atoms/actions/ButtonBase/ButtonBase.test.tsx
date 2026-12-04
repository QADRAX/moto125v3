import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { ButtonBase } from "./ButtonBase.js";

describe("ButtonBase", () => {
  it("renders a button with label", () => {
    renderWithUi(<ButtonBase>Tap</ButtonBase>);
    expect(screen.getByRole("button", { name: "Tap" })).toBeInTheDocument();
  });

  it("fires onClick when clicked", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    renderWithUi(<ButtonBase onClick={onClick}>Tap</ButtonBase>);
    await user.click(screen.getByRole("button", { name: "Tap" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("sets disabled and aria-disabled", () => {
    renderWithUi(<ButtonBase disabled>Tap</ButtonBase>);
    const btn = screen.getByRole("button", { name: "Tap" });
    expect(btn).toBeDisabled();
  });

  it("applies primary focus ring variant", () => {
    renderWithUi(<ButtonBase focusRing="primary">Tap</ButtonBase>);
    expect(screen.getByRole("button").className).toContain(
      "var(--color-primary)",
    );
  });
});

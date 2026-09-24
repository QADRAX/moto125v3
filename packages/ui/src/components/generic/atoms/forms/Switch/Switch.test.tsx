import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "../../../../../test/renderWithUi.js";
import { Switch } from "./Switch.js";

describe("Switch", () => {
  it("renders switch with accessible name", () => {
    renderWithUi(
      <Switch checked={false} onChange={vi.fn()} aria-label="Toggle" />,
    );
    expect(screen.getByRole("switch", { name: "Toggle" })).toBeInTheDocument();
  });

  it("reflects checked state in aria-checked", () => {
    renderWithUi(
      <Switch checked onChange={vi.fn()} aria-label="Toggle" />,
    );
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("applies checked track color", () => {
    renderWithUi(
      <Switch checked onChange={vi.fn()} aria-label="Toggle" />,
    );
    expect(screen.getByRole("switch").className).toContain("var(--color-primary)");
  });

  it("applies unchecked track color", () => {
    renderWithUi(
      <Switch checked={false} onChange={vi.fn()} aria-label="Toggle" />,
    );
    expect(screen.getByRole("switch").className).toContain("var(--color-surface-2)");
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

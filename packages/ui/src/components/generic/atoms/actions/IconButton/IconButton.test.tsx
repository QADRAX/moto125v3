import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "../../../../../test/renderWithUi.js";
import { IconButton } from "./IconButton.js";

describe("IconButton", () => {
  it("renders an icon button with aria-label", () => {
    renderWithUi(<IconButton aria-label="Close">×</IconButton>);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("applies overlay variant styles", () => {
    renderWithUi(
      <IconButton aria-label="Close" variant="overlay">
        ×
      </IconButton>,
    );
    expect(screen.getByRole("button").className).toContain("rounded-full");
  });

  it("applies size dimensions", () => {
    renderWithUi(
      <IconButton aria-label="Close" size="large">
        ×
      </IconButton>,
    );
    expect(screen.getByRole("button").className).toMatch(/h-12|w-12/);
  });

  it("handles click", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    renderWithUi(
      <IconButton aria-label="Close" onClick={onClick}>
        ×
      </IconButton>,
    );
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

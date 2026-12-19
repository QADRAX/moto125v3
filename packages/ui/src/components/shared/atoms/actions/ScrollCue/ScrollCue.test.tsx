import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { ScrollCue } from "./ScrollCue.js";

describe("ScrollCue", () => {
  it("is a labelled button that reports presses", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    renderWithUi(<ScrollCue onClick={onClick}>Seguir</ScrollCue>);
    await user.click(screen.getByRole("button", { name: "Seguir" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

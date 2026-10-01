import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Popover } from "./Popover.js";

describe("Popover", () => {
  it("opens and closes the surface from the trigger", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <Popover
        aria-label="More"
        slotProps={{ trigger: { "aria-label": "Open" } }}
      >
        Panel body
      </Popover>,
    );

    expect(screen.queryByText("Panel body")).toBeNull();
    await user.click(screen.getByRole("button", { name: /open/i }));
    expect(screen.getByText("Panel body")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByText("Panel body")).toBeNull();
  });
});

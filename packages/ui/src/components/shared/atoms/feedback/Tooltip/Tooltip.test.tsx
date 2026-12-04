import { describe, expect, it } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { Tooltip } from "./Tooltip.js";

describe("Tooltip", () => {
  it("shows portal tooltip on hover", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <Tooltip label="Euro 5">
        <span>icon</span>
      </Tooltip>,
    );
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    await user.hover(screen.getByText("icon"));
    expect(screen.getByRole("tooltip", { name: "Euro 5" })).toBeInTheDocument();
  });
});

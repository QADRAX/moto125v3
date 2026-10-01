import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MenuOption } from "../../../atoms/navigation/MenuOption/MenuOption.js";
import { Menu } from "./Menu.js";

describe("Menu", () => {
  it("opens options and closes on Escape", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <Menu aria-label="Actions" triggerLabel="Open menu">
        <MenuOption>One</MenuOption>
      </Menu>,
    );

    await user.click(screen.getByRole("button", { name: /open menu/i }));
    expect(screen.getByRole("option", { name: /one/i })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("option", { name: /one/i })).toBeNull();
  });
});
